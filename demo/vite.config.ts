import { resolve } from "node:path";
import { defineConfig } from "vite";

// assets/ is served as the web root: /stacks/*.png, /source/tiles/*.png

export default defineConfig({
  base: "./", // works from any sub-path, e.g. GitHub Pages
  publicDir: "assets",
  server: { port: 5180 },
  build: {
    outDir: "dist",
    assetsInlineLimit: 0,
    chunkSizeWarningLimit: 1200,
    rollupOptions: { input: resolve(__dirname, "index.html") },
  },
});
