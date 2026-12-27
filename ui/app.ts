// Dolphin Preparation UI. This is the prototype's UI carried over unchanged in look and behaviour,
// with Phase 2 additions only:
//   1. every graded drill set and Full Test is saved to SQLite (attempts + session),
//   2. the last set number is remembered between runs (settings table),
//   3. a "My Progress" tab with Export (Save dialog) and Uninstall.
// Phase 6: My Progress is now the student's dashboard, and "Review" lists missed questions
// (ui/dashboard.ts).
import './styles.css';
import { SECTIONS, type ProtoQuestion, type ProtoSection } from '../core/prototype/generators.js';
import type { Item } from '../core/items';
import { setIds, type EngineSubtest, type LevelChoice } from '../core/pat/ids';
import { ENGINE_RULES } from '../core/pat/rules';
import { buildItems as buildEngineItems, warmUp } from './item-source';
import { DRILL_SET_SIZE, PAT_FULL_TEST, timeLimitSeconds } from '../core/test-settings';
import { SessionRecorder } from './session-recorder';
import { store, type SessionInput, type Summary } from './storage';
import { renderDashboard, renderReview } from './dashboard';
import { resolveSciItem, sciFormIds, sciSetIds, pool } from '../core/sci/registry';
import { BANKS } from '../core/sci/registry';
import { TEMPLATES } from '../core/sci/templates';
import { SCI_GEN, SECTION_INFO, topicById, topicsOf, type SciSection } from '../core/sci/topics';
import { APP_SECTIONS, subtestLabel, type AppSection } from '../core/sections';
import { toolButtons, wireTools, closeTools } from './sci-tools';
import { PASSAGES } from '../core/rc/bank';
import { formPassages, passageHtml, passageItemIds, resolveRcItem, uniqueForms } from '../core/rc/registry';
import { RC_AREAS, RC_INFO, RC_TYPES } from '../core/rc/topics';
import { wireHighlighter } from './rc-tools';

type Answers = Record<number, number>;
const $ = (id: string) => document.getElementById(id) as HTMLElement & HTMLInputElement & HTMLButtonElement;
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

const app = $('app'), nav = $('nav');
const state = {
  tab: 'home', set: 1, level: 'mixed' as LevelChoice, reviewSubtest: undefined as string | undefined,
  /** Section shown in the second nav row (and the dashboard's default). */
  section: 'PAT' as AppSection,
  /** Topic chosen for science drills, per section ('all' = every topic). */
  topic: { BIO: 'all', CHEM: 'all', LU: 'all', QR: 'all' } as Record<SciSection, string>,
  /** Reading passage drilled last (1-based number in the bank). */
  passage: 1,
};
/** Reading Comprehension tabs. */
const RC_TABS: Record<string, 'home' | 'drill' | 'test'> = { rc: 'home', 'rc-drill': 'drill', 'rc-test': 'test' };
/** Science and Language Usage tabs: '<gen>' overview, '<gen>-drill', '<gen>-test' (gen = bio | chem | lu). */
const SCI_TABS: Record<string, { section: SciSection; page: 'home' | 'drill' | 'test' }> = {
  bio: { section: 'BIO', page: 'home' }, 'bio-drill': { section: 'BIO', page: 'drill' }, 'bio-test': { section: 'BIO', page: 'test' },
  chem: { section: 'CHEM', page: 'home' }, 'chem-drill': { section: 'CHEM', page: 'drill' }, 'chem-test': { section: 'CHEM', page: 'test' },
  lu: { section: 'LU', page: 'home' }, 'lu-drill': { section: 'LU', page: 'drill' }, 'lu-test': { section: 'LU', page: 'test' },
  qr: { section: 'QR', page: 'home' }, 'qr-drill': { section: 'QR', page: 'drill' }, 'qr-test': { section: 'QR', page: 'test' },
};
const genOf = (s: SciSection) => SCI_GEN[s];
const sectionHome = (s: AppSection) => (s === 'PAT' ? 'home' : s === 'RC' ? 'rc' : genOf(s));
function sectionOfTab(t: string): AppSection | null {
  if (SCI_TABS[t]) return SCI_TABS[t].section;
  if (RC_TABS[t]) return 'RC';
  if (t === 'home' || t === 'test' || SECTIONS.some((x) => x.id === t)) return 'PAT';
  return null; // My Progress, Review: keep the current section
}

/**
 * Item -> the card shape the prototype UI already draws. `pos` is the 0-based place on the
 * page. Question groups (Cube Counting) show the figure once, on the group's first card.
 */
const toQ = (it: Item, pos: number): ProtoQuestion => {
  const g = it.group;
  const lead = !g ? '' : g.index === 0
    ? `<span class="grp">Questions ${pos + 1} to ${pos + g.size} use this figure.</span> `
    : `<span class="grp">Figure above (Q${pos - g.index + 1}).</span> `;
  return { prompt: lead + it.stem, figure: g && g.index > 0 ? '' : it.figure, options: it.options, layout: it.layout, answer: it.answer, explain: it.explanation };
};
/** Section rule text: every subtest now uses the official-style instructions. */
const ruleOf = (sec: ProtoSection) => ENGINE_RULES[sec.id];
const LEVEL_LABEL: Record<string, string> = { mixed: 'Mixed (easy to hard)', 1: 'Level 1 (easier)', 2: 'Level 2', 3: 'Level 3 (harder)' };
let timerId: ReturnType<typeof setInterval> | null = null;

function tabs() {
  const sec = sectionOfTab(state.tab);
  // 'Quantitative' alone in the top row so all eight buttons fit on one line at 1280 px.
  const row1 = [...APP_SECTIONS.map((s) => [sectionHome(s.id), s.id === 'QR' ? 'Quantitative' : s.name, sec === s.id]), ['data', 'My Progress', state.tab === 'data'], ['review', 'Review', state.tab === 'review']] as Array<[string, string, boolean]>;
  const sub: string[][] = state.section === 'PAT'
    ? [['home', 'Overview'], ...SECTIONS.map((s) => [s.id, s.short]), ['test', 'Full Test']]
    : state.section === 'RC' ? [['rc', 'Overview'], ['rc-drill', 'Passage drill'], ['rc-test', 'Full Test']]
    : [[genOf(state.section as SciSection), 'Overview'], [genOf(state.section as SciSection) + '-drill', 'Drill by topic'], [genOf(state.section as SciSection) + '-test', 'Full Test']];
  nav.innerHTML = `<div class="nrow1">${row1.map(([id, n, on]) => `<button class="sec ${on ? 'on' : ''}" data-t="${id}">${n}</button>`).join('')}</div>
  ${sec ? `<div class="nrow2">${sub.map(([id, n]) => `<button class="${state.tab === id ? 'on' : ''}" data-t="${id}">${n}</button>`).join('')}</div>` : ''}`;
  nav.querySelectorAll<HTMLButtonElement>('button').forEach((b) => (b.onclick = () => go(b.dataset.t!)));
}
function go(t: string, opts: { subtest?: string } = {}) {
  state.tab = t;
  const before = state.section;
  state.section = sectionOfTab(t) ?? state.section;
  if (state.section !== before) store.setSetting('last_section', state.section).catch(() => {});
  state.reviewSubtest = opts.subtest;
  closeTools();
  if (timerId) { clearInterval(timerId); timerId = null; }
  tabs(); render(); window.scrollTo(0, 0);
  try { history.replaceState(null, '', '#' + t); } catch { /* ignore */ }
}
function fmt(s: number) { const m = Math.floor(s / 60), x = s % 60; return m + ':' + String(x).padStart(2, '0'); }
function setSet(n: number) {
  state.set = n;
  store.setSetting('last_set', String(n)).catch(() => {});
}

