// Phase 6: the student's dashboard (My Progress) and the review of missed questions.
// Numbers come from core/progress.ts; questions are rebuilt from their saved ids through
// the same item worker the drills use, so the review shows exactly what the student saw.
import type { Item } from '../core/items';
import {
  forSection, missedItems, overall, paceLabel, subtestStats, trend, RECENT_N,
  type HistoryLike, type MissedItem, type TrendFilter, type TrendPoint,
} from '../core/progress';
import { APP_SECTIONS, sectionInfo, sectionOfSubtest, subtestLabel, subtestsOf, type AppSection } from '../core/sections';
import { buildItems } from './item-source';
import type { History, Store } from './storage';

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
const L = 'ABCDE';
/** Every subtest and topic the app knows, for the Review filter. */
export const SUBTESTS: string[] = APP_SECTIONS.flatMap((s) => subtestsOf(s.id));
export const subtestShort = subtestLabel;
const pct = (v: number | null) => (v === null ? '&ndash;' : `${Math.round(v * 100)}%`);
const day = (iso: string) => { const d = new Date(iso); return isNaN(+d) ? iso : d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' }); };

export interface PageCtx {
  root: HTMLElement;
  store: Store;
  /** Still on this page? (The student may switch tabs while data loads.) */
  active: () => boolean;
  go: (tab: string, opts?: { subtest?: string }) => void;
  /** Dashboard section (Perceptual Ability, Biology, Chemistry). */
  section?: AppSection;
  setSection?: (s: AppSection) => void;
}

// ------------------------------------------------------------------ dashboard
/** Dashboard HTML (no event wiring), exported for tests and screenshots. */
export function sectionPicker(section: AppSection): string {
  return `<div class="secpick" role="tablist">${APP_SECTIONS.map((s) => `<button class="${s.id === section ? 'on' : ''}" data-sec="${s.id}">${esc(s.name)}</button>`).join('')}</div>`;
}

export function dashboardHtml(all: HistoryLike, filter: TrendFilter = 'all', section: AppSection = 'PAT'): string {
  const h = forSection(all, section);
  const TARGET_SECONDS = sectionInfo(section).targetSeconds;
  const SUBS = subtestsOf(section);
  const unit = section === 'PAT' ? 'subtest' : section === 'RC' ? 'question type' : 'topic';
  const o = overall(h);
  if (!o.answered) {
    return `${sectionPicker(section)}<div class="panel"><p class="note" style="margin:0">Nothing saved yet for ${esc(sectionInfo(section).name)}. Grade a drill set or finish a Full Test and your dashboard fills in here.</p></div>`;
  }
  const stats = subtestStats(h, SUBS);
  const missed = missedItems(h);
  const toFix = (sub?: string) => missed.filter((m) => !m.fixed && (!sub || m.subtest === sub)).length;
  const pace = paceLabel(o.avgSeconds, TARGET_SECONDS);
  const tiles = [
    ['Questions answered', String(o.answered), `${o.sessions} session${o.sessions === 1 ? '' : 's'}, ${o.fullTests} Full Test${o.fullTests === 1 ? '' : 's'}`],
    ['Accuracy', pct(o.accuracy), `${o.correct} of ${o.answered} correct`],
    ['Seconds per question', o.avgSeconds === null ? '&ndash;' : String(Math.round(o.avgSeconds)), `target ${TARGET_SECONDS} s: ${pace.text}`],
    ['Missed, still to fix', String(toFix()), `<a href="#review" data-go="review">Review missed questions</a>`],
  ];
  const rows = stats.map((s) => {
    const p = paceLabel(s.avgSeconds, TARGET_SECONDS);
    const n = toFix(s.subtest);
    return `<tr><td>${esc(subtestShort(s.subtest))}</td><td class="num">${s.answered}</td>
      <td><div class="meter" title="${pct(s.accuracy).replace('&ndash;', 'no answers yet')}"><span style="width:${s.accuracy === null ? 0 : Math.round(s.accuracy * 100)}%"></span></div><span class="num">${pct(s.accuracy)}</span></td>
      <td class="num">${pct(s.recentAccuracy)}</td>
      <td class="num">${s.avgSeconds === null ? '&ndash;' : Math.round(s.avgSeconds) + ' s'}</td>
      <td class="pace ${p.onPace === null ? '' : p.onPace ? 'ok' : 'bad'}">${p.onPace === null ? '' : p.onPace ? '&#10003; ' : '&#9650; '}${p.text}</td>
      <td>${n ? `<button class="link" data-go="review" data-sub="${s.subtest}">${n} to review</button>` : '<span class="note">none</span>'}</td></tr>`;
  }).join('');
  const opts: [TrendFilter, string][] = [['all', 'All sessions'], ['full_test', 'Full Tests only'], ...SUBS.map((s) => [s, subtestShort(s)] as [string, string])];
  return `${sectionPicker(section)}<div class="tiles">${tiles.map(([k, v, sub]) => `<div class="stat"><div class="k">${k}</div><div class="v">${v}</div><div class="s">${sub}</div></div>`).join('')}</div>
  <div class="panel"><h3 class="h">By ${unit}</h3>
  <table class="res dash"><tr><th>${unit[0].toUpperCase() + unit.slice(1)}</th><th class="num">Answered</th><th>Accuracy</th><th class="num">Last ${RECENT_N}</th><th class="num">Avg time</th><th>vs ${TARGET_SECONDS} s target</th><th>Missed</th></tr>${rows}</table>
  <p class="note">Accuracy counts every Full Test question (blank = missed) and every drill question you answered. Times are per question, measured between your answers; breaks over 10 minutes are left out.</p></div>
  <div class="panel"><div class="hrow"><h3 class="h">Score trend</h3><div class="sp"></div><select id="trendf" class="lvl">${opts.map(([v, t]) => `<option value="${v}" ${v === filter ? 'selected' : ''}>${esc(t)}</option>`).join('')}</select></div>
  <div id="trend">${trendHtml(trend(h, filter), filter)}</div></div>`;
}

const CH = { w: 760, h: 230, l: 40, r: 48, t: 14, b: 30 };

/** Score per session as a line chart (one series), plus the same numbers as a table. */
export function trendHtml(points: TrendPoint[], filter: TrendFilter): string {
  if (!points.length) return `<p class="note">No sessions yet for ${filter === 'all' ? 'this view' : esc(filter === 'full_test' ? 'Full Tests' : subtestShort(filter))}.</p>`;
  const iw = CH.w - CH.l - CH.r, ih = CH.h - CH.t - CH.b;
  const X = (i: number) => CH.l + (points.length === 1 ? iw / 2 : (i * iw) / (points.length - 1));
  const Y = (p: number) => CH.t + ih - (p / 100) * ih;
  const grid = [0, 25, 50, 75, 100].map((v) => `<line x1="${CH.l}" x2="${CH.w - CH.r}" y1="${Y(v)}" y2="${Y(v)}" class="g"/><text x="${CH.l - 6}" y="${Y(v) + 4}" class="ax" text-anchor="end">${v}%</text>`).join('');
  const line = points.length > 1 ? `<polyline class="ln" points="${points.map((p, i) => `${X(i).toFixed(1)},${Y(p.pct).toFixed(1)}`).join(' ')}"/>` : '';
  const step = Math.max(1, Math.ceil(points.length / 10));
  const xl = points.map((p, i) => (i % step === 0 || i === points.length - 1 ? `<text x="${X(i)}" y="${CH.h - 10}" class="ax" text-anchor="middle">${day(p.startedAt)}</text>` : '')).join('');
  const tip = (p: TrendPoint) => `${day(p.startedAt)}: ${p.kind === 'full_test' ? `Full Test form ${p.setNo}` : (p.subtest === 'rc-passage' ? `Passage ${p.setNo} drill` : `${subtestShort(p.subtest)} drill, set ${p.setNo}`)}. ${p.correct} / ${p.counted} (${p.pct}%)${p.secondsPerQuestion === null ? '' : `, ${Math.round(p.secondsPerQuestion)} s per question`}`;
  const marks = points.map((p, i) => {
    const x = X(i), y = Y(p.pct);
    const m = p.kind === 'full_test' ? `<rect x="${x - 5.5}" y="${y - 5.5}" width="11" height="11" class="pt ft"/>` : `<circle cx="${x}" cy="${y}" r="5" class="pt"/>`;
    return `<g class="hit"><title>${esc(tip(p))}</title><circle cx="${x}" cy="${y}" r="12" fill="transparent"/>${m}</g>`;
  }).join('');
  const last = points[points.length - 1];
  const lastLbl = `<text x="${X(points.length - 1) + 10}" y="${Y(last.pct) + 4}" class="lbl">${last.pct}%</text>`;
  const svg = `<svg class="chart" viewBox="0 0 ${CH.w} ${CH.h}" width="100%" role="img" aria-label="Score per session, oldest to newest">${grid}${xl}${line}${marks}${lastLbl}</svg>`;
  const legend = `<div class="legend"><span><svg width="12" height="12"><circle cx="6" cy="6" r="5" class="pt"/></svg> Drill set</span><span><svg width="12" height="12"><rect x="0.5" y="0.5" width="11" height="11" class="pt ft"/></svg> Full Test</span><span class="note">Hover a point for details. Oldest on the left.</span></div>`;
  const table = `<details class="tbl"><summary>Show as a table</summary><table class="res"><tr><th>Date</th><th>Practice</th><th class="num">Score</th><th class="num">Seconds per question</th></tr>${points.slice().reverse().map((p) => `<tr><td>${esc(new Date(p.startedAt).toLocaleString())}</td><td>${p.kind === 'full_test' ? `Full Test form ${p.setNo}` : (p.subtest === 'rc-passage' ? `Passage ${p.setNo} drill` : `${esc(subtestShort(p.subtest))}, set ${p.setNo}`)}</td><td class="num">${p.correct} / ${p.counted} (${p.pct}%)</td><td class="num">${p.secondsPerQuestion === null ? '&ndash;' : Math.round(p.secondsPerQuestion)}</td></tr>`).join('')}</table></details>`;
  return legend + svg + table;
}

export async function renderDashboard(ctx: PageCtx, target: HTMLElement): Promise<History | null> {
  let h: History;
  try { h = await ctx.store.getHistory(); } catch (e) { target.innerHTML = `<div class="panel"><span class="note err">Could not read your progress: ${esc(String(e))}</span></div>`; return null; }
  if (!ctx.active()) return null;
  let section: AppSection = ctx.section ?? 'PAT';
  const draw = () => {
    target.innerHTML = dashboardHtml(h, 'all', section);
    target.querySelectorAll<HTMLElement>('[data-go]').forEach((el) => (el.onclick = (e) => { e.preventDefault(); ctx.go(el.dataset.go!, { subtest: el.dataset.sub }); }));
    target.querySelectorAll<HTMLElement>('[data-sec]').forEach((el) => (el.onclick = () => { section = el.dataset.sec as AppSection; ctx.setSection?.(section); draw(); }));
    const sel = target.querySelector<HTMLSelectElement>('#trendf');
    const hs = forSection(h, section);
    if (sel) sel.onchange = () => { target.querySelector('#trend')!.innerHTML = trendHtml(trend(hs, sel.value), sel.value); };
  };
  draw();
  return h;
}

// ------------------------------------------------------------------ missed-question review
export const REVIEW_PAGE = 10;

function missedHeader(m: MissedItem, setNo: number | undefined): string {
  const sec = sectionInfo(sectionOfSubtest(m.subtest)).short;
  const where = m.kind === 'full_test' ? `${sec} Full Test form ${setNo ?? '?'}` : sectionOfSubtest(m.subtest) === 'RC' ? `passage ${setNo ?? '?'} drill` : `drill set ${setNo ?? '?'}`;
  const yours = m.choice === null ? 'left blank' : `you chose ${L[m.choice]}`;
  return `${esc(subtestShort(m.subtest))} &middot; ${where}, ${day(m.when)} &middot; ${yours}${m.timesMissed > 1 ? ` &middot; missed ${m.timesMissed} times` : ''}`;
}

/** A review card for one missed item, before the figure has been drawn. */
export function reviewCardShell(m: MissedItem, i: number, setNo: number | undefined): string {
  return `<div class="q rv" id="rv${i}" data-item="${esc(m.itemId)}"><div class="qh"><span class="qn">${i + 1}</span><span class="qp note">${missedHeader(m, setNo)}</span><span class="chip ${m.fixed ? 'ok' : ''}" data-chip>${m.fixed ? 'Fixed' : 'To fix'}</span></div>
  <div class="rvbody"><p class="note">Drawing the question...</p></div></div>`;
}

/** Body of a review card: the exact item, the student's choice, the answer, the explanation. */
export function reviewBodyHtml(item: Item, m: MissedItem): string {
  const opts = item.options.map((o, k) => {
    const cls = k === item.answer ? 'right' : k === m.choice ? 'wrong' : '';
    const tag = k === item.answer ? '<span class="tag ok">Correct answer</span>' : k === m.choice ? '<span class="tag bad">Your answer</span>' : '';
    return `<div class="opt ${cls}" data-k="${k}"><span class="lt">${L[k]}</span>${o}${tag}</div>`;
  }).join('');
  return `<div class="qp rvstem">${item.stem}</div>${item.figure ? `<div class="fig">${item.figure}</div>` : ''}
  <div class="opts ${item.layout === 'list' ? 'list' : item.layout === 'column' ? 'list col' : ''}">${opts}</div>
  <div class="rvbar"><button class="btn sec" data-retry>Try again</button><span class="note" data-msg>${m.choice === null ? 'You left this one blank.' : ''}</span></div>
  <div class="exp">${item.explanation}</div>`;
}

export async function renderReview(ctx: PageCtx, target: HTMLElement, opts: { subtest?: string; show?: 'open' | 'all' } = {}): Promise<void> {
  let h: History;
  try { h = await ctx.store.getHistory(); } catch (e) { target.innerHTML = `<div class="panel"><span class="note err">Could not read your progress: ${esc(String(e))}</span></div>`; return; }
  if (!ctx.active()) return;
  const setOf = new Map(h.sessions.map((s) => [s.id, s.setNo]));
  let sub = opts.subtest && SUBTESTS.includes(opts.subtest) ? opts.subtest : 'all';
  let show: 'open' | 'all' = opts.show ?? 'open';
  const all = missedItems(h);

  const draw = () => {
    const list = all.filter((m) => (sub === 'all' || m.subtest === sub) && (show === 'all' || !m.fixed));
    const open = all.filter((m) => !m.fixed).length;
    target.innerHTML = `<div class="bar"><div class="setsel">Show <select id="rvsub" class="lvl"><option value="all">All sections</option>${APP_SECTIONS.map((g) => `<optgroup label="${esc(g.name)}">${subtestsOf(g.id).map((s) => `<option value="${s}" ${s === sub ? 'selected' : ''}>${esc(subtestShort(s))}</option>`).join('')}</optgroup>`).join('')}</select>
      <select id="rvshow" class="lvl"><option value="open" ${show === 'open' ? 'selected' : ''}>Still to fix</option><option value="all" ${show === 'all' ? 'selected' : ''}>All missed, including fixed</option></select></div>
      <div class="sp"></div><span class="note">${list.length} question${list.length === 1 ? '' : 's'} shown &middot; ${open} still to fix in total</span></div>
      <div id="rvlist"></div><div id="rvmore"></div>`;
    target.querySelector<HTMLSelectElement>('#rvsub')!.onchange = (e) => { sub = (e.target as HTMLSelectElement).value; draw(); };
    target.querySelector<HTMLSelectElement>('#rvshow')!.onchange = (e) => { show = (e.target as HTMLSelectElement).value as 'open' | 'all'; draw(); };
    const listEl = target.querySelector<HTMLElement>('#rvlist')!, moreEl = target.querySelector<HTMLElement>('#rvmore')!;
    if (!list.length) {
      listEl.innerHTML = `<div class="panel"><p class="note" style="margin:0">${all.length ? 'Nothing left to fix here. Switch to "All missed" to look back at questions you have already fixed.' : 'No missed questions yet. Questions you get wrong in drills and Full Tests show up here so you can study and retry them.'}</p></div>`;
      return;
    }
    let shown = 0;
    const page = () => {
      const slice = list.slice(shown, shown + REVIEW_PAGE);
      const base = shown;
      listEl.insertAdjacentHTML('beforeend', slice.map((m, j) => reviewCardShell(m, base + j, setOf.get(m.sessionId))).join(''));
      shown += slice.length;
      moreEl.innerHTML = shown < list.length ? `<button class="btn sec" id="rvnext">Show ${Math.min(REVIEW_PAGE, list.length - shown)} more</button>` : '';
      const nb = moreEl.querySelector<HTMLButtonElement>('#rvnext'); if (nb) nb.onclick = page;
      buildItems(slice.map((m) => m.itemId), (j, item, err) => {
        if (!ctx.active()) return;
        const card = listEl.querySelector<HTMLElement>(`#rv${base + j}`);
        if (!card) return;
        const body = card.querySelector<HTMLElement>('.rvbody')!;
        if (!item) { body.innerHTML = `<p class="note err">Could not draw this question: ${esc(err ?? 'unknown error')}</p>`; return; }
        wireCard(ctx, card, body, item, slice[j]);
      });
    };
    page();
  };
  draw();
}

/** Show the item with marks; "Try again" clears the marks and grades the next pick. */
function wireCard(ctx: PageCtx, card: HTMLElement, body: HTMLElement, item: Item, m: MissedItem) {
  body.innerHTML = reviewBodyHtml(item, m);
  // Reading: scroll the passage to the paragraph that answers the question.
  const cite = body.querySelector<HTMLElement>('.rcp .cite');
  if (cite) cite.parentElement!.scrollTop = Math.max(0, cite.offsetTop - 10);
  const exp = body.querySelector<HTMLElement>('.exp')!, msg = body.querySelector<HTMLElement>('[data-msg]')!;
  const chip = card.querySelector<HTMLElement>('[data-chip]')!;
  const optEls = Array.from(body.querySelectorAll<HTMLElement>('.opt'));
  const retry = body.querySelector<HTMLButtonElement>('[data-retry]')!;
  let t0 = 0, armed = false;
  retry.onclick = () => {
    armed = true; t0 = Date.now();
    optEls.forEach((o) => { o.classList.remove('right', 'wrong', 'sel'); o.querySelector('.tag')?.remove(); o.classList.add('pick'); });
    exp.hidden = true; retry.hidden = true;
    msg.innerHTML = 'Pick an answer.';
  };
  optEls.forEach((o) => (o.onclick = () => {
    if (!armed) return;
    armed = false;
    const k = +o.dataset.k!, ok = k === item.answer;
    optEls.forEach((e) => { e.classList.remove('pick'); const j = +e.dataset.k!; if (j === item.answer) e.classList.add('right'); else if (j === k) e.classList.add('wrong'); });
    exp.hidden = false; retry.hidden = false; retry.textContent = 'Try again';
    msg.innerHTML = ok ? '<span class="mark ok">Correct.</span>' : `<span class="mark bad">Not yet: the answer is ${L[item.answer]}.</span>`;
    m.retries++; m.fixed = ok;
    chip.textContent = ok ? 'Fixed' : 'To fix'; chip.classList.toggle('ok', ok);
    ctx.store.saveReview({ itemId: m.itemId, subtest: m.subtest, choice: k, answer: item.answer, msSpent: Date.now() - t0, timestamp: new Date().toISOString() })
      .catch((e) => { msg.insertAdjacentHTML('beforeend', ` <span class="note err">Could not save this retry: ${esc(String(e))}</span>`); });
  }));
}
