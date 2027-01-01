import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(
  process.env.STATIC_ROOT || path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "dist")
);
const port = Number(process.env.PORT || 4173);

const types = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png"
};

function resolveFile(pathname) {
  let decoded;
  try {
    decoded = decodeURIComponent(pathname);
  } catch {
    return null;
  }
  if (decoded.includes("\0") || decoded.split("/").includes("..")) return null;
  const relative = decoded.replace(/^\/+/, "");
  const candidates = relative
    ? [path.join(root, relative), path.join(root, relative, "index.html")]
    : [path.join(root, "index.html")];
  for (const candidate of candidates) {
    if (!candidate.startsWith(root)) continue;
    try {
      if (fs.statSync(candidate).isFile()) return candidate;
    } catch {
      // Try the next static path.
    }
  }
  return null;
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url ?? "/", "http://localhost");
  if (url.pathname === "/healthz") {
    res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("ok\n");
    return;
  }
  let file = resolveFile(url.pathname);
  let status = 200;
  if (!file) {
    status = 404;
    file = path.join(root, "404.html");
    if (!fs.existsSync(file)) {
      res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("Not found\n");
      return;
    }
  }
  const extension = path.extname(file);
  const isPlugin = file.includes(`${path.sep}plugins${path.sep}`);
  const isHtml = extension === ".html";
  const headers = {
    "Content-Type": types[extension] ?? "application/octet-stream",
    "Cache-Control": url.pathname.startsWith("/assets/")
      ? "public, max-age=31536000, immutable"
      : "no-cache",
    "X-Content-Type-Options": "nosniff",
    "Referrer-Policy": "no-referrer",
    "Permissions-Policy": "camera=(), microphone=(), geolocation=()"
  };
  if (isHtml) {
    if (isPlugin) {
      const html = fs.readFileSync(file, "utf8");
      const csp = html.match(
        /http-equiv="Content-Security-Policy" content="([^"]+)"/i
      )?.[1];
      if (csp) headers["Content-Security-Policy"] = csp;
    } else {
      headers["Content-Security-Policy"] =
        "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; media-src 'self' blob:; connect-src 'none'; frame-src 'self'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'; form-action 'none'";
      headers["Permissions-Policy"] = "camera=(self), microphone=(self), geolocation=()";
    }
    headers["X-Frame-Options"] = isPlugin ? "SAMEORIGIN" : "DENY";
  }
  res.writeHead(status, headers);
  fs.createReadStream(file).pipe(res);
});

server.listen(port, "127.0.0.1", () => {
  console.log(`Static OmniTools available at http://127.0.0.1:${port}`);
});
