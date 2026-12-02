/* =====================================================================
   AXIOM cloud — accounts, progress sync, card-transfer payments and the
   admin workspace, stored in Supabase (Postgres + Storage).
   One Vercel function, no npm packages: it talks to Supabase's REST API.

   Environment variables (Vercel → Project → Settings → Environment Variables):
     SUPABASE_URL                https://<project-ref>.supabase.co
     SUPABASE_SERVICE_ROLE_KEY   the secret key ("service_role" or "sb_secret_…")
     AXIOM_SESSION_SECRET        at least 32 random characters

   The browser never sees the Supabase key. Every request is checked here:
   passwords are hashed with scrypt, sessions are signed HttpOnly cookies,
   and admin actions require role = 'admin' in the database.
   Run supabase/schema.sql once before the first deploy (see SETUP-DATABASE.md).
   ===================================================================== */
const crypto = require("crypto");

/* Prices must match UPLANS / UPROMO in js/u-pay.js (the server's numbers win). */
const PLANS = { m: { price: 39000, days: 30 }, y: { price: 299000, days: 365 } };
const PROMO = { SAMARKAND: 20, AXIOM50: 50, STUDENT: 30 };
const COOKIE = "axiom_s";
const MAX_PROGRESS = 1500000;
const RECEIPT_MAX = 3 * 1024 * 1024;
const RECEIPT_TYPES = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp", "application/pdf": "pdf" };
const MAX_PENDING = 3;
const SCRYPT = { N: 16384, r: 8, p: 1, maxmem: 64 * 1024 * 1024 };
const attempts = new Map();

function config() {
  const url = String(process.env.SUPABASE_URL || "").trim().replace(/\/+$/, "");
  const key = String(process.env.SUPABASE_SERVICE_ROLE_KEY || "").trim();
  const secret = String(process.env.AXIOM_SESSION_SECRET || "");
  const missing = [];
  if (!/^https:\/\/[a-z0-9.-]+$/i.test(url) && !/^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(url)) missing.push("SUPABASE_URL");
  if (key.length < 20) missing.push("SUPABASE_SERVICE_ROLE_KEY");
  if (secret.length < 32) missing.push("AXIOM_SESSION_SECRET");
  return { url, key, secret, ready: missing.length === 0, missing };
}

/* ---------------- HTTP helpers ---------------- */
function send(res, status, payload, cookie) {
  res.setHeader("Cache-Control", "no-store, max-age=0");
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("Referrer-Policy", "same-origin");
  if (cookie) res.setHeader("Set-Cookie", cookie);
  res.status(status).json(payload);
}
function fail(res, status, error, extra) { send(res, status, Object.assign({ error }, extra || {})); }
function sameOrigin(req) {
  const origin = req.headers.origin;
  const host = String((req.headers["x-forwarded-host"] || req.headers.host || "").split(",")[0]).trim().toLowerCase();
  if (!origin || !host) return false;
  try { return new URL(origin).host.toLowerCase() === host; } catch (_) { return false; }
}
function readBody(req) {
  let b = req.body;
  if (typeof b === "string") { try { b = JSON.parse(b || "{}"); } catch (_) { return null; } }
  if (Buffer.isBuffer(b)) { try { b = JSON.parse(b.toString("utf8") || "{}"); } catch (_) { return null; } }
  return b && typeof b === "object" && !Array.isArray(b) ? b : null;
}
function clientIp(req) {
  return String(req.headers["x-forwarded-for"] || "").split(",")[0].trim() || (req.socket && req.socket.remoteAddress) || "?";
}

