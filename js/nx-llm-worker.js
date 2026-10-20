/* AXIOM NEXUS — runs Axilotti's on-device language model in a background thread,
   so the page stays smooth while it thinks (see nx-neural.js). */
import { WebWorkerMLCEngineHandler } from "https://cdn.jsdelivr.net/npm/@mlc-ai/web-llm@0.2.85/lib/index.js";
const handler = new WebWorkerMLCEngineHandler();
self.onmessage = (msg) => { handler.onmessage(msg); };
