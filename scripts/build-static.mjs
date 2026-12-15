// Builds a plain static site into dist/ for shared hosting (Hostinger, Namecheap, cPanel).
// Upload the CONTENTS of dist/ to public_html.
import { execSync } from "node:child_process";
import { cpSync, existsSync, rmSync, writeFileSync } from "node:fs";

rmSync("dist", { recursive: true, force: true });

execSync("vite build", { stdio: "inherit" });

if (!existsSync("dist/client/index.html")) {
  throw new Error("Static build failed: dist/client/index.html was not produced.");
}

// Keep only the browser files; the server bundle is only used while pre-rendering.
cpSync("dist/client", "dist-static", { recursive: true });
rmSync("dist", { recursive: true, force: true });
cpSync("dist-static", "dist", { recursive: true });
rmSync("dist-static", { recursive: true, force: true });

// Apache / LiteSpeed (Hostinger, Namecheap) settings.
writeFileSync(
  "dist/.htaccess",
  `Options -MultiViews
DirectoryIndex index.html

# The donation page moved from /give to /donate; keep old links working.
RedirectMatch 301 ^/give/?$ /donate/

# Unknown URLs load the app, which shows its own "Page not found" screen.
ErrorDocument 404 /index.html

<IfModule mod_expires.c>
  ExpiresActive On
  ExpiresByType text/html "access plus 0 seconds"
  ExpiresByType text/css "access plus 1 year"
  ExpiresByType application/javascript "access plus 1 year"
  ExpiresByType image/webp "access plus 1 year"
</IfModule>
`,
);

console.log("\n✔ Static site ready in dist/ — upload everything inside it to public_html.");
