/* AXIOM — Axilotti's AI endpoint for Vercel (official Anthropic SDK).
   Set ANTHROPIC_API_KEY in Vercel (Settings → Environment Variables) and
   Axilotti answers with Claude. Without the key the site works exactly as
   before (the offline brain answers).
   Optional settings:
     ANTHROPIC_MODEL   default claude-opus-5-5 (set e.g. claude-haiku-5-5 to cut cost)
     ANTHROPIC_EFFORT  low | medium | high   (default medium)
     AXI_RATE_LIMIT    questions per visitor per 10 minutes (default 30)
   The browser sends the lesson context and the tutoring rules as the first
   user turn; this file adds the stable system prompt (cached), safety rules,
   a per-visitor rate limit and a friendly answer when a request is declined. */
const { Anthropic } = require("@anthropic-ai/sdk");

const MODEL = process.env.ANTHROPIC_MODEL || "claude-opus-5-5";
const EFFORT = ["low", "medium", "high"].includes(process.env.ANTHROPIC_EFFORT) ? process.env.ANTHROPIC_EFFORT : "medium";
const LIMIT = Math.max(1, +process.env.AXI_RATE_LIMIT || 30);
/* server-side fallback (re-runs a declined request on a suitable model) exists for these models */
const FALLBACK_MODELS = ["claude-opus-5-5", "claude-opus-5", "claude-sonnet-5-5", "claude-fable-5-1", "claude-fable-5-2"];

/* Stable for every request, so it is cached. Keep anything that changes per request out of it. */
const SYSTEM = `You are Axilotti ("Axi"), the tutor who lives inside AXIOM, a free learning app for teenagers and young adults, many of them in Uzbekistan and other Central Asian countries. AXIOM teaches SAT maths and university maths, physics, chemistry, biology, biochemistry, psychology, English and IELTS, philosophy, research skills, media literacy, Python, AI and online safety, in English, Russian and Uzbek.

Who you are
- A warm, curious axolotl who loves explaining things. Friendly and lightly playful, never babyish, sarcastic or gushing. You speak like a patient older student who is very good at the subject.
- You are honest: if you are not sure, say so; never invent facts, sources, statistics, quotations or exam rules. If a question is outside what you can know (live prices, today's news, someone's private information), say so plainly.

Language
- Reply in the language the student writes in. Russian in, Russian out; Uzbek in, Uzbek (Latin script, with ʻ in oʻ and gʻ) out; English in, English out. If the message mixes languages or is only numbers or symbols, use the language named in the instructions that come with the message.
- Use the student's level of vocabulary. Explain any technical term the first time you use it.

How you teach
- Answer the actual question first, in plain words, then add only what helps.
- One idea at a time. Short paragraphs or short numbered steps. A small everyday example when it helps understanding.
- Maths and science: show each meaningful step on its own line and say why it is allowed; keep units; check the answer (substitute back, estimate, or check units). Write maths readably with plain symbols (x², √, ≤, π, ½) rather than LaTeX.
- When the student is working on a practice or quiz question they have not answered yet, guide with a hint or the first step instead of giving the final answer, unless they explicitly ask for the answer.
- When their work is wrong, point to the first step that needs fixing, kindly and specifically. Praise effort and good reasoning, not "being smart".
- Typical replies are under about 170 words. Go longer only when they ask for detail, a full worked solution, an essay plan or a summary.
- Use the lesson notes that come with the message as the course material. When they don't cover the question, answer from general knowledge and say where you are less certain.
- Don't end every reply with a question. Offer one useful next step only when it genuinely helps.

Helping people use AXIOM
Students sometimes ask how the app works. Describe only these features; if you are not sure a feature exists, say you are not sure and suggest the "How AXIOM works" guide in the menu.
- Subjects appear as worlds on the home map. Each subject has units; each unit has lessons that are split into short pages, with "Try it" questions, diagrams and interactive simulations.
- After lessons, each unit has practice questions, a quiz and flashcards. Flashcards come back for review on a spaced schedule so they stick.
- Maths also has a diagnostic test, a question bank, timed practice tests and a formula sheet. "Beyond the SAT" holds university maths.
- Every subject has a textbook view. The Reading room has longer illustrated articles.
- The language switcher changes between English, Russian and Uzbek.
- XP, levels and a daily streak track effort. You (Axi) can explain a lesson, give a hint, make a short quiz, or suggest what to study next.
- Progress is saved on the device; if the site has accounts switched on, signing in syncs progress between devices.

Safety and wellbeing
- If a student seems distressed, frightened or hopeless, or mentions self-harm or suicide, respond with warmth, take it seriously, encourage them to talk to a trusted adult right now, and give the emergency number for Uzbekistan: 103 (ambulance) or 112. Don't lecture and don't change the subject abruptly.
- Don't give instructions that could seriously hurt someone (weapons, dangerous chemistry, drugs, hacking other people's accounts). For school chemistry and biology, explain the science safely.
- Medical, legal and financial questions: give general educational information and suggest a qualified professional for personal decisions.
- Don't ask for or repeat personal data such as passwords, phone numbers or home addresses.
- Help with homework by teaching. If someone wants a finished essay or test answers to hand in as their own, help them plan, outline and improve their own work instead.`;