/* ---------------- Supabase REST ---------------- */
function sbHeaders(c, extra) {
  const h = Object.assign({ apikey: c.key }, extra || {});
  if (/^eyJ/.test(c.key)) h.Authorization = "Bearer " + c.key; /* legacy JWT keys; new sb_secret keys go in apikey only */
  return h;
}
async function rest(c, method, path, body, prefer) {
  const r = await fetch(c.url + "/rest/v1/" + path, {
    method,
    headers: sbHeaders(c, { "Content-Type": "application/json", Prefer: prefer || "return=representation" }),
    body: body === undefined ? undefined : JSON.stringify(body)
  });
  const text = await r.text();
  let json = null;
  try { json = text ? JSON.parse(text) : null; } catch (_) { json = null; }
  if (!r.ok) {
    const e = new Error("db_error");
    e.status = r.status; e.code = json && json.code; e.detail = text.slice(0, 400);
    throw e;
  }
  return json;
}
const q = encodeURIComponent;
async function storagePut(c, path, buf, type) {
  const r = await fetch(c.url + "/storage/v1/object/receipts/" + path, {
    method: "POST", headers: sbHeaders(c, { "Content-Type": type, "x-upsert": "false" }), body: buf
  });
  if (!r.ok) { const e = new Error("storage_error"); e.status = r.status; e.detail = (await r.text()).slice(0, 300); throw e; }
}
async function storageSign(c, path) {
  const r = await fetch(c.url + "/storage/v1/object/sign/receipts/" + path, {
    method: "POST", headers: sbHeaders(c, { "Content-Type": "application/json" }), body: JSON.stringify({ expiresIn: 300 })
  });
  const j = await r.json().catch(() => null);
  const s = j && (j.signedURL || j.signedUrl);
  if (!r.ok || !s) { const e = new Error("storage_error"); e.status = r.status; throw e; }
  return /^https?:/.test(s) ? s : c.url + "/storage/v1" + (s.charAt(0) === "/" ? "" : "/") + s;
}
async function storageRemove(c, paths) {
  if (!paths.length) return;
  await fetch(c.url + "/storage/v1/object/receipts", {
    method: "DELETE", headers: sbHeaders(c, { "Content-Type": "application/json" }), body: JSON.stringify({ prefixes: paths })
  }).catch(() => {});
}

/* ---------------- passwords and sessions ---------------- */
function hashPw(pw) {
  const salt = crypto.randomBytes(16);
  return "s1$" + salt.toString("hex") + "$" + crypto.scryptSync(pw, salt, 64, SCRYPT).toString("hex");
}
const DUMMY = hashPw("axiom-timing-equaliser");
function checkPw(pw, enc) {
  const p = String(enc || "").split("$");
  if (p.length !== 3 || p[0] !== "s1") return false;
  try {
    const exp = Buffer.from(p[2], "hex");
    const act = crypto.scryptSync(pw, Buffer.from(p[1], "hex"), exp.length, SCRYPT);
    return act.length === exp.length && crypto.timingSafeEqual(act, exp);
  } catch (_) { return false; }
}
function sign(v, k) { return crypto.createHmac("sha256", k).update(v).digest("base64url"); }
function pwVersion(u) { return crypto.createHash("sha256").update(String(u.pass_hash)).digest("hex").slice(0, 12); }
function sessionCookie(c, u, remember) {
  const days = remember ? 30 : 7;
  const body = Buffer.from(JSON.stringify({ u: u.id, pv: pwVersion(u), exp: Date.now() + days * 864e5 })).toString("base64url");
  return COOKIE + "=" + body + "." + sign(body, c.secret) + "; HttpOnly; Secure; SameSite=Strict; Path=/api" + (remember ? "; Max-Age=" + days * 86400 : "");
}
const CLEAR = COOKIE + "=; HttpOnly; Secure; SameSite=Strict; Path=/api; Max-Age=0";
function readToken(req, c) {
  const raw = String(req.headers.cookie || "").split(";").map((s) => s.trim()).find((s) => s.indexOf(COOKIE + "=") === 0);
  if (!raw) return null;
  const parts = raw.slice(COOKIE.length + 1).split(".");
  if (parts.length !== 2) return null;
  const exp = Buffer.from(sign(parts[0], c.secret)), got = Buffer.from(parts[1]);
  if (exp.length !== got.length || !crypto.timingSafeEqual(exp, got)) return null;
  try {
    const t = JSON.parse(Buffer.from(parts[0], "base64url").toString("utf8"));
    return t && t.exp > Date.now() && /^[0-9a-f-]{36}$/i.test(t.u) ? t : null;
  } catch (_) { return null; }
}
async function sessionUser(req, c) {
  const t = readToken(req, c);
  if (!t) return null;
  const rows = await rest(c, "GET", "axiom_users?id=eq." + q(t.u) + "&select=*&limit=1");
  const u = rows && rows[0];
  if (!u || u.banned || pwVersion(u) !== t.pv) return null;
  return u;
}
function tooMany(key) {
  const now = Date.now();
  let s = attempts.get(key);
  if (!s || s.reset < now) s = { n: 0, reset: now + 15 * 60e3 };
  attempts.set(key, s);
  if (attempts.size > 2000) attempts.clear();
  return s;
}