function qCard(q: ProtoQuestion, gi: number, label: string) {
  const L = 'ABCDE';
  return `<div class="q" id="q${gi}"><div class="qh"><span class="qn">${label}</span><span class="qp">${q.prompt}</span><button class="link" data-reveal="${gi}">Show answer</button></div>
  ${q.figure ? `<div class="fig">${q.figure}</div>` : ''}
  <div class="opts ${q.layout === 'list' ? 'list' : q.layout === 'column' ? 'list col' : ''}">${q.options.map((o, i) => `<div class="opt" data-q="${gi}" data-i="${i}"><span class="lt">${L[i]}</span>${o}</div>`).join('')}</div>
  <div class="exp" hidden></div></div>`;
}
function wire(qs: ProtoQuestion[], answers: Answers, onPick: ((g: number) => void) | null, onReveal?: (g: number) => void, root: HTMLElement = app) {
  root.querySelectorAll<HTMLElement>('.opt').forEach((el) => (el.onclick = () => {
    const g = +el.dataset.q!, i = +el.dataset.i!; const card = $('q' + g);
    if (card.dataset.locked) return;
    answers[g] = i;
    card.querySelectorAll<HTMLElement>('.opt').forEach((o) => o.classList.toggle('sel', +o.dataset.i! === i));
    onPick && onPick(g);
  }));
  root.querySelectorAll<HTMLElement>('[data-reveal]').forEach((b) => (b.onclick = () => {
    const g = +b.dataset.reveal!; onReveal && onReveal(g); reveal(qs, answers, g);
  }));
}
function reveal(qs: ProtoQuestion[], answers: Answers, g: number) {
  const q = qs[g], card = $('q' + g), L = 'ABCDE'; card.dataset.locked = '1';
  card.querySelectorAll<HTMLElement>('.opt').forEach((o) => {
    const i = +o.dataset.i!; o.classList.remove('sel');
    if (i === q.answer) o.classList.add('right'); else if (i === answers[g]) o.classList.add('wrong');
  });
  const ok = answers[g] === q.answer; if (answers[g] !== undefined) card.classList.add(ok ? 'ok' : 'bad');
  const btn = card.querySelector('[data-reveal]');
  if (btn) btn.outerHTML = answers[g] === undefined ? `<span class="mark">Answer ${L[q.answer]}</span>` : `<span class="mark ${ok ? 'ok' : 'bad'}">${ok ? 'Correct' : 'Incorrect, answer ' + L[q.answer]}</span>`;
  const e = card.querySelector<HTMLElement>('.exp')!; e.innerHTML = q.explain; e.hidden = false;
}

/** Save a finished session and show a one-line status under the score. */
function persist(rec: SessionRecorder, answers: Answers, statusEl: HTMLElement, secondsUsed?: number) {
  const session = rec.finish(answers, secondsUsed);
  statusEl.innerHTML = '<span class="note">Saving to your progress...</span>';
  store.saveSession(session).then(
    () => { statusEl.innerHTML = store.persistent ? '<span class="note saved">Saved to My Progress.</span>' : '<span class="note">Preview mode: results are not saved.</span>'; },
    (e) => { statusEl.innerHTML = `<span class="note err">Could not save this result: ${esc(String(e))}</span>`; },
  );
}

function home() {
  app.innerHTML = `<div class="panel rule"><b>How to use this bank.</b> Pick a subtest to drill it, or take the Full Test (90 questions, 67:30, timed at the ATDH pace). Choose a set number, answer the questions, then press <b>Grade set</b> to see the score and a short explanation for every item. Use <b>Show answer</b> on a single question when studying untimed.<br><br>
  <b>Pacing target:</b> the ATDH Perceptual Ability section is 60 questions in 45 minutes, so 45 seconds per question. The Full Test here keeps all 90 questions and gives the same 45 seconds each. Angles and cube counting should go faster to bank time for apertures and paper folding.</div>
  <div class="grid6">${SECTIONS.map((s, i) => `<div class="tile" data-t="${s.id}"><h3>${i + 1}. ${s.name}</h3><p>${ruleOf(s).split('. ')[0]}.</p></div>`).join('')}
  <div class="tile" data-t="test"><h3>Full Practice Test</h3><p>All six subtests, 15 questions each, 67:30 timer at ATDH pace, score breakdown by subtest.</p></div></div>
  <p class="note" style="margin-top:16px">Questions are generated from geometric rules, so every answer is computed rather than typed by hand. Apertures, View Recognition and Spatial Relations are drawn in the official style by a 3D drawing engine (line art, dotted hidden lines, gray faces), with three difficulty levels. Angle Ranking, Paper Folding and Cube Counting follow the official rules too: thin angles with unequal arms, two or more folds with Fold and Hole Punch panels, and straight-on cube figures with two or three questions each.</p>`;
  app.querySelectorAll<HTMLElement>('.tile').forEach((t) => (t.onclick = () => go(t.dataset.t!)));
}

function section(sec: ProtoSection) { engineSection(sec); }

