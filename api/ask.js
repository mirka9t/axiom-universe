/* AXIOM — optional AI endpoint for Vercel.
   Set the environment variable ANTHROPIC_API_KEY in your Vercel project
   (Settings → Environment Variables) and Axilotti answers with Claude.
   Without the key the site works exactly as before (offline brain).
   Optional: ANTHROPIC_MODEL (default claude-haiku-5-5). */
module.exports = async function handler(req, res) {
  const key = process.env.ANTHROPIC_API_KEY;
  res.setHeader("Cache-Control", "no-store");
  if (req.method === "GET") { res.status(200).json({ ok: !!key }); return; }
  if (req.method !== "POST") { res.status(405).json({ error: "method" }); return; }
  if (!key) { res.status(503).json({ error: "AI is not configured" }); return; }
  /* only answer pages served from this same site, so the key can't be borrowed by others */
  const origin = req.headers.origin || req.headers.referer || "";
  try { if (origin && new URL(origin).host !== req.headers.host) { res.status(403).json({ error: "origin" }); return; } } catch (e) { res.status(403).json({ error: "origin" }); return; }
  try {
    let body = req.body;
    if (typeof body === "string") body = JSON.parse(body || "{}");
    let msgs = Array.isArray(body && body.messages) ? body.messages : [];
    /* keep it small and well-formed: user/assistant turns, starting and ending with the user */
    msgs = msgs.filter(m => m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string" && m.content.trim())
      .slice(-14).map(m => ({ role: m.role, content: m.content.slice(0, 12000) }));
    while (msgs.length && msgs[0].role !== "user") msgs.shift();
    if (!msgs.length || msgs[msgs.length - 1].role !== "user") { res.status(400).json({ error: "bad messages" }); return; }
    const merged = [];
    for (const m of msgs) { const last = merged[merged.length - 1]; if (last && last.role === m.role) last.content += "\n\n" + m.content; else merged.push({ ...m }); }
    const r = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: { "x-api-key": key, "anthropic-version": "2023-06-01", "content-type": "application/json" },
      body: JSON.stringify({ model: process.env.ANTHROPIC_MODEL || "claude-haiku-5-5", max_tokens: Math.min(4000, +(body.max_tokens) || 900), messages: merged })
    });
    const j = await r.json();
    if (!r.ok) { res.status(502).json({ error: (j && j.error && j.error.message) || "upstream" }); return; }
    const text = (j.content || []).filter(c => c.type === "text").map(c => c.text).join("\n").trim();
    res.status(200).json({ text });
  } catch (e) {
    res.status(500).json({ error: "server" });
  }
};
