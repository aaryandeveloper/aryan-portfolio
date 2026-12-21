import { entries, portfolio } from "./scripts/projects.js";
import { defineConfig } from "vite";
import { compression } from "vite-plugin-compression2";

const base = process.env.VITE_BASE_PATH || "./";
export default defineConfig({
  base,
  plugins: [
    portfolio(),
    compression({
      algorithms: ["gzip", "brotliCompress"],
      exclude: [/\.(br)$/, /\.(gz)$/],
    }),
  ],
  build: {
    outDir: "dist",
    assetsDir: "assets",
    cssMinify: true,
    minify: "esbuild",
    rollupOptions: {
      input: entries(),
      output: {
        manualChunks: undefined,
      },
    },
  },
  server: {
    port: 5173,
    open: false,
  },
});
