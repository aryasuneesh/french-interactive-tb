// Spaced-repetition review session (production direction: English -> French, then hear it).
(function (FTB) {
  'use strict';
  const { esc, html, checkAnswer, feedbackText } = FTB.core.util;
  const { srs, fsrs, speech } = FTB.core;

  FTB.views.review = function (root) {
    const queue = srs.buildQueue().map(c => ({ id: c.id, relearn: false }));
    const total = queue.length;
    let done = 0, again = 0;
    const st = FTB.store.state;

    if (!queue.length) {
      const c = srs.counts();
      root.innerHTML = `<section class="card center"><h1>Nothing due 🎉</h1>
        <p>${c.total ? `You have ${c.total} cards; ${c.fresh} not yet introduced (daily limit reached or none left).` : 'Finish a lesson to add cards to your deck.'}</p>
        <a class="btn" href="#/">Back to today</a></section>`;
      return;
    }

    root.innerHTML = '';
    const el = html(`<section class="card review">
      <div class="row between"><span class="kicker">Review</span><span class="count"></span></div>
      <div class="meter"><div class="bar"></div></div>
      <div class="prompt-area"></div>
      <div class="answer-area"></div>
      <div class="actions"></div>
      <p class="hint">Say it out loud before revealing. Typing is optional but forces exact spelling (good for DELF writing). Keys: Enter = reveal/Good, 1–4 = grade.</p>
    </section>`);
    root.appendChild(el);
    const P = el.querySelector('.prompt-area'), A = el.querySelector('.answer-area'), B = el.querySelector('.actions');

    let cur = null, revealed = false, typedRes = null;

    function next() {
      el.querySelector('.count').textContent = `${done}/${total} · ${queue.length} left`;
      el.querySelector('.bar').style.width = (total ? 100 * done / total : 100) + '%';
      cur = queue.shift();
      if (!cur) return finish();
      const c = st.cards[cur.id];
      revealed = false; typedRes = null;
      P.innerHTML = `<div class="tag">${c.state === 'new' ? 'NEW' : cur.relearn ? 'AGAIN' : c.kind}</div>
        <div class="big en">${esc(c.en)}</div>
        <input class="full" id="rv-in" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Say it, or type it in French…">`;
      A.innerHTML = '';
      B.innerHTML = `<button type="button" class="btn primary" data-act="reveal">Reveal</button>`;
      B.querySelector('[data-act=reveal]').onclick = reveal;
      const inp = P.querySelector('#rv-in');
      inp.focus();
      inp.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); revealed ? gradeKey(typedRes && !typedRes.ok ? 1 : 3) : reveal(); } };
    }

    function reveal() {
      if (revealed) return;
      revealed = true;
      const c = st.cards[cur.id];
      const typed = P.querySelector('#rv-in').value;
      if (typed.trim()) typedRes = checkAnswer(typed, c.fr);
      A.innerHTML = `<div class="big fr">${FTB.ui.sayBtn(c.fr)} ${esc(c.fr)}</div>
        ${c.note ? `<div class="note">${esc(c.note)}</div>` : ''}
        ${typedRes ? `<div class="fb ${typedRes.ok ? (typedRes.level === 'accent' ? 'warn' : 'ok') : 'bad'}">${esc(feedbackText(typedRes))}</div>` : ''}`;
      speech.speak(c.fr);
      if (cur.relearn) {
        B.innerHTML = `<button type="button" class="btn" data-g="1">Still wrong</button><button type="button" class="btn primary" data-g="3">Got it</button>`;
      } else {
        const ivls = fsrs.preview(c, Date.now(), st.settings.retention);
        const labels = ['Again', 'Hard', 'Good', 'Easy'];
        B.innerHTML = labels.map((l, i) => `<button type="button" class="btn grade g${i + 1}" data-g="${i + 1}">${l}<small>${fsrs.fmtIvl(ivls[i])}</small></button>`).join('');
        if (typedRes && !typedRes.ok) B.querySelector('[data-g="1"]').classList.add('suggest');
        else if (typedRes && typedRes.ok) B.querySelector('[data-g="3"]').classList.add('suggest');
      }
      B.querySelectorAll('[data-g]').forEach(b => b.onclick = () => gradeKey(+b.dataset.g));
    }

    function gradeKey(g) {
      if (!revealed || !cur) return;
      if (cur.relearn) {
        if (g === 1) queue.splice(Math.min(3, queue.length), 0, cur);
        else done++;
      } else {
        srs.grade(cur.id, g);
        if (g === fsrs.AGAIN) { again++; queue.splice(Math.min(4, queue.length), 0, { id: cur.id, relearn: true }); }
        else done++;
      }
      next();
    }

    function finish() {
      document.removeEventListener('keydown', keys);
      const c = srs.counts();
      root.innerHTML = `<section class="card center"><h1>Session done</h1>
        <p>${total} cards reviewed, ${again} needed another look.</p>
        <p class="muted">Due tomorrow: ${srs.forecast(2)[1]} · Cards not yet introduced: ${c.fresh}</p>
        <div class="row gap center"><a class="btn primary" href="#/">Back to today</a><a class="btn ghost" href="#/drill">Audio drill</a></div></section>`;
    }

    function keys(e) {
      if (!document.body.contains(el)) { document.removeEventListener('keydown', keys); return; }
      if (e.target.tagName === 'INPUT' && !revealed) return;
      if (e.key === ' ' && !revealed) { e.preventDefault(); reveal(); }
      if (revealed && ['1', '2', '3', '4'].includes(e.key)) { e.preventDefault(); gradeKey(+e.key); }
      if (revealed && e.key === 'Enter') { e.preventDefault(); gradeKey(typedRes && !typedRes.ok ? 1 : 3); }
    }
    document.addEventListener('keydown', keys);
    next();
  };
})(window.FTB);
