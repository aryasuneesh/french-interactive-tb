(function (FTB) {
  'use strict';
  const { esc, todayKey, fmtDate } = FTB.core.util;
  const C = FTB.content;

  FTB.views.progress = function (root) {
    const st = FTB.store.state;
    const srs = FTB.core.srs;
    const counts = srs.counts();
    const ret = srs.retentionNow();

    // Last 28 days of minutes.
    const days = [];
    for (let i = 27; i >= 0; i--) { const d = new Date(); d.setDate(d.getDate() - i); days.push({ d, k: todayKey(d), v: (st.log[todayKey(d)] || {}).min || 0 }); }
    const maxMin = Math.max(st.settings.dailyGoalMin, ...days.map(x => x.v));
    const totalMin = Object.values(st.log).reduce((a, l) => a + (l.min || 0), 0);
    const skills = Object.values(st.log).reduce((a, l) => { for (const k in (l.skills || {})) a[k] = (a[k] || 0) + l.skills[k]; return a; }, { CO: 0, CE: 0, PE: 0, PO: 0 });
    const maxSkill = Math.max(1, ...Object.values(skills));
    const fc = srs.forecast(14);
    const maxFc = Math.max(1, ...fc);
    const lessonRows = C.days().filter(d => st.lessons[d.id]).map(d => {
      const p = st.lessons[d.id];
      const t = Object.values(p.scores || {}).reduce((a, s) => ({ r: a.r + s.right, t: a.t + s.total }), { r: 0, t: 0 });
      return `<tr><td>W${d.week}D${d.day}</td><td><a href="#/lesson/${d.id}">${esc(d.title)}</a></td><td>${t.t ? Math.round(100 * t.r / t.t) + '%' : '–'}</td><td>${p.completed || '…'}</td></tr>`;
    }).join('');
    const leeches = Object.values(st.cards).filter(c => c.lapses >= 3).sort((a, b) => b.lapses - a.lapses).slice(0, 15);

    root.innerHTML = `
      <section class="card"><h1>Progress</h1>
        <div class="stats wide">
          <div><b>${Math.round(totalMin / 60 * 10) / 10}</b><span>hours studied</span></div>
          <div><b>${FTB.core.streak()}</b><span>day streak</span></div>
          <div><b>${counts.review + counts.learning}</b><span>cards in rotation</span></div>
          <div><b>${counts.mature}</b><span>long-term (≥21d)</span></div>
          <div><b>${ret == null ? '–' : Math.round(ret * 100) + '%'}</b><span>est. recall now</span></div>
        </div>
        <p class="hint">Rough benchmark: CEFR A2 typically needs ~180–200 guided hours in total. Your class hours count too — log them mentally; this counter only sees the app.</p>
      </section>
      <section class="card"><h2>Minutes per day (last 4 weeks)</h2>
        <div class="bars">${days.map(x => `<div class="b ${x.v >= st.settings.dailyGoalMin ? 'hit' : ''}" style="height:${Math.max(2, 100 * x.v / maxMin)}%" title="${x.k}: ${Math.round(x.v)} min"></div>`).join('')}</div>
        <div class="row between muted small"><span>${fmtDate(days[0].d)}</span><span>goal ${st.settings.dailyGoalMin} min</span><span>today</span></div>
      </section>
      <section class="card"><h2>DELF skills practised</h2>
        <p class="hint">CO = listening, CE = reading, PE = writing, PO = speaking. Keep them balanced — each is 25/100 and you need ≥5/25 in every one.</p>
        ${Object.entries({ CO: 'Listening', CE: 'Reading', PE: 'Writing', PO: 'Speaking' }).map(([k, l]) => `<div class="hbar"><span>${k} · ${l}</span><div><i style="width:${100 * skills[k] / maxSkill}%"></i></div><b>${skills[k]}</b></div>`).join('')}
      </section>
      <section class="card"><h2>Review forecast (14 days)</h2>
        <div class="bars fc">${fc.map((v, i) => `<div class="b" style="height:${Math.max(2, 100 * v / maxFc)}%" title="+${i}d: ${v}"><small>${v || ''}</small></div>`).join('')}</div>
      </section>
      <section class="card"><h2>Lessons</h2>${lessonRows ? `<table class="tbl"><tr><th></th><th>Lesson</th><th>Score</th><th>Done</th></tr>${lessonRows}</table>` : '<p class="muted">No lessons started.</p>'}</section>
      <section class="card"><h2>Leeches (forgotten 3+ times)</h2>
        ${leeches.length ? `<p class="hint">Write each one in a sentence of your own, out loud and on paper. These are your personal error list for the "clinique des erreurs" days.</p><ul>${leeches.map(c => `<li>${FTB.ui.sayBtn(c.fr)} ${esc(c.fr)} — <span class="muted">${esc(c.en)}</span> (${c.lapses}×)</li>`).join('')}</ul>` : '<p class="muted">None yet.</p>'}
      </section>
      <section class="card"><h2>Writing</h2>
        ${st.writings.length ? st.writings.slice().reverse().map(w => `<details class="writing"><summary>${esc(w.date)} · ${esc(w.title || w.lessonId)} · ${w.words} words</summary><p class="pre">${esc(w.text)}</p></details>`).join('') : '<p class="muted">Your saved texts will appear here.</p>'}
      </section>`;
  };
})(window.FTB);
