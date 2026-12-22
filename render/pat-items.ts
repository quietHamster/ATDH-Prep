// Phase 4 subtests: generator data + drawings -> Item (stem, figure, options, explanation).
// Generators stay data-only; all SVG is made here.
import type { Item } from '../core/items';
import type { ViewResult } from '../core/pat/view-recognition';
import { CHOICE_BOX, VIEW_TEXT } from '../core/pat/view-recognition';
import { figureSvg } from './svg';
import { orthoLayout } from './layouts';

const L = 'ABCDE';

export function viewItem(id: string, res: ViewResult): Item {
  const { data, drawings } = res;
  const s = drawings.choiceScale;
  const name = VIEW_TEXT.NAME[data.asked];
  const fig = orthoLayout(drawings.shown, { scale: s, hide: data.asked }).svg;
  const options = drawings.choices.map((d) => figureSvg(d, { width: CHOICE_BOX.w, height: CHOICE_BOX.h, scale: s, panel: true }));
  const align = {
    top: 'Top lines up with Front left to right, and its front-to-back depth matches the width of End (the left side of End is the front of the object).',
    front: 'Front lines up with Top left to right and with End in height.',
    end: 'End lines up with Front in height, and its width is the front-to-back depth of Top (the left side of End is the front of the object).',
  }[data.asked];
  const wrong = data.choices
    .map((c, i) => (i === data.answer ? '' : `<li>${L[i]} ${c.why}.</li>`))
    .filter(Boolean).join('');
  return {
    id,
    section: 'PAT',
    subtest: 'view',
    difficulty: data.level,
    stem: `Choose the correct ${name.toUpperCase()} view.`,
    figure: fig,
    options,
    layout: 'row',
    answer: data.answer,
    explanation: `<b>Answer ${L[data.answer]}.</b> ${align} Dotted lines are edges hidden behind the surface. Check every corner and every hole edge in the shown views against the choice.<ul>${wrong}</ul>`,
  };
}

// ------------------------------------------------------------------ Apertures
import type { AperResult } from '../core/pat/apertures';
import { APER_TEXT } from '../core/pat/apertures';
import { commonScale } from './svg';

export const APER_BOX = { obj: { w: 300, h: 240 }, opt: { w: 150, h: 130 }, pad: 12 };

export function aperItem(id: string, res: AperResult): Item {
  const { data, drawings } = res;
  const B = APER_BOX;
  // Same scale for the object and every opening (official rule).
  const s = Math.min(
    commonScale([drawings.object], B.obj.w - 2 * B.pad, B.obj.h - 2 * B.pad),
    commonScale(drawings.openings, B.opt.w - 2 * B.pad, B.opt.h - 2 * B.pad),
  );
  const fig = figureSvg(drawings.object, { width: B.obj.w, height: B.obj.h, scale: s });
  const options = drawings.openings.map((d) => figureSvg(d, { width: B.opt.w, height: B.opt.h, scale: s, panel: true }));
  const wrong = data.choices.map((c, i) => (i === data.answer ? '' : `<li>${L[i]} ${c.why}.</li>`)).filter(Boolean).join('');
  return {
    id, section: 'PAT', subtest: 'aper', difficulty: data.level,
    stem: 'Choose the opening the object can pass through exactly.',
    figure: fig, options, layout: 'row', answer: data.answer,
    explanation: `<b>Answer ${L[data.answer]}.</b> Seen ${APER_TEXT.dir[data.axis]}, the object's outline is exactly opening ${L[data.answer]}. Openings are drawn at the same scale as the object.<ul>${wrong}</ul>`,
  };
}

// ------------------------------------------------------------------ Spatial Relations
import type { SpatialResult } from '../core/pat/spatial';

export const SPATIAL_BOX = { net: { w: 340, h: 280 }, opt: { w: 170, h: 150 }, pad: 12 };

export function spatialItem(id: string, res: SpatialResult): Item {
  const { data, drawings } = res;
  const B = SPATIAL_BOX;
  const sNet = commonScale([drawings.net], B.net.w - 2 * B.pad, B.net.h - 2 * B.pad);
  const sOpt = commonScale(drawings.choices, B.opt.w - 2 * B.pad, B.opt.h - 2 * B.pad);
  const fig = figureSvg(drawings.net, { width: B.net.w, height: B.net.h, scale: sNet });
  const options = drawings.choices.map((d) => figureSvg(d, { width: B.opt.w, height: B.opt.h, scale: sOpt, panel: true }));
  const wrong = data.choices.map((c, i) => (i === data.answer ? '' : `<li>${L[i]} ${c.why}.</li>`)).filter(Boolean).join('');
  return {
    id, section: 'PAT', subtest: 'spatial', difficulty: data.level,
    stem: 'The pattern folds into a solid. The side shown is the outside. Which figure can be made from it?',
    figure: fig, options, layout: 'row', answer: data.answer,
    explanation: `<b>Answer ${L[data.answer]}.</b> The pattern folds into a ${res.poly.name}. Pick one gray face, find it in the figure, then check which faces touch it along each edge and in which order going around.<ul>${wrong}</ul>`,
  };
}

