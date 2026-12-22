// Where the UI gets Phase 4 items: a Web Worker (keeps the page responsive while the CAD
// engine draws), with an in-memory cache so revisiting a set is instant. If workers are
// not available, items are built on the page itself.
import type { Item } from '../core/items';
import type { WorkerReply, WorkerRequest } from './item-worker';

type OnItem = (index: number, item: Item | null, error?: string) => void;

const cache = new Map<string, Item>();
let worker: Worker | null = null;
let nextReq = 1;
const pending = new Map<number, { ids: string[]; onItem: OnItem; left: number; done: () => void }>();
export const engineStats = { engineMs: null as number | null, itemMs: [] as number[] };

function getWorker(): Worker | null {
  if (worker) return worker;
  try {
    worker = new Worker(new URL('./item-worker.ts', import.meta.url), { type: 'module' });
  } catch { return null; }
  worker.onmessage = (e: MessageEvent<WorkerReply>) => {
    const m = e.data;
    if (m.type === 'ready') { engineStats.engineMs = m.engineMs; return; }
    const p = pending.get(m.reqId);
    if (!p) return;
    if (m.type === 'item') { cache.set(p.ids[m.index], m.item); engineStats.itemMs.push(m.ms); p.onItem(m.index, m.item); }
    else p.onItem(m.index, null, m.message);
    if (--p.left === 0) { pending.delete(m.reqId); p.done(); }
  };
  worker.onerror = (e) => {
    for (const [id, p] of pending) { p.ids.forEach((_, i) => p.onItem(i, null, `Worker error: ${e.message}`)); pending.delete(id); p.done(); }
  };
  return worker;
}

/** Start the engine early (call at app start) so the first set appears sooner. */
export function warmUp(): void { getWorker(); }

/** Build items for ids, calling onItem as each one is ready. Resolves when all are done. */
export function buildItems(ids: string[], onItem: OnItem): Promise<void> {
  const missing: number[] = [];
  ids.forEach((id, i) => { const c = cache.get(id); if (c) onItem(i, c); else missing.push(i); });
  if (!missing.length) return Promise.resolve();
  return new Promise((resolve) => {
    const w = getWorker();
    const sub = missing.map((i) => ids[i]);
    if (!w) {
      // Fallback: build on the page.
      import('./item-inline').then(async ({ buildInline }) => {
        await buildInline(sub, (k, item, err) => { if (item) cache.set(sub[k], item); onItem(missing[k], item, err); });
        resolve();
      });
      return;
    }
    const reqId = nextReq++;
    pending.set(reqId, { ids: sub, onItem: (k, item, err) => onItem(missing[k], item, err), left: sub.length, done: resolve });
    w.postMessage({ type: 'build', reqId, ids: sub } satisfies WorkerRequest);
  });
}
