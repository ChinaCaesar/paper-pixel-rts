// Tiny static server for the built showcase: node tools/serve.mjs [port]  (this machine only)
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, normalize, sep } from "node:path";
import { fileURLToPath } from "node:url";
const root = join(fileURLToPath(new URL("..", import.meta.url)), "dist"), port = Number(process.argv[2]) || 5180;
const type = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".png": "image/png", ".json": "application/json" };
createServer(async (q, r) => {
  const p = normalize(join(root, decodeURIComponent(new URL(q.url, "http://x").pathname).replace(/\/$/, "/index.html")));
  if (!p.startsWith(root + sep)) return r.writeHead(403).end();
  try { const b = await readFile(p); r.writeHead(200, { "content-type": type[extname(p)] ?? "application/octet-stream", "cache-control": "no-store" }).end(b); }
  catch { r.writeHead(404).end("not found"); }
}).listen(port, "127.0.0.1", () => console.log(`http://127.0.0.1:${port}/`));
