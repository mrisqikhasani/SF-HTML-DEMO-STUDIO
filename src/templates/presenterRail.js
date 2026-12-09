export function toRailSteps(steps = []) {
  return steps.map((s) => ({
    title: s.caption || '',
    chapter: s.chapter || '',
    chapterMeta: s.chapterMeta || '',
    say: s.say || '',
    doItems: String(s.doItems || '')
      .split('\n')
      .map((t) => t.trim())
      .filter(Boolean)
  }));
}

/**
 * Self-contained renderer (no outer references) so it can be serialized
 * with .toString() into the exported HTML and reused 1:1 in the builder.
 */
export function renderPresenterRailHTML(meta, railSteps, currentIdx, isPreview) {
  const esc = (v) =>
    String(v === null || v === undefined ? '' : v)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');

  const act = (name, arg) => {
    if (isPreview) {
      return `data-rail-action="${name}"${arg !== undefined ? ` data-rail-arg="${arg}"` : ''}`;
    }
    if (name === 'goto') return `onclick="goToScene(${arg + 1})"`;
    if (name === 'prev') return 'onclick="prevScene()"';
    if (name === 'next') return 'onclick="nextScene()"';
    return 'onclick="toggleRail(false)"';
  };

  const m = meta || {};
  const list = Array.isArray(railSteps) ? railSteps : [];
  const total = list.length;
  const idx = Math.max(0, Math.min(total - 1, currentIdx));
  const cur = list[idx] || { doItems: [] };

  const chapters = [];
  list.forEach((s, i) => {
    const name = s.chapter || 'Demo Flow';
    const last = chapters[chapters.length - 1];
    if (last && last.name === name) last.items.push(i);
    else chapters.push({ name, meta: s.chapterMeta || '', items: [i] });
  });
  const chapterNo = chapters.findIndex((c) => c.items.indexOf(idx) !== -1) + 1;
  const chapter = chapters[chapterNo - 1] || { name: '', meta: '' };

  const sayHtml = cur.say
    ? `<div class="pr-box"><div class="pr-label pr-label-say">Say</div><div class="pr-say-text">${esc(cur.say)}</div></div>`
    : '';
  const doHtml = cur.doItems && cur.doItems.length
    ? `<div class="pr-box"><div class="pr-label pr-label-do">Do</div><ul class="pr-do-list">${cur.doItems
        .map((t) => `<li>${esc(t)}</li>`)
        .join('')}</ul></div>`
    : '';

  const listHtml = chapters
    .map(
      (c, ci) => `
      <div class="pr-group">
        <div class="pr-group-head"><span class="pr-num">${ci + 1}</span><span class="pr-group-name">${esc(c.name)}</span></div>
        ${c.items
          .map((i) => {
            const state = i < idx ? 'done' : i === idx ? 'current' : 'todo';
            const marker = state === 'done' ? '&#10003;' : i + 1;
            return `<div class="pr-item pr-${state}" ${act('goto', i)}><span class="pr-marker">${marker}</span><span class="pr-item-title">${esc(list[i].title || 'Step ' + (i + 1))}</span></div>`;
          })
          .join('')}
      </div>`
    )
    .join('');

  return `
    <div class="pr-head">
      <div class="pr-head-text">
        ${m.sessionInfo ? `<div class="pr-session">${esc(m.sessionInfo)}</div>` : ''}
        ${m.title ? `<div class="pr-title">${esc(m.title)}</div>` : ''}
        ${m.subtitle ? `<div class="pr-subtitle">${esc(m.subtitle)}</div>` : ''}
      </div>
      <button type="button" class="pr-collapse" title="Sembunyikan presenter rail" ${act('collapse')}>&laquo;</button>
    </div>
    <div class="pr-chapter-card">
      <span class="pr-num">${chapterNo || 1}</span>
      <span class="pr-chapter-name">${esc(chapter.name)}</span>
      ${chapter.meta ? `<span class="pr-chapter-meta">${esc(chapter.meta)}</span>` : ''}
    </div>
    ${sayHtml}
    ${doHtml}
    <div class="pr-nav">
      <button type="button" class="pr-btn" ${idx === 0 ? 'disabled' : ''} ${act('prev')}>&#9666; Prev</button>
      <span class="pr-step">Step ${idx + 1} / ${total}</span>
      <button type="button" class="pr-btn" ${idx === total - 1 ? 'disabled' : ''} ${act('next')}>Next &#9656;</button>
    </div>
    <div class="pr-list">${listHtml}</div>
    <div class="pr-hint">&larr; / &rarr; step &middot; P presenter rail on/off &middot; [ collapse rail &middot; elemen yang berkedip adalah klik untuk lanjut</div>
  `;
}

