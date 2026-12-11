// Builds the shared 3D scene engine for the WordPress plugin:
// bun run wp:scene → wordpress/plugins/tsi-studio-core/assets/scene/
// scene.js is a small loader; Three.js and each scene are separate chunks loaded on demand.
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";

const here = (path: string) => fileURLToPath(new URL(path, import.meta.url));

export default defineConfig({
  root: here("."),
  base: "./", // chunks resolve relative to scene.js, wherever WordPress serves it
  build: {
    outDir: here("../plugins/tsi-studio-core/assets/scene"),
    emptyOutDir: true,
    modulePreload: false,
    target: "es2020",
    rollupOptions: {
      input: here("main.ts"),
      output: {
        format: "es",
        entryFileNames: "scene.js",
        chunkFileNames: "chunks/[name]-[hash].js",
      },
    },
  },
});
