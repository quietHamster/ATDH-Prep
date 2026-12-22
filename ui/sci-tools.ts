// Chemistry helpers, as on the real ATDH: a basic on-screen calculator and a pop-up
// periodic table. Both float above the page so the student can keep answering.
import { ELEMENTS, cell } from '../core/sci/elements';

/** Calculator button, plus the periodic table for chemistry. */
export const toolButtons = (ptable = true) => `<button class="btn sec" data-tool="calc">Calculator</button>${ptable ? '<button class="btn sec" data-tool="ptable">Periodic table</button>' : ''}`;

export function closeTools() {
  document.getElementById('calc')?.remove();
  document.getElementById('ptable')?.remove();
}

export function wireTools(root: HTMLElement) {
  root.querySelectorAll<HTMLButtonElement>('[data-tool]').forEach((b) => (b.onclick = () => {
    const id = b.dataset.tool!;
    const open = document.getElementById(id);
    if (open) { open.remove(); return; }
    if (id === 'calc') openCalculator(); else openTable();
  }));
}

// ------------------------------------------------------------------ periodic table
export function periodicTableHtml(): string {
  const cells = ELEMENTS.map((e) => {
    const { row, col } = cell(e.z);
    const m = e.synthetic ? `(${e.mass})` : e.z === 1 ? '1.008' : e.mass.toFixed(2);
    return `<div class="el" style="grid-row:${row};grid-column:${col}" title="${e.name}"><span class="z">${e.z}</span><b>${e.sym}</b><span class="m">${m}</span></div>`;
  }).join('');
  const marks = `<div class="el gap" style="grid-row:6;grid-column:3"><span class="z">57-71</span><b>*</b></div><div class="el gap" style="grid-row:7;grid-column:3"><span class="z">89-103</span><b>**</b></div>
  <div class="lab" style="grid-row:9;grid-column:1/3">* Lanthanides</div><div class="lab" style="grid-row:10;grid-column:1/3">** Actinides</div>`;
  return `<div class="pt">${cells}${marks}</div>`;
}

function openTable() {
  const d = document.createElement('div');
  d.id = 'ptable'; d.className = 'overlay';
  d.innerHTML = `<div class="sheet"><div class="hrow"><b>Periodic Table of the Elements</b><span class="note">&nbsp; atomic number, symbol, atomic mass (g/mol)</span><div class="sp"></div><button class="btn sec" data-close>Close</button></div>${periodicTableHtml()}</div>`;
  d.onclick = (e) => { if (e.target === d || (e.target as HTMLElement).dataset.close !== undefined) d.remove(); };
  document.body.appendChild(d);
  const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') { d.remove(); document.removeEventListener('keydown', esc); } };
  document.addEventListener('keydown', esc);
}

// ------------------------------------------------------------------ calculator
/** A basic four-function calculator (immediate execution, like a handheld one). */
export class Calc {
  display = '0';
  private acc: number | null = null;
  private op: string | null = null;
  private fresh = true;

  press(k: string): string {
    const cur = () => parseFloat(this.display);
    const show = (v: number) => {
      if (!isFinite(v)) return 'Error';
      const r = Number(v.toPrecision(10));
      return Math.abs(r) >= 1e10 || (r !== 0 && Math.abs(r) < 1e-6) ? r.toExponential(6) : String(r);
    };
    const apply = () => {
      if (this.op === null || this.acc === null) return cur();
      const b = cur();
      return this.op === '+' ? this.acc + b : this.op === '-' ? this.acc - b : this.op === '*' ? this.acc * b : this.acc / b;
    };
    if (this.display === 'Error' && k !== 'C') return this.display;
    if (/^\d$/.test(k)) { this.display = this.fresh || this.display === '0' ? k : this.display + k; this.fresh = false; }
    else if (k === '.') { if (this.fresh) { this.display = '0.'; this.fresh = false; } else if (!this.display.includes('.')) this.display += '.'; }
    else if (k === 'C') { this.display = '0'; this.acc = null; this.op = null; this.fresh = true; }
    else if (k === 'back') { if (!this.fresh) this.display = this.display.length > 1 ? this.display.slice(0, -1) : '0'; }
    else if (k === 'neg') { if (this.display !== '0') this.display = this.display.startsWith('-') ? this.display.slice(1) : '-' + this.display; }
    else if (k === 'sqrt') { this.display = show(Math.sqrt(cur())); this.fresh = true; }
    else if (k === 'inv') { this.display = show(1 / cur()); this.fresh = true; }
    else if (k === '%') { this.display = show(this.acc !== null ? (this.acc * cur()) / 100 : cur() / 100); this.fresh = true; }
    else if ('+-*/'.includes(k)) {
      if (!this.fresh || this.op === null) { const v = apply(); this.acc = v; this.display = show(v); }
      this.op = k; this.fresh = true;
    } else if (k === '=') { const v = apply(); this.display = show(v); this.acc = null; this.op = null; this.fresh = true; }
    return this.display;
  }
}

const KEYS: Array<[string, string]> = [
  ['C', 'C'], ['back', '&#9003;'], ['%', '%'], ['/', '&divide;'],
  ['7', '7'], ['8', '8'], ['9', '9'], ['*', '&times;'],
  ['4', '4'], ['5', '5'], ['6', '6'], ['-', '&minus;'],
  ['1', '1'], ['2', '2'], ['3', '3'], ['+', '+'],
  ['neg', '&plusmn;'], ['0', '0'], ['.', '.'], ['=', '='],
  ['sqrt', '&radic;x'], ['inv', '1/x'],
];

function openCalculator() {
  const c = new Calc();
  const d = document.createElement('div');
  d.id = 'calc'; d.className = 'calc';
  d.innerHTML = `<div class="hrow"><b>Calculator</b><div class="sp"></div><button class="link" data-close>Close</button></div><div class="disp" aria-live="polite">0</div>
  <div class="keys">${KEYS.map(([k, l]) => `<button data-k="${k}" class="${'+-*/='.includes(k) && k.length === 1 ? 'op' : ''}">${l}</button>`).join('')}</div>`;
  const disp = d.querySelector<HTMLElement>('.disp')!;
  d.querySelectorAll<HTMLButtonElement>('[data-k]').forEach((b) => (b.onclick = () => { disp.textContent = c.press(b.dataset.k!); }));
  d.querySelector<HTMLElement>('[data-close]')!.onclick = () => d.remove();
  const keyMap: Record<string, string> = { Enter: '=', '=': '=', Backspace: 'back', Escape: 'C', Delete: 'C' };
  d.tabIndex = 0;
  d.onkeydown = (e) => {
    const k = keyMap[e.key] ?? (/^[\d.+\-*/%]$/.test(e.key) ? e.key : null);
    if (k) { e.preventDefault(); disp.textContent = c.press(k); }
  };
  document.body.appendChild(d);
  d.focus();
}