// ------------------------------------------------------------------ Phase 5 helpers
import { ADA_STYLE } from './style';
import { svgWrap } from './svg';
const n2 = (v: number) => (Math.round(v * 100) / 100).toString();
const pts = (ps: Array<[number, number]>) => ps.map(([x, y]) => `${n2(x)},${n2(y)}`).join(' ');
const capText = (x: number, y: number, t: string) =>
  `<text x="${n2(x)}" y="${n2(y)}" text-anchor="middle" font-family="${ADA_STYLE.font}" font-size="${ADA_STYLE.labelSize + 1}" fill="${ADA_STYLE.ink}">${t}</text>`;

// ------------------------------------------------------------------ Angle Discrimination
import type { AngleResult } from '../core/pat/angles';
import { ANGLE_PANEL } from '../core/pat/angles';

/** Four angles, each in its own framed panel, numbered 1-4 underneath. */
export function angleFigureSvg(res: AngleResult): string {
  const { w, h } = ANGLE_PANEL, gap = 14, capH = 18;
  const W = 4 * w + 3 * gap + 2, H = h + capH + 2;
  const body = res.data.angles.map((a, i) => {
    const ox = 1 + i * (w + gap), oy = 1;
    const p = ([x, y]: [number, number]): [number, number] => [ox + x, oy + y];
    return `<rect x="${n2(ox)}" y="${n2(oy)}" width="${w}" height="${h}" fill="#fff" stroke="${ADA_STYLE.ink}" stroke-width="1"/>` +
      `<polyline fill="none" stroke="${ADA_STYLE.ink}" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="miter" points="${pts([p(a.arms[0]), p(a.vertex), p(a.arms[1])])}"/>` +
      capText(ox + w / 2, oy + h + 14, String(i + 1));
  }).join('');
  return svgWrap(W, H, body);
}

export function angleItem(id: string, res: AngleResult): Item {
  const { data, check } = res;
  const sizes = data.angles.map((a, i) => `${i + 1} = ${a.degrees.toFixed(1)}°`).join(', ');
  const wrong = data.choices.map((c, i) => (i === data.answer ? '' : `<li>${L[i]} ${c.why}.</li>`)).filter(Boolean).join('');
  return {
    id, section: 'PAT', subtest: 'angle', difficulty: data.level,
    stem: 'Rank the four angles from <b>smallest to largest</b>.',
    figure: angleFigureSvg(res),
    options: data.choices.map((c) => `<span class="seq">${c.label}</span>`),
    layout: 'list', answer: data.answer,
    explanation: `<b>Answer ${L[data.answer]}: ${data.choices[data.answer].label}.</b> The angles are ${sizes}; the closest two differ by ${check.minGap.toFixed(1)}°. Arm length and turn do not change an angle: compare how far the arms open near the corner.<ul>${wrong}</ul>`,
  };
}

// ------------------------------------------------------------------ Paper Folding
import type { PaperResult, Poly as PaperPoly } from '../core/pat/paper';
import { PAPER_RULES } from '../core/pat/paper';

export const PAPER_BOX = { cell: 22, pad: 8, holeR: 5.2 };

function paperPanel(pieces: PaperPoly[], punches: string[] = []): string {
  const { cell, pad, holeR } = PAPER_BOX, n = PAPER_RULES.grid, W = n * cell + 2 * pad;
  const px = (p: [number, number]): [number, number] => [pad + p[0] * cell, pad + p[1] * cell];
  const sq = pts([[0, 0], [n, 0], [n, n], [0, n]].map((p) => px(p as [number, number])));
  let b = `<polygon points="${sq}" fill="none" stroke="${ADA_STYLE.ink}" stroke-width="1" stroke-dasharray="4 3"/>`;
  for (const pc of pieces) b += `<polygon points="${pts(pc.map(px))}" fill="#fff" stroke="${ADA_STYLE.ink}" stroke-width="${ADA_STYLE.lineWidth}" stroke-linejoin="miter"/>`;
  for (const k of punches) { const [r, c] = k.split(',').map(Number); const [x, y] = px([c + 0.5, r + 0.5]); b += `<circle cx="${n2(x)}" cy="${n2(y)}" r="${holeR}" fill="${ADA_STYLE.ink}"/>`; }
  return svgWrap(W, W, b);
}

