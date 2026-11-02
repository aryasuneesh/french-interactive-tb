(function (FTB) {
  'use strict';
  const { esc, html, todayKey } = FTB.core.util;
  const C = FTB.content;

  function cardsOf(lesson) {
    const out = [];
    lesson.sections.forEach(s => {
      if (s.type === 'vocab') s.items.forEach(it => { if (it.card !== false) out.push({ fr: it.fr, en: it.en, note: it.note, kind: 'vocab' }); });
      if (s.type === 'drill') s.items.forEach(it => { if (it.card !== false) out.push({ fr: it.fr, en: it.en, note: it.note, kind: 'sentence' }); });
    });
    (lesson.cards || []).forEach(c => out.push(Object.assign({ kind: 'sentence' }, c)));
    const seen = new Set();
    return out.filter(c => { const k = c.fr.toLowerCase(); if (seen.has(k)) return false; seen.add(k); return true; })
      .map(c => Object.assign(c, { id: `${lesson.id}:${c.fr}` }));
  }
  C.cardsOf = cardsOf;

  function progressOf(id) {
    const st = FTB.store.state;
    if (!st.lessons[id]) st.lessons[id] = { started: todayKey(), completed: null, scores: {} };
    return st.lessons[id];
  }

  FTB.views.lesson = async function (root, id) {
    root.innerHTML = '<p class="muted">Loading lesson…</p>';
    let lesson;
    try { lesson = await C.load(id); }
    catch (e) {
      const d = C.days().find(x => x.id === id);
      root.innerHTML = `<section class="card"><h1>${d ? esc(d.title) : 'Lesson'}</h1><p>${esc(e.message)}</p>
        ${d ? `<p><b>Planned focus:</b> ${esc(d.focus)}</p>` : ''}<p>Only weeks 1–2 are written so far. Meanwhile: do your reviews and the audio drill.</p>
        <a class="btn" href="#/syllabus">Back to syllabus</a></section>`;
      return;
    }
    const prog = progressOf(id);
    FTB.store.save();
    const week = C.week(lesson.week);
    const sectionsToScore = lesson.sections.map((s, i) => ['exercise', 'reading', 'listening', 'write', 'speak'].includes(s.type) ? i : -1).filter(i => i >= 0);

    root.innerHTML = '';
    const head = html(`<header class="lesson-head card">
      <div class="kicker">Week ${lesson.week} · Day ${lesson.day} · ${esc(lesson.level)} · ~${lesson.minutes} min</div>
      <h1>${esc(lesson.title)}</h1>
      ${lesson.subtitle ? `<p class="sub">${esc(lesson.subtitle)}</p>` : ''}
      <div class="goals"><b>By the end you can:</b><ul>${lesson.goals.map(g => `<li>${esc(g)}</li>`).join('')}</ul></div>
      <div class="plan">${(lesson.plan || defaultPlan(lesson)).map(p => `<span class="pill">${esc(p)}</span>`).join('')}</div>
      <div class="meter"><div class="bar" style="width:0%"></div></div>
      <p class="hint meter-label"></p>
    </header>`);
    root.appendChild(head);

    const updateMeter = () => {
      const done = sectionsToScore.filter(i => prog.scores[i]).length;
      const pct = sectionsToScore.length ? Math.round(100 * done / sectionsToScore.length) : 100;
      head.querySelector('.bar').style.width = pct + '%';
      const tot = Object.values(prog.scores).reduce((a, s) => ({ r: a.r + s.right, t: a.t + s.total }), { r: 0, t: 0 });
      head.querySelector('.meter-label').textContent = `${done}/${sectionsToScore.length} tasks done${tot.t ? ` · score ${Math.round(100 * tot.r / tot.t)}%` : ''}${prog.completed ? ' · completed ' + prog.completed : ''}`;
    };

    const ctxBase = {
      lessonId: id,
      record(idx, right, total) {
        prog.scores[idx] = { right, total };
        const s = lesson.sections[idx];
        const skill = s.skill || (s.type === 'reading' ? 'CE' : s.type === 'listening' ? 'CO' : null);
        if (skill && (s.type === 'reading' || s.type === 'listening' || s.type === 'exercise')) FTB.store.day().skills[skill] = (FTB.store.day().skills[skill] || 0) + 1;
        FTB.store.save();
        updateMeter();
      }
    };

    lesson.sections.forEach((sec, i) => {
      const el = FTB.ui.renderSection(sec, Object.assign({}, ctxBase, { sectionIdx: i }));
      el.id = `s${i}`;
      root.appendChild(el);
    });

    const cards = cardsOf(lesson);
    const fin = html(`<section class="card finish">
      <h2>Finish the lesson</h2>
      <p>Finishing adds <b>${cards.length}</b> words and phrases to your review deck. New cards are released at your daily limit (${FTB.store.state.settings.newCardsPerDay}/day), so don't panic about the number.</p>
      <div class="row gap"><button type="button" class="btn primary" data-act="finish">${prog.completed ? 'Completed ✓ (update)' : 'Mark lesson complete'}</button>
      <a class="btn ghost" href="#/drill/${esc(id)}">Audio drill</a><a class="btn ghost" href="#/review">Review cards</a></div>
      <div class="fb"></div>
      ${nav(lesson)}
    </section>`);
    fin.querySelector('[data-act=finish]').onclick = () => {
      const added = FTB.core.srs.addCards(id, cards);
      if (!prog.completed) {
        prog.completed = todayKey();
        const d = FTB.store.day(); if (!d.lessons.includes(id)) d.lessons.push(id);
      }
      FTB.store.save();
      fin.querySelector('[data-act=finish]').textContent = 'Completed ✓ (update)';
      const f = fin.querySelector('.fb'); f.className = 'fb ok';
      f.textContent = `Done. ${added} new card(s) added to your deck. Next: the audio drill, then your reviews.`;
      updateMeter();
    };
    root.appendChild(fin);
    updateMeter();
    void week;
  };

  function defaultPlan(lesson) {
    const map = { dialogue: 'Listen', vocab: 'Words', grammar: 'Grammar', sounds: 'Sounds', exercise: 'Practice', drill: 'Audio drill', write: 'Write', speak: 'Speak', reading: 'Read', listening: 'Listen', culture: 'Culture' };
    const seen = []; lesson.sections.forEach(s => { const m = map[s.type]; if (m && !seen.includes(m)) seen.push(m); });
    return seen;
  }

  function nav(lesson) {
    const days = C.days();
    const i = days.findIndex(d => d.id === lesson.id);
    const prev = days[i - 1], next = days[i + 1];
    return `<div class="row between lesson-nav">
      ${prev ? `<a href="#/lesson/${prev.id}">← ${esc(prev.title)}</a>` : '<span></span>'}
      ${next ? `<a href="#/lesson/${next.id}">${esc(next.title)} →</a>` : '<span></span>'}</div>`;
  }
})(window.FTB);
