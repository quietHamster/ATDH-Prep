// Page layouts shared by subtests.
import type { Drawing } from '../geometry/types';
import { ADA_STYLE, type DrawStyle } from './style';
import { drawingMarkup, escapeXml, heightOf, svgWrap, widthOf } from './svg';

export type OrthoName = 'top' | 'front' | 'end';

export interface OrthoLayoutOptions {
  /** px per model unit; omit to fit `maxWidth` x `maxHeight`. */
  scale?: number;
  maxWidth?: number;
  maxHeight?: number;
  /** Leave this quadrant empty (the view the question asks for). */
  hide?: OrthoName;
  /** Label each view (TOP / FRONT / END). Default true. */
  labels?: boolean;
  gap?: number;
  style?: DrawStyle;
}

/**
 * View Recognition layout: Top upper left, Front lower left, End lower right,
 * separated by a horizontal and a vertical line. Views stay aligned like a
 * third-angle drawing: Top above Front (shared X), End beside Front (shared height).
 * All three drawings must come from the same solid (see drawViews).
 */
export function orthoLayout(v: Record<OrthoName, Drawing>, o: OrthoLayoutOptions = {}) {
  const style = o.style ?? ADA_STYLE;
  const gap = o.gap ?? 22;
  const pad = 14;
  const labelH = o.labels === false ? 0 : style.labelSize + 6;
  // Model extents of the shared axes.
  const xMin = Math.min(v.top.bounds.minX, v.front.bounds.minX);
  const xMax = Math.max(v.top.bounds.maxX, v.front.bounds.maxX);
  const zMin = Math.min(v.front.bounds.minY, v.end.bounds.minY);
  const zMax = Math.max(v.front.bounds.maxY, v.end.bounds.maxY);
  const W1 = xMax - xMin, H2 = zMax - zMin, H1 = heightOf(v.top), W2 = widthOf(v.end);
  const fixed = 2 * pad + 2 * gap + 2 * labelH;
  const s = o.scale ?? Math.min(
    ((o.maxWidth ?? 460) - 2 * pad - 2 * gap) / (W1 + W2),
    ((o.maxHeight ?? 460) - fixed) / (H1 + H2),
  );
  const cellW = Math.max(W1, W2) * s; // square-ish quadrants read better
  const crossX = pad + cellW + gap;
  const crossY = pad + labelH + H1 * s + gap;
  const width = crossX + gap + cellW + pad;
  const height = crossY + gap + H2 * s + labelH + pad;
  const colLeft = pad + (cellW - W1 * s) / 2;
  const colRight = crossX + gap + (cellW - W2 * s) / 2;
  const rowBottomTop = crossY + gap;

  const place = {
    top: { left: colLeft + (v.top.bounds.minX - xMin) * s, top: pad + labelH },
    front: { left: colLeft + (v.front.bounds.minX - xMin) * s, top: rowBottomTop + (zMax - v.front.bounds.maxY) * s },
    end: { left: colRight, top: rowBottomTop + (zMax - v.end.bounds.maxY) * s },
  };
  const labelPos = {
    top: [crossX - gap, pad + style.labelSize, 'end'],
    front: [crossX - gap, height - pad, 'end'],
    end: [width - pad, height - pad, 'end'],
  } as const;
  const parts: string[] = [
    `<g stroke="${style.ink}" stroke-width="${style.dividerWidth}">` +
      `<line x1="${pad}" y1="${crossY}" x2="${width - pad}" y2="${crossY}"/>` +
      `<line x1="${crossX}" y1="${pad}" x2="${crossX}" y2="${height - pad}"/></g>`,
  ];
  for (const k of ['top', 'front', 'end'] as const) {
    if (o.labels !== false) {
      const [x, y, anchor] = labelPos[k];
      parts.push(`<text x="${x}" y="${y}" text-anchor="${anchor}" font-family="${escapeXml(style.font)}" font-size="${style.labelSize}" fill="${style.ink}">${k.toUpperCase()}</text>`);
    }
    if (k === o.hide) continue;
    parts.push(drawingMarkup(v[k], { scale: s, ...place[k] }, style));
  }
  return { svg: svgWrap(width, height, parts.join('')), scale: s, width, height };
}