/** Drill page: items arrive one by one from the item worker (generated subtests). */
function engineSection(sec: ProtoSection) {
  const sub = sec.id as EngineSubtest;
  const n = DRILL_SET_SIZE;
  const ids = setIds(sub, state.set, n, state.level);
  const qs: ProtoQuestion[] = new Array(n);
  const answers: Answers = {};
  const recItems = ids.map((id) => ({ id, subtest: sub, answer: -1 }));
  const rec = new SessionRecorder(recItems, { kind: 'drill', section: 'PAT', subtest: sub, setNo: state.set, timeLimitS: null });
  const levelOpts = (['mixed', 1, 2, 3] as LevelChoice[]).map((l) => `<option value="${l}" ${String(l) === String(state.level) ? 'selected' : ''}>${LEVEL_LABEL[String(l)]}</option>`).join('');
  app.innerHTML = `<div class="panel rule"><b>${sec.name}.</b> ${ruleOf(sec)}</div>
  <div class="bar"><div class="setsel">Set <input type="number" min="1" max="9999" id="setn" value="${state.set}"><button class="btn sec" id="prev">◀</button><button class="btn sec" id="next">▶</button><button class="btn sec" id="rnd">Random</button>
  <select id="lvl" class="lvl" title="Difficulty">${levelOpts}</select></div>
  <div class="sp"></div><span class="timer" id="tm">0:00</span><span id="prog" class="note">Drawing questions...</span><button class="btn" id="grade" disabled>Grade set</button></div>
  <div id="qs">${ids.map((_, i) => `<div class="q loading" id="q${i}"><div class="qh"><span class="qn">Q${i + 1}</span><span class="qp note">Drawing question ${i + 1}...</span></div></div>`).join('')}</div><div id="res"></div>`;
  const setTo = (v: number) => { setSet(Math.max(1, Math.min(9999, v | 0 || 1))); render(); };
  $('setn').onchange = (e) => setTo(+(e.target as HTMLInputElement).value);
  $('prev').onclick = () => setTo(state.set - 1); $('next').onclick = () => setTo(state.set + 1);
  $('rnd').onclick = () => setTo(1 + Math.floor(Math.random() * 9999));
  $('lvl').onchange = (e) => {
    const v = (e.target as HTMLSelectElement).value;
    state.level = v === 'mixed' ? 'mixed' : (+v as 1 | 2 | 3);
    store.setSetting('drill_level', String(state.level)).catch(() => {});
    render();
  };
  const tab = state.tab;
  let t0 = 0, ready = 0, failed = 0;
  const tm = $('tm');
  const progress = () => { $('prog').textContent = ready + failed < n ? `Drawing ${ready + failed + 1} of ${n}...` : Object.keys(answers).length + ` / ${n} answered`; };
  buildEngineItems(ids, (i, item, err) => {
    if (state.tab !== tab || !document.getElementById('q' + i)) return;
    const holder = $('q' + i);
    if (!item) { failed++; holder.innerHTML = `<div class="qh"><span class="qn">Q${i + 1}</span><span class="qp note err">Could not draw this question: ${esc(err ?? 'unknown error')}</span></div>`; progress(); return; }
    qs[i] = toQ(item, i);
    recItems[i].answer = item.answer;
    holder.outerHTML = qCard(qs[i], i, 'Q' + (i + 1));
    wire(qs, answers, (g) => { rec.pick(g); progress(); }, (g) => rec.reveal(g), $('q' + i));
    if (!t0) { t0 = Date.now(); timerId = setInterval(() => (tm.textContent = fmt(Math.floor((Date.now() - t0) / 1000))), 1000); }
    ready++; progress();
    if (ready + failed === n) $('grade').disabled = ready === 0;
  });
  $('grade').onclick = () => {
    if (timerId) clearInterval(timerId); timerId = null;
    const idx = qs.map((_q, i) => i).filter((i) => qs[i]);
    idx.forEach((i) => { if (!$('q' + i).dataset.locked) reveal(qs, answers, i); });
    const c = idx.filter((i) => answers[i] === qs[i].answer).length, m = idx.length;
    const secs = Math.floor((Date.now() - (t0 || Date.now())) / 1000);
    $('grade').disabled = true;
    $('res').innerHTML = `<div class="panel"><span class="score">Score: ${c} / ${m} (${Math.round(c / Math.max(1, m) * 100)}%)</span> &nbsp; Time ${fmt(secs)} (${Math.round(secs / Math.max(1, m))} s per question; ATDH target 45 s)<div id="saved"></div></div>`;
    $('prog').innerHTML = `<span class="score">${c} / ${m}</span>`;
    persist(rec, answers, $('saved'), secs);
  };
}

function test() {
  const cfg = PAT_FULL_TEST; const limit = timeLimitSeconds(cfg);
  app.innerHTML = `<div class="panel rule"><b>Full Practice Test.</b> 90 questions in the official order: Apertures, View Recognition, Angle Discrimination, Paper Folding, Cube Counting, Spatial Relations. The timer is set to the ATDH pace of 45 seconds per question, so you have 67 minutes 30 seconds. (The real section is 60 questions in 45 minutes.) Answers are graded when you submit or when time runs out.</div>
  <div class="bar"><div class="setsel">Test form <input type="number" min="1" max="9999" id="setn" value="${state.set}"></div><div class="sp"></div><button class="btn" id="start">Start test</button></div><div id="tq"></div>`;
  $('setn').onchange = (e) => { setSet(Math.max(1, +(e.target as HTMLInputElement).value | 0 || 1)); };
  $('start').onclick = async () => {
    const form = state.set; const seedSet = form + cfg.formSeedOffset;
    const all: ProtoQuestion[] = [], secOf: number[] = [], ids: string[] = [];
    // Every subtest comes from its generator, on the fixed easy-to-hard curve.
    const engineIds: string[] = [], enginePos: number[] = [];
    SECTIONS.forEach((s, si) => {
      for (const id of setIds(s.id, seedSet, cfg.mix[s.id], 'mixed')) { enginePos.push(all.length); engineIds.push(id); all.push(null as unknown as ProtoQuestion); secOf.push(si); ids.push(id); }
    });
    ($('start') as HTMLButtonElement).disabled = true;
    const tqEl = $('tq');
    let done0 = 0, bad = 0;
    tqEl.innerHTML = `<div class="panel"><span class="note" id="prep">Preparing the test: drawing 0 of ${engineIds.length} figures...</span></div>`;
    await buildEngineItems(engineIds, (i, item) => {
      if (item) all[enginePos[i]] = toQ(item, enginePos[i]); else bad++;
      done0++;
      const p = document.getElementById('prep'); if (p) p.textContent = `Preparing the test: drawing ${done0} of ${engineIds.length} figures...`;
    });
    if (state.tab !== 'test') return;
    if (bad) { tqEl.innerHTML = `<div class="panel"><span class="note err">${bad} figure(s) could not be drawn, so the test cannot start. Try another form number.</span></div>`; ($('start') as HTMLButtonElement).disabled = false; return; }
    const answers: Answers = {};
    const rec = new SessionRecorder(
      all.map((q, i) => ({ id: ids[i], subtest: SECTIONS[secOf[i]].id, answer: q.answer })),
      { kind: 'full_test', section: 'PAT', subtest: null, setNo: form, timeLimitS: limit },
    );
    let left = limit; const bar = app.querySelector<HTMLElement>('.bar')!;
    bar.innerHTML = `<span class="note">Form ${form}</span><div class="sp"></div><span class="timer" id="tm">${fmt(limit)}</span><span id="prog" class="note">0 / ${all.length} answered</span><button class="btn" id="submit">Submit test</button>`;
    let html = ''; let gi = 0;
    SECTIONS.forEach((s, si) => { html += `<div class="panel rule"><b>Part ${si + 1}: ${s.name}.</b> ${ruleOf(s)}</div>`; for (let k = 0; k < cfg.mix[s.id]; k++) { html += qCard(all[gi], gi, 'Q' + (gi + 1)); gi++; } });
    $('tq').innerHTML = html;
    wire(all, answers, (g) => { rec.pick(g); $('prog').textContent = Object.keys(answers).length + ` / ${all.length} answered`; });
    app.querySelectorAll('[data-reveal]').forEach((b) => b.remove());
    const tm = $('tm'); let done = false;
    const finish = () => {
      if (done) return; done = true;
      if (timerId) clearInterval(timerId); timerId = null; all.forEach((_q, i) => reveal(all, answers, i));
      const per = SECTIONS.map((s, si) => { let c = 0; all.forEach((q, i) => { if (secOf[i] === si && answers[i] === q.answer) c++; }); return c; });
      const tot = per.reduce((a, b) => a + b, 0);
      const used = limit - left;
      $('submit').disabled = true;
      const res = `<div class="panel"><span class="score">Total: ${tot} / ${all.length} (${Math.round(tot / all.length * 100)}%)</span> &nbsp; Time used ${fmt(used)}<div id="saved"></div><table class="res" style="margin-top:10px"><tr><th>Section</th><th>Correct</th><th>%</th></tr>${SECTIONS.map((s, si) => `<tr><td>${s.name}</td><td>${per[si]} / ${cfg.mix[s.id]}</td><td>${Math.round(per[si] / cfg.mix[s.id] * 100)}%</td></tr>`).join('')}</table><p class="note">Review the explanations below each question. Sections under 70% are the ones to drill next.</p></div>`;
      $('tq').insertAdjacentHTML('afterbegin', res); window.scrollTo(0, 0);
      persist(rec, answers, $('saved'), used);
    };
    timerId = setInterval(() => { left--; tm.textContent = fmt(Math.max(0, left)); if (left <= 0) finish(); }, 1000);
    $('submit').onclick = finish;
  };
}

