(function (FTB) {
  'use strict';
  const { esc, daysBetween, parseDateKey, fmtDate, todayKey } = FTB.core.util;
  const C = FTB.content;

  function streak() {
    const log = FTB.store.state.log;
    let n = 0; const d = new Date();
    if (!(log[todayKey(d)] && log[todayKey(d)].min >= 10)) d.setDate(d.getDate() - 1); // today not yet counted
    while (log[todayKey(d)] && log[todayKey(d)].min >= 10) { n++; d.setDate(d.getDate() - 1); }
    return n;
  }
  FTB.core.streak = streak;

  FTB.views.dashboard = function (root) {
    const st = FTB.store.state;
    const counts = FTB.core.srs.counts();
    const cal = C.today();
    const next = C.nextUp();
    const today = FTB.store.day();
    const target = parseDateKey(st.settings.targetDate);
    const daysLeft = daysBetween(new Date(), target);
    const doneCount = Object.values(st.lessons).filter(l => l.completed).length;
    const allDays = C.days();
    const expected = cal ? (cal.beforeStart ? 0 : cal.afterEnd ? allDays.length : allDays.findIndex(d => d.id === cal.id) + 1) : 0;
    const delta = doneCount - expected;
    const pace = delta >= 0 ? (delta ? `${delta} day(s) ahead` : 'on schedule') : `${-delta} day(s) behind`;
    const nextBuilt = next && C.isBuilt(next.id);
    const goal = st.settings.dailyGoalMin;
    const minPct = Math.min(100, Math.round(100 * today.min / goal));
    const isWeekend = [0, 6].includes(new Date().getDay());

    root.innerHTML = `
      <section class="hero card">
        <div>
          <div class="kicker">${fmtDate(new Date(), { weekday: 'long', day: 'numeric', month: 'long' })}</div>
          <h1>${cal && cal.beforeStart ? `Starts in ${cal.beforeStart} day(s)` : `Week ${cal ? cal.week : '–'} · ${esc(cal ? cal.level : '')}`}</h1>
          <p class="sub">${daysLeft > 0 ? `<b>${daysLeft}</b> days to enrolment (${fmtDate(target, { day: 'numeric', month: 'short', year: 'numeric' })})` : 'Enrolment day reached.'} · ${pace}</p>
        </div>
        <div class="stats">
          <div><b>${streak()}</b><span>day streak</span></div>
          <div><b>${Math.round(today.min)}</b><span>/${goal} min today</span></div>
          <div><b>${counts.review + counts.learning}</b><span>cards learned</span></div>
        </div>
        <div class="meter"><div class="bar" style="width:${minPct}%"></div></div>
      </section>

      <h2 class="section-title">Today's session${isWeekend ? ' (weekend: go longer)' : ''}</h2>
      <ol class="plan-steps">
        <li class="card step">
          <div><div class="kicker">Step 1 · ~10 min</div><h3>Spaced-repetition review</h3>
          <p>${counts.due} due${counts.newToday ? ` + ${counts.newToday} new` : ''}. Do these first, every day, even when short on time.</p></div>
          <a class="btn ${counts.due + counts.newToday ? 'primary' : 'ghost'}" href="#/review">${counts.due + counts.newToday ? 'Review now' : 'All clear'}</a>
        </li>
        <li class="card step">
          <div><div class="kicker">Step 2 · ~25 min</div><h3>${next ? esc(next.title) : 'All lessons complete'}</h3>
          <p>${next ? `Week ${next.week}, day ${next.day} — ${esc(next.focus)}` : ''}${next && !nextBuilt ? '<br><em>Not written yet — use extra reviews and mixed drills.</em>' : ''}</p></div>
          ${next && nextBuilt ? `<a class="btn primary" href="#/lesson/${next.id}">Open lesson</a>` : ''}
        </li>
        <li class="card step">
          <div><div class="kicker">Step 3 · ~10 min</div><h3>Audio drill</h3>
          <p>Speak out loud. Today's lesson drill, or a mixed drill of recent + weakest phrases.</p></div>
          <div class="col">${next && nextBuilt ? `<a class="btn" href="#/drill/${next.id}">Lesson drill</a>` : ''}<a class="btn ghost" href="#/drill">Mixed drill</a></div>
        </li>
        <li class="card step">
          <div><div class="kicker">Step 4 · ${isWeekend ? '20–30' : '5–10'} min</div><h3>${isWeekend ? 'Immersion block' : 'Shadowing / free listening'}</h3>
          <p>${isWeekend
            ? 'Watch one episode of a French-learning series (e.g. TV5Monde "Apprendre le français", RFI "Journal en français facile" from week 8) and write 3 sentences about it.'
            : 'Replay today\'s dialogue and speak along with it (shadowing). Then one short podcast episode in French at your level.'}</p></div>
        </li>
      </ol>

      <section class="card">
        <h2>This week: ${cal && !cal.beforeStart ? esc(C.week(cal.week).theme) : esc(C.week(1).theme)}</h2>
        <div class="week-strip">${(cal && !cal.beforeStart ? allDays.filter(d => d.week === cal.week) : allDays.filter(d => d.week === 1)).map(d => {
          const p = st.lessons[d.id];
          const cls = p && p.completed ? 'done' : (cal && d.id === cal.id ? 'today' : '');
          return `<a class="day ${cls} ${d.type}" href="#/lesson/${d.id}"><span>${fmtDate(d.date, { weekday: 'short' })}</span><b>${d.day}</b><small>${esc(d.title)}</small></a>`;
        }).join('')}</div>
      </section>
      ${!FTB.core.speech.hasFrenchVoice() ? `<section class="card warn-card"><b>No French voice detected yet.</b> Audio is central to this course. On Windows: Settings → Time & language → Speech → Add voices → French (France). Use Edge or Chrome. (Voices sometimes load a second after start — refresh if this persists.)</section>` : ''}
      ${FTB.store.memoryOnly ? '<section class="card warn-card">Storage is blocked in this browser mode — progress will not be saved.</section>' : ''}
    `;
    void parseDateKey;
  };
})(window.FTB);
