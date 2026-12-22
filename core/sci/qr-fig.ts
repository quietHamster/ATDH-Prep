// Quantitative Reasoning figures: plain data tables and simple bar and line graphs, drawn
// as black-and-gray line art in the spirit of a printed test (all data is made up for this
// app). Every value sits on a labeled gridline so it can be read exactly.

const esc = (s: string) => s.replace(/&(?![a-z]+;|#\d+;)/g, '&amp;').replace(/</g, '&lt;');
/** Number as shown in a figure: thousands separators, no trailing zeros. */
export const figNum = (v: number) => (v < 0 ? '&minus;' : '') + Math.abs(v).toLocaleString('en-US', { maximumFractionDigits: 2 });

export interface TableSpec {
  title: string;
  head: string[];
  rows: Array<Array<string | number>>;
  /** Bold the last row (a Total row). */
  totalRow?: boolean;
  note?: string;
}

export function tableFig(t: TableSpec): string {
  const cell = (c: string | number, tag: 'td' | 'th', first: boolean) =>
    `<${tag}${typeof c === 'number' && !first ? ' class="n"' : ''}>${typeof c === 'number' ? figNum(c) : c}</${tag}>`;
  const rows = t.rows.map((r, i) => `<tr${t.totalRow && i === t.rows.length - 1 ? ' class="tot"' : ''}>${r.map((c, j) => cell(c, j === 0 ? 'th' : 'td', j === 0)).join('')}</tr>`).join('');
  return `<table class="qtab"><caption>${t.title}</caption><tr>${t.head.map((h) => `<th>${h}</th>`).join('')}</tr>${rows}</table>${t.note ? `<div class="qnote">${t.note}</div>` : ''}`;
}

export interface ChartSpec {
  title: string;
  cats: string[];
  /** One series, or several for a grouped bar graph / several lines. */
  series: Array<{ name?: string; values: number[] }>;
  yLabel: string;
  xLabel?: string;
  /** Gridline spacing; every value must be a multiple of it (so it can be read exactly). */
  step: number;
  /** Top of the axis (a multiple of step); default: the next gridline above the largest value. */
  yMax?: number;
}

const FILLS = ['#b9b9b9', '#ffffff', '#6f6f6f'];
const W = 460, H = 270, L = 62, R = 14, T = 34, B = 52;

function frame(c: ChartSpec) {
  const max = Math.max(...c.series.flatMap((s) => s.values));
  for (const v of c.series.flatMap((s) => s.values)) {
    if (Math.abs(v / c.step - Math.round(v / c.step)) > 1e-9) throw new Error(`${c.title}: ${v} is not on a gridline (step ${c.step})`);
  }
  const yMax = c.yMax ?? Math.ceil((max + c.step * 0.5) / c.step) * c.step;
  const lines = Math.round(yMax / c.step);
  const labelEvery = lines > 15 ? 2 : 1;
  const y = (v: number) => T + (H - T - B) * (1 - v / yMax);
  let g = '';
  for (let i = 0; i <= lines; i++) {
    const v = i * c.step, yy = y(v).toFixed(1);
    g += `<line x1="${L}" x2="${W - R}" y1="${yy}" y2="${yy}" stroke="${i === 0 ? '#000' : '#c8c8c8'}" stroke-width="${i === 0 ? 1.2 : 0.8}"/>`;
    if (i % labelEvery === 0) g += `<text x="${L - 6}" y="${(+yy + 4).toFixed(1)}" text-anchor="end">${figNum(v)}</text>`;
  }
  g += `<line x1="${L}" x2="${L}" y1="${T}" y2="${H - B}" stroke="#000" stroke-width="1.2"/>`;
  const head = `<text x="${(L + W - R) / 2}" y="18" text-anchor="middle" font-weight="bold">${esc(c.title)}</text>`;
  const ylab = `<text transform="translate(15 ${(T + H - B) / 2}) rotate(-90)" text-anchor="middle">${esc(c.yLabel)}</text>`;
  const xlab = c.xLabel ? `<text x="${(L + W - R) / 2}" y="${H - 6}" text-anchor="middle">${esc(c.xLabel)}</text>` : '';
  return { y, g: head + g + ylab + xlab };
}

function legend(c: ChartSpec, line: boolean): string {
  if (c.series.length < 2) return '';
  let x = L + 8;
  return c.series.map((s, i) => {
    const key = line
      ? `<line x1="${x}" x2="${x + 18}" y1="${T - 6}" y2="${T - 6}" stroke="#000" stroke-width="1.6"${i === 1 ? ' stroke-dasharray="5 3"' : ''}/>${marker(x + 9, T - 6, i)}`
      : `<rect x="${x}" y="${T - 12}" width="12" height="10" fill="${FILLS[i]}" stroke="#000"/>`;
    const out = `${key}<text x="${x + (line ? 23 : 16)}" y="${T - 2}">${esc(s.name ?? '')}</text>`;
    x += (line ? 30 : 22) + 7 * (s.name ?? '').length;
    return out;
  }).join('');
}
const marker = (x: number, y: number, i: number) => i === 0
  ? `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3.6" fill="#000"/>`
  : `<rect x="${(x - 3.4).toFixed(1)}" y="${(y - 3.4).toFixed(1)}" width="6.8" height="6.8" fill="#fff" stroke="#000" stroke-width="1.4"/>`;

const svg = (body: string, c: ChartSpec) => `<svg class="qchart" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" font-family="Arial, sans-serif" font-size="12" role="img" aria-label="${esc(c.title)}">${body}</svg>`;

export function barFig(c: ChartSpec): string {
  const { y, g } = frame(c);
  const slot = (W - R - L) / c.cats.length, n = c.series.length;
  const bw = Math.min(46, (slot * 0.7) / n);
  let bars = '';
  c.cats.forEach((cat, i) => {
    const x0 = L + slot * i + (slot - bw * n) / 2;
    c.series.forEach((s, j) => {
      const top = y(s.values[i]);
      bars += `<rect x="${(x0 + j * bw).toFixed(1)}" y="${top.toFixed(1)}" width="${bw.toFixed(1)}" height="${(y(0) - top).toFixed(1)}" fill="${FILLS[j]}" stroke="#000" stroke-width="1"/>`;
    });
    bars += `<text x="${(L + slot * (i + 0.5)).toFixed(1)}" y="${H - B + 16}" text-anchor="middle">${esc(cat)}</text>`;
  });
  return svg(g + bars + legend(c, false), c);
}

export function lineFig(c: ChartSpec): string {
  const { y, g } = frame(c);
  const slot = (W - R - L) / c.cats.length;
  const x = (i: number) => L + slot * (i + 0.5);
  let body = '';
  c.cats.forEach((cat, i) => {
    body += `<line x1="${x(i).toFixed(1)}" x2="${x(i).toFixed(1)}" y1="${H - B}" y2="${H - B + 4}" stroke="#000"/><text x="${x(i).toFixed(1)}" y="${H - B + 16}" text-anchor="middle">${esc(cat)}</text>`;
  });
  c.series.forEach((s, j) => {
    const pts = s.values.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
    body += `<polyline points="${pts}" fill="none" stroke="#000" stroke-width="1.6"${j === 1 ? ' stroke-dasharray="5 3"' : ''}/>`;
    body += s.values.map((v, i) => marker(x(i), y(v), j)).join('');
  });
  return svg(g + body + legend(c, true), c);
}