// ---------- My Progress (Phase 2): saved sessions, export, uninstall ----------
const subtestName = (id: string | null, section?: string) => (id ? subtestLabel(id) : `${APP_SECTIONS.find((s) => s.id === section)?.short ?? 'Perceptual Ability'} Full Test`);
const when = (iso: string) => { const d = new Date(iso); return isNaN(+d) ? iso : d.toLocaleString(); };

function sessionsTable(s: Summary) {
  if (!s.recent.length) return '<p class="note">Nothing saved yet. Grade a drill set or finish a Full Test and it will appear here.</p>';
  return `<table class="res"><tr><th>When</th><th>Practice</th><th>Set / form</th><th>Score</th><th>Time</th></tr>${s.recent.map((r) =>
    `<tr><td>${esc(when(r.startedAt))}</td><td>${esc(subtestName(r.subtest, r.section))}</td><td>${r.setNo}</td><td>${r.correctCount} / ${r.itemCount} (${Math.round(r.correctCount / Math.max(1, r.itemCount) * 100)}%)</td><td>${fmt(r.secondsUsed)}</td></tr>`).join('')}</table>`;
}

async function data() {
  app.innerHTML = `<div class="panel rule"><b>My Progress.</b> Every graded drill set and Full Test is saved on this computer. Pick a section below to see your accuracy and time per question against the ATDH pace (75 seconds for Reading Comprehension, reading time included; 45 seconds for Language Usage and Perceptual Ability; about 68 seconds for Quantitative Reasoning; 60 seconds for Biology and Chemistry), your score over time, and the questions to review.</div><div id="dash"><p class="note">Loading...</p></div><div id="dbody"></div>`;
  const ctx = { root: app, store, active: () => state.tab === 'data', go, section: state.section, setSection: (s: AppSection) => { state.section = s; tabs(); } };
  await renderDashboard(ctx, $('dash'));
  if (state.tab !== 'data') return;
  let s: Summary, info;
  try { [s, info] = await Promise.all([store.getSummary(), store.appInfo()]); }
  catch (e) { $('dbody').innerHTML = `<div class="panel"><span class="note err">Could not read your progress: ${esc(String(e))}</span></div>`; return; }
  if (state.tab !== 'data') return;
  $('dbody').innerHTML = `
  <div class="panel"><div class="bar" style="position:static;border:0;padding:0;margin:0 0 10px"><b>Recent sessions</b> <span class="note">${s.sessionCount} saved, ${s.attemptCount} questions</span><div class="sp"></div><button class="btn" id="export">Export my progress (CSV)</button></div>
  <div id="exportmsg"></div>${sessionsTable(s)}</div>
  <div class="panel"><h3 style="margin:0 0 6px;font-size:15px">Uninstall Dolphin Preparation</h3>
  <p class="note" style="margin:0 0 10px">Removes the app from this computer and <b>deletes your saved progress</b>. Files you exported stay where you saved them.</p>
  <button class="btn sec danger" id="uninst">Uninstall...</button><div id="uconfirm"></div></div>
  <p class="note">Version ${esc(info.version)} &middot; Data folder: ${esc(info.dataDir)}</p>`;
  const doExport = async (msgEl: HTMLElement) => {
    msgEl.innerHTML = '<span class="note">Choose where to save the file...</span>';
    try {
      const p = await store.exportProgress();
      msgEl.innerHTML = p ? `<span class="note saved">Exported to ${esc(p)}</span>` : '<span class="note">Export cancelled.</span>';
      return !!p;
    } catch (e) { msgEl.innerHTML = `<span class="note err">${esc(String(e))}</span>`; return false; }
  };
  $('export').onclick = () => doExport($('exportmsg'));
  $('uninst').onclick = () => {
    $('uconfirm').innerHTML = `<div class="confirm"><p><b>Uninstall Dolphin Preparation and delete your saved progress?</b> This cannot be undone.</p>
      <div class="row" style="justify-content:flex-start"><button class="btn sec" id="uexp">Export my progress first</button><button class="btn danger" id="ugo">Uninstall now</button><button class="btn sec" id="uno">Cancel</button></div><div id="umsg"></div></div>`;
    $('uexp').onclick = () => doExport($('umsg'));
    $('uno').onclick = () => { $('uconfirm').innerHTML = ''; };
    $('ugo').onclick = async () => {
      $('ugo').disabled = true; $('umsg').innerHTML = '<span class="note">Starting the uninstaller...</span>';
      try { await store.uninstall(); } catch (e) { $('ugo').disabled = false; $('umsg').innerHTML = `<span class="note err">${esc(String(e))}</span>`; }
    };
  };
}

function review() {
  app.innerHTML = `<div class="panel rule"><b>Review missed questions.</b> Every question you got wrong (or left blank in a Full Test) is drawn again exactly as you saw it, with your answer, the correct answer and the explanation. Study it, then press <b>Try again</b>. A question counts as fixed once you answer it correctly; retries do not change your scores.</div><div id="rv"><p class="note">Loading...</p></div>`;
  renderReview({ root: app, store, active: () => state.tab === 'review', go }, $('rv'), { subtest: state.reviewSubtest });
}

// ---------- Module 2: Biology and General Chemistry (and Module 4: Language Usage) ----------
const bankCount = (sec: SciSection, topic: string) => BANKS[sec].filter((q) => q.topic === topic).length;
const tmplCount = (topic: string) => TEMPLATES.filter((t) => t.topic === topic).length;
const secTemplates = (sec: SciSection) => TEMPLATES.filter((t) => topicById(t.topic)?.section === sec).length;
/** Sections with an on-screen calculator on the real test. */
const hasTools = (sec: SciSection) => sec === 'CHEM' || sec === 'QR';

