// Fallback when Web Workers are unavailable: build items on the page, yielding between items.
import wasmUrl from 'replicad-opencascadejs/wasm?url';
import type { Item } from '../core/items';
import { initEngine } from '../geometry/engine';
import { idNeedsEngine, resolveItem } from '../core/pat/registry';

export async function buildInline(ids: string[], onItem: (i: number, item: Item | null, err?: string) => void) {
  if (ids.some(idNeedsEngine)) {
    try { await initEngine(wasmUrl); } catch (e) { ids.forEach((_, i) => onItem(i, null, String(e))); return; }
  }
  for (let i = 0; i < ids.length; i++) {
    await new Promise((r) => setTimeout(r, 0));
    try { onItem(i, resolveItem(ids[i])); } catch (e) { onItem(i, null, String((e as Error).message ?? e)); }
  }
}
