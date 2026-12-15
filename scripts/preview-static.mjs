// Serves the static build in dist/ the way Hostinger / Namecheap (Apache) will:
//   /about  -> 301 to /about/  -> dist/about/index.html
//   unknown -> dist/index.html with status 404 (the app shows its "Page not found" screen)
// Run `npm run build` first, then `npm run preview`.
import { createReadStream, existsSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { connect } from "node:net";
import { extname, join, normalize, resolve } from "node:path";

const root = resolve("dist");
const preferredPort = Number(process.env.PORT) || 4173;

if (!existsSync(join(root, "index.html"))) {
  console.error("dist/ not found. Run `npm run build` first.");
  process.exit(1);
}

const types = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".txt": "text/plain; charset=utf-8",
  ".woff2": "font/woff2",
};

function send(res, file, status = 200) {
  // Hashed files in /assets/ never change, so the browser may keep them (as .htaccess does).
  const cache = file.includes(`${join(root, "assets")}`)
    ? "public, max-age=31536000, immutable"
    : "no-cache";
  res.writeHead(status, {
    "content-type": types[extname(file)] ?? "application/octet-stream",
    "cache-control": cache,
  });
  createReadStream(file).pipe(res);
}

// Is anything already answering on this port? Checks IPv4 and IPv6, because browsers open
// "localhost" as ::1 first: a leftover server there makes the page hang instead of loading.
function portBusy(port) {
  const probe = (host) =>
    new Promise((done) => {
      const socket = connect({ host, port });
      socket.setTimeout(300);
      socket.once("connect", () => (socket.destroy(), done(true)));
      socket.once("timeout", () => (socket.destroy(), done(false)));
      socket.once("error", () => done(false));
    });
  return Promise.all([probe("127.0.0.1"), probe("::1")]).then(([v4, v6]) => v4 || v6);
}

let port = preferredPort;
while (await portBusy(port)) port += 1;
if (port !== preferredPort) {
  console.warn(
    `Port ${preferredPort} is already used by another program (often an old preview left running).`,
  );
}

const server = createServer((req, res) => {
  const url = new URL(req.url ?? "/", "http://localhost");
  let pathname;
  try {
    pathname = decodeURIComponent(url.pathname);
  } catch {
    res.writeHead(400).end("Bad request");
    return;
  }

  // Same as the RedirectMatch in .htaccess: the donation page moved from /give to /donate.
  if (pathname === "/give" || pathname === "/give/") {
    res.writeHead(301, { location: "/donate/" }).end();
    return;
  }

  const file = normalize(join(root, pathname));
  // Like Apache: hidden files such as .htaccess are never served.
  if (!file.startsWith(root) || pathname.split("/").some((part) => part.startsWith("."))) {
    res.writeHead(403).end("Forbidden");
    return;
  }

  if (existsSync(file) && statSync(file).isDirectory()) {
    if (!pathname.endsWith("/")) {
      res.writeHead(301, { location: `${pathname}/${url.search}` }).end();
      return;
    }
    const index = join(file, "index.html");
    if (existsSync(index)) return send(res, index);
  } else if (existsSync(file)) {
    return send(res, file);
  }

  send(res, join(root, "index.html"), 404);
});

server.listen(port, () => {
  console.log(`Static preview of dist/ running at http://localhost:${port}/`);
});