function sciRule(sec: SciSection): string {
  const info = SECTION_INFO[sec];
  if (sec === 'QR') return `<b>${info.name}.</b> The ATDH ${info.name} section has ${info.items} multiple-choice questions in ${info.minutes} minutes, a little over a minute per question, at the level of high school Algebra I and II. It covers algebra, probability and statistics, reading tables and graphs, and word problems. Each question has four choices (A to D), and numeric choices are listed from smallest to largest. On the real test you get an on-screen calculator and note boards; use the <b>Calculator</b> button here and scratch paper.`;
  if (sec === 'LU') return `<b>${info.name}.</b> The ATDH ${info.name} section comes right after Reading: ${info.items} multiple-choice questions in ${info.minutes} minutes, so about ${info.secondsPerItem} seconds per question. Questions use standard American English at about a first-year college level. Most ask you to find or fix an error, pick the best word, combine sentences, or keep a formal tone. Each question has four choices (A to D).`;
  return `<b>${info.name}.</b> The ATDH ${info.name} section has ${info.items} multiple-choice questions in ${info.minutes} minutes, so about ${info.secondsPerItem} seconds per question. Each question has four choices (A to D).${sec === 'CHEM' ? ' On the real test you get an on-screen calculator and a periodic table; use the <b>Calculator</b> and <b>Periodic table</b> buttons here the same way.' : ''}`;
}

function sciHome(sec: SciSection) {
  const g = genOf(sec), info = SECTION_INFO[sec];
  const total = BANKS[sec].length;
  const tiles = topicsOf(sec).map((t) => {
    const n = bankCount(sec, t.id), c = tmplCount(t.id);
    return `<div class="tile" data-topic="${t.id}"><h3>${esc(t.name)}</h3><p>${esc(t.covers)}.</p><p class="cnt">${n} question${n === 1 ? '' : 's'}${c ? ` + ${c} ${sec === 'QR' ? 'question' : 'calculation'} type${c === 1 ? '' : 's'} with new numbers every set` : ''}</p></div>`;
  }).join('');
  app.innerHTML = `<div class="panel rule">${sciRule(sec)}<br><br>
  <b>How to use this bank.</b> Pick a topic to drill it, or drill all topics mixed together. Each set number always gives the same questions. Press <b>Grade set</b> to see your score and an explanation for every question, including why each wrong choice is wrong and ${sec === 'LU' ? 'the rule it tests' : 'where to read more in the free OpenStax textbook'}. When you are ready, take a <b>Full Test</b> (${info.items} questions, ${info.minutes} minutes).</div>
  <div class="grid6"><div class="tile" data-topic="all"><h3>All topics, mixed</h3><p>A mixed set from every ${esc(info.name)} topic.</p><p class="cnt">${total} ${sec === 'LU' ? '' : 'written '}questions${secTemplates(sec) ? ` + ${secTemplates(sec)} ${sec === 'QR' ? 'question types' : 'calculation types'} with new numbers` : ''}</p></div>${tiles}
  <div class="tile" data-t="${g}-test"><h3>Full Practice Test</h3><p>${info.items} questions across all topics, ${info.minutes}:00 timer at ATDH pace, score by topic.</p></div></div>
  <p class="note" style="margin-top:16px">Every question here was written for this app from the official ATDH topic outline; none is copied from ADA or prep-book material.${sec === 'CHEM' ? ' Chemistry calculations are generated, and the computer checks every answer.' : sec === 'QR' ? ' Questions marked as generated get new numbers in every set; the computer works out every answer, and each wrong choice is a common mistake. All tables and graphs use made-up data.' : ''}</p>`;
  app.querySelectorAll<HTMLElement>('.tile').forEach((t) => (t.onclick = () => {
    if (t.dataset.topic) { state.topic[sec] = t.dataset.topic; go(`${g}-drill`); } else go(t.dataset.t!);
  }));
}

/** Drill page for a science section: one topic (or all), one set number, graded together. */
function sciDrill(sec: SciSection) {
  const g = genOf(sec), info = SECTION_INFO[sec];
  const topic = state.topic[sec];
  const ids = sciSetIds(sec, topic, state.set, DRILL_SET_SIZE);
  const items = ids.map((id) => resolveSciItem(id));
  const qs = items.map((it, i) => toQ(it, i));
  const n = qs.length;
  const answers: Answers = {};
  const rec = new SessionRecorder(items.map((it) => ({ id: it.id, subtest: it.subtest, answer: it.answer })), {
    kind: 'drill', section: sec, subtest: topic === 'all' ? `${g}-all` : topic, setNo: state.set, timeLimitS: null,
  });
  const topicOpts = [['all', 'All topics, mixed'], ...topicsOf(sec).map((t) => [t.id, t.name])]
    .map(([v, l]) => `<option value="${v}" ${v === topic ? 'selected' : ''}>${esc(l)}</option>`).join('');
  const small = pool(sec, topic).length < DRILL_SET_SIZE && !TEMPLATES.some((t) => topic === 'all' || t.topic === topic);
  const tname = topic === 'all' ? `All ${info.name} topics` : topicById(topic)!.name;
  app.innerHTML = `<div class="panel rule">${sciRule(sec)}${topic !== 'all' ? `<br><span class="note">This topic covers: ${esc(topicById(topic)!.covers)}.</span>` : ''}</div>
  <div class="bar"><div class="setsel"><select id="topic" class="lvl" title="Topic">${topicOpts}</select>
  Set <input type="number" min="1" max="9999" id="setn" value="${state.set}"><button class="btn sec" id="prev">◀</button><button class="btn sec" id="next">▶</button><button class="btn sec" id="rnd">Random</button></div>
  ${hasTools(sec) ? toolButtons(sec === 'CHEM') : ''}<div class="sp"></div><span class="timer" id="tm">0:00</span><span id="prog" class="note">0 / ${n} answered</span><button class="btn" id="grade">Grade set</button></div>
  ${small ? `<p class="note">${esc(tname)} has ${n} question${n === 1 ? '' : 's'} so far; more are being written.</p>` : ''}
  <div id="qs">${qs.map((q, i) => qCard(q, i, 'Q' + (i + 1))).join('')}</div><div id="res"></div>`;
  if (hasTools(sec)) wireTools(app);
  const setTo = (v: number) => { setSet(Math.max(1, Math.min(9999, v | 0 || 1))); render(); };
  $('setn').onchange = (e) => setTo(+(e.target as HTMLInputElement).value);
  $('prev').onclick = () => setTo(state.set - 1); $('next').onclick = () => setTo(state.set + 1);
  $('rnd').onclick = () => setTo(1 + Math.floor(Math.random() * 9999));
  $('topic').onchange = (e) => { state.topic[sec] = (e.target as HTMLSelectElement).value; render(); };
  const t0 = Date.now(); const tm = $('tm');
  timerId = setInterval(() => (tm.textContent = fmt(Math.floor((Date.now() - t0) / 1000))), 1000);
  wire(qs, answers, (i) => { rec.pick(i); $('prog').textContent = Object.keys(answers).length + ` / ${n} answered`; }, (i) => rec.reveal(i));
  $('grade').onclick = () => {
    if (timerId) clearInterval(timerId); timerId = null;
    qs.forEach((_q, i) => { if (!$('q' + i).dataset.locked) reveal(qs, answers, i); });
    const c = qs.filter((q, i) => answers[i] === q.answer).length;
    const secs = Math.floor((Date.now() - t0) / 1000);
    $('grade').disabled = true;
    $('res').innerHTML = `<div class="panel"><span class="score">Score: ${c} / ${n} (${Math.round(c / Math.max(1, n) * 100)}%)</span> &nbsp; Time ${fmt(secs)} (${Math.round(secs / Math.max(1, n))} s per question; ATDH pace ${info.secondsPerItem} s)<div id="saved"></div></div>`;
    $('prog').innerHTML = `<span class="score">${c} / ${n}</span>`;
    persist(rec, answers, $('saved'), secs);
  };
}

