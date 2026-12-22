// Drawing (model units, y up) -> SVG markup in the official style.
import type { Drawing, Region } from '../geometry/types';
import { ADA_STYLE, hiddenDash, type DrawStyle } from './style';
import { cleanLines, type P } from './lines';

export interface Placement {
  /** px per model unit. */
  scale: number;
  /** Where the model point (minX, maxY) of the drawing's bounds lands, px. */
  left: number;
  top: number;
}

const f2 = (v: number) => (Math.round(v * 100) / 100).toString();
const pathD = (l: P[], close = false) => `M${l.map(([x, y]) => `${f2(x)} ${f2(y)}`).join('L')}${close ? 'Z' : ''}`;

export const widthOf = (d: Drawing) => d.bounds.maxX - d.bounds.minX;
export const heightOf = (d: Drawing) => d.bounds.maxY - d.bounds.minY;

/** Largest scale at which every drawing fits a box of w x h px (keeps choices at one scale). */
export function commonScale(drawings: Drawing[], w: number, h: number): number {
  return Math.min(...drawings.map((d) => Math.min(w / Math.max(widthOf(d), 1e-9), h / Math.max(heightOf(d), 1e-9))));
}

/** Inner SVG (no <svg> wrapper) for one drawing at a placement. */
export function drawingMarkup(d: Drawing, at: Placement, style: DrawStyle = ADA_STYLE): string {
  const toPx = (p: [number, number]): P => [at.left + (p[0] - d.bounds.minX) * at.scale, at.top + (d.bounds.maxY - p[1]) * at.scale];
  const { visible, hidden } = cleanLines(d.visible.map((l) => l.map(toPx)), d.hidden.map((l) => l.map(toPx)));
  const fills = d.fills.map((r: Region) => r.map((ring) => pathD(ring.map(toPx), true)).join(''));
  const parts: string[] = [];
  const paper = (d.paper ?? []).map((r: Region) => r.map((ring) => pathD(ring.map(toPx), true)).join(''));
  if (paper.length) parts.push(`<path fill="${style.paperFill}" fill-rule="nonzero" stroke="none" d="${paper.join('')}"/>`);
  if (fills.length) parts.push(`<path fill="${style.shadeFill}" fill-rule="evenodd" stroke="none" d="${fills.join('')}"/>`);
  if (hidden.length) {
    parts.push(
      `<path fill="none" stroke="${style.ink}" stroke-width="${style.hiddenWidth}" stroke-linecap="round" stroke-linejoin="round" ` +
      `stroke-dasharray="${hiddenDash(style)}" d="${hidden.map((l) => pathD(l)).join('')}"/>`,
    );
  }
  if (visible.length) {
    parts.push(
      `<path fill="none" stroke="${style.ink}" stroke-width="${style.lineWidth}" stroke-linecap="round" stroke-linejoin="round" ` +
      `d="${visible.map((l) => pathD(l)).join('')}"/>`,
    );
  }
  return `<g class="fig">${parts.join('')}</g>`;
}

export interface FigureOptions {
  /** Output size, px. */
  width: number;
  height: number;
  /** Fixed px per model unit (same-scale choices). Omit to fit. */
  scale?: number;
  padding?: number;
  /** Gray panel behind the figure (answer choices). */
  panel?: boolean;
  style?: DrawStyle;
  title?: string;
}

/** One drawing centred in a w x h box. */
export function figureSvg(d: Drawing, o: FigureOptions): string {
  const style = o.style ?? ADA_STYLE;
  const pad = o.padding ?? 10;
  const s = o.scale ?? commonScale([d], o.width - 2 * pad, o.height - 2 * pad);
  const left = (o.width - widthOf(d) * s) / 2;
  const top = (o.height - heightOf(d) * s) / 2;
  return svgWrap(o.width, o.height, [
    o.panel ? panelRect(0, 0, o.width, o.height, style) : '',
    drawingMarkup(d, { scale: s, left, top }, style),
  ].join(''), o.title);
}

export const panelRect = (x: number, y: number, w: number, h: number, style: DrawStyle = ADA_STYLE) =>
  `<rect x="${f2(x)}" y="${f2(y)}" width="${f2(w)}" height="${f2(h)}" rx="${style.panelRadius}" fill="${style.panelFill}"/>`;

export const svgWrap = (w: number, h: number, inner: string, title?: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${f2(w)}" height="${f2(h)}" viewBox="0 0 ${f2(w)} ${f2(h)}" role="img">` +
  (title ? `<title>${escapeXml(title)}</title>` : '') + inner + `</svg>`;

export const escapeXml = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);
