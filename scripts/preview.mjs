/** Local-only preview with a fake form endpoint. No real lead is ever sent.
 * Run: npm run serve, then open http://127.0.0.1:8000
 * The form posts to a local mock; add ?qa=error or ?qa=timeout to test failures.
 */
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { resolve, extname, dirname } from "node:path";
import { fileURLToPath } from "node:url";
const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const types = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript", ".svg": "image/svg+xml", ".json": "application/json", ".png": "image/png", ".webp": "image/webp", ".txt": "text/plain", ".xml": "application/xml" };
const stats = { requests: 0, payloads: [] };
createServer(async (req, res) => {
  const url = new URL(req.url, "http://127.0.0.1");
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("Content-Security-Policy", "connect-src 'self'; form-action 'none'; object-src 'none'");
  if (url.pathname === "/__qa/stats") { res.setHeader("Content-Type", "application/json"); return res.end(JSON.stringify(stats)); }
  if (req.method === "POST" && url.pathname === "/__qa/submit") {
    let body = ""; for await (const c of req) body += c;
    stats.requests++;
    const fields = Object.fromEntries([...body.matchAll(/name="([^"]+)"\r?\n\r?\n([\s\S]*?)\r?\n--/g)].map((m) => [m[1], m[2]]));
    stats.payloads.push({ fields });
    res.setHeader("Content-Type", "application/json");
    const mode = url.searchParams.get("mode");
    if (mode === "timeout") return setTimeout(() => res.end('{"ok":true}'), 22000);
    if (mode === "error") { res.statusCode = 422; return res.end('{"errors":[{"message":"Local test: the form service said no."}]}'); }
    return res.end('{"ok":true}');
  }
  if (req.method !== "GET" && req.method !== "HEAD") { res.statusCode = 405; return res.end(); }
  try {
    let path = resolve(root, "." + decodeURIComponent(url.pathname));
    if (!path.startsWith(root)) throw Error("path");
    if ((await stat(path)).isDirectory()) path = resolve(path, "index.html");
    let content = await readFile(path);
    if (extname(path) === ".js" && path.endsWith("/js/config.js")) {
      const qa = ["error", "timeout"].includes(url.searchParams.get("qa")) ? url.searchParams.get("qa") : "success";
      content = content.toString() + `\nwindow.SM_CONFIG.formEndpoint = location.origin + "/__qa/submit?mode=" + (new URLSearchParams(location.search).get("qa") || "${qa}");\n`;
    }
    res.setHeader("Content-Type", types[extname(path)] || "application/octet-stream");
    res.end(req.method === "HEAD" ? "" : content);
  } catch { res.statusCode = 404; res.end("Not found"); }
}).listen(8000, "127.0.0.1", () => console.log("Local preview: http://127.0.0.1:8000 (local mock only)"));