function sciTest(sec: SciSection) {
  const info = SECTION_INFO[sec];
  app.innerHTML = `<div class="panel rule"><b>${info.name} Full Practice Test.</b> ${info.items} questions from every topic, in mixed order, with ${fmt(info.minutes * 60)} for ${info.items} questions, the same pace as the ATDH. ${sec === 'CHEM' ? 'The calculator and periodic table are available, as on the real test. ' : sec === 'QR' ? 'The calculator is available, as on the real test. ' : ''}Answers are graded when you submit or when time runs out.</div>
  <div class="bar"><div class="setsel">Test form <input type="number" min="1" max="9999" id="setn" value="${state.set}"></div><div class="sp"></div><button class="btn" id="start">Start test</button></div><div id="tq"></div>`;
  $('setn').onchange = (e) => { setSet(Math.max(1, +(e.target as HTMLInputElement).value | 0 || 1)); };
  $('start').onclick = () => {
    const form = state.set;
    const items = sciFormIds(sec, form).map((id) => resolveSciItem(id));
    const all = items.map((it, i) => toQ(it, i));
    const limit = Math.round(all.length * info.minutes * 60 / info.items);
    const answers: Answers = {};
    const rec = new SessionRecorder(items.map((it) => ({ id: it.id, subtest: it.subtest, answer: it.answer })), { kind: 'full_test', section: sec, subtest: null, setNo: form, timeLimitS: limit });
    let left = limit; const bar = app.querySelector<HTMLElement>('.bar')!;
    bar.innerHTML = `<span class="note">Form ${form}</span>${hasTools(sec) ? toolButtons(sec === 'CHEM') : ''}<div class="sp"></div><span class="timer" id="tm">${fmt(limit)}</span><span id="prog" class="note">0 / ${all.length} answered</span><button class="btn" id="submit">Submit test</button>`;
    if (hasTools(sec)) wireTools(app);
    const short = all.length < info.items ? `<p class="note">The question bank is still growing, so this form has ${all.length} questions instead of ${info.items}. The timer is set to the same pace per question.</p>` : '';
    $('tq').innerHTML = short + all.map((q, i) => qCard(q, i, 'Q' + (i + 1))).join('');
    wire(all, answers, (i) => { rec.pick(i); $('prog').textContent = Object.keys(answers).length + ` / ${all.length} answered`; });
    app.querySelectorAll('[data-reveal]').forEach((b) => b.remove());
    const tm = $('tm'); let done = false;
    const finish = () => {
      if (done) return; done = true;
      if (timerId) clearInterval(timerId); timerId = null; all.forEach((_q, i) => reveal(all, answers, i));
      const rows = topicsOf(sec).map((t) => {
        const idx = items.map((it, i) => (it.subtest === t.id ? i : -1)).filter((i) => i >= 0);
        const c = idx.filter((i) => answers[i] === all[i].answer).length;
        return idx.length ? `<tr><td>${esc(t.name)}</td><td>${c} / ${idx.length}</td><td>${Math.round(c / idx.length * 100)}%</td></tr>` : '';
      }).join('');
      const tot = all.filter((q, i) => answers[i] === q.answer).length;
      const used = limit - left;
      $('submit').disabled = true;
      $('tq').insertAdjacentHTML('afterbegin', `<div class="panel"><span class="score">Total: ${tot} / ${all.length} (${Math.round(tot / all.length * 100)}%)</span> &nbsp; Time used ${fmt(used)}<div id="saved"></div><table class="res" style="margin-top:10px"><tr><th>Topic</th><th>Correct</th><th>%</th></tr>${rows}</table><p class="note">Read the explanations below each question. Topics under 70% are the ones to drill next.</p></div>`);
      window.scrollTo(0, 0);
      persist(rec, answers, $('saved'), used);
    };
    timerId = setInterval(() => { left--; tm.textContent = fmt(Math.max(0, left)); if (left <= 0) finish(); }, 1000);
    $('submit').onclick = finish;
  };
}

// ---------- Module 3: Reading Comprehension ----------
const rcQ = (it: Item): ProtoQuestion => ({ prompt: it.stem, figure: '', options: it.options, layout: it.layout, answer: it.answer, explain: it.explanation });
const rcRule = () => `<b>${RC_INFO.name}.</b> The ATDH starts with this section: ${RC_INFO.items} questions in ${RC_INFO.minutes} minutes, on about ${RC_INFO.passagesPerTest} passages of 450 to 500 words with about ${RC_INFO.questionsPerPassage} questions each. Passages are on science topics, but every answer is in the passage, so no outside knowledge is needed. Paragraphs are numbered and questions often name them. Most questions have four choices (A to D); some ask whether a statement is true, false, or not covered by the passage (A to C). The pace is about ${Math.round(RC_INFO.passageSeconds / 60)} minutes per passage, reading included.`;
const passageLabel = (i: number) => `${i + 1}. ${PASSAGES[i].title}`;
const hlButtons = () => '<button class="btn sec" id="hl">Highlighter: off</button><button class="btn sec" id="hlclear">Clear highlights</button>';

function rcHome() {
  const rows = PASSAGES.map((p, i) => `<tr class="pick" data-p="${i + 1}"><td class="num">${i + 1}</td><td>${esc(p.title)}</td><td>${RC_AREAS[p.area]}</td></tr>`).join('');
  app.innerHTML = `<div class="panel rule">${rcRule()}<br><br>
  <b>How to use this bank.</b> Drill one passage at a time: read it, answer its ${RC_INFO.questionsPerPassage} questions, then press <b>Grade passage</b> to see why each choice is right or wrong and which paragraph holds the answer. When you are ready, take a <b>Full Test</b> (${RC_INFO.passagesPerTest} passages, ${RC_INFO.items} questions, ${RC_INFO.minutes}:00). The highlighter lets you mark key words while you read.</div>
  <div class="grid6"><div class="tile" data-t="rc-drill"><h3>Passage drill</h3><p>One passage and its ${RC_INFO.questionsPerPassage} questions, with a ${Math.round(RC_INFO.passageSeconds / 60)}-minute pace target.</p><p class="cnt">${PASSAGES.length} passages, ${PASSAGES.length * RC_INFO.questionsPerPassage} questions</p></div>
  <div class="tile" data-t="rc-test"><h3>Full Practice Test</h3><p>${RC_INFO.passagesPerTest} passages, ${RC_INFO.items} questions, ${RC_INFO.minutes}:00 timer, score by question type.</p><p class="cnt">${uniqueForms()} form${uniqueForms() === 1 ? '' : 's'} before passages repeat</p></div></div>
  <div class="panel" style="margin-top:16px"><h3 class="h">Question types</h3><table class="res">${RC_TYPES.map((t) => `<tr><td><b>${t.name}</b></td><td>${esc(t.covers)}</td></tr>`).join('')}</table></div>
  <div class="panel"><h3 class="h">Passages</h3><table class="res rclist"><tr><th class="num">#</th><th>Title</th><th>Subject</th></tr>${rows}</table></div>
  <p class="note">Every passage and question here was written for this app; none is copied from ADA, prep-book or published material.</p>`;
  app.querySelectorAll<HTMLElement>('.tile').forEach((t) => (t.onclick = () => go(t.dataset.t!)));
  app.querySelectorAll<HTMLElement>('tr[data-p]').forEach((r) => (r.onclick = () => { setPassage(+r.dataset.p!); go('rc-drill'); }));
}
function setPassage(n: number) {
  state.passage = Math.max(1, Math.min(PASSAGES.length, n | 0 || 1));
  store.setSetting('last_passage', String(state.passage)).catch(() => {});
}

