// Image snapshot gate: every sample figure is compared with the reviewed SVG in
// tests/__snapshots__/samples/. After a reviewed visual change: npx vitest run -u
import { beforeAll, expect, it } from 'vitest';
import { initEngineNode } from '../geometry/node';
import { buildSampleSheet } from '../geometry/samples/sheet';

let files: Record<string, string> = {};
beforeAll(async () => {
  await initEngineNode();
  files = buildSampleSheet().files;
}, 60_000);

it('sample figures match the reviewed snapshots', async () => {
  expect(Object.keys(files).length).toBeGreaterThan(15);
  for (const [name, svg] of Object.entries(files)) {
    await expect(svg).toMatchFileSnapshot(`./__snapshots__/samples/${name}`);
  }
});
