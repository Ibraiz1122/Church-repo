import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import tsConfigPaths from "vite-tsconfig-paths";

// Every page is pre-rendered to plain HTML at build time, so the output in dist/ can be
// uploaded to ordinary shared hosting (Hostinger, Namecheap, cPanel) with no Node server.
export default defineConfig({
  plugins: [
    tailwindcss(),
    tsConfigPaths({ projects: ["./tsconfig.json"] }),
    tanstackStart({
      // Server entry used while pre-rendering: src/server.ts (wraps SSR errors).
      server: { entry: "server" },
      prerender: { enabled: true, crawlLinks: true, autoSubfolderIndex: true },
    }),
    viteReact(),
  ],
  css: { transformer: "lightningcss" },
  resolve: {
    alias: { "@": `${process.cwd()}/src` },
    dedupe: [
      "react",
      "react-dom",
      "react/jsx-runtime",
      "react/jsx-dev-runtime",
      "@tanstack/react-query",
      "@tanstack/query-core",
    ],
  },
});
