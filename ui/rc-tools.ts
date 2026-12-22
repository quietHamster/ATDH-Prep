// Reading Comprehension highlighter: select words in the passage to mark them; click a mark
// to remove it. A study aid only (the ATDH testing software may or may not offer one).
// Highlights stay inside one paragraph so the numbered paragraphs keep their shape.

function unwrap(m: Element) {
  const parent = m.parentNode!;
  while (m.firstChild) parent.insertBefore(m.firstChild, m);
  parent.removeChild(m);
  parent.normalize();
}

/** Wrap the selected text in `<mark class="hl">` if it lies inside one paragraph of `root`. */
export function markSelection(root: HTMLElement, range: Range): boolean {
  const para = (n: Node) => (n.nodeType === 1 ? (n as Element) : n.parentElement)?.closest('p');
  const p = para(range.startContainer);
  if (!p || p !== para(range.endContainer) || !root.contains(p) || range.collapsed) return false;
  // Never split the paragraph number.
  const pn = p.querySelector('.pn');
  if (pn && range.intersectsNode(pn)) range.setStartAfter(pn);
  if (range.collapsed || !range.toString().trim()) return false;
  const m = document.createElement('mark');
  m.className = 'hl';
  m.appendChild(range.extractContents());
  // Nested marks would be harmless but untidy: flatten them.
  m.querySelectorAll('mark.hl').forEach(unwrap);
  range.insertNode(m);
  return true;
}

export function clearHighlights(root: HTMLElement) {
  root.querySelectorAll('mark.hl').forEach(unwrap);
}

/** Toggle button + clear button for a passage pane. */
export function wireHighlighter(root: HTMLElement, toggle: HTMLButtonElement, clear: HTMLButtonElement) {
  let on = false;
  const show = () => { toggle.classList.toggle('on', on); toggle.textContent = on ? 'Highlighter: on' : 'Highlighter: off'; root.classList.toggle('hlon', on); };
  show();
  toggle.onclick = () => { on = !on; show(); };
  clear.onclick = () => clearHighlights(root);
  root.addEventListener('mouseup', () => {
    if (!on) return;
    const sel = window.getSelection();
    if (!sel || sel.isCollapsed || !sel.rangeCount) return;
    markSelection(root, sel.getRangeAt(0));
    sel.removeAllRanges();
  });
  root.addEventListener('click', (e) => {
    if (!on) return;
    const m = (e.target as Element).closest?.('mark.hl');
    if (m && window.getSelection()?.isCollapsed !== false) unwrap(m);
  });
}
