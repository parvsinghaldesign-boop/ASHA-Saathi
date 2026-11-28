/*
 * ASHA Saathi — web server.
 *
 * Serves the app from /public and two small API routes:
 *   GET  /api/health   → { ok: true }
 *   GET  /api/config   → { ai: boolean, provider }   (is an AI key configured?)
 *   POST /api/extract  → AI understanding of one spoken sentence (needs a key)
 *
 * No npm packages: only Node's standard library, so `docker compose up` cannot
 * fail on a dependency install. With no key, /api/extract answers 503
 * "key not set" and the app keeps using its built-in rules.
 */
"use strict";

const http = require("http");
const fs = require("fs");
const path = require("path");
const ai = require("./ai");

const PORT = Number(process.env.PORT) || 3000;
const PUBLIC = path.join(__dirname, "..", "public");

const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".webp": "image/webp",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".ttf": "font/ttf",
  ".txt": "text/plain; charset=utf-8",
  ".ico": "image/x-icon"
};

function send(res, status, body, type) {
  res.writeHead(status, {
    "Content-Type": type || "application/json; charset=utf-8",
    "Cache-Control": "no-cache",
    "X-Content-Type-Options": "nosniff"
  });
  res.end(typeof body === "string" || Buffer.isBuffer(body) ? body : JSON.stringify(body));
}

function readBody(req, limit) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on("data", (c) => {
      size += c.length;
      if (size > limit) { reject(new Error("too large")); req.destroy(); return; }
      chunks.push(c);
    });
    req.on("end", () => resolve(Buffer.concat(chunks).toString("utf8")));
    req.on("error", reject);
  });
}

function serveStatic(req, res) {
  let urlPath = decodeURIComponent(req.url.split("?")[0]);
  if (urlPath === "/") urlPath = "/index.html";
  const file = path.normalize(path.join(PUBLIC, urlPath));
  if (!file.startsWith(PUBLIC)) return send(res, 403, { error: "forbidden" });
  fs.readFile(file, (err, data) => {
    if (err) return send(res, 404, { error: "not found" });
    send(res, 200, data, TYPES[path.extname(file).toLowerCase()] || "application/octet-stream");
  });
}

const server = http.createServer(async (req, res) => {
  try {
    if (req.method === "GET" && req.url === "/api/health") return send(res, 200, { ok: true });
    if (req.method === "GET" && req.url === "/api/config") return send(res, 200, ai.config());
    if (req.method === "POST" && req.url === "/api/extract") {
      if (!ai.config().ai) return send(res, 503, { error: "key not set", found: [] });
      const body = JSON.parse(await readBody(req, 20000) || "{}");
      if (!body.text || !Array.isArray(body.items)) return send(res, 400, { error: "text and items are required" });
      const found = await ai.extract(body);
      return send(res, 200, { found });
    }
    if (req.method === "GET") return serveStatic(req, res);
    send(res, 405, { error: "method not allowed" });
  } catch (e) {
    console.error("[saathi]", e.message);
    send(res, 500, { error: "server error", found: [] });
  }
});

server.listen(PORT, () => {
  const c = ai.config();
  console.log(`ASHA Saathi is running on http://localhost:${PORT}`);
  console.log(c.ai ? `AI understanding: on (${c.provider})` : "AI understanding: key not set, using built-in rules (this is fine)");
});
