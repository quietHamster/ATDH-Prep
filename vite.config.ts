import { defineConfig } from 'vitest/config';

// The page lives in ui/; core/ and render/ are imported from there.
export default defineConfig({
  root: 'ui',
  clearScreen: false,
  server: { port: 5173, strictPort: true },
  // Only the app page ships; ui/gallery.html (engine samples) is dev-only for now.
  build: { outDir: '../dist', emptyOutDir: true, target: 'es2022', rollupOptions: { input: 'ui/index.html' } },
  test: { root: '.', include: ['tests/**/*.test.ts'], environment: 'node', globals: true },
});