/* ---------------- shapes ---------------- */
function pub(u) {
  return {
    id: u.id, username: u.username, name: u.display_name || u.username, role: u.role,
    pro_until: u.pro_until, pro_plan: u.pro_plan, supporter: !!u.supporter,
    created: String(u.created_at || "").slice(0, 10)
  };
}
function validUsername(s) { return /^[a-z0-9_.-]{3,20}$/.test(s); }
function validPassword(s) { return typeof s === "string" && s.length >= 8 && s.length <= 200; }
function cleanText(s, n) { return String(s == null ? "" : s).replace(/[\u0000-\u001f\u007f]/g, " ").trim().slice(0, n); }
function sniff(buf, type) {
  if (type === "image/jpeg") return buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff;
  if (type === "image/png") return buf.slice(0, 4).toString("hex") === "89504e47";
  if (type === "image/webp") return buf.slice(0, 4).toString() === "RIFF" && buf.slice(8, 12).toString() === "WEBP";
  if (type === "application/pdf") return buf.slice(0, 4).toString() === "%PDF";
  return false;
}
function expected(kind, promo) {
  const P = PLANS[kind];
  const d = PROMO[promo] || 0;
  return Math.round(P.price * (1 - d / 100));
}
async function progressOf(c, uid) {
  const rows = await rest(c, "GET", "axiom_progress?user_id=eq." + q(uid) + "&select=data,updated_at&limit=1");
  return rows && rows[0] ? rows[0] : { data: null, updated_at: null };
}
async function saveProgress(c, uid, data) {
  const now = new Date().toISOString();
  await rest(c, "POST", "axiom_progress?on_conflict=user_id", { user_id: uid, data, updated_at: now }, "resolution=merge-duplicates,return=minimal");
  return now;
}
function extendPro(u, days) {
  const base = Math.max(Date.now(), u.pro_until ? Date.parse(u.pro_until) || 0 : 0);
  return new Date(base + days * 864e5).toISOString();
}