export function getPresenterRailStyles() {
  return `
    .presenter-rail { position: fixed; top: 0; left: 0; bottom: 0; width: 360px; z-index: 10001; display: flex; flex-direction: column; gap: 12px; padding: 18px 16px 12px; background: linear-gradient(180deg, #131c31 0%, #0e1526 100%); color: #e2e8f0; box-shadow: 4px 0 24px rgba(2, 8, 23, 0.35); font-family: 'Salesforce Sans', system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif; transition: transform 0.25s ease; overflow: hidden; text-align: left; }
    .presenter-rail.is-embedded { position: relative; top: auto; left: auto; bottom: auto; height: 100%; z-index: 5; }
    .presenter-rail * { box-sizing: border-box; }
    .pr-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 10px; }
    .pr-session { font-size: 11px; line-height: 1.5; color: #94a3b8; }
    .pr-title { font-size: 20px; font-weight: 700; color: #fff; margin-top: 8px; line-height: 1.25; }
    .pr-subtitle { font-size: 13px; line-height: 1.45; color: #cbd5e1; margin-top: 4px; }
    .pr-collapse { width: 30px; height: 30px; flex-shrink: 0; border-radius: 7px; background: #1e293b; border: 1px solid #334155; color: #e2e8f0; font-size: 16px; line-height: 1; cursor: pointer; }
    .pr-collapse:hover { background: #334155; }
    .pr-chapter-card { display: flex; align-items: center; gap: 10px; padding: 10px 12px; border-radius: 10px; background: #1f2a48; border: 1px solid #2b3a63; }
    .pr-num { width: 22px; height: 22px; flex-shrink: 0; border-radius: 5px; background: #3b6cf6; color: #fff; font-size: 11px; font-weight: 700; display: inline-flex; align-items: center; justify-content: center; }
    .pr-chapter-name { flex: 1; font-size: 13px; font-weight: 700; color: #fff; line-height: 1.35; }
    .pr-chapter-meta { font-size: 11px; color: #93b4ff; text-align: right; max-width: 40%; line-height: 1.35; }
    .pr-box { padding: 11px 14px; border-radius: 10px; background: #1a2236; border: 1px solid #243049; }
    .pr-label { font-size: 10.5px; font-weight: 700; letter-spacing: 0.6px; text-transform: uppercase; }
    .pr-label-say { color: #93b4ff; }
    .pr-label-do { color: #86efac; }
    .pr-say-text { margin-top: 6px; font-size: 14px; line-height: 1.55; font-style: italic; color: #f1f5f9; }
    .pr-do-list { margin: 6px 0 0 18px; padding: 0; }
    .pr-do-list li { font-size: 13px; line-height: 1.5; color: #dcfce7; margin-bottom: 2px; }
    .pr-nav { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
    .pr-btn { padding: 7px 14px; border-radius: 7px; border: none; background: #3b6cf6; color: #fff; font-size: 12px; font-weight: 700; cursor: pointer; font-family: inherit; }
    .pr-btn:hover:not(:disabled) { background: #2f5ce0; }
    .pr-btn:disabled { opacity: 0.35; cursor: not-allowed; }
    .pr-step { font-size: 12px; color: #cbd5e1; }
    .pr-list { flex: 1; min-height: 0; overflow-y: auto; padding: 4px 4px 4px 0; border-top: 1px solid #1e293b; }
    .pr-list::-webkit-scrollbar { width: 6px; }
    .pr-list::-webkit-scrollbar-thumb { background: #334155; border-radius: 999px; }
    .pr-group { margin-top: 10px; }
    .pr-group-head { display: flex; align-items: center; gap: 8px; margin-bottom: 4px; font-size: 12px; font-weight: 700; color: #93b4ff; }
    .pr-item { display: flex; align-items: center; gap: 10px; padding: 6px 8px; border-radius: 7px; cursor: pointer; font-size: 12.5px; color: #94a3b8; }
    .pr-item:hover { background: #1a2236; }
    .pr-marker { width: 20px; height: 20px; flex-shrink: 0; border-radius: 999px; background: #334155; color: #cbd5e1; font-size: 10px; font-weight: 700; display: inline-flex; align-items: center; justify-content: center; }
    .pr-done .pr-marker { background: #3f7a52; color: #fff; }
    .pr-current { background: #1f2a48; color: #fff; }
    .pr-current .pr-marker { background: #3b6cf6; color: #fff; }
    .pr-item-title { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .pr-hint { font-size: 10.5px; line-height: 1.5; color: #64748b; border-top: 1px solid #1e293b; padding-top: 8px; }
  `;
}
