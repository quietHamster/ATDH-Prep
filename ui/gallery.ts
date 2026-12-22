// Dev-only page (npm run dev, then open /gallery.html, or in the app window).
// Loads the OpenCascade WASM in the webview, draws the sample sheet and reports timings,
// so engine start-up can be measured inside WebView2 on Windows.
import wasmUrl from 'replicad-opencascadejs/wasm?url';
import { initEngine } from '../geometry/engine';
import { buildSampleSheet } from '../geometry/samples/sheet';

const status = document.getElementById('status')!;
try {
  const initMs = await initEngine(wasmUrl);
  const t0 = performance.now();
  const { html, ms } = buildSampleSheet();
  const sheetMs = performance.now() - t0;
  const body = new DOMParser().parseFromString(html, 'text/html').body;
  document.getElementById('sheet')!.replaceChildren(...Array.from(body.childNodes));
  status.textContent = `Engine start ${Math.round(initMs)} ms, sample sheet ${Math.round(sheetMs)} ms. ${navigator.userAgent}`;
  (window as unknown as { __gallery: unknown }).__gallery = { initMs, sheetMs, steps: ms };
} catch (e) {
  status.textContent = `Engine failed: ${(e as Error).message}`;
  throw e;
}
