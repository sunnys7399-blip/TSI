// Builds the React Living Blueprint as a standalone ES module for the WordPress plugin:
// bun run wp:blueprint → wordpress/plugins/tsi-studio-core/assets/blueprint/
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

const here = (path: string) => fileURLToPath(new URL(path, import.meta.url));

export default defineConfig({
  root: here("."),
  base: "./", // chunks and images resolve relative to blueprint.js, wherever WordPress serves it
  plugins: [react(), tailwindcss()],
  resolve: { alias: { "@": here("../../src") } },
  build: {
    outDir: here("../plugins/tsi-studio-core/assets/blueprint"),
    emptyOutDir: true,
    modulePreload: false,
    rollupOptions: {
      input: here("main.tsx"),
      output: {
        format: "es",
        entryFileNames: "blueprint.js",
        chunkFileNames: "chunks/[name]-[hash].js",
        assetFileNames: "assets/[name]-[hash][extname]",
      },
    },
  },
});
