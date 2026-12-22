// Node-only helper (tests and scripts): load the engine from node_modules.
import { createRequire } from 'node:module';
import { initEngine } from './engine';

export function initEngineNode(): Promise<number> {
  const require = createRequire(import.meta.url);
  return initEngine(require.resolve('replicad-opencascadejs/wasm'));
}
