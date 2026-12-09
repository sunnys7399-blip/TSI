// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// Never set ssr.external or resolve.external: the Worker has no runtime module resolution, so
// the build fails. Never add compression (compressPublicAssets, vite-plugin-compression):
// hosting already compresses at the edge.
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";
import { services } from "./src/content/services";
import { projects } from "./src/content/projects";
import { articles } from "./src/content/journal";

// GITHUB_PAGES=true builds the static preview served from https://<owner>.github.io/TSI/.
// Every route is prerendered to HTML, so no server is needed.
const githubPages = process.env["GITHUB_PAGES"] === "true";
const base = "/TSI/";

const staticPages = [
  "/",
  "/studio",
  "/services",
  "/projects",
  "/process",
  "/journal",
  "/contact",
  "/guide",
  "/privacy",
  "/terms",
  ...services.map((s) => `/services/${s.slug}`),
  ...projects.map((p) => `/projects/${p.slug}`),
  ...articles.map((a) => `/journal/${a.slug}`),
].map((path) => ({ path }));

export default defineConfig({
  ...(githubPages ? { nitro: false as const, vite: { base } } : {}),
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
    ...(githubPages
      ? {
          prerender: { enabled: true, crawlLinks: true, failOnError: true },
          pages: staticPages,
          // Client-rendered shell used as 404.html for any path that was not prerendered.
          spa: { enabled: true, prerender: { outputPath: "/_shell.html" } },
        }
      : {}),
  },
});