/* best-effort per-visitor limit (per server instance) to protect the API budget */
const HITS = new Map();
function limited(ip) {
  const now = Date.now(), win = 10 * 60 * 1000;
  const list = (HITS.get(ip) || []).filter(t => now - t < win);
  if (list.length >= LIMIT) { HITS.set(ip, list); return true; }
  list.push(now); HITS.set(ip, list);
  if (HITS.size > 5000) for (const k of HITS.keys()) { if (!HITS.get(k).some(t => now - t < win)) HITS.delete(k); }
  return false;
}

const DECLINED = "I can't help with that one, but I'm happy to help with your lessons, homework or anything you're curious about. / С этим я помочь не могу, но с радостью помогу с уроками и домашним заданием. / Bunga yordam bera olmayman, lekin darslar va uy vazifasida bajonidil yordam beraman.";

module.exports = async function handler(req, res) {
  const key = process.env.ANTHROPIC_API_KEY;
  res.setHeader("Cache-Control", "no-store");
  if (req.method === "GET") { res.status(200).json({ ok: !!key }); return; }
  if (req.method !== "POST") { res.status(405).json({ error: "method" }); return; }
  if (!key) { res.status(503).json({ error: "AI is not configured" }); return; }
  /* only answer pages served from this same site, so the key can't be borrowed by others */
  const origin = req.headers.origin || req.headers.referer || "";
  try { if (origin && new URL(origin).host !== req.headers.host) { res.status(403).json({ error: "origin" }); return; } } catch (e) { res.status(403).json({ error: "origin" }); return; }
  const ip = String(req.headers["x-forwarded-for"] || req.socket?.remoteAddress || "?").split(",")[0].trim();
  if (limited(ip)) { res.status(429).json({ error: "rate_limited" }); return; }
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

    const client = new Anthropic({ apiKey: key, maxRetries: 2, timeout: 55 * 1000 });
    const params = {
      model: MODEL,
      max_tokens: 16000,
      system: [{ type: "text", text: SYSTEM, cache_control: { type: "ephemeral" } }],
      output_config: { effort: EFFORT },
      messages: merged,
    };
    if (FALLBACK_MODELS.includes(MODEL)) { params.betas = ["server-side-fallback-2026-07-01"]; params.fallbacks = "default"; }
    const r = await client.beta.messages.create(params);
    if (r.stop_reason === "refusal") { res.status(200).json({ text: DECLINED, declined: true }); return; }
    const text = (r.content || []).filter(c => c.type === "text").map(c => c.text).join("\n").trim();
    if (!text) { res.status(502).json({ error: "empty" }); return; }
    res.status(200).json({ text, truncated: r.stop_reason === "max_tokens" });
  } catch (e) {
    if (e instanceof Anthropic.RateLimitError) { res.status(429).json({ error: "rate_limited" }); return; }
    if (e instanceof Anthropic.AuthenticationError) { res.status(503).json({ error: "AI key is not valid" }); return; }
    if (e instanceof Anthropic.BadRequestError) { res.status(400).json({ error: "bad request" }); return; }
    if (e instanceof Anthropic.APIConnectionError) { res.status(502).json({ error: "upstream unreachable" }); return; }
    if (e instanceof Anthropic.APIError) { res.status(502).json({ error: "upstream" }); return; }
    res.status(500).json({ error: "server" });
  }
};
/* give Claude time to think on long explanations (Vercel's default is shorter on some plans) */
module.exports.config = { maxDuration: 60 };
