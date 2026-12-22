import { defineConfig } from 'vitest/config';
// Dev scripts (sample sheets, timings) run through vitest so imports resolve like the tests.
//   npx vitest run -c vitest.dev.config.ts scripts/dev/<name>
export default defineConfig({
  test: { root: '.', include: ['scripts/dev/**/*.dev.ts'], environment: 'node', globals: true, testTimeout: 1_800_000 },
});