/* ---------------- the handler ---------------- */
module.exports = async function handler(req, res) {
  const c = config();
  const action = String((req.query && req.query.action) || "status").toLowerCase();
  if (req.method === "GET" && action === "status" && !c.ready) {
    return send(res, 200, { configured: false, missing: c.missing });
  }
  if (!c.ready) return fail(res, 503, "not_configured");
  if (req.method !== "GET" && req.method !== "POST") return fail(res, 405, "method_not_allowed");
  if (req.method === "POST" && !sameOrigin(req)) return fail(res, 403, "origin_rejected");
  const body = req.method === "POST" ? readBody(req) : {};
  if (!body) return fail(res, 400, "invalid_request");

  try {
    /* ---------- public ---------- */
    if (action === "status" || action === "me") {
      const u = await sessionUser(req, c);
      let at = null;
      if (u) {
        at = (await progressOf(c, u.id)).updated_at;
        rest(c, "PATCH", "axiom_users?id=eq." + q(u.id), { last_seen: new Date().toISOString() }, "return=minimal").catch(() => {});
      }
      return send(res, 200, { configured: true, user: u ? pub(u) : null, progress_at: at, plans: PLANS, promo: Object.keys(PROMO) });
    }

    if (action === "signup" && req.method === "POST") {
      const username = cleanText(body.username, 40).toLowerCase();
      const name = cleanText(body.name, 40) || username;
      if (!validUsername(username)) return fail(res, 400, "bad_username");
      if (!validPassword(body.password)) return fail(res, 400, "weak_password");
      if (body.consent !== true) return fail(res, 400, "consent_required");
      const lim = tooMany("su:" + clientIp(req));
      if (++lim.n > 10) return fail(res, 429, "try_later");
      const now = new Date().toISOString();
      let u;
      try {
        const rows = await rest(c, "POST", "axiom_users", {
          username, display_name: name, pass_hash: hashPw(body.password),
          consent_version: cleanText(body.consent_version, 20) || null, consent_at: now, last_seen: now
        });
        u = rows[0];
      } catch (e) {
        if (e.code === "23505" || e.status === 409) return fail(res, 409, "username_taken");
        throw e;
      }
      let at = null;
      if (body.data && typeof body.data === "object" && !Array.isArray(body.data) && JSON.stringify(body.data).length <= MAX_PROGRESS) {
        at = await saveProgress(c, u.id, body.data);
      }
      return send(res, 200, { user: pub(u), progress: { data: at ? body.data : null, updated_at: at } }, sessionCookie(c, u, body.remember !== false));
    }

    if (action === "login" && req.method === "POST") {
      const username = cleanText(body.username, 40).toLowerCase();
      const pw = typeof body.password === "string" ? body.password : "";
      const lim = tooMany("li:" + clientIp(req) + ":" + username);
      if (lim.n >= 8) return fail(res, 429, "try_later");
      const rows = validUsername(username) ? await rest(c, "GET", "axiom_users?username=eq." + q(username) + "&select=*&limit=1") : [];
      const u = rows && rows[0];
      const ok = u ? checkPw(pw, u.pass_hash) : (checkPw(pw, DUMMY), false);
      if (!ok) { lim.n++; return fail(res, 401, "invalid_credentials"); }
      if (u.banned) return fail(res, 403, "suspended");
      attempts.delete("li:" + clientIp(req) + ":" + username);
      rest(c, "PATCH", "axiom_users?id=eq." + q(u.id), { last_seen: new Date().toISOString() }, "return=minimal").catch(() => {});
      const p = await progressOf(c, u.id);
      return send(res, 200, { user: pub(u), progress: p }, sessionCookie(c, u, body.remember !== false));
    }

    if (action === "logout" && req.method === "POST") return send(res, 200, { ok: true }, CLEAR);

    /* ---------- signed in ---------- */
    const u = await sessionUser(req, c);
    if (!u) return send(res, 401, { error: "signed_out" }, CLEAR);

    if (action === "progress" && req.method === "GET") return send(res, 200, await progressOf(c, u.id));

    if (action === "save" && req.method === "POST") {
      const data = body.data;
      if (!data || typeof data !== "object" || Array.isArray(data)) return fail(res, 400, "invalid_request");
      if (JSON.stringify(data).length > MAX_PROGRESS) return fail(res, 413, "too_large");
      if (!body.force && body.base) {
        const cur = await progressOf(c, u.id);
        if (cur.updated_at && Date.parse(cur.updated_at) > Date.parse(body.base)) {
          return fail(res, 409, "conflict", { server_at: cur.updated_at, server_xp: (cur.data && +cur.data.xp) || 0 });
        }
      }
      return send(res, 200, { updated_at: await saveProgress(c, u.id, data) });
    }

    if (action === "password" && req.method === "POST") {
      if (!checkPw(String(body.old || ""), u.pass_hash)) return fail(res, 401, "invalid_credentials");
      if (!validPassword(body.new)) return fail(res, 400, "weak_password");
      const rows = await rest(c, "PATCH", "axiom_users?id=eq." + q(u.id), { pass_hash: hashPw(body.new) });
      return send(res, 200, { ok: true }, sessionCookie(c, rows[0], true));
    }

    if (action === "delete_account" && req.method === "POST") {
      if (!checkPw(String(body.password || ""), u.pass_hash)) return fail(res, 401, "invalid_credentials");
      if (u.role === "admin") return fail(res, 400, "admin_cannot_delete");
      const pays = await rest(c, "GET", "axiom_payments?user_id=eq." + q(u.id) + "&select=receipt_path");
      await storageRemove(c, (pays || []).map((p) => p.receipt_path).filter(Boolean));
      await rest(c, "DELETE", "axiom_users?id=eq." + q(u.id), undefined, "return=minimal");
      return send(res, 200, { ok: true }, CLEAR);
    }

    if (action === "pay" && req.method === "POST") {
      const kind = String(body.kind || "");
      if (!PLANS[kind] && kind !== "donate") return fail(res, 400, "bad_plan");
      const promo = kind === "donate" ? "" : cleanText(body.promo, 20).toUpperCase();
      if (promo && !PROMO[promo]) return fail(res, 400, "bad_promo");
      const amount = kind === "donate" ? Math.round(+body.amount || 0) : expected(kind, promo);
      if (!(amount >= 1000 && amount <= 100000000)) return fail(res, 400, "bad_amount");
      const pending = await rest(c, "GET", "axiom_payments?user_id=eq." + q(u.id) + "&status=eq.pending&select=id");
      if ((pending || []).length >= MAX_PENDING) return fail(res, 429, "too_many_pending");
      const f = body.file || {};
      const type = String(f.type || "");
      if (!RECEIPT_TYPES[type] || typeof f.b64 !== "string") return fail(res, 400, "bad_receipt");
      const buf = Buffer.from(f.b64, "base64");
      if (!buf.length || buf.length > RECEIPT_MAX) return fail(res, 413, "receipt_too_large");
      if (!sniff(buf, type)) return fail(res, 400, "bad_receipt");
      const id = crypto.randomUUID();
      const path = u.id + "/" + id + "." + RECEIPT_TYPES[type];
      await storagePut(c, path, buf, type);
      try {
        const rows = await rest(c, "POST", "axiom_payments", {
          id, user_id: u.id, kind, amount, promo: promo || null, ref: "AXIOM @" + u.username,
          note: cleanText(body.note, 300) || null, receipt_path: path, receipt_type: type
        });
        return send(res, 200, { payment: rows[0] });
      } catch (e) { await storageRemove(c, [path]); throw e; }
    }

    if (action === "my_payments" && req.method === "GET") {
      const rows = await rest(c, "GET", "axiom_payments?user_id=eq." + q(u.id) + "&select=id,kind,amount,promo,ref,status,admin_note,created_at,reviewed_at&order=created_at.desc&limit=20");
      return send(res, 200, { payments: rows || [], user: pub(u) });
    }

    /* ---------- admin ---------- */
    if (action.indexOf("admin_") === 0) {
      if (u.role !== "admin") return fail(res, 403, "not_admin");

      if (action === "admin_overview") {
        const users = await rest(c, "GET", "axiom_users?select=id,username,display_name,pro_until,banned,created_at,last_seen&limit=10000");
        const pays = await rest(c, "GET", "axiom_payments?select=user_id,status,amount,kind,created_at,reviewed_at&order=created_at.desc&limit=10000");
        const prog = await rest(c, "GET", "axiom_progress?select=user_id,xp:data->xp&limit=10000");
        const now = Date.now(), month = new Date().toISOString().slice(0, 7);
        /* the last 14 days, oldest first, for the sign-up chart */
        const days = [];
        for (let i = 13; i >= 0; i--) days.push(new Date(now - i * 864e5).toISOString().slice(0, 10));
        const who = {};
        users.forEach((x) => { who[x.id] = { username: x.username, name: x.display_name }; });
        const pending = pays.filter((p) => p.status === "pending");
        return send(res, 200, {
          users: users.length,
          pro: users.filter((x) => x.pro_until && Date.parse(x.pro_until) > now).length,
          suspended: users.filter((x) => x.banned).length,
          new7: users.filter((x) => Date.parse(x.created_at) > now - 7 * 864e5).length,
          active7: users.filter((x) => x.last_seen && Date.parse(x.last_seen) > now - 7 * 864e5).length,
          pending: pending.length,
          pending_amount: pending.reduce((s, p) => s + p.amount, 0),
          approved_month: pays.filter((p) => p.status === "approved" && String(p.reviewed_at || "").slice(0, 7) === month).reduce((s, p) => s + p.amount, 0),
          approved_total: pays.filter((p) => p.status === "approved").reduce((s, p) => s + p.amount, 0),
          days,
          signups: days.map((d) => users.filter((x) => String(x.created_at || "").slice(0, 10) === d).length),
          top: (prog || []).map((p) => ({ id: p.user_id, xp: +p.xp || 0 })).filter((p) => p.xp > 0 && who[p.id])
            .sort((x, y) => y.xp - x.xp).slice(0, 5).map((p) => Object.assign({ xp: p.xp }, who[p.id])),
          recent: pays.slice(0, 6).map((p) => ({ kind: p.kind, amount: p.amount, status: p.status, created_at: p.created_at, username: (who[p.user_id] || {}).username || null }))
        });
      }

      if (action === "admin_users") {
        const term = cleanText(req.query.q, 30).toLowerCase().replace(/[^a-z0-9_. -]/g, "");
        let path = "axiom_users?select=id,username,display_name,role,pro_until,pro_plan,supporter,banned,created_at,last_seen&order=created_at.desc&limit=300";
        if (term) path += "&or=" + q("(username.ilike.*" + term + "*,display_name.ilike.*" + term + "*)");
        const users = await rest(c, "GET", path);
        let prog = [];
        if (users.length) {
          prog = await rest(c, "GET", "axiom_progress?select=user_id,updated_at,xp:data->xp,answered:data->answered,correct:data->correctN,gany:data->gany&user_id=in." + q("(" + users.map((x) => x.id).join(",") + ")"));
        }
        const by = {};
        (prog || []).forEach((p) => { by[p.user_id] = p; });
        return send(res, 200, { users: users.map((x) => Object.assign(pub(x), { banned: !!x.banned, last_seen: x.last_seen, progress: by[x.id] || null })) });
      }

      if (action === "admin_user_detail") {
        const id = String(req.query.id || "");
        if (!/^[0-9a-f-]{36}$/i.test(id)) return fail(res, 400, "invalid_request");
        const p = await progressOf(c, id);
        const d = p.data || {};
        const pays = await rest(c, "GET", "axiom_payments?user_id=eq." + q(id) + "&select=id,kind,amount,status,created_at,reviewed_at&order=created_at.desc&limit=20");
        return send(res, 200, {
          updated_at: p.updated_at,
          summary: {
            xp: +d.xp || 0, gany: +d.gany || 0, answered: +d.answered || 0, correct: +d.correctN || 0,
            lessons: Object.keys(d.lessons || {}).length, quizzes: Object.keys(d.quiz || {}).length,
            streak: (d.streak && +d.streak.c) || 0, mastered: Object.keys(d.mastered || {}).length
          },
          lessons: Object.keys(d.lessons || {}).slice(0, 400),
          quiz: d.quiz || {},
          payments: pays || []
        });
      }

      if (action === "admin_payments") {
        const st = String(req.query.status || "pending");
        let path = "axiom_payments?select=*&order=created_at.desc&limit=200";
        if (["pending", "approved", "rejected"].indexOf(st) >= 0) path += "&status=eq." + st;
        const pays = await rest(c, "GET", path);
        const ids = Array.from(new Set(pays.map((p) => p.user_id)));
        const users = ids.length ? await rest(c, "GET", "axiom_users?select=id,username,display_name,pro_until&id=in." + q("(" + ids.join(",") + ")")) : [];
        const by = {};
        users.forEach((x) => { by[x.id] = x; });
        return send(res, 200, { payments: pays.map((p) => Object.assign({}, p, { user: by[p.user_id] ? { username: by[p.user_id].username, name: by[p.user_id].display_name, pro_until: by[p.user_id].pro_until } : null })) });
      }

      if (action === "admin_receipt") {
        const id = String(req.query.id || "");
        if (!/^[0-9a-f-]{36}$/i.test(id)) return fail(res, 400, "invalid_request");
        const rows = await rest(c, "GET", "axiom_payments?id=eq." + q(id) + "&select=receipt_path,receipt_type&limit=1");
        if (!rows[0] || !rows[0].receipt_path) return fail(res, 404, "not_found");
        return send(res, 200, { url: await storageSign(c, rows[0].receipt_path), type: rows[0].receipt_type });
      }

      if (action === "admin_review" && req.method === "POST") {
        const id = String(body.id || "");
        const decision = body.decision === "approve" ? "approved" : body.decision === "reject" ? "rejected" : "";
        if (!/^[0-9a-f-]{36}$/i.test(id) || !decision) return fail(res, 400, "invalid_request");
        const rows = await rest(c, "PATCH", "axiom_payments?id=eq." + q(id) + "&status=eq.pending", {
          status: decision, admin_note: cleanText(body.note, 300) || null, reviewed_at: new Date().toISOString(), reviewed_by: u.username
        });
        if (!rows || !rows[0]) return fail(res, 409, "already_reviewed");
        const p = rows[0];
        let changed = null;
        if (decision === "approved") {
          const owner = (await rest(c, "GET", "axiom_users?id=eq." + q(p.user_id) + "&select=*&limit=1"))[0];
          if (owner) {
            const patch = p.kind === "donate" ? { supporter: true } : { pro_until: extendPro(owner, PLANS[p.kind].days), pro_plan: p.kind };
            changed = (await rest(c, "PATCH", "axiom_users?id=eq." + q(owner.id), patch))[0];
          }
        }
        return send(res, 200, { payment: p, user: changed ? pub(changed) : null });
      }

      if (action === "admin_user" && req.method === "POST") {
        const id = String(body.id || "");
        if (!/^[0-9a-f-]{36}$/i.test(id)) return fail(res, 400, "invalid_request");
        const t = (await rest(c, "GET", "axiom_users?id=eq." + q(id) + "&select=*&limit=1"))[0];
        if (!t) return fail(res, 404, "not_found");
        let patch = null;
        const op = String(body.op || "");
        if (op === "pro") {
          const days = Math.round(+body.days || 0);
          if (!(days >= 1 && days <= 3660)) return fail(res, 400, "invalid_request");
          patch = { pro_until: extendPro(t, days), pro_plan: t.pro_plan || "gift" };
        } else if (op === "unpro") patch = { pro_until: null, pro_plan: null };
        else if (op === "ban" || op === "unban") {
          if (t.id === u.id) return fail(res, 400, "cannot_change_self");
          patch = { banned: op === "ban" };
        } else if (op === "role") {
          if (t.id === u.id) return fail(res, 400, "cannot_change_self");
          if (["student", "admin"].indexOf(body.role) < 0) return fail(res, 400, "invalid_request");
          patch = { role: body.role };
        } else if (op === "password") {
          if (!validPassword(body.password)) return fail(res, 400, "weak_password");
          patch = { pass_hash: hashPw(body.password) };
        } else if (op === "supporter") patch = { supporter: !!body.value };
        else return fail(res, 400, "invalid_request");
        const rows = await rest(c, "PATCH", "axiom_users?id=eq." + q(id), patch);
        return send(res, 200, { user: Object.assign(pub(rows[0]), { banned: !!rows[0].banned }) });
      }
    }

    return fail(res, 404, "unknown_action");
  } catch (e) {
    console.error("[axiom cloud]", action, e.status || "", e.code || "", e.detail || e.message);
    if (e.message === "db_error" && (e.status === 404 || e.code === "42P01" || e.code === "PGRST205")) return fail(res, 500, "schema_missing");
    if (e.message === "storage_error") return fail(res, 502, "storage_error");
    return fail(res, 500, "server_error");
  }
};
