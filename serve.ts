// Tiny static server for local play-testing: node serve.ts [--port 8080]
// Serves game/ only, refuses paths that climb out of it.
import { createReadStream, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, normalize, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const gameRoot = resolve(fileURLToPath(new URL("./game", import.meta.url)));
const flagAt = process.argv.indexOf("--port");
const port = flagAt >= 0 ? Number(process.argv[flagAt + 1]) || 8080 : 8080;

const TYPES: Record<string, string> = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".svg": "image/svg+xml",
};

createServer((req, res) => {
  const url = new URL(req.url ?? "/", "http://localhost");
  const rel = normalize(decodeURIComponent(url.pathname)).replace(/^(\.\.[/\\])+/, "");
  const file = join(gameRoot, rel === "/" || rel === "." ? "index.html" : rel);
  if (!file.startsWith(gameRoot + sep) && file !== join(gameRoot, "index.html")) {
    res.writeHead(403).end("outside game/");
    return;
  }
  try {
    const info = statSync(file);
    if (!info.isFile()) throw new Error("not a file");
    res.writeHead(200, { "content-type": TYPES[extname(file)] ?? "application/octet-stream" });
    createReadStream(file).pipe(res);
  } catch {
    res.writeHead(404).end("not found");
  }
}).listen(port, () => console.log(`The Twin Conservatory at http://localhost:${port}/`));