/** Answer grid: 4 x 4 empty circles inside the sheet, holes filled black. */
export function paperGridSvg(holes: string[]): string {
  const { cell, pad, holeR } = PAPER_BOX, n = PAPER_RULES.grid, W = n * cell + 2 * pad;
  const set = new Set(holes);
  let b = `<rect x="${pad}" y="${pad}" width="${n * cell}" height="${n * cell}" fill="#fff" stroke="${ADA_STYLE.ink}" stroke-width="${ADA_STYLE.lineWidth}"/>`;
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) {
    const on = set.has(`${r},${c}`);
    b += `<circle cx="${n2(pad + (c + 0.5) * cell)}" cy="${n2(pad + (r + 0.5) * cell)}" r="${holeR}" fill="${on ? ADA_STYLE.ink : '#fff'}" stroke="${ADA_STYLE.ink}" stroke-width="1"/>`;
  }
  return svgWrap(W, W, b);
}

export function paperFigureHtml(res: PaperResult): string {
  const { data } = res;
  const last = data.stages[data.stages.length - 1];
  const panels = data.stages.map((s, k) => `<div class="view">${paperPanel(s.pieces)}<div class="cap">Fold ${k + 1}</div></div>`);
  panels.push(`<div class="view">${paperPanel(last.pieces, data.punches)}<div class="cap">Hole Punch</div></div>`);
  return `<div class="row">${panels.join('')}</div>`;
}

export function paperItem(id: string, res: PaperResult): Item {
  const { data, check } = res;
  const n = data.folds.length;
  const kinds = data.folds.map((f, k) => `fold ${k + 1} ${f.kind === 'v' ? 'left-right' : f.kind === 'h' ? 'top-bottom' : 'diagonal'}${f.offCentre ? ', off centre' : ''}`).join('; ');
  const wrong = data.choices.map((c, i) => (i === data.answer ? '' : `<li>${L[i]} ${c.why}.</li>`)).filter(Boolean).join('');
  return {
    id, section: 'PAT', subtest: 'paper', difficulty: data.level,
    stem: 'A square sheet is folded and then punched. Which shows the sheet <b>completely unfolded</b>?',
    figure: paperFigureHtml(res),
    options: data.choices.map((c) => paperGridSvg(c.holes)),
    layout: 'row', answer: data.answer,
    explanation: `<b>Answer ${L[data.answer]}.</b> ${n} folds (${kinds}). Unfold in reverse order, starting with fold ${n}: each unfold mirrors every hole that went through the folded-over part across that fold line. Holes in a part that was not folded over are not copied. Result: ${check.forward.length} holes.<ul>${wrong}</ul>`,
  };
}

// ------------------------------------------------------------------ Cube Counting
import type { CubesResult } from '../core/pat/cubes';
import { WORDS } from '../core/pat/cubes';

export const CUBES_BOX = { unit: 34, pad: 8 };

export function cubesFigureSvg(res: CubesResult, opts: { unit?: number; highlight?: number } = {}): string {
  const unit = opts.unit ?? CUBES_BOX.unit, pad = CUBES_BOX.pad, b = res.drawing.bounds;
  const W = (b.maxX - b.minX) * unit + 2 * pad, H = (b.maxY - b.minY) * unit + 2 * pad;
  const px = ([x, y]: [number, number]): [number, number] => [pad + (x - b.minX) * unit, pad + (b.maxY - y) * unit];
  // Painter's order (back to front), white faces, black edges: plain line art, no shading.
  // The walk-through copy shades one cube (`highlight`) so the explanation can point at it.
  const body = res.drawing.faces.map((f) => `<polygon points="${pts(f.poly.map(px))}"${f.cube === opts.highlight ? ` fill="${CUBE_MARK}"` : ''}/>`).join('');
  return svgWrap(W, H, `<g fill="#fff" stroke="${ADA_STYLE.ink}" stroke-width="${ADA_STYLE.lineWidth}" stroke-linejoin="round">${body}</g>`);
}

/** Fill of the cube the walk-through talks about (explanations only, never in a question). */
export const CUBE_MARK = '#f6d365';

