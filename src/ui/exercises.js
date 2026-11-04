// Renderers for every lesson section type. Each returns a DOM element.
// ctx: { lessonId, record(sectionIdx, right, total), sectionIdx }
(function (FTB) {
  'use strict';
  const { esc, html, shuffle, checkAnswer, feedbackText, wordCount, todayKey } = FTB.core.util;
  const speech = FTB.core.speech;

  const say = (text, lang) => `<button type="button" class="say" data-say="${esc(text)}"${lang ? ` data-lang="${lang}"` : ''} aria-label="Play audio">🔊</button>`;

  // Global click-to-speak for anything with data-say.
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-say]');
    if (!b) return;
    e.preventDefault();
    speech.speak(b.getAttribute('data-say'), { lang: b.getAttribute('data-lang') || 'fr-FR', rate: b.dataset.slow ? 0.65 : undefined });
  });

  function card(sec, inner, extraClass) {
    const skill = sec.skill ? `<span class="skill skill-${esc(sec.skill)}">${esc(sec.skill)}</span>` : '';
    const label = { numbers: 'Numbers', numberlab: 'Number trainer', dialogue: 'Dialogue', vocab: 'Vocabulary', grammar: 'Grammar', sounds: 'Pronunciation', exercise: 'Practice', drill: 'Audio drill', write: 'Writing', speak: 'Speaking', culture: 'Culture', reading: 'Reading', listening: 'Listening', intro: 'Start here', tip: 'Strategy' }[sec.type] || sec.type;
    return html(`<section class="card sec sec-${esc(sec.type)} ${extraClass || ''}">
      <div class="sec-head"><span class="kicker">${label}</span>${skill}</div>
      ${sec.title ? `<h2>${esc(sec.title)}</h2>` : ''}
      ${sec.instructions ? `<p class="instr">${sec.instructions}</p>` : ''}
      <div class="sec-body">${inner || ''}</div>
    </section>`);
  }

  // ---------- static sections ----------
  function intro(sec) { return card(sec, sec.html); }
  function grammar(sec) { return card(sec, sec.html); }
  function culture(sec) { return card(sec, sec.html); }
  function tip(sec) { return card(sec, sec.html); }

  function vocab(sec) {
    const rows = sec.items.map(it => `<tr>
      <td class="fr">${say(it.fr)} <span>${esc(it.fr)}</span></td>
      <td class="en">${esc(it.en)}${it.note ? `<div class="note">${esc(it.note)}</div>` : ''}</td></tr>`).join('');
    const el = card(sec, `<div class="row gap"><button type="button" class="btn small" data-act="all">▶ Hear all</button>
      <button type="button" class="btn small ghost" data-act="hide">Hide English (self-test)</button></div>
      <table class="vocab">${rows}</table>`);
    el.querySelector('[data-act=all]').onclick = async () => {
      for (const it of sec.items) { if (!(await speech.speak(it.fr))) return; await FTB.core.util.sleep(500); }
    };
    el.querySelector('[data-act=hide]').onclick = e => {
      el.querySelector('table').classList.toggle('hide-en');
      e.target.textContent = el.querySelector('table').classList.contains('hide-en') ? 'Show English' : 'Hide English (self-test)';
    };
    return el;
  }

  function dialogue(sec) {
    const lines = sec.lines.map((l, i) => `<div class="line" data-i="${i}">
      <span class="who">${esc(l.who || '')}</span>
      <div><div class="fr">${say(l.fr)} <span class="frt">${esc(l.fr)}</span></div><div class="en">${esc(l.en || '')}</div></div></div>`).join('');
    const el = card(sec, `${sec.scene ? `<p class="scene">${esc(sec.scene)}</p>` : ''}
      <div class="row gap"><button type="button" class="btn small" data-act="play">▶ Play dialogue</button>
      <button type="button" class="btn small ghost" data-act="fr">Show French</button>
      <button type="button" class="btn small ghost" data-act="en">Show English</button></div>
      <p class="hint">Listen first with the text hidden. Then read along. Then shadow: replay each line and speak at the same time.</p>
      <div class="dialogue hide-fr hide-en">${lines}</div>`);
    const box = el.querySelector('.dialogue');
    el.querySelector('[data-act=play]').onclick = async () => {
      const voices = {}; // alternate pitch by speaker isn't controllable; just add pauses
      for (let i = 0; i < sec.lines.length; i++) {
        box.querySelectorAll('.line').forEach(n => n.classList.toggle('active', +n.dataset.i === i));
        if (!(await speech.speak(sec.lines[i].fr))) break;
        await FTB.core.util.sleep(350);
      }
      box.querySelectorAll('.line').forEach(n => n.classList.remove('active'));
      void voices;
    };
    const tog = (cls, btn, label) => { box.classList.toggle(cls); btn.textContent = (box.classList.contains(cls) ? 'Show ' : 'Hide ') + label; };
    el.querySelector('[data-act=fr]').onclick = e => tog('hide-fr', e.target, 'French');
    el.querySelector('[data-act=en]').onclick = e => tog('hide-en', e.target, 'English');
    return el;
  }

  function sounds(sec) {
    const items = (sec.items || []).map(it => {
      const build = it.build ? `<div class="build">${it.build.map(b => `<button type="button" class="chip" data-say="${esc(b)}" data-slow="1">${esc(b)}</button>`).join('<span class="arrow">→</span>')}</div>` : '';
      return `<li><div class="fr">${say(it.fr)} <strong>${esc(it.fr)}</strong> ${it.note ? `<span class="note">${esc(it.note)}</span>` : ''}</div>${build}</li>`;
    }).join('');
    return card(sec, `${sec.html || ''}${items ? `<p class="hint">Backward build-up: click each chip from left to right and repeat aloud. Starting from the end of the phrase keeps the French melody intact.</p><ul class="sounds">${items}</ul>` : ''}`);
  }

  // Number chart. Either a range (from..to, rows of ten; optional `group` = numbers per collapsible block)
  // or an explicit `list` of milestone numbers. Every number is clickable; rows are playable.
  function numbers(sec) {
    const { frNumber, frDigits, sleep } = FTB.core.util;
    const cell = n => `<button type="button" class="num" data-say="${esc(frNumber(n))}"><b>${frDigits(n)}</b><span>${esc(frNumber(n))}</span></button>`;
    const rows = [];
    if (sec.list) {
      for (let i = 0; i < sec.list.length; i += 10) rows.push(sec.list.slice(i, i + 10));
    } else {
      for (let start = sec.from; start <= sec.to; start += 10) {
        const nums = [];
        for (let n = start; n < start + 10 && n <= sec.to; n++) nums.push(n);
        rows.push(nums);
      }
    }
    const rowHtml = (r, i) => `<div class="numrow"><button type="button" class="btn small ghost" data-row="${i}" aria-label="Play row">▶</button>
        <div class="numcells">${r.map(cell).join('')}</div></div>`;
    let body;
    if (sec.group && !sec.list) {
      const per = sec.group / 10, blocks = [];
      for (let i = 0; i < rows.length; i += per) {
        const first = rows[i][0], lastRow = rows[Math.min(i + per, rows.length) - 1], last = lastRow[lastRow.length - 1];
        blocks.push(`<details class="numblock" ${i === 0 ? 'open' : ''}><summary><b>${frDigits(first)}–${frDigits(last)}</b> <span class="muted">${esc(frNumber(first))} …</span></summary>
          <div class="numgrid">${rows.slice(i, i + per).map((r, k) => rowHtml(r, i + k)).join('')}</div></details>`);
      }
      body = blocks.join('');
    } else {
      body = `<div class="numgrid">${rows.map(rowHtml).join('')}</div>`;
    }
    const el = card(sec, `${sec.html || ''}
      <p class="hint">Click any number to hear it. ▶ plays a whole row. Say each one out loud after the audio.</p>
      ${body}${sec.after || ''}`);
    el.querySelectorAll('[data-row]').forEach(b => b.onclick = async () => {
      for (const n of rows[+b.dataset.row]) { if (!(await speech.speak(frNumber(n)))) return; await sleep(250); }
    });
    return el;
  }

  // Number trainer: (1) type any number → see + hear it in words; (2) listening quiz: hear a random number, type the digits.
  function numberlab(sec, ctx) {
    const { frNumber, frDigits } = FTB.core.util;
    const max = sec.max || 999999999;
    const el = card(sec, `${sec.html || ''}
      <h3>1. Any number → French</h3>
      <div class="row gap"><input class="full numin" inputmode="numeric" placeholder="e.g. 1 999, 280 000, 2 350 000" style="max-width:260px">
        <button type="button" class="btn small" data-act="say">🔊 Say it</button></div>
      <div class="numout big"></div>
      <h3>2. Listening quiz (like the DELF)</h3>
      <div class="row gap">
        <label>Range <select data-act="range">${(sec.ranges || [[0, 100], [100, 1000], [1000, 10000], [10000, 1000000], [1000000, 1000000000]]).map(([a, b]) => `<option value="${a}-${b}">${frDigits(a)} – ${frDigits(b)}</option>`).join('')}</select></label>
        <button type="button" class="btn small primary" data-act="new">▶ New number</button>
        <button type="button" class="btn small ghost" data-act="again">Repeat</button></div>
      <div class="row gap"><input class="full quizin" inputmode="numeric" placeholder="Type the digits you hear" style="max-width:260px">
        <button type="button" class="btn small" data-act="check">Check</button></div>
      <div class="fb"></div><p class="hint quizscore"></p>`);
    const $ = s => el.querySelector(s);
    const parse = v => parseInt(String(v).replace(/[\s.,']/g, ''), 10);
    const show = () => {
      const n = parse($('.numin').value);
      $('.numout').textContent = isNaN(n) ? '' : (n > max ? `Up to ${frDigits(max)} please.` : `${frDigits(n)} = ${frNumber(n)}`);
      return isNaN(n) || n > max ? null : n;
    };
    $('.numin').oninput = show;
    const sayIt = () => { const n = show(); if (n != null) speech.speak(frNumber(n)); };
    $('[data-act=say]').onclick = sayIt;
    $('.numin').onkeydown = e => { if (e.key === 'Enter') sayIt(); };

    let cur = null, right = 0, tries = 0;
    const pick = () => {
      const [a, b] = $('[data-act=range]').value.split('-').map(Number);
      // Bias toward the "hard" zones: 70–99 endings and round-ish numbers.
      let n = a + Math.floor(Math.random() * (b - a));
      if (Math.random() < 0.4 && b > 100) n = n - (n % 100) + 70 + Math.floor(Math.random() * 30);
      return Math.min(b - 1, Math.max(a, n));
    };
    $('[data-act=new]').onclick = () => { cur = pick(); $('.quizin').value = ''; $('.fb').textContent = ''; speech.speak(frNumber(cur)); $('.quizin').focus(); };
    $('[data-act=again]').onclick = () => { if (cur != null) speech.speak(frNumber(cur), { rate: 0.75 }); };
    const check = () => {
      if (cur == null) return;
      const got = parse($('.quizin').value), ok = got === cur;
      tries++; if (ok) right++;
      const f = $('.fb'); f.className = 'fb ' + (ok ? 'ok' : 'bad');
      f.textContent = ok ? `Correct: ${frDigits(cur)} = ${frNumber(cur)}` : `It was ${frDigits(cur)} = ${frNumber(cur)}`;
      $('.quizscore').textContent = `${right}/${tries} correct this session`;
      if (tries === 10 && ctx && ctx.record) ctx.record(ctx.sectionIdx, right, tries);
      cur = null;
    };
    $('[data-act=check]').onclick = check;
    $('.quizin').onkeydown = e => { if (e.key === 'Enter') check(); };
    return el;
  }

  // ---------- exercises ----------
  function scorer(ctx, total) {
    let answered = 0, right = 0;
    return function (ok) {
      answered++; if (ok) right++;
      if (answered === total) ctx.record(ctx.sectionIdx, right, total);
      return { answered, right };
    };
  }

  function fb(el, res) {
    el.className = 'fb ' + (res.ok ? (res.level === 'accent' ? 'warn' : 'ok') : 'bad');
    el.textContent = feedbackText(res);
  }

  function exMcq(sec, ctx) {
    const items = sec.items;
    const mark = scorer(ctx, items.length);
    const el = card(sec, items.map((it, i) => {
      const opts = it.options.map((o, j) => ({ o, j }));
      const order = sec.noShuffle ? opts : shuffle(opts);
      return `<div class="item" data-i="${i}">
        <div class="q">${it.audio ? say(it.audio) + ' ' : ''}${it.q ? esc(it.q) : (it.audio ? '<em>Listen and choose.</em>' : '')}</div>
        <div class="opts">${order.map(({ o, j }) => `<button type="button" class="opt" data-j="${j}">${esc(o)}</button>`).join('')}</div>
        <div class="fb"></div></div>`;
    }).join(''));
    el.querySelectorAll('.item').forEach(node => {
      const it = items[+node.dataset.i];
      node.querySelectorAll('.opt').forEach(b => b.onclick = () => {
        if (node.dataset.done) return;
        node.dataset.done = 1;
        const ok = +b.dataset.j === it.answer;
        b.classList.add(ok ? 'right' : 'wrong');
        node.querySelector(`.opt[data-j="${it.answer}"]`).classList.add('right');
        const f = node.querySelector('.fb');
        f.className = 'fb ' + (ok ? 'ok' : 'bad');
        f.innerHTML = (ok ? 'Correct.' : 'Not quite.') + (it.explain ? ` <span class="explain">${esc(it.explain)}</span>` : '');
        mark(ok);
      });
    });
    return el;
  }

  // Input-based: fill (blanks in a sentence), transform (full answer), dictation (audio -> type)
  function exInput(sec, ctx) {
    const items = sec.items;
    const mark = scorer(ctx, items.length);
    const kind = sec.kind;
    const el = card(sec, items.map((it, i) => {
      let q;
      if (kind === 'fill') {
        const parts = it.q.split('___');
        q = parts.map((p, k) => esc(p) + (k < parts.length - 1 ? `<input class="blank" data-k="${k}" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="blank ${k + 1}">` : '')).join('');
        if (it.hint) q += ` <span class="hint-inline">(${esc(it.hint)})</span>`;
      } else if (kind === 'dictation') {
        q = `${say(it.fr)} <button type="button" class="say slow" data-say="${esc(it.fr)}" data-slow="1" aria-label="Play slowly">🐢</button> <input class="full" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Type what you hear">`;
      } else {
        q = `<div>${esc(it.q)}${it.hint ? ` <span class="hint-inline">(${esc(it.hint)})</span>` : ''}</div><input class="full" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${kind === 'translate' ? 'En français…' : 'Your answer'}">`;
      }
      return `<div class="item" data-i="${i}"><div class="q">${q}</div>
        <div class="row gap"><button type="button" class="btn small" data-act="check">Check</button><button type="button" class="btn small ghost" data-act="show">Show</button></div>
        <div class="fb"></div></div>`;
    }).join('') + `<p class="hint">Type accents with your keyboard (Windows: switch to French AZERTY / US-International, or use the buttons below).</p>
      <div class="accents">${'é è ê à â ç î ï ô û ù ë œ'.split(' ').map(a => `<button type="button" class="chip acc">${a}</button>`).join('')}</div>`);

    let lastInput = null;
    el.addEventListener('focusin', e => { if (e.target.tagName === 'INPUT') lastInput = e.target; });
    el.querySelectorAll('.acc').forEach(b => b.onmousedown = e => {
      e.preventDefault();
      if (!lastInput) return;
      const s = lastInput.selectionStart, t = lastInput.selectionEnd, v = lastInput.value;
      lastInput.value = v.slice(0, s) + b.textContent + v.slice(t);
      lastInput.selectionStart = lastInput.selectionEnd = s + 1;
      lastInput.focus();
    });

    el.querySelectorAll('.item').forEach(node => {
      const it = items[+node.dataset.i];
      const answers = kind === 'dictation' ? [it.fr + (it.alt ? '|' + it.alt : '')] : (Array.isArray(it.answer) ? it.answer : [it.answer]);
      const inputs = Array.from(node.querySelectorAll('input'));
      const check = (reveal) => {
        let allOk = true, worst = null;
        inputs.forEach((inp, k) => {
          const res = checkAnswer(inp.value, answers[k] || answers[0]);
          inp.classList.remove('ok', 'bad', 'warn');
          inp.classList.add(res.ok ? (res.level === 'accent' ? 'warn' : 'ok') : 'bad');
          if (!res.ok) allOk = false;
          if (!worst || !res.ok || res.level === 'accent') worst = res;
          if (reveal && !res.ok) inp.value = res.expected;
        });
        const f = node.querySelector('.fb');
        if (inputs.length > 1) {
          f.className = 'fb ' + (allOk ? 'ok' : 'bad');
          f.textContent = allOk ? 'Correct.' : 'Answer: ' + answers.map(a => a.split('|')[0]).join(' … ');
        } else fb(f, worst);
        if (it.explain) f.insertAdjacentHTML('beforeend', ` <span class="explain">${esc(it.explain)}</span>`);
        if (!node.dataset.done) { node.dataset.done = 1; mark(allOk); }
        if (kind !== 'fill' || allOk || reveal) {
          const fr = kind === 'dictation' ? it.fr : (kind === 'fill' ? it.q.split('___').map((p, k) => p + (k < answers.length ? answers[k].split('|')[0] : '')).join('') : answers[0].split('|')[0]);
          if (allOk || reveal) speech.speak(fr);
        }
      };
      node.querySelector('[data-act=check]').onclick = () => check(false);
      node.querySelector('[data-act=show]').onclick = () => check(true);
      inputs.forEach(inp => inp.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); check(false); } }));
    });
    return el;
  }

  function tokenize(s) { return s.replace(/([.!?])$/, ' $1').split(/\s+/).filter(Boolean); }

  function exOrder(sec, ctx) {
    const items = sec.items;
    const mark = scorer(ctx, items.length);
    const el = card(sec, items.map((it, i) => `<div class="item" data-i="${i}">
      ${it.en ? `<div class="q">${esc(it.en)}</div>` : ''}
      <div class="built" aria-live="polite"></div>
      <div class="pool">${shuffle(tokenize(it.answer)).map(w => `<button type="button" class="chip w">${esc(w)}</button>`).join('')}</div>
      <div class="row gap"><button type="button" class="btn small" data-act="check">Check</button><button type="button" class="btn small ghost" data-act="reset">Reset</button></div>
      <div class="fb"></div></div>`).join(''));
    el.querySelectorAll('.item').forEach(node => {
      const it = items[+node.dataset.i];
      const built = node.querySelector('.built'), pool = node.querySelector('.pool');
      node.addEventListener('click', e => {
        const w = e.target.closest('.w'); if (!w) return;
        (w.parentNode === pool ? built : pool).appendChild(w);
      });
      node.querySelector('[data-act=reset]').onclick = () => Array.from(built.children).forEach(w => pool.appendChild(w));
      node.querySelector('[data-act=check]').onclick = () => {
        const got = Array.from(built.children).map(w => w.textContent).join(' ');
        const res = checkAnswer(got, it.answer);
        fb(node.querySelector('.fb'), res);
        if (res.ok) speech.speak(it.answer);
        if (!node.dataset.done) { node.dataset.done = 1; mark(res.ok); }
      };
    });
    return el;
  }

  function exMatch(sec, ctx) {
    const pairs = sec.items; // [[fr, en], ...]
    const mark = scorer(ctx, 1);
    let mistakes = 0, matched = 0, sel = null;
    const left = shuffle(pairs.map((p, i) => ({ t: p[0], i })));
    const right = shuffle(pairs.map((p, i) => ({ t: p[1], i })));
    const el = card(sec, `<div class="match"><div>${left.map(x => `<button type="button" class="opt m" data-side="l" data-i="${x.i}">${esc(x.t)}</button>`).join('')}</div>
      <div>${right.map(x => `<button type="button" class="opt m" data-side="r" data-i="${x.i}">${esc(x.t)}</button>`).join('')}</div></div><div class="fb"></div>`);
    el.querySelectorAll('.m').forEach(b => b.onclick = () => {
      if (b.classList.contains('right')) return;
      if (b.dataset.side === 'l') speech.speak(b.textContent);
      if (!sel || sel.dataset.side === b.dataset.side) { if (sel) sel.classList.remove('sel'); sel = b; b.classList.add('sel'); return; }
      if (sel.dataset.i === b.dataset.i) {
        sel.classList.remove('sel'); sel.classList.add('right'); b.classList.add('right'); matched++;
        if (matched === pairs.length) {
          const f = el.querySelector('.fb'); f.className = 'fb ' + (mistakes ? 'warn' : 'ok');
          f.textContent = mistakes ? `Done with ${mistakes} mistake(s).` : 'Perfect.';
          mark(mistakes <= 1);
        }
      } else {
        mistakes++; b.classList.add('wrong'); setTimeout(() => b.classList.remove('wrong'), 500);
        sel.classList.remove('sel');
      }
      sel = null;
    });
    return el;
  }

  function exercise(sec, ctx) {
    switch (sec.kind) {
      case 'mcq': return exMcq(sec, ctx);
      case 'fill': case 'transform': case 'translate': case 'dictation': return exInput(sec, ctx);
      case 'order': return exOrder(sec, ctx);
      case 'match': return exMatch(sec, ctx);
      default: return card(sec, `<p>Unknown exercise type ${esc(sec.kind)}</p>`);
    }
  }

  // Reading (CE) and listening (CO) with multiple-choice questions, DELF style.
  function comprehension(sec, ctx) {
    const isListen = sec.type === 'listening';
    const script = sec.script || [];
    const textHtml = isListen
      ? `<div class="row gap"><button type="button" class="btn" data-act="play">▶ Play recording</button><span class="hint">Plays: <b class="plays">0</b> (DELF gives you 2)</span>
         <button type="button" class="btn small ghost" data-act="tr">Show transcript</button></div>
         <div class="transcript hidden">${script.map(l => `<p>${l.who ? `<b>${esc(l.who)} :</b> ` : ''}${esc(l.fr)}</p>`).join('')}</div>`
      : `<div class="doc">${sec.text}</div>`;
    const qs = { type: 'exercise', kind: 'mcq', items: sec.questions };
    const inner = exMcq(Object.assign({}, qs, { title: '', noShuffle: false }), ctx);
    inner.classList.add('embedded');
    const el = card(sec, textHtml);
    el.querySelector('.sec-body').appendChild(inner);
    if (isListen) {
      let plays = 0;
      el.querySelector('[data-act=play]').onclick = async () => {
        plays++; el.querySelector('.plays').textContent = plays;
        for (const l of script) { if (!(await speech.speak(l.fr))) return; await FTB.core.util.sleep(450); }
      };
      el.querySelector('[data-act=tr]').onclick = e => {
        const t = el.querySelector('.transcript'); t.classList.toggle('hidden');
        e.target.textContent = t.classList.contains('hidden') ? 'Show transcript' : 'Hide transcript';
      };
    }
    return el;
  }

  // ---------- production ----------
  function write(sec, ctx) {
    const st = FTB.store.state;
    const prev = st.writings.filter(w => w.lessonId === ctx.lessonId && w.prompt === sec.prompt).pop();
    const el = card(sec, `<div class="prompt">${sec.prompt}</div>
      ${sec.checklist ? `<ul class="checklist">${sec.checklist.map((c, i) => `<li><label><input type="checkbox" data-c="${i}"> ${esc(c)}</label></li>`).join('')}</ul>` : ''}
      <textarea rows="8" placeholder="Écris ici…" spellcheck="false">${esc(prev ? prev.text : '')}</textarea>
      <div class="row gap between"><span class="wc">0 words${sec.minWords ? ` / min ${sec.minWords}` : ''}</span>
      <span class="row gap"><button type="button" class="btn small" data-act="save">Save</button>
      <button type="button" class="btn small ghost" data-act="copy">Copy for feedback</button>
      ${sec.model ? `<button type="button" class="btn small ghost" data-act="model">Model answer</button>` : ''}</span></div>
      ${sec.model ? `<div class="model hidden"><p class="hint">One possible answer — compare structure, not wording.</p>${sec.model.split('\n').map(p => `<p>${esc(p)}</p>`).join('')}</div>` : ''}
      <div class="fb"></div>`);
    const ta = el.querySelector('textarea'), wc = el.querySelector('.wc');
    const upd = () => { const n = wordCount(ta.value); wc.textContent = `${n} words${sec.minWords ? ` / min ${sec.minWords}` : ''}`; wc.classList.toggle('ok-text', !!sec.minWords && n >= sec.minWords); };
    ta.oninput = upd; upd();
    el.querySelector('[data-act=save]').onclick = () => {
      const text = ta.value.trim(); if (!text) return;
      const idx = st.writings.findIndex(w => w.lessonId === ctx.lessonId && w.prompt === sec.prompt);
      const entry = { id: `${ctx.lessonId}-${ctx.sectionIdx}`, lessonId: ctx.lessonId, title: sec.title, prompt: sec.prompt, text, date: todayKey(), words: wordCount(text) };
      if (idx >= 0) st.writings[idx] = entry; else st.writings.push(entry);
      if (!el.dataset.counted) { el.dataset.counted = 1; FTB.store.day().skills.PE++; ctx.record(ctx.sectionIdx, 1, 1); }
      FTB.store.save();
      const f = el.querySelector('.fb'); f.className = 'fb ok'; f.textContent = 'Saved. Find all your texts under Progress → Writing.';
    };
    el.querySelector('[data-act=copy]').onclick = async () => {
      const tmp = document.createElement('div'); tmp.innerHTML = sec.prompt;
      const text = `I'm an A1–A2 French learner preparing for DELF. Correct my text: list each error with the correction and a one-line rule, then give a corrected version and a DELF-style score estimate.\n\nTask: ${tmp.textContent.trim()}${sec.minWords ? ` (min ${sec.minWords} words)` : ''}\n\nMy text:\n${ta.value.trim()}`;
      try { await navigator.clipboard.writeText(text); el.querySelector('.fb').className = 'fb ok'; el.querySelector('.fb').textContent = 'Copied. Paste it to your teacher or an AI tutor.'; }
      catch (e) { el.querySelector('.fb').className = 'fb bad'; el.querySelector('.fb').textContent = 'Clipboard blocked — select the text and copy manually.'; }
    };
    const mb = el.querySelector('[data-act=model]');
    if (mb) mb.onclick = () => el.querySelector('.model').classList.toggle('hidden');
    return el;
  }

  function speak(sec, ctx) {
    const el = card(sec, `<div class="prompt">${sec.prompt}</div>
      ${sec.checklist ? `<ul class="checklist">${sec.checklist.map(c => `<li><label><input type="checkbox"> ${esc(c)}</label></li>`).join('')}</ul>` : ''}
      <div class="row gap">
        ${sec.prep ? `<button type="button" class="btn small ghost" data-act="prep">⏱ Prep ${Math.round(sec.prep / 60)} min</button>` : ''}
        <button type="button" class="btn small" data-act="rec">● Record</button>
        ${sec.model ? `<button type="button" class="btn small ghost" data-act="model">Model answer</button>` : ''}
        <span class="timer"></span></div>
      <div class="recs"></div>
      ${sec.model ? `<div class="model hidden">${say(sec.model)} ${sec.model.split('\n').map(p => `<p>${esc(p)}</p>`).join('')}</div>` : ''}
      <div class="fb"></div>`);
    let rec = null, t0 = 0, iv = null;
    const timer = el.querySelector('.timer');
    const pb = el.querySelector('[data-act=prep]');
    if (pb) pb.onclick = () => {
      let left = sec.prep; clearInterval(iv);
      iv = setInterval(() => { left--; timer.textContent = `Prep: ${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`; if (left <= 0) { clearInterval(iv); timer.textContent = 'Time — start speaking!'; } }, 1000);
    };
    el.querySelector('[data-act=rec]').onclick = async e => {
      const b = e.target;
      if (!rec) {
        try { rec = await speech.startRecording(); } catch (err) { el.querySelector('.fb').className = 'fb bad'; el.querySelector('.fb').textContent = err.message + ' You can still do this aloud without recording.'; return; }
        t0 = Date.now(); b.textContent = '■ Stop'; b.classList.add('rec');
        clearInterval(iv); iv = setInterval(() => { const s = Math.round((Date.now() - t0) / 1000); timer.textContent = `Recording ${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; }, 500);
      } else {
        const url = await rec.stop(); rec = null; clearInterval(iv);
        b.textContent = '● Record again'; b.classList.remove('rec');
        const secs = Math.round((Date.now() - t0) / 1000);
        timer.textContent = `${secs}s recorded`;
        el.querySelector('.recs').insertAdjacentHTML('afterbegin', `<div class="row gap"><audio controls src="${url}"></audio><span class="hint">${secs}s</span></div>`);
        if (!el.dataset.counted) { el.dataset.counted = 1; FTB.store.day().skills.PO++; FTB.store.save(); ctx.record(ctx.sectionIdx, 1, 1); }
      }
    };
    const mb = el.querySelector('[data-act=model]');
    if (mb) mb.onclick = () => el.querySelector('.model').classList.toggle('hidden');
    return el;
  }

  function drill(sec, ctx) {
    const preview = sec.items.slice(0, 4).map(i => `<li>${esc(i.en)} → <em>${esc(i.fr)}</em></li>`).join('');
    const el = card(sec, `<p>${sec.items.length} phrases, about ${Math.round(sec.items.length * 0.9)} minutes. Audio prompts in English → you <b>say the French aloud</b> before the answer plays. Items come back at growing intervals (graduated interval recall).</p>
      <ul class="small-list">${preview}<li>…</li></ul>
      <a class="btn" href="#/drill/${esc(ctx.lessonId)}">▶ Start audio drill</a>`);
    return el;
  }

  const R = { numbers, numberlab, intro, grammar, culture, tip, vocab, dialogue, sounds, exercise, reading: comprehension, listening: comprehension, write, speak, drill };
  FTB.ui.renderSection = function (sec, ctx) {
    const fn = R[sec.type];
    return fn ? fn(sec, ctx) : card(sec, `<p>Unknown section ${esc(sec.type)}</p>`);
  };
  FTB.ui.sayBtn = say;
})(window.FTB);