/** One passage, its questions beside it, graded together. */
function rcDrill() {
  const pi = Math.max(0, Math.min(PASSAGES.length - 1, state.passage - 1));
  const p = PASSAGES[pi];
  const items = passageItemIds(p).map((id) => resolveRcItem(id));
  const qs = items.map(rcQ), n = qs.length;
  const answers: Answers = {};
  const rec = new SessionRecorder(items.map((it) => ({ id: it.id, subtest: it.subtest, answer: it.answer })), {
    kind: 'drill', section: 'RC', subtest: 'rc-passage', setNo: pi + 1, timeLimitS: null,
  });
  const opts = PASSAGES.map((_x, i) => `<option value="${i + 1}" ${i === pi ? 'selected' : ''}>${esc(passageLabel(i))}</option>`).join('');
  app.innerHTML = `<div class="bar"><div class="setsel"><select id="psel" class="lvl" title="Passage">${opts}</select><button class="btn sec" id="prev">◀</button><button class="btn sec" id="next">▶</button><button class="btn sec" id="rnd">Random</button></div>
  ${hlButtons()}<div class="sp"></div><span class="timer" id="tm">0:00</span><span id="prog" class="note">0 / ${n} answered</span><button class="btn" id="grade">Grade passage</button></div>
  <div class="rcwrap"><div class="rcpass" id="pass">${passageHtml(p)}</div>
  <div class="rcqs"><p class="note rcnote">${RC_AREAS[p.area]} &middot; pace target ${fmt(RC_INFO.passageSeconds)} for reading and all ${n} questions.</p>${qs.map((q, i) => qCard(q, i, 'Q' + (i + 1))).join('')}<div id="res"></div></div></div>`;
  wireHighlighter($('pass'), $('hl'), $('hlclear'));
  const to = (v: number) => { setPassage(v); render(); };
  $('psel').onchange = (e) => to(+(e.target as HTMLSelectElement).value);
  $('prev').onclick = () => to(pi === 0 ? PASSAGES.length : pi);
  $('next').onclick = () => to(pi + 2 > PASSAGES.length ? 1 : pi + 2);
  $('rnd').onclick = () => to(1 + Math.floor(Math.random() * PASSAGES.length));
  const t0 = Date.now(); const tm = $('tm');
  timerId = setInterval(() => { const s = Math.floor((Date.now() - t0) / 1000); tm.textContent = fmt(s); tm.classList.toggle('over', s > RC_INFO.passageSeconds); }, 1000);
  wire(qs, answers, (i) => { rec.pick(i); $('prog').textContent = Object.keys(answers).length + ` / ${n} answered`; }, (i) => rec.reveal(i));
  $('grade').onclick = () => {
    if (timerId) clearInterval(timerId); timerId = null;
    qs.forEach((_q, i) => { if (!$('q' + i).dataset.locked) reveal(qs, answers, i); });
    const c = qs.filter((q, i) => answers[i] === q.answer).length;
    const secs = Math.floor((Date.now() - t0) / 1000);
    $('grade').disabled = true;
    $('res').innerHTML = `<div class="panel"><span class="score">Score: ${c} / ${n} (${Math.round(c / n * 100)}%)</span> &nbsp; Time ${fmt(secs)} (pace target ${fmt(RC_INFO.passageSeconds)})${typeTable(items, answers)}<div id="saved"></div><button class="btn sec" id="nextp">Next passage ▶</button></div>`;
    $('nextp').onclick = () => to(pi + 2 > PASSAGES.length ? 1 : pi + 2);
    $('prog').innerHTML = `<span class="score">${c} / ${n}</span>`;
    persist(rec, answers, $('saved'), secs);
  };
}

/** Correct / total per question type, for the score panels. */
function typeTable(items: Item[], answers: Answers): string {
  const rows = RC_TYPES.map((t) => {
    const idx = items.map((it, i) => (it.subtest === t.id ? i : -1)).filter((i) => i >= 0);
    const c = idx.filter((i) => answers[i] === items[i].answer).length;
    return idx.length ? `<tr><td>${t.name}</td><td>${c} / ${idx.length}</td><td>${Math.round(c / idx.length * 100)}%</td></tr>` : '';
  }).join('');
  return `<table class="res" style="margin-top:10px"><tr><th>Question type</th><th>Correct</th><th>%</th></tr>${rows}</table>`;
}

