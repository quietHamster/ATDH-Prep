// Loads OpenCascade (replicad's WASM build) once per page or process.
// Browser: pass the URL Vite gives for 'replicad-opencascadejs/wasm?url'.
// Node (tests, scripts): pass the file path of the .wasm (see geometry/node.ts).
import opencascade from 'replicad-opencascadejs';
import { setOC } from 'replicad';

let loading: Promise<number> | null = null;

/** Resolves to the load time in ms. Safe to call many times. */
export function initEngine(wasmLocation: string): Promise<number> {
  if (!loading) {
    const t0 = performance.now();
    loading = (opencascade as unknown as (o: object) => Promise<unknown>)({
      locateFile: () => wasmLocation,
    }).then((oc) => {
      setOC(oc as Parameters<typeof setOC>[0]);
      return performance.now() - t0;
    });
    loading.catch(() => { loading = null; });
  }
  return loading;
}
