/*
 * ASHA Saathi — optional AI understanding.
 *
 * Only used when OPENAI_API_KEY is set. Sends one transcribed sentence plus the
 * visit's checklist and asks for a strict JSON list of items it can fill.
 * If the key is missing, or the service fails or is slow, the app falls back
 * to the built-in rules, so the visit never stops.
 */
"use strict";

const KEY = process.env.OPENAI_API_KEY || "";
const MODEL = process.env.OPENAI_MODEL || "gpt-4o-mini";
const BASE = process.env.OPENAI_BASE_URL || "https://api.openai.com/v1";

function config() {
  return { ai: !!KEY, provider: KEY ? "OpenAI " + MODEL : "", rules: true };
}

function prompt(body) {
  const list = body.items.map((i) => `- ${i.id}: ${i.label} (ASHA asks: ${i.ask})`).join("\n");
  return [
    { role: "system", content:
      "You help an ASHA health worker in India fill a home-visit form from what the family says. " +
      "Speech may be Hindi (Devanagari), Hinglish or English. Only use facts actually said. " +
      "Reply with JSON only: {\"found\":[{\"id\":\"<item id>\",\"value\":\"<short English value>\",\"check\":<true if unsure or a risky practice>,\"tone\":\"ok|warn|alert\"}]}. " +
      "Use tone alert for danger signs, warn for things to correct. If nothing matches, reply {\"found\":[]}." },
    { role: "user", content: `Visit: ${String(body.visit || "").slice(0, 80)}\nChecklist:\n${list}\n\nHeard: "${String(body.text).slice(0, 500)}"` }
  ];
}

async function extract(body) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 8000);
  try {
    const r = await fetch(`${BASE}/chat/completions`, {
      method: "POST",
      signal: ctrl.signal,
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${KEY}` },
      body: JSON.stringify({ model: MODEL, temperature: 0, response_format: { type: "json_object" }, messages: prompt(body) })
    });
    if (!r.ok) throw new Error("AI service answered " + r.status);
    const j = await r.json();
    const parsed = JSON.parse(j.choices[0].message.content || "{}");
    const ids = new Set(body.items.map((i) => i.id));
    return (parsed.found || [])
      .filter((f) => f && ids.has(f.id) && typeof f.value === "string")
      .map((f) => ({ id: f.id, value: f.value.slice(0, 80), check: !!f.check, tone: ["ok", "warn", "alert"].includes(f.tone) ? f.tone : "ok", quote: body.text }));
  } finally {
    clearTimeout(timer);
  }
}

module.exports = { config, extract };
