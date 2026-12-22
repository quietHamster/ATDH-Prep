// Builds generated items off the UI thread: loads the CAD engine (WASM) once, then turns
// item ids into finished items (figures as SVG strings) and posts them back one by one.
// Subtests drawn without the engine (Spatial, Angles, Paper Folding, Cube Counting) do not
// wait for it to load.
import wasmUrl from 'replicad-opencascadejs/wasm?url';
import { initEngine } from '../geometry/engine';
import { idNeedsEngine, resolveItem } from '../core/pat/registry';

export type WorkerRequest = { type: 'build'; reqId: number; ids: string[] };
export type WorkerReply =
  | { type: 'ready'; engineMs: number }
  | { type: 'item'; reqId: number; index: number; item: ReturnType<typeof resolveItem>; ms: number }
  | { type: 'error'; reqId: number; index: number; message: string };

const post = (m: WorkerReply) => (self as unknown as Worker).postMessage(m);
const engine = initEngine(wasmUrl).then((ms) => { post({ type: 'ready', engineMs: ms }); return ms; });

self.onmessage = async (e: MessageEvent<WorkerRequest>) => {
  const { reqId, ids } = e.data;
  for (let index = 0; index < ids.length; index++) {
    if (idNeedsEngine(ids[index])) {
      try { await engine; } catch (err) {
        post({ type: 'error', reqId, index, message: `Drawing engine failed to start: ${String(err)}` });
        continue;
      }
    }
    const t0 = performance.now();
    try { post({ type: 'item', reqId, index, item: resolveItem(ids[index]), ms: performance.now() - t0 }); }
    catch (err) { post({ type: 'error', reqId, index, message: String((err as Error).message ?? err) }); }
  }
};
