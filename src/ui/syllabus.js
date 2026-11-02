(function (FTB) {
  'use strict';
  const { esc, fmtDate } = FTB.core.util;
  const C = FTB.content;

  const list = (label, arr) => arr && arr.length ? `<div class="syl-block"><h4>${label}</h4><ul>${arr.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>` : '';

  FTB.views.syllabus = function (root) {
    const S = C.syllabus;
    const st = FTB.store.state;
    const cal = C.today();
    const days = C.days();
    root.innerHTML = `<section class="card"><h1>Syllabus</h1>
      <p>15 weeks, ${days.length} sessions. Weekdays 30–60 min, weekends longer with a DELF-format task. Built on the CEFR referentials and the scope of the main A1/A2 textbooks — see <code>docs/SYLLABUS.md</code> in the repo for the full mapping.</p>
      <div class="phases">${S.phases.map(p => `<div class="phase-card"><b>${esc(p.level)}</b> · weeks ${p.weeks[0]}–${p.weeks[p.weeks.length - 1]}<br><span>${esc(p.goal)}</span></div>`).join('')}</div>
      </section>
      ${S.weeks.map(w => {
        const wd = days.filter(d => d.week === w.n);
        const doneN = wd.filter(d => st.lessons[d.id] && st.lessons[d.id].completed).length;
        const open = cal && !cal.beforeStart && cal.week === w.n;
        return `<details class="card week" ${open ? 'open' : ''}>
          <summary><span class="wk">W${w.n}</span> <span class="lvl">${esc(w.level)}</span> <b>${esc(w.theme)}</b> <span class="muted">— ${esc(w.en)}</span>
            <span class="push-right muted">${fmtDate(wd[0].date, { day: 'numeric', month: 'short' })} · ${doneN}/7</span></summary>
          <div class="syl-grid">
            ${list('You will be able to', w.canDo)}${list('Grammar', w.grammar)}${list('Vocabulary', w.vocab)}
            ${list('Pronunciation', w.phonetics)}${list('DELF focus', w.delf)}${list('Culture', w.culture)}
          </div>
          <ol class="day-list">${wd.map(d => {
            const built = C.isBuilt(d.id), p = st.lessons[d.id];
            return `<li class="${p && p.completed ? 'done' : ''}">
              <span class="muted">${fmtDate(d.date)}</span>
              ${built ? `<a href="#/lesson/${d.id}">${esc(d.title)}</a>` : `<span>${esc(d.title)}</span>`}
              <span class="tag ${d.type}">${d.type}</span>
              <span class="muted small">${esc(d.focus)}</span>
              ${built ? '' : '<span class="tag planned">planned</span>'}
            </li>`;
          }).join('')}</ol>
        </details>`;
      }).join('')}`;
  };
})(window.FTB);