/** One question of a Cube Counting group (q = 0-based question within the figure). */
export function cubesItem(id: string, res: CubesResult, q: number, size: number): Item {
  const { data } = res;
  const { k, count } = data.questions[q];
  const counts = [0, 1, 2, 3, 4, 5].map((j) => data.painted.filter((p) => p === j).length);
  const breakdown = counts.map((c, j) => (c ? `${c} cube${c > 1 ? 's' : ''} with ${j}` : '')).filter(Boolean).join(', ');
  const hidden = data.hidden.length;
  const walk = cubeWalkthrough(res, k);
  return {
    id, section: 'PAT', subtest: 'cubes', difficulty: data.level,
    stem: `How many cubes have <b>exactly ${WORDS[k]}</b> of their sides painted?`,
    figure: cubesFigureSvg(res),
    options: [1, 2, 3, 4, 5].map((v) => `<span class="seq">${v} cube${v > 1 ? 's' : ''}</span>`),
    layout: 'list', answer: count - 1,
    group: { key: id.replace(/\.q\d+of\d+$/, ''), index: q, size },
    explanation: `<b>Answer ${L[count - 1]}: ${count} cube${count > 1 ? 's' : ''}.</b> The drawing is plain line art, so no cube ever looks painted: picture the whole figure dipped in paint, everywhere except the bottom it stands on. The figure has ${data.cubes.length} cubes${hidden ? `, ${hidden} of them hidden under or behind others (they hold up cubes you can see)` : ''}. Painted sides: ${breakdown}.`
      + `<div class="walk">${walk.svg}<div><b>Walk-through, one cube with exactly ${WORDS[k]} painted:</b> ${walk.where}.<ul>${walk.faces.map((f) => `<li>${f}</li>`).join('')}</ul>That makes ${WORDS[k]}. Check every cube the same way, hidden ones too, and count the ones that come to ${WORDS[k]}.</div></div>`,
  };
}

// ---- Walk-through: one cube, side by side (Phase 6) ----
const ORD = ['first', 'second', 'third', 'fourth'];
function columnWord(x: number, W: number): string {
  if (x === 0) return 'left-most column';
  if (x === W - 1) return 'right-most column';
  if (W === 3) return 'middle column';
  return x < W / 2 ? `${ORD[x]} column from the left` : `${ORD[W - 1 - x]} column from the right`;
}
function rowWord(y: number, D: number): string {
  if (y === 0) return 'front row';
  if (y === D - 1) return 'back row';
  if (D === 3) return 'middle row';
  return `${ORD[y]} row from the front`;
}

export interface CubeWalkthrough { cube: number; where: string; faces: string[]; paintedCount: number; svg: string }

/**
 * Pick one cube with exactly k painted sides (a visible one, nearest the front) and go
 * through its six sides. Back and left sides are out of sight in this drawing but still
 * painted when nothing touches them, which is the usual slip.
 */
export function cubeWalkthrough(res: CubesResult, k: number): CubeWalkthrough {
  const { data } = res;
  const h = data.heights, W = h.length, D = h[0].length;
  const hAt = (x: number, y: number) => (x >= 0 && y >= 0 && x < W && y < D ? h[x][y] : 0);
  const hidden = new Set(data.hidden);
  const cands = data.cubes.map((c, i) => ({ c, i })).filter(({ i }) => data.painted[i] === k)
    .sort((a, b) => Number(hidden.has(a.i)) - Number(hidden.has(b.i)) || a.c[1] - b.c[1] || b.c[2] - a.c[2] || a.c[0] - b.c[0]);
  if (!cands.length) throw new Error(`no cube with ${k} painted sides`);
  const { c: [x, y, z], i } = cands[0];
  const H = h[x][y];
  const level = H === 1 ? 'the only cube' : z === H - 1 ? 'the top cube' : z === 0 ? 'the bottom cube' : `cube ${z + 1} up from the bottom`;
  const where = `${level} of the stack in the ${rowWord(y, D)}, ${columnWord(x, W)}${hidden.has(i) ? ' (hidden behind other cubes, so you cannot see it shaded)' : ' (shaded)'}`;
  let n = 0;
  const side = (name: string, open: boolean, touching: string, unseen = false) => {
    if (open) n++;
    return open ? `${name}: <b>painted</b>${unseen ? ' (out of sight in the drawing, but nothing touches it)' : ''}` : `${name}: not painted, ${touching}`;
  };
  const faces = [
    side('Top', z === H - 1, 'a cube sits on it'),
    side('Front', hAt(x, y - 1) <= z, 'it touches the cube in front'),
    side('Right', hAt(x + 1, y) <= z, 'it touches the cube to the right'),
    side('Left', hAt(x - 1, y) <= z, 'it touches the cube to the left', true),
    side('Back', hAt(x, y + 1) <= z, 'it touches the cube behind', true),
    'Bottom: never painted',
  ];
  return { cube: i, where, faces, paintedCount: n, svg: cubesFigureSvg(res, { unit: 20, highlight: i }) };
}
