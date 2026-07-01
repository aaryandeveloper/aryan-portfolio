import { defineConfig } from 'vite';
import { compression } from 'vite-plugin-compression2';

const repoName = process.env.GITHUB_REPOSITORY?.split('/')[1] || '';
const base = process.env.VITE_BASE_PATH || (repoName ? `/${repoName}/` : './');

export default defineConfig({
  base,
  plugins: [
    compression({
      algorithms: ['gzip', 'brotliCompress'],
      exclude: [/\.(br)$/, /\.(gz)$/],
    }),
  ],
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    cssMinify: true,
    minify: 'esbuild',
    rollupOptions: {
      output: {
        manualChunks: undefined,
      },
    },
  },
  server: {
    port: 5173,
    open: true,
  },
});
