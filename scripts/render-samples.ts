// Writes sample renders of the shared engine + official style to out/samples/.
//   npx vite-node scripts/render-samples.ts
import fs from 'node:fs';
import path from 'node:path';
import { initEngineNode } from '../geometry/node';
import { buildSampleSheet } from '../geometry/samples/sheet';

const out = path.resolve('out/samples');
fs.mkdirSync(out, { recursive: true });
const init = await initEngineNode();
const t0 = performance.now();
const { html, files, ms } = buildSampleSheet();
for (const [name, svg] of Object.entries(files)) fs.writeFileSync(path.join(out, name), svg);
fs.writeFileSync(path.join(out, 'index.html'), html);
console.log(JSON.stringify({ engineInitMs: Math.round(init), sheetMs: Math.round(performance.now() - t0), steps: ms }, null, 1));
