// French A1.1 Exam Prep Hub (#/a11):
// 5-Day Exam Sprint (Lessons 1–8), FSRS deck loader, Pimsleur drills,
// 8-Chapter interactive syllabus with nested concept tooltips,
// 15-Verb Conjugator, Article/Preposition Lab, Form-Filling (PE), and Oral Simulator (PO).
(function (FTB) {
  'use strict';
  const { esc, html, daysBetween, parseDateKey, checkAnswer } = FTB.core.util;
  const { speech, srs } = FTB.core;
  const C = FTB.content;

  const PRONOUNS = ['je / j\'', 'tu', 'il / elle', 'nous', 'vous', 'ils / elles'];

  function say(text) {
    return `<button type="button" class="say" data-say="${esc(text)}" aria-label="Play audio">🔊</button>`;
  }

  // Real book recordings, extracted locally to assets/audio-local/ (git-ignored). preload=none keeps the page light.
  function audioList(tracks) {
    if (!tracks || !tracks.length) return '<p class="muted small" style="margin-top:.5rem">No book audio for this lesson in the course folder.</p>';
    return `<div class="syl-block" style="margin-top:.6rem"><h4>Book audio (CD tracks)</h4><ul>${tracks.map(([file, label]) =>
      `<li><span class="small">${esc(label)}</span><br><audio controls preload="none" src="assets/audio-local/${esc(file)}" style="width:100%;max-width:420px;height:32px"></audio></li>`).join('')}</ul>
      <p class="muted small">Files missing? They live in the git-ignored <code>assets/audio-local/</code> folder, copied from your course folder.</p></div>`;
  }

  FTB.views.a11 = function (root) {
    const A = C.a11;
    const st = FTB.store.state;
    const daysLeft = Math.max(0, daysBetween(new Date(), parseDateKey(A.examDate)));
    const doneCount = A.sprint.filter(d => st.lessons[d.id] && st.lessons[d.id].completed).length;
    const pct = Math.round(100 * doneCount / A.sprint.length);
    const counts = srs.counts();

    root.innerHTML = '';
    const page = html(`<div class="a11-page">
      <section class="hero card">
        <div>
          <div class="kicker">Examen du mardi 1er décembre 2026 · 4 épreuves (CO · CE · PE · PO)</div>
          <h1>French A1.1 — <i>Bonjour et bienvenue</i> (Leçons 1–8)</h1>
          <p class="sub"><b>${daysLeft}</b> day(s) to exam · <b>${doneCount}/${A.sprint.length}</b> sprint modules done · <b>${counts.due}</b> SRS cards due</p>
        </div>
        <div class="row gap" style="margin-top:.75rem;flex-wrap:wrap">
          <button type="button" class="btn primary" data-act="load-srs">Load all A1.1 cards into FSRS</button>
          <a class="btn" href="#/review">Review due cards (${counts.due + counts.newToday})</a>
          <a class="btn ghost" href="#/drill/a11d5">Rapid-fire Oral Drill</a>
        </div>
        <div class="fb" id="a11-srs-fb" style="margin-top:.5rem"></div>
        <div class="meter" style="margin-top:.75rem"><div class="bar" style="width:${pct}%"></div></div>
      </section>

      <section class="card">
        <div class="sec-head"><span class="kicker">Exam Sprint</span></div>
        <h2>Your Exam Sprint: Thu 26 → Mon 30 (30–75 min/day)</h2>
        <p class="muted small">Each day pairs an interactive lesson (grammar, listening, reading, writing, speaking) with a Pimsleur graduated-interval audio drill and FSRS cards.</p>
        <div class="a11-sprint">
          ${A.sprint.map(d => {
            const done = st.lessons[d.id] && st.lessons[d.id].completed;
            return `<div class="a11-day ${done ? 'done' : ''}">
              <div class="row between">
                <span class="kicker">${esc(d.dayLabel)} · ~${d.min} min</span>
                <span class="tag ${done ? 'lesson' : 'planned'}">${done ? 'Done ✓' : esc(d.chapters)}</span>
              </div>
              <h3>${esc(d.title)}</h3>
              <p class="muted small">${esc(d.focus)}</p>
              <div class="row gap" style="margin-top:.5rem">
                <a class="btn small primary" href="#/lesson/${d.id}">${done ? 'Review lesson' : 'Start lesson'}</a>
                <a class="btn small ghost" href="#/drill/${d.id}">Audio drill</a>
              </div>
            </div>`;
          }).join('')}
        </div>
      </section>

      <section class="card" id="a11-labs">
        <div class="sec-head"><span class="kicker">Interactive Exam Labs</span></div>
        <h2>Gears-Level Practice Tools</h2>
        <div class="row gap a11-tabs" role="tablist">
          <button type="button" class="btn small primary" data-tab="verbs">15 Exam Verbs</button>
          <button type="button" class="btn small ghost" data-tab="articles">Articles &amp; Places Lab</button>
          <button type="button" class="btn small ghost" data-tab="form">Form Simulator (PE)</button>
          <button type="button" class="btn small ghost" data-tab="oral">Oral Interview (PO)</button>
        </div>
        <div class="a11-tab-body" style="margin-top:1rem"></div>
      </section>

      <section class="card">
        <div class="sec-head"><span class="kicker">Interactive Textbook</span></div>
        <h2>Les 8 Leçons — <i>Bonjour et bienvenue A1.1</i></h2>
        <p class="muted small">Click any <b>concept pill</b> for nested grammar explanations, or click 🔊 to hear phrases.</p>
        <div class="a11-chapters">
          ${A.chapters.map((ch, idx) => `<details class="card week" ${idx === 0 ? 'open' : ''}>
            <summary>
              <span class="wk">L${ch.n}</span>
              <b>${esc(ch.title)}</b>
              <span class="muted">(${esc(ch.pages)})</span>
              <span class="push-right"><a class="btn small ghost" href="#/lesson/${ch.dayId}">Open module →</a></span>
            </summary>
            <div class="syl-grid">
              <div class="syl-block"><h4>Grammar</h4><ul>${ch.grammar.map(g => `<li>${esc(g)}</li>`).join('')}</ul></div>
              <div class="syl-block"><h4>Vocabulary</h4><ul>${ch.vocab.map(v => `<li>${esc(v)}</li>`).join('')}</ul></div>
              <div class="syl-block"><h4>Phonetics</h4><ul>${ch.phonetics.map(p => `<li>${esc(p)}</li>`).join('')}</ul></div>
              <div class="syl-block"><h4>Key Exam Phrases</h4><ul>${ch.phrases.map(p => `<li>${say(p)} ${esc(p)}</li>`).join('')}</ul></div>
            </div>
            <div class="row gap" style="margin-top:.5rem;flex-wrap:wrap">
              <span class="muted small">Concepts:</span>
              ${ch.conceptIds.map(cid => `<button type="button" class="chip concept-pill" data-concept="${esc(cid)}">${esc(A.concepts[cid].title)} ▾</button>`).join('')}
            </div>
            ${audioList(A.audio['L' + ch.n])}
          </details>`).join('')}
          <details class="card week"><summary><span class="wk">+</span><b>Extra course audio</b><span class="muted">(Grammaire / Vocabulaire essentielle, chanson)</span></summary>${audioList(A.audio.extra)}</details>
        </div>
      </section>

      <div id="a11-tooltip-stack" class="a11-tooltip-stack" hidden></div>
    </div>`);

    root.appendChild(page);

    // 1. Load all A1.1 cards into FSRS
    page.querySelector('[data-act=load-srs]').onclick = async () => {
      const fb = page.querySelector('#a11-srs-fb');
      fb.className = 'fb'; fb.textContent = 'Loading A1.1 lessons…';
      let totalAdded = 0;
      for (const d of A.sprint) {
        try {
          const lesson = await C.load(d.id);
          totalAdded += srs.addCards(d.id, C.cardsOf(lesson));
        } catch (e) { /* skip */ }
      }
      const c = srs.counts();
      fb.className = 'fb ok';
      fb.textContent = `Loaded! ${totalAdded} new A1.1 card(s) added (${c.total} total in deck, ${c.due + c.newToday} ready to review now).`;
    };

    // 2. Nested Concept Tooltips
    const stack = page.querySelector('#a11-tooltip-stack');
    let chain = [];
    function renderChain() {
      if (!chain.length) { stack.hidden = true; stack.innerHTML = ''; return; }
      stack.hidden = false;
      stack.innerHTML = chain.map((cid, i) => {
        const c = A.concepts[cid];
        return `<div class="a11-tip card">
          <div class="row between">
            <b>${esc(c.title)}</b>
            <button type="button" class="btn small ghost" data-close-tip="${i}" aria-label="Close">✕</button>
          </div>
          <p class="small" style="margin:.4rem 0">${c.body}</p>
          ${c.links && c.links.length ? `<div class="row gap" style="flex-wrap:wrap"><span class="muted small">See also:</span>${c.links.map(l => `<button type="button" class="chip concept-pill" data-concept="${esc(l)}" data-depth="${i + 1}">${esc(A.concepts[l].title)} →</button>`).join('')}</div>` : ''}
        </div>`;
      }).join('');
    }
    page.addEventListener('click', e => {
      const pill = e.target.closest('.concept-pill');
      if (pill) {
        const cid = pill.dataset.concept;
        const depth = +(pill.dataset.depth || 0);
        if (!A.concepts[cid]) return;
        chain = chain.slice(0, depth);
        if (!chain.includes(cid)) chain.push(cid);
        if (chain.length > 4) chain.shift();
        renderChain();
        return;
      }
      const closeBtn = e.target.closest('[data-close-tip]');
      if (closeBtn) {
        chain = chain.slice(0, +closeBtn.dataset.closeTip);
        renderChain();
      }
    });

    // 3. Interactive Labs Tabs
    const tabBody = page.querySelector('.a11-tab-body');
    const tabBtns = page.querySelectorAll('.a11-tabs [data-tab]');
    function setTab(name) {
      tabBtns.forEach(b => {
        const active = b.dataset.tab === name;
        b.classList.toggle('primary', active);
        b.classList.toggle('ghost', !active);
      });
      if (name === 'verbs') renderVerbLab(tabBody, A.verbs);
      else if (name === 'articles') renderArticleLab(tabBody);
      else if (name === 'form') renderFormLab(tabBody);
      else if (name === 'oral') renderOralLab(tabBody, A.oralQuestions);
    }
    tabBtns.forEach(b => b.onclick = () => setTab(b.dataset.tab));
    setTab('verbs');
  };

  // --- Lab 1: 15-Verb Conjugator ---
  function renderVerbLab(container, verbs) {
    let cur = verbs[0];
    const render = () => {
      container.innerHTML = `
        <div class="row gap" style="flex-wrap:wrap;margin-bottom:.75rem">
          ${verbs.map(v => `<button type="button" class="chip ${v.id === cur.id ? 'sel' : ''}" data-vid="${esc(v.id)}">${esc(v.name.split(' ')[0])}</button>`).join('')}
        </div>
        <div class="box">
          <div class="row between"><b>${esc(cur.name)}</b><span class="tag">${esc(cur.tag)}</span></div>
          <p class="small muted" style="margin:.3rem 0">${esc(cur.note)}</p>
          <table class="conj" style="margin-top:.5rem">
            ${cur.forms.map((f, i) => `<tr><td>${esc(PRONOUNS[i])}</td><td>${say((i === 0 && /^[aeéhio]/i.test(f) ? 'j\'' : PRONOUNS[i].split(' ')[0] + ' ') + f)} <b>${esc(f)}</b></td></tr>`).join('')}
          </table>
          <div class="row gap" style="margin-top:.6rem">
            <button type="button" class="btn small" data-act="quiz">Quick test on ${esc(cur.name.split(' ')[0])}</button>
          </div>
          <div class="vquiz" style="margin-top:.5rem"></div>
        </div>`;
      container.querySelectorAll('[data-vid]').forEach(b => b.onclick = () => { cur = verbs.find(v => v.id === b.dataset.vid); render(); });
      container.querySelector('[data-act=quiz]').onclick = () => {
        const idx = Math.floor(Math.random() * 6);
        const expected = cur.forms[idx];
        const qBox = container.querySelector('.vquiz');
        qBox.innerHTML = `<div class="row gap"><label><b>${esc(PRONOUNS[idx])}</b> <input id="vq-in" autocomplete="off" placeholder="type conjugated form…"></label>
          <button type="button" class="btn small primary" id="vq-chk">Check</button></div><div class="fb" id="vq-fb"></div>`;
        const inp = qBox.querySelector('#vq-in');
        const chk = () => {
          const res = checkAnswer(inp.value, expected);
          const fb = qBox.querySelector('#vq-fb');
          fb.className = 'fb ' + (res.ok ? 'ok' : 'bad');
          fb.textContent = res.ok ? `Correct! ${expected}` : `Expected: ${expected}`;
        };
        qBox.querySelector('#vq-chk').onclick = chk;
        inp.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); chk(); } };
        inp.focus();
      };
    };
    render();
  }

  // --- Lab 2: Articles & Place Prepositions ---
  function renderArticleLab(container) {
    const sets = [
      { id: 'indef', label: 'Indefinite (un / une / des)', rule: 'Non-specific nouns: <b>un</b> (m. sg.), <b>une</b> (f. sg.), <b>des</b> (pl.).', ex: 'un stylo, une trousse, des livres' },
      { id: 'def', label: 'Definite (le / la / l\' / les)', rule: 'Specific nouns & after <i>aimer / adorer / détester</i>: <b>le</b> (m.), <b>la</b> (f.), <b>l\'</b> (vowel/h), <b>les</b> (pl.).', ex: 'J\'aime le sport, la musique, l\'équitation, les jeux.' },
      { id: 'part', label: 'Partitive (du / de la / de l\' / des)', rule: 'Unspecified quantity of food/drink: <b>du</b> (m.), <b>de la</b> (f.), <b>de l\'</b> (vowel/h), <b>des</b> (pl.).', ex: 'Je mange du pain, de la viande, des pâtes. Je bois de l\'eau.' },
      { id: 'place', label: 'Place (à / au / à la / à l\')', rule: '<b>à</b> + city, <b>au</b> + m./street number, <b>à la</b> + f., <b>à l\'</b> + vowel/h.', ex: 'à Paris, au cinéma, au 5 rue Molière, à la gare, à l\'hôtel.' }
    ];
    const quizPool = [
      { q: 'J\'aime ___ natation. (aimer → definite)', a: 'la' },
      { q: 'Je bois ___ eau. (partitive)', a: 'de l\'' },
      { q: 'Il va ___ bibliothèque. (place)', a: 'à la' },
      { q: 'Prenez ___ stylo. (indefinite)', a: 'un' },
      { q: 'Nous mangeons ___ fromage. (partitive)', a: 'du' },
      { q: 'J\'habite ___ Luxembourg. (city)', a: 'à' },
      { q: 'Elle va ___ supermarché. (place)', a: 'au' }
    ];
    let cur = sets[0];
    const render = () => {
      container.innerHTML = `
        <div class="row gap" style="flex-wrap:wrap;margin-bottom:.75rem">
          ${sets.map(s => `<button type="button" class="chip ${s.id === cur.id ? 'sel' : ''}" data-sid="${s.id}">${esc(s.label)}</button>`).join('')}
        </div>
        <div class="box">
          <p>${cur.rule}</p>
          <p class="small">${say(cur.ex)} <i>${esc(cur.ex)}</i></p>
          <hr style="margin:.75rem 0;border:none;border-top:1px solid var(--line)">
          <b>Quick Mixed Check (all 4 types):</b>
          <div class="aq-list" style="margin-top:.5rem">
            ${quizPool.map((it, i) => `<div class="row gap" style="margin-bottom:.4rem">
              <span style="min-width:260px">${esc(it.q)}</span>
              <input data-qi="${i}" style="width:90px" autocomplete="off">
              <span class="fb" data-qf="${i}"></span>
            </div>`).join('')}
          </div>
          <button type="button" class="btn small primary" data-act="chk-all" style="margin-top:.5rem">Check all</button>
        </div>`;
      container.querySelectorAll('[data-sid]').forEach(b => b.onclick = () => { cur = sets.find(s => s.id === b.dataset.sid); render(); });
      container.querySelector('[data-act=chk-all]').onclick = () => {
        quizPool.forEach((it, i) => {
          const inp = container.querySelector(`[data-qi="${i}"]`);
          const fb = container.querySelector(`[data-qf="${i}"]`);
          const res = checkAnswer(inp.value, it.a);
          fb.className = 'fb ' + (res.ok ? 'ok' : 'bad');
          fb.textContent = res.ok ? '✓' : `→ ${it.a}`;
        });
      };
    };
    render();
  }

  // --- Lab 3: Interactive Form-Filling Simulator (PE) ---
  function renderFormLab(container) {
    container.innerHTML = `
      <div class="box">
        <b>Fiche d'inscription — Club de Français A1.1</b>
        <p class="small muted">Practice filling out a realistic registration form in French (Tuesday PE task).</p>
        <div class="form" style="margin-top:.6rem">
          <label>Nom (Surname) <input id="f-nom" placeholder="ex: Suneesh"></label>
          <label>Prénom (First name) <input id="f-prenom" placeholder="ex: Arya"></label>
          <label>Âge (write a full sentence or number + ans) <input id="f-age" placeholder="ex: J'ai 22 ans"></label>
          <label>Date de naissance (in French) <input id="f-dob" placeholder="ex: le 15 mai"></label>
          <label>Nationalité (in French, lowercase) <input id="f-nat" placeholder="ex: indien / indienne"></label>
          <label>Profession (in French, no article) <input id="f-prof" placeholder="ex: étudiant / ingénieur"></label>
          <label>Adresse (ville + rue) <input id="f-addr" placeholder="ex: Luxembourg, 10 rue de la Gare"></label>
          <label>Loisirs / Goûts (avec le/la/l'/les) <input id="f-gouts" placeholder="ex: J'aime la musique et le sport."></label>
          <label>Téléphone <input id="f-tel" placeholder="ex: 06 21 34 56 78"></label>
          <label>Langues parlées (lowercase) <input id="f-lang" placeholder="ex: anglais, français"></label>
        </div>
        <div class="row gap" style="margin-top:.75rem">
          <button type="button" class="btn small primary" data-act="check-form">Validate form</button>
          <button type="button" class="btn small ghost" data-act="sample-form">Fill example</button>
        </div>
        <div class="fb" id="f-fb" style="margin-top:.5rem"></div>
      </div>`;
    container.querySelector('[data-act=sample-form]').onclick = () => {
      container.querySelector('#f-nom').value = 'Suneesh';
      container.querySelector('#f-prenom').value = 'Arya';
      container.querySelector('#f-age').value = 'J\'ai 22 ans';
      container.querySelector('#f-dob').value = 'le 15 mai';
      container.querySelector('#f-nat').value = 'indien';
      container.querySelector('#f-prof').value = 'étudiant';
      container.querySelector('#f-addr').value = 'Luxembourg, 10 rue de la Gare';
      container.querySelector('#f-gouts').value = 'J\'aime la musique et la natation.';
      container.querySelector('#f-tel').value = '06 21 34 56 78';
      container.querySelector('#f-lang').value = 'anglais, hindi, français';
    };
    container.querySelector('[data-act=check-form]').onclick = () => {
      const vals = ['#f-nom', '#f-prenom', '#f-age', '#f-dob', '#f-nat', '#f-prof', '#f-addr', '#f-gouts', '#f-tel', '#f-lang'].map(s => container.querySelector(s).value.trim());
      const fb = container.querySelector('#f-fb');
      if (vals.some(v => !v)) { fb.className = 'fb warn'; fb.textContent = 'Fill in every field first — on the exam, leave no blank lines.'; return; }
      const age = vals[2].toLowerCase();
      if (/suis/.test(age)) { fb.className = 'fb bad'; fb.textContent = 'Careful! For age use avoir (J\'ai … ans), never être (je suis).'; return; }
      if (/[A-Z]/.test(vals[4] + vals[9])) { fb.className = 'fb warn'; fb.textContent = 'Nationalities and languages take no capital letter in French: indien, anglais.'; return; }
      if (/^(un|une)\s/.test(vals[5].toLowerCase())) { fb.className = 'fb warn'; fb.textContent = 'Tip: In French forms, write your profession without un/une (e.g., étudiant, ingénieur).'; return; }
      fb.className = 'fb ok';
      fb.textContent = 'Très bien ! Complete, clear, and well-formatted for the Tuesday PE exam.';
    };
  }

  // --- Lab 4: Oral Interview Simulator (PO) ---
  function renderOralLab(container, questions) {
    let i = 0;
    const render = () => {
      const item = questions[i];
      container.innerHTML = `
        <div class="box">
          <div class="row between"><span class="kicker">Question ${i + 1} / ${questions.length}</span><span class="muted small">${esc(item.hint)}</span></div>
          <div class="big fr" style="margin:.6rem 0">${say(item.q)} ${esc(item.q)}</div>
          <div class="row gap" style="margin-top:.5rem">
            <button type="button" class="btn small primary" data-act="ask">🔊 Teacher asks</button>
            <button type="button" class="btn small" data-act="model">Show &amp; hear model answer</button>
            <button type="button" class="btn small ghost" data-act="prev" ${i === 0 ? 'disabled' : ''}>← Prev</button>
            <button type="button" class="btn small ghost" data-act="next" ${i === questions.length - 1 ? 'disabled' : ''}>Next →</button>
          </div>
          <div class="oral-model hidden" style="margin-top:.75rem">
            <div class="fb ok">${say(item.model)} <b>Model:</b> ${esc(item.model)}</div>
          </div>
        </div>`;
      container.querySelector('[data-act=ask]').onclick = () => speech.speak(item.q);
      container.querySelector('[data-act=model]').onclick = () => {
        container.querySelector('.oral-model').classList.remove('hidden');
        speech.speak(item.model);
      };
      container.querySelector('[data-act=prev]').onclick = () => { if (i > 0) { i--; render(); } };
      container.querySelector('[data-act=next]').onclick = () => { if (i < questions.length - 1) { i++; render(); } };
    };
    render();
  }
})(window.FTB);
