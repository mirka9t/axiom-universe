/* AXIOM admin session endpoint for Vercel.
   Configure AXIOM_ADMIN_PASSWORD and AXIOM_ADMIN_SESSION_SECRET in Vercel.
   No credentials or session tokens are stored in browser storage. */
const crypto = require("crypto");

const COOKIE = "axiom_admin_session";
const SESSION_SECONDS = 30 * 60;
const LOCK_MS = 15 * 60 * 1000;
const FAILURE_WINDOW_MS = 15 * 60 * 1000;
const attempts = new Map();

function config() {
  const passwordHash = process.env.AXIOM_ADMIN_PASSWORD_HASH || "";
  const signingKey = process.env.AXIOM_ADMIN_SESSION_SECRET || "";
  const parts = passwordHash.split(":");
  const validHash = parts.length === 2 && /^[a-f0-9]{32}$/i.test(parts[0]) && /^[a-f0-9]{128}$/i.test(parts[1]);
  return { passwordHash, signingKey, ready: validHash && signingKey.length >= 32 };
}

function send(res, status, payload, extra) {
  res.setHeader("Cache-Control", "no-store, max-age=0");
  res.setHeader("Pragma", "no-cache");
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("Referrer-Policy", "same-origin");
  Object.keys(extra || {}).forEach((name) => res.setHeader(name, extra[name]));
  res.status(status).json(payload);
}

function sameOrigin(req) {
  const origin = req.headers.origin;
  const forwarded = req.headers["x-forwarded-host"];
  const host = String((forwarded || req.headers.host || "").split(",")[0]).trim().toLowerCase();
  if (!origin || !host) return false;
  try { return new URL(origin).host.toLowerCase() === host; }
  catch (_) { return false; }
}

function cookieValue(req) {
  const raw = String(req.headers.cookie || "");
  const item = raw.split(";").map((part) => part.trim()).find((part) => part.startsWith(COOKIE + "="));
  if (!item) return "";
  try { return decodeURIComponent(item.slice(COOKIE.length + 1)); }
  catch (_) { return ""; }
}

function sign(value, key) {
  return crypto.createHmac("sha256", key).update(value).digest("base64url");
}

function validSession(req, key) {
  const token = cookieValue(req).split(".");
  if (token.length !== 2 || !key) return false;
  const expected = Buffer.from(sign(token[0], key));
  const supplied = Buffer.from(token[1]);
  if (expected.length !== supplied.length || !crypto.timingSafeEqual(expected, supplied)) return false;
  try {
    const payload = JSON.parse(Buffer.from(token[0], "base64url").toString("utf8"));
    return Number.isFinite(payload.exp) && payload.exp > Date.now();
  } catch (_) { return false; }
}

function setSession(res, key) {
  const value = Buffer.from(JSON.stringify({ exp: Date.now() + SESSION_SECONDS * 1000, n: crypto.randomBytes(16).toString("hex") })).toString("base64url");
  const token = value + "." + sign(value, key);
  res.setHeader("Set-Cookie", COOKIE + "=" + encodeURIComponent(token) + "; HttpOnly; Secure; SameSite=Strict; Path=/api/admin; Max-Age=" + SESSION_SECONDS);
}

function clearSession(res) {
  res.setHeader("Set-Cookie", COOKIE + "=; HttpOnly; Secure; SameSite=Strict; Path=/api/admin; Max-Age=0");
}

function clientKey(req, key) {
  const forwarded = String(req.headers["x-forwarded-for"] || "").split(",")[0].trim();
  const address = forwarded || (req.socket && req.socket.remoteAddress) || "unknown";
  return crypto.createHmac("sha256", key).update(address).digest("hex").slice(0, 32);
}

function attemptState(id, now) {
  let state = attempts.get(id);
  if (!state || state.resetAt <= now) state = { count: 0, resetAt: now + FAILURE_WINDOW_MS, blockedUntil: 0 };
  return state;
}

function passwordMatches(candidate, encoded) {
  const parts = encoded.split(":");
  if (parts.length !== 2 || !/^[a-f0-9]{32}$/i.test(parts[0]) || !/^[a-f0-9]{128}$/i.test(parts[1])) return false;
  try {
    const salt = Buffer.from(parts[0], "hex");
    const expected = Buffer.from(parts[1], "hex");
    const actual = crypto.scryptSync(candidate, salt, expected.length, { N: 32768, r: 8, p: 1, maxmem: 64 * 1024 * 1024 });
    return crypto.timingSafeEqual(actual, expected);
  } catch (_) { return false; }
}

module.exports = function handler(req, res) {
  const { passwordHash, signingKey, ready } = config();
  const action = String((req.query && req.query.action) || "status").toLowerCase();

  if (req.method === "GET" && action === "status") {
    return send(res, 200, { configured: ready, authenticated: ready && validSession(req, signingKey) }, { Vary: "Cookie" });
  }
  if (req.method !== "POST") return send(res, 405, { error: "method_not_allowed" }, { Allow: "GET, POST" });
  if (!sameOrigin(req)) return send(res, 403, { error: "origin_rejected" });

  let body = req.body;
  try { if (typeof body === "string") body = JSON.parse(body || "{}"); }
  catch (_) { return send(res, 400, { error: "invalid_request" }); }
  if (!body || typeof body !== "object" || Array.isArray(body)) return send(res, 400, { error: "invalid_request" });
  const postAction = String(body.action || "").toLowerCase();

  if (postAction === "logout") {
    clearSession(res);
    return send(res, 200, { ok: true });
  }
  if (postAction !== "login") return send(res, 400, { error: "invalid_request" });
  if (!ready) return send(res, 503, { error: "admin_not_configured" });

  const key = clientKey(req, signingKey);
  const now = Date.now();
  const state = attemptState(key, now);
  if (state.blockedUntil > now) {
    return send(res, 429, { error: "try_later" }, { "Retry-After": String(Math.ceil((state.blockedUntil - now) / 1000)) });
  }
  const candidate = typeof body.password === "string" ? body.password : "";
  if (candidate.length < 1 || candidate.length > 512 || !passwordMatches(candidate, passwordHash)) {
    state.count += 1;
    if (state.count >= 5) state.blockedUntil = now + LOCK_MS;
    attempts.set(key, state);
    if (attempts.size > 1000) {
      for (const [id, item] of attempts) if (item.resetAt <= now || item.blockedUntil <= now) attempts.delete(id);
      if (attempts.size > 1000) attempts.clear();
    }
    const locked = state.blockedUntil > now;
    return send(res, locked ? 429 : 401, { error: locked ? "try_later" : "invalid_credentials" }, locked ? { "Retry-After": String(Math.ceil(LOCK_MS / 1000)) } : undefined);
  }

  attempts.delete(key);
  setSession(res, signingKey);
  return send(res, 200, { ok: true });
};