/** Full Test: 5 passages, 40 questions, 50 minutes. One passage on screen at a time. */
function rcTest() {
  const forms = uniqueForms();
  app.innerHTML = `<div class="panel rule"><b>${RC_INFO.name} Full Practice Test.</b> ${RC_INFO.passagesPerTest} passages and ${RC_INFO.items} questions in ${RC_INFO.minutes} minutes, the same as the ATDH. Use the passage buttons to move between passages; you can go back to any passage before you submit. Answers are graded when you submit or when time runs out.<br><span class="note">Forms 1 to ${forms} use different passages; after that they repeat.</span></div>
  <div class="bar"><div class="setsel">Test form <input type="number" min="1" max="9999" id="setn" value="${state.set}"></div><div class="sp"></div><button class="btn" id="start">Start test</button></div><div id="tq"></div>`;
  $('setn').onchange = (e) => { setSet(Math.max(1, +(e.target as HTMLInputElement).value | 0 || 1)); };
  $('start').onclick = () => {
    const form = state.set;
    const ps = formPassages(form);
    const items = ps.flatMap((p) => passageItemIds(p).map((id) => resolveRcItem(id)));
    const all = items.map(rcQ);
    const pOf = items.map((it) => ps.findIndex((p) => p.key === it.group!.key));
    const limit = RC_INFO.minutes * 60 * all.length / RC_INFO.items;
    const answers: Answers = {};
    const rec = new SessionRecorder(items.map((it) => ({ id: it.id, subtest: it.subtest, answer: it.answer })), { kind: 'full_test', section: 'RC', subtest: null, setNo: form, timeLimitS: limit });
    let left = limit, cur = 0; const bar = app.querySelector<HTMLElement>('.bar')!;
    bar.innerHTML = `<span class="note">Form ${form}</span><div class="ptabs">${ps.map((_p, k) => `<button class="btn sec" data-pt="${k}">Passage ${k + 1} <span class="cnt" id="pc${k}"></span></button>`).join('')}</div>
      ${hlButtons()}<div class="sp"></div><span class="timer" id="tm">${fmt(limit)}</span><span id="prog" class="note">0 / ${all.length} answered</span><button class="btn" id="submit">Submit test</button>`;
    const short = ps.length < RC_INFO.passagesPerTest ? `<p class="note">The passage bank is still growing, so this form has ${ps.length} passage${ps.length === 1 ? '' : 's'} instead of ${RC_INFO.passagesPerTest}. The timer is set to the same pace.</p>` : '';
    $('tq').innerHTML = `${short}<div id="rcres"></div><div class="rcwrap"><div class="rcpass" id="pass">${ps.map((p, k) => `<div class="rcpg" data-pg="${k}">${passageHtml(p)}</div>`).join('')}</div>
      <div class="rcqs">${ps.map((_p, k) => `<div class="rcpg" data-pg="${k}"><p class="note rcnote">Passage ${k + 1} of ${ps.length}: questions ${k * 8 + 1} to ${k * 8 + 8}.</p>${all.map((q, i) => (pOf[i] === k ? qCard(q, i, 'Q' + (i + 1)) : '')).join('')}
      <div class="row" style="justify-content:space-between">${k > 0 ? `<button class="btn sec" data-pt="${k - 1}">◀ Passage ${k}</button>` : '<span></span>'}${k < ps.length - 1 ? `<button class="btn sec" data-pt="${k + 1}">Passage ${k + 2} ▶</button>` : '<span class="note">Last passage. Check every passage, then submit.</span>'}</div></div>`).join('')}</div></div>`;
    const showPg = (k: number) => {
      cur = k;
      app.querySelectorAll<HTMLElement>('.rcpg').forEach((el) => (el.hidden = +el.dataset.pg! !== k));
      app.querySelectorAll<HTMLElement>('.ptabs [data-pt]').forEach((b) => b.classList.toggle('on', +b.dataset.pt! === k));
      $('pass').scrollTop = 0; window.scrollTo(0, 0);
    };
    const counts = () => ps.forEach((_p, k) => { $('pc' + k).textContent = `${pOf.filter((x, i) => x === k && answers[i] !== undefined).length}/${pOf.filter((x) => x === k).length}`; });
    app.querySelectorAll<HTMLElement>('[data-pt]').forEach((b) => (b.onclick = () => showPg(+b.dataset.pt!)));
    showPg(0); counts();
    wireHighlighter($('pass'), $('hl'), $('hlclear'));
    wire(all, answers, (i) => { rec.pick(i); counts(); $('prog').textContent = Object.keys(answers).length + ` / ${all.length} answered`; });
    app.querySelectorAll('[data-reveal]').forEach((b) => b.remove());
    const tm = $('tm'); let done = false;
    const finish = () => {
      if (done) return; done = true;
      if (timerId) clearInterval(timerId); timerId = null; all.forEach((_q, i) => reveal(all, answers, i));
      const tot = all.filter((q, i) => answers[i] === q.answer).length;
      const used = limit - left;
      $('submit').disabled = true;
      const byP = ps.map((p, k) => { const idx = pOf.map((x, i) => (x === k ? i : -1)).filter((i) => i >= 0); const c = idx.filter((i) => answers[i] === all[i].answer).length; return `<tr><td>Passage ${k + 1}: ${esc(p.title)}</td><td>${c} / ${idx.length}</td><td>${Math.round(c / idx.length * 100)}%</td></tr>`; }).join('');
      $('rcres').innerHTML = `<div class="panel"><span class="score">Total: ${tot} / ${all.length} (${Math.round(tot / all.length * 100)}%)</span> &nbsp; Time used ${fmt(used)}<div id="saved"></div>${typeTable(items, answers)}
        <table class="res" style="margin-top:10px"><tr><th>Passage</th><th>Correct</th><th>%</th></tr>${byP}</table><p class="note">Each question now shows the answer and why. Use the passage buttons to look through all five. Question types under 70% are the ones to practice next.</p></div>`;
      showPg(cur);
      persist(rec, answers, $('saved'), used);
    };
    timerId = setInterval(() => { left--; tm.textContent = fmt(Math.max(0, left)); tm.classList.toggle('over', left <= 300); if (left <= 0) finish(); }, 1000);
    $('submit').onclick = finish;
  };
}

function render() {
  if (timerId) { clearInterval(timerId); timerId = null; }
  app.classList.toggle('wide', !!RC_TABS[state.tab]);
  if (state.tab === 'home') home();
  else if (state.tab === 'review') review();
  else if (state.tab === 'test') test();
  else if (state.tab === 'data') data();
  else if (RC_TABS[state.tab]) { const p = RC_TABS[state.tab]; if (p === 'home') rcHome(); else if (p === 'drill') rcDrill(); else rcTest(); }
  else if (SCI_TABS[state.tab]) {
    const { section: sec, page } = SCI_TABS[state.tab];
    if (page === 'home') sciHome(sec); else if (page === 'drill') sciDrill(sec); else sciTest(sec);
  }
  else section(SECTIONS.find((s) => s.id === state.tab)!);
}

async function start() {
  const h = (location.hash || '').slice(1);
  if (h && (h === 'test' || h === 'data' || h === 'review' || SCI_TABS[h] || RC_TABS[h] || SECTIONS.some((s) => s.id === h))) state.tab = h;
  try { const s = await store.getSetting('last_section'); if (s === 'PAT' || s === 'BIO' || s === 'CHEM' || s === 'RC' || s === 'LU' || s === 'QR') state.section = s; } catch { /* ignore */ }
  state.section = sectionOfTab(state.tab) ?? state.section;
  if (!location.hash && state.section !== 'PAT') state.tab = sectionHome(state.section);
  try { const v = await store.getSetting('last_set'); if (v && +v >= 1 && +v <= 9999) state.set = +v; } catch { /* first run or preview */ }
  try { const v = await store.getSetting('last_passage'); if (v && +v >= 1 && +v <= PASSAGES.length) state.passage = +v; } catch { /* ignore */ }
  try { const l = await store.getSetting('drill_level'); if (l === 'mixed' || l === '1' || l === '2' || l === '3') state.level = l === 'mixed' ? 'mixed' : (+l as 1 | 2 | 3); } catch { /* ignore */ }
  // Dev preview only (npm run dev, then /?demo#data): a made-up history so the dashboard and
  // review have something to show. Vite drops this branch from the app build.
  if (import.meta.env.DEV && location.search.includes('demo') && !store.persistent) {
    const { default: demo } = await import('./dev/demo-history.json');
    for (const s of demo as SessionInput[]) await store.saveSession(s);
  }
  warmUp();
  tabs(); render();
}
start();
