// Parcours B1 (#/b1): Pimsleur-style daily sessions with a listening-first design.
// Routes: #/b1 (hub) · #/b1/bWWdD (session) · #/b1/bWWsat (read + write) · #/b1/bWWsun (real-world listening + weekly drill)
// Audio: pre-generated neural mp3 in assets/b1audio/<fnv1a(voice|text)>.mp3 (tools/gen_b1_audio.py); device TTS fallback.
(function (FTB) {
  'use strict';
  const { esc, html, shuffle, checkAnswer, todayKey, parseDateKey, daysBetween, fmtDate, norm, stripAccents, wordCount } = FTB.core.util;
  const { speech, srs } = FTB.core;
  const B = FTB.b1 = FTB.b1 || {};
  B.lessons = B.lessons || {};
  B.register = l => { B.lessons[l.id] = l; };
  const NARRATOR = 'fr-FR-VivienneMultilingualNeural'; // keep in sync with tools/gen_b1_audio.py
  const SPEEDS = [0.75, 0.9, 1, 1.1, 1.2, 1.3];

  // ---------- state + calendar ----------
  function bst() {
    const st = FTB.store.state;
    st.b1 = Object.assign({ done: {}, start: B.syllabus.startDate, speed: 0 }, st.b1);
    return st.b1;
  }
  const pad = n => String(n).padStart(2, '0');
  const SLOTS = ['d1', 'd2', 'd3', 'd4', 'd5', 'sat', 'sun'];
  const idOf = (week, slot) => `b${pad(week)}${slot}`;
  const parseId = id => { const m = /^b(\d\d)(d[1-5]|sat|sun)$/.exec(id || ''); return m ? { week: +m[1], slot: m[2] } : null; };
  const weekOf = n => B.syllabus.weeks.find(w => w.n === n);
  const phaseOf = n => B.syllabus.phases.find(p => n >= p.weeks[0] && n <= p.weeks[1]);
  const allIds = () => B.syllabus.weeks.flatMap(w => SLOTS.map(s => idOf(w.n, s)));
  const isBuilt = id => (B.manifest || []).includes(id);
  function titleOf(id) {
    const p = parseId(id), w = weekOf(p.week);
    if (p.slot === 'sat') return `Samedi — lire et écrire : ${w.write}`;
    if (p.slot === 'sun') return 'Dimanche — vrai français + drill de la semaine';
    return w.sessions[+p.slot[1] - 1];
  }
  function dateOf(id) {
    const p = parseId(id), d = parseDateKey(bst().start);
    d.setDate(d.getDate() + (p.week - 1) * 7 + SLOTS.indexOf(p.slot));
    return d;
  }
  function calendarId() {
    const idx = daysBetween(parseDateKey(bst().start), new Date());
    if (idx < 0) return null;
    const w = Math.min(B.syllabus.weeks.length, Math.floor(idx / 7) + 1);
    return idOf(w, SLOTS[Math.min(6, idx - (w - 1) * 7)]);
  }
  const nextId = () => allIds().find(id => !bst().done[id]);
  function defaultSpeed(week) {
    const r = parseInt((phaseOf(week) || {}).rate || '0', 10);
    return 1 + r / 100;
  }

  // ---------- loading ----------
  const pending = {};
  function load(id) {
    if (B.lessons[id]) return Promise.resolve(B.lessons[id]);
    if (!isBuilt(id)) return Promise.reject(new Error(`Session ${id} isn't written yet.`));
    return pending[id] = pending[id] || new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = `content/b1/lessons/${id}.js`;
      s.onload = () => B.lessons[id] ? resolve(B.lessons[id]) : reject(new Error(`${id} did not register.`));
      s.onerror = () => { delete pending[id]; reject(new Error(`Could not load ${id}.`)); };
      document.head.appendChild(s);
    });
  }

  // ---------- audio ----------
  function fnv1a(s) {
    let h = 0x811c9dc5;
    for (const b of new TextEncoder().encode(s)) { h ^= b; h = Math.imul(h, 0x01000193) >>> 0; }
    return h.toString(16).padStart(8, '0');
  }
  const clipUrl = (voice, text) => `assets/b1audio/${fnv1a(voice + '|' + text)}.mp3`;
  const audio = new Audio();
  let finishCurrent = null;
  // gen = run generation: every loop captures it and exits once kill() bumps it (block change, stop, navigation).
  const ctl = { gen: 0, paused: false, speed: 1 };
  function kill() { ctl.gen++; ctl.paused = false; stopAudio(); if (skipWait) skipWait(); }

  // Resolves when the clip ends, fails over to device TTS, or is stopped. Never rejects.
  function play(voice, text, rate) {
    stopAudio();
    return new Promise(resolve => {
      let done = false;
      const fin = () => { if (done) return; done = true; finishCurrent = null; audio.onended = audio.onerror = null; resolve(); };
      finishCurrent = fin;
      const fallback = () => { if (done) return; speech.speak(text, { lang: voice.slice(0, 5), rate: 0.95 * (rate || 1) }).then(fin); };
      audio.onended = fin;
      audio.onerror = fallback;
      audio.src = clipUrl(voice, text);
      audio.playbackRate = rate || ctl.speed;
      audio.play().catch(fallback);
    });
  }
  function stopAudio() { audio.pause(); speech.cancel(); if (finishCurrent) finishCurrent(); }
  const en = text => speech.speak(text, { lang: 'en-US' });

  // Cancellable, pausable wait with optional progress bar. `skip()` ends it early.
  let skipWait = null;
  function wait(ms, bar) {
    return new Promise(resolve => {
      let acc = 0, last = Date.now();
      const g = ctl.gen;
      skipWait = () => { skipWait = null; resolve(); };
      const tick = () => {
        if (!skipWait || ctl.gen !== g) { skipWait = null; return resolve(); }
        const now = Date.now(); if (!ctl.paused) acc += now - last; last = now;
        if (bar) bar.style.width = Math.min(100, 100 * acc / ms) + '%';
        if (acc >= ms) { skipWait = null; return resolve(); }
        setTimeout(tick, 100); // not rAF: keeps running with the screen off (hands-free)
      };
      setTimeout(tick, 100); // not rAF: keeps running with the screen off (hands-free)
    });
  }
  async function holdWhilePaused() { const g = ctl.gen; while (ctl.paused && ctl.gen === g) await new Promise(r => setTimeout(r, 200)); }
  const pf = () => FTB.store.state.settings.pauseFactor || 1;
  const thinkMs = s => (2200 + s.length * 85) * pf();
  const repeatMs = s => (1000 + s.length * 75) * pf();

  // ---------- Pimsleur runner (anticipation + graduated interval recall) ----------
  // items: [{en, fr, build?: [chunks, shortest first], note?}]
  function pimsleur(box, items, opts) {
    opts = opts || {};
    return new Promise(resolve => {
      // ponytail: drops the +24-step recall to keep sessions ≤40 min; FSRS covers long-term spacing. Restore if retention drops.
      const seq = FTB.core.buildDrillSequence(items).filter(s => s.stage < 3);
      const missed = new Set();
      const el = html(`<div class="b1-drill">
        <div class="row gap small">
          <label><input type="checkbox" data-o="text" checked> Show text</label>
          ${speech.sttSupported ? '<label><input type="checkbox" data-o="mic"> Mic check</label>' : ''}
        </div>
        <div class="stage">
          <div class="phase muted">Headphones on. Speak out loud — every time.</div>
          <div class="big en"></div><div class="big fr"></div>
          <div class="think"><div class="bar"></div></div><div class="heard small"></div>
        </div>
        <div class="meter"><div class="bar prog"></div></div>
        <div class="row gap center">
          <button type="button" class="btn primary" data-a="go">▶ Start</button>
          <button type="button" class="btn" data-a="next" hidden>Next ⏭</button>
          <button type="button" class="btn ghost" data-a="miss" hidden>Missed it</button>
          <button type="button" class="btn ghost" data-a="pause" hidden>Pause</button>
        </div></div>`);
      box.appendChild(el);
      const $ = s => el.querySelector(s);
      const o = { text: true, mic: false };
      el.querySelectorAll('[data-o]').forEach(cb => cb.onchange = () => { o[cb.dataset.o] = cb.checked; $('.fr').classList.toggle('blur', !o.text); });
      let i = 0;
      const bar = $('.think .bar');
      async function step(s, g) {
        const it = s.item;
        $('.en').textContent = it.en; $('.fr').textContent = ''; $('.heard').textContent = it.note && s.mode === 'intro' ? it.note : '';
        $('.phase').textContent = s.mode === 'intro' ? 'New — listen, then repeat' : 'Say it in French before the answer';
        bar.style.width = '0%';
        await holdWhilePaused(); if (ctl.gen !== g) return;
        await en(it.en);
        if (s.mode === 'intro') {
          $('.fr').textContent = it.fr;
          await play(NARRATOR, it.fr); await wait(repeatMs(it.fr), bar);
          for (const b of it.build || []) {
            if (ctl.gen !== g) return;
            $('.heard').textContent = b;
            await play(NARRATOR, b); await wait(repeatMs(b), bar);
          }
          $('.heard').textContent = '';
          await play(NARRATOR, it.fr); await wait(repeatMs(it.fr), bar);
        } else {
          if (o.mic) {
            $('.heard').textContent = '🎤 …';
            const r = await speech.listen({ timeout: thinkMs(it.fr) + 1500 });
            if (r) {
              const best = r.alternatives.map(a => checkAnswer(a, it.fr)).sort((a, b) => b.ok - a.ok)[0];
              $('.heard').textContent = `${best.ok ? '✅' : best.level === 'close' ? '🟡' : '❌'} heard: “${r.text}”`;
              if (!best.ok && best.level !== 'close') missed.add(it);
            } else $('.heard').textContent = '(nothing heard)';
          } else await wait(thinkMs(it.fr), bar);
          $('.fr').textContent = it.fr;
          await play(NARRATOR, it.fr); await wait(repeatMs(it.fr), bar);
        }
      }
      async function run() {
        const g = ctl.gen;
        ['next', 'miss', 'pause'].forEach(a => $(`[data-a=${a}]`).hidden = false);
        $('[data-a=go]').hidden = true;
        for (; i < seq.length && ctl.gen === g; i++) {
          $('.prog').style.width = (100 * i / seq.length) + '%';
          await step(seq[i], g);
        }
        $('.prog').style.width = '100%';
        ['next', 'miss', 'pause'].forEach(a => $(`[data-a=${a}]`).hidden = true);
        $('.stage').innerHTML = `<p><b>Done.</b> ${seq.length} prompts.${missed.size ? ' Flagged: ' + Array.from(missed).map(m => esc(m.fr)).join(' · ') : ''}</p>`;
        resolve(Array.from(missed));
      }
      $('[data-a=go]').onclick = run;
      $('[data-a=next]').onclick = () => { stopAudio(); if (skipWait) skipWait(); };
      $('[data-a=miss]').onclick = () => {
        const s = seq[i]; if (!s) return;
        missed.add(s.item);
        seq.splice(Math.min(i + 3, seq.length), 0, { item: s.item, mode: 'recall', stage: 0 });
        $('.heard').textContent = 'It will come back in a moment.';
      };
      $('[data-a=pause]').onclick = e => { ctl.paused = !ctl.paused; e.target.textContent = ctl.paused ? 'Resume' : 'Pause'; if (ctl.paused) stopAudio(); };
      if (opts.autostart) run();
    });
  }

  // ---------- blocks of a session ----------
  const voiceOf = (l, who) => (l.voices || {})[who] || NARRATOR;
  const speedSelect = () => `<label class="small">Speed <select data-speed>${SPEEDS.map(s =>
    `<option value="${s}" ${Math.abs(s - ctl.speed) < 0.01 ? 'selected' : ''}>${s}×</option>`).join('')}</select></label>`;
  function wireSpeed(el) {
    const sel = el.querySelector('[data-speed]');
    if (sel) sel.onchange = () => { ctl.speed = +sel.value; bst().speed = ctl.speed; FTB.store.save(); };
  }

  async function playDialogue(l, from, onLine) {
    const g = ctl.gen;
    for (let k = from || 0; k < l.dialogue.lines.length && ctl.gen === g; k++) {
      await holdWhilePaused();
      const ln = l.dialogue.lines[k];
      if (onLine) onLine(k);
      await play(voiceOf(l, ln.who), ln.fr);
      await wait(250);
    }
    if (onLine) onLine(-1);
  }

  function transcript(l) {
    return `<ol class="b1-script">${l.dialogue.lines.map((ln, k) => `<li data-k="${k}"><b>${esc(ln.who)}</b> <span class="fr">${esc(ln.fr)}</span><br><span class="muted small">${esc(ln.en)}</span></li>`).join('')}</ol>`;
  }

  const BLOCKS = {
    async warm(box, l) {
      const prev = await previousCore(l.id);
      if (!prev.length) { box.innerHTML = '<p class="muted">First session — nothing to warm up yet. Go straight to listening.</p>'; return; }
      box.appendChild(html('<p class="hint">Phrases from earlier sessions. You hear English, say the French, then hear the model.</p>'));
      await pimsleur(box, prev.map(it => Object.assign({}, it, { build: null })));
    },

    listen(box, l) {
      const el = html(`<div>
        <p class="hint">${esc(l.dialogue.scene || '')}</p>
        <p class="box">Listen with <b>no text</b> first. Play it twice. Then answer. Only then open the transcript.</p>
        <div class="row gap"><button type="button" class="btn primary" data-a="play">▶ Play dialogue</button>
          <button type="button" class="btn ghost" data-a="stop">■</button>${speedSelect()}</div>
        <div class="b1-now muted small"></div>
        <div class="b1-gist"></div>
        <details><summary>Transcript + translation</summary>${transcript(l)}</details>
      </div>`);
      box.appendChild(el);
      wireSpeed(el);
      el.querySelector('[data-a=play]').onclick = () => kill() || playDialogue(l, 0, k => {
        el.querySelector('.b1-now').textContent = k < 0 ? '' : `Line ${k + 1} / ${l.dialogue.lines.length}`;
        el.querySelectorAll('.b1-script li').forEach(li => li.classList.toggle('on', +li.dataset.k === k));
      });
      el.querySelector('[data-a=stop]').onclick = kill;
      const g = el.querySelector('.b1-gist');
      (l.gist || []).forEach((q, qi) => {
        const qEl = html(`<div class="b1-q"><p><b>${qi + 1}.</b> ${esc(q.q)}</p><div class="row gap">${q.options.map((o, oi) =>
          `<button type="button" class="btn small" data-oi="${oi}">${esc(o)}</button>`).join('')}</div><div class="fb"></div></div>`);
        qEl.querySelectorAll('[data-oi]').forEach(b => b.onclick = () => {
          const ok = +b.dataset.oi === q.answer;
          qEl.querySelector('.fb').className = 'fb ' + (ok ? 'ok' : 'bad');
          qEl.querySelector('.fb').textContent = ok ? 'Yes.' : `No — ${q.options[q.answer]}${q.explain ? '. ' + q.explain : ''}`;
        });
        g.appendChild(qEl);
      });
    },

    decode(box, l) {
      box.appendChild(html(`<p class="hint">Micro-dictation. Play a chunk (as often as you need), type <b>exactly what you hear</b> — reduced forms like <i>j'suis</i> or standard French are both fine. Then compare word by word.</p>`));
      (l.decode || []).forEach((d, di) => {
        const v = voiceOf(l, d.who || 'A');
        const el = html(`<div class="b1-dec">
          <div class="row gap"><button type="button" class="btn small" data-a="p">🔊 ${di + 1}</button>
            <button type="button" class="btn small ghost" data-a="s" title="Slow">🐢</button>
            <input class="full" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Type what you hear">
            <button type="button" class="btn small" data-a="c">Check</button></div>
          <div class="fb"></div></div>`);
        el.querySelector('[data-a=p]').onclick = () => play(v, d.fr);
        el.querySelector('[data-a=s]').onclick = () => play(v, d.fr, 0.75);
        const inp = el.querySelector('input');
        const check = () => {
          const answers = [d.fr].concat(d.std ? [d.std] : []);
          const res = checkAnswer(inp.value, answers);
          const fb = el.querySelector('.fb');
          fb.className = 'fb ' + (res.ok ? 'ok' : 'bad');
          fb.innerHTML = `${res.ok ? '✅' : ''} ${wordDiff(inp.value, d.fr)}
            ${d.std ? `<br><span class="muted">Standard: ${esc(d.std)}</span>` : ''}
            ${d.note ? `<br><span class="explain">${esc(d.note)}</span>` : ''}`;
        };
        el.querySelector('[data-a=c]').onclick = check;
        inp.onkeydown = e => { if (e.key === 'Enter') check(); };
        box.appendChild(el);
      });
    },

    async core(box, l) {
      box.appendChild(html('<p class="hint">The Pimsleur part. Answer out loud before the voice does. Long phrases are built up from the end.</p>'));
      await pimsleur(box, l.core);
    },

    shadow(box, l) {
      const el = html(`<div>
        <p class="hint">Shadowing: each line plays, then you get a pause to say it <b>with the same melody and speed</b>. Round 1 at your speed, round 2 faster.</p>
        <div class="row gap"><button type="button" class="btn primary" data-a="r1">▶ Round 1</button>
          <button type="button" class="btn" data-a="r2">▶ Round 2 (fast)</button>
          <button type="button" class="btn ghost" data-a="stop">■</button></div>
        <div class="big fr b1-line"></div><div class="think"><div class="bar"></div></div></div>`);
      box.appendChild(el);
      const lineEl = el.querySelector('.b1-line'), bar = el.querySelector('.bar');
      const round = async rate => {
        kill(); const g = ctl.gen;
        for (const ln of l.dialogue.lines) {
          if (ctl.gen !== g) break;
          await holdWhilePaused();
          lineEl.textContent = ln.fr;
          await play(voiceOf(l, ln.who), ln.fr, rate);
          await wait(repeatMs(ln.fr) / rate, bar);
        }
        lineEl.textContent = '';
      };
      el.querySelector('[data-a=r1]').onclick = () => round(ctl.speed);
      el.querySelector('[data-a=r2]').onclick = () => round(Math.min(1.35, ctl.speed + 0.15));
      el.querySelector('[data-a=stop]').onclick = kill;
    },

    words(box, l) {
      const v = l.vocab || [];
      if (!v.length) { box.innerHTML = '<p class="muted">No word list for this session.</p>'; return; }
      box.appendChild(html(`<div><p class="hint">Theme words. Tap 🔊, say each one out loud, then test yourself (English → French, typed). Learn nouns <b>with their article</b>.</p>
        <ul class="b1-vocab">${v.map((w, k) => `<li><button type="button" class="btn small ghost" data-w="${k}">🔊</button> <b>${esc(w.fr)}</b> — ${esc(w.en)}${w.note ? ` <span class="muted small">(${esc(w.note)})</span>` : ''}</li>`).join('')}</ul>
        <button type="button" class="btn" data-a="all">▶ Play all</button> <button type="button" class="btn primary" data-a="test">Test me</button><div data-q></div></div>`));
      box.querySelectorAll('[data-w]').forEach(b => b.onclick = () => play(NARRATOR, v[+b.dataset.w].fr));
      box.querySelector('[data-a=all]').onclick = async () => { kill(); const g = ctl.gen; for (const w of v) { if (ctl.gen !== g) break; await play(NARRATOR, w.fr); await wait(1800); } };
      box.querySelector('[data-a=test]').onclick = () => quiz(box.querySelector('[data-q]'), shuffle(v).map(vocabQ));
    },

    grammar(box, l) {
      if (l.grammar) box.appendChild(html(`<div class="box">${l.grammar}</div>`));
      if ((l.practice || []).length) {
        box.appendChild(html('<p class="hint">Practice: type the missing form. <code>|</code> in answers means either is accepted.</p>'));
        quiz(box, l.practice.map(practiceQ));
      }
    },

    speak(box, l) {
      const s = l.speak;
      const el = html(`<div>
        <div class="box"><b>${esc(s.prompt)}</b>${s.en ? `<br><span class="muted small">${esc(s.en)}</span>` : ''}</div>
        <p class="hint">Think 20 seconds, then record 45–90 seconds. Don't stop to fix mistakes; keep talking. Then compare with the model.</p>
        <div class="row gap"><button type="button" class="btn rec" data-a="rec">● Record</button><span class="muted small" data-t></span></div>
        <div data-out></div>
        <details><summary>Model answer</summary><p class="fr">${esc(s.model)}</p><button type="button" class="btn small" data-a="model">🔊 Play model</button></details>
      </div>`);
      box.appendChild(el);
      let rec = null, t0 = 0, timer = null;
      const btn = el.querySelector('[data-a=rec]');
      btn.onclick = async () => {
        if (!rec) {
          try { rec = await speech.startRecording(); } catch (e) { el.querySelector('[data-out]').textContent = e.message; return; }
          t0 = Date.now(); btn.textContent = '■ Stop';
          timer = setInterval(() => el.querySelector('[data-t]').textContent = Math.round((Date.now() - t0) / 1000) + ' s', 500);
        } else {
          clearInterval(timer);
          const url = await rec.stop(); rec = null; btn.textContent = '● Record again';
          el.querySelector('[data-out]').innerHTML = `<audio controls src="${url}" style="width:100%"></audio>`;
          const d = FTB.store.day(); d.skills.PO++; FTB.store.save();
        }
      };
      el.querySelector('[data-a=model]').onclick = () => play(NARRATOR, s.model);
    }
  };
  const BLOCK_INFO = [
    ['warm', '1 · Warm-up', 3], ['listen', '2 · Listen blind', 6], ['decode', '3 · Decode', 4], ['words', '4 · Words', 4],
    ['grammar', '5 · Grammar', 4], ['core', '6 · Pimsleur core', 12], ['shadow', '7 · Shadow', 3], ['speak', '8 · Speak', 4]
  ];

  // ---------- typed quiz (vocab, grammar practice, dictation, revision) ----------
  // item: { prompt (HTML), answer ('a|b' or array), show? (text shown as the answer), explain?, audio?: [voice, text] }
  const vocabQ = w => ({ prompt: esc(w.en), answer: [w.fr].concat(w.fr.split(' / '), w.alt || []), explain: w.note, audio: [NARRATOR, w.fr] }); // 'a / b' accepts either part
  const practiceQ = x => ({ prompt: esc(x.q), answer: x.answer, explain: x.explain });
  const dictQ = (l, ln) => ({ prompt: '🎧 Type what you hear', answer: ln.fr, audio: [voiceOf(l, ln.who), ln.fr], autoplay: true });
  function quiz(box, items, onScore) {
    box.innerHTML = '';
    let right = 0, answered = 0;
    const score = html('<p class="small muted b1-score"></p>');
    items.forEach((it, k) => {
      const el = html(`<div class="b1-dec"><div class="small">${k + 1}. ${it.prompt}</div><div class="row gap">
        ${it.audio ? '<button type="button" class="btn small" data-a="p">🔊</button>' : ''}
        <input class="full" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="français…">
        <button type="button" class="btn small" data-a="c">Check</button></div><div class="fb"></div></div>`);
      const inp = el.querySelector('input'), fb = el.querySelector('.fb');
      if (it.audio) el.querySelector('[data-a=p]').onclick = () => play(it.audio[0], it.audio[1]);
      if (it.audio && it.autoplay) inp.onfocus = () => { if (!inp.dataset.heard) { inp.dataset.heard = 1; play(it.audio[0], it.audio[1]); } };
      let done = false;
      const check = () => {
        const res = checkAnswer(inp.value, it.answer);
        fb.className = 'fb ' + (res.ok ? 'ok' : res.level === 'close' ? 'warn' : 'bad');
        fb.innerHTML = esc(FTB.core.util.feedbackText(res)) + (it.explain ? ` <span class="explain">${esc(it.explain)}</span>` : '');
        if (!done) { done = true; answered++; if (res.ok) right++; score.textContent = `Score: ${right}/${answered} of ${items.length}`; if (onScore && answered === items.length) onScore(right / items.length); }
      };
      el.querySelector('[data-a=c]').onclick = check;
      inp.onkeydown = e => { if (e.key === 'Enter') { check(); const nxt = el.nextElementSibling && el.nextElementSibling.querySelector('input'); if (nxt) nxt.focus(); } };
      box.appendChild(el);
    });
    box.appendChild(score);
  }

  // Weekly revision: vocab + grammar + dictation sampled from the given lessons.
  function revision(box, lessons, n, key) {
    const items = shuffle(lessons.flatMap(l => (l.vocab || []).map(vocabQ))).slice(0, n.vocab)
      .concat(shuffle(lessons.flatMap(l => (l.practice || []).map(practiceQ))).slice(0, n.grammar))
      .concat(shuffle(lessons.flatMap(l => l.dialogue.lines.filter(x => x.fr.length < 70).map(ln => dictQ(l, ln)))).slice(0, n.dict));
    if (!items.length) { box.innerHTML = '<p class="muted">Nothing to revise yet.</p>'; return; }
    quiz(box, items, pct => { bst().rev = bst().rev || {}; bst().rev[key] = Math.round(pct * 100); FTB.store.save(); });
  }

  // Wordwise comparison: expected words you got are plain, missed ones are highlighted. Elisions count as full words (j' = je).
  function wordDiff(input, fr) {
    const canon = t => /^[jldmtsnc]$/.test(t) ? t + 'e' : t === 'qu' ? 'que' : t;
    const toks = s => stripAccents(norm(s)).split(/[\s'’]+/).filter(Boolean).map(canon);
    const got = new Set(toks(input));
    return fr.split(/(\s+)/).map(w => /^\s+$/.test(w) || toks(w).every(t => got.has(t)) ? esc(w) : `<mark>${esc(w)}</mark>`).join('');
  }

  async function previousCore(id) {
    const ids = allIds().filter(x => /d[1-5]$/.test(x) && isBuilt(x) && bst().done[x] && x < id);
    const out = [];
    for (const x of ids.slice(-6)) { try { out.push(await load(x)); } catch (e) { /* skip */ } }
    const last = out.slice(-1).flatMap(l => l.core.slice(-6));
    const older = shuffle(out.slice(0, -1).flatMap(l => l.core)).slice(0, 4);
    return shuffle(last.concat(older));
  }

  function complete(id, cards, vocab) {
    if (!bst().done[id]) {
      bst().done[id] = todayKey();
      const d = FTB.store.day(); d.lessons.push(id); d.skills.CO += 2; d.skills.PO += 2;
    }
    if (cards && cards.length) srs.addCards(id, cards.map(c => ({ fr: c.fr, en: c.en, note: c.note, kind: 'sentence' })));
    if (vocab && vocab.length) srs.addCards(id, vocab.map(c => ({ fr: c.fr, en: c.en, note: c.note, kind: 'vocab' })));
    FTB.store.save();
  }

  // ---------- views ----------
  function header(id) {
    const p = parseId(id), w = weekOf(p.week), ph = phaseOf(p.week);
    return `<div class="kicker">Semaine ${p.week} · ${esc(w.level)} · ${esc(w.theme)} · ${fmtDate(dateOf(id))}</div>
      <p class="sub">${esc(ph.label)} — <i>${esc(w.listen)}</i></p>`;
  }

  async function sessionView(root, id) {
    const p = parseId(id);
    ctl.speed = bst().speed || defaultSpeed(p.week);
    let l;
    try { l = await load(id); } catch (e) {
      root.innerHTML = `<section class="card"><h1>${esc(titleOf(id))}</h1>${header(id)}<p class="fb warn">${esc(e.message)}</p>
        <p class="muted">This session's plan is in the syllabus below; its content hasn't been written yet. Meanwhile, do the Sunday drill or real-world listening.</p>
        ${weekCard(weekOf(p.week))}<a class="btn" href="#/b1">Back</a></section>`;
      return;
    }
    let bi = 0;
    root.innerHTML = '';
    const page = html(`<section class="card b1-session">
      ${header(id)}<h1>${esc(l.title)}</h1>${l.goal ? `<p>${esc(l.goal)}</p>` : ''}
      <div class="b1-steps row gap"></div>
      <div class="meter"><div class="bar"></div></div>
      <h2 class="b1-bt"></h2><div class="b1-block"></div>
      <div class="row gap between" style="margin-top:1rem"><button type="button" class="btn ghost" data-a="back">← Back</button>
        <button type="button" class="btn primary" data-a="fwd">Next →</button></div>
    </section>`);
    root.appendChild(page);
    const steps = page.querySelector('.b1-steps');
    const show = () => {
      kill();
      const [key, label, min] = BLOCK_INFO[bi];
      steps.innerHTML = BLOCK_INFO.map((b, k) => `<button type="button" class="tag ${k === bi ? 'lesson' : ''}" data-k="${k}">${esc(b[1].split(' · ')[1])}</button>`).join('');
      steps.querySelectorAll('[data-k]').forEach(b => b.onclick = () => { bi = +b.dataset.k; show(); });
      page.querySelector('.meter .bar').style.width = (100 * bi / BLOCK_INFO.length) + '%';
      page.querySelector('.b1-bt').textContent = `${label} · ~${min} min`;
      const box = page.querySelector('.b1-block'); box.innerHTML = '';
      BLOCKS[key](box, l);
      page.querySelector('[data-a=fwd]').textContent = bi === BLOCK_INFO.length - 1 ? 'Finish ✓' : 'Next →';
      window.scrollTo(0, 0);
    };
    page.querySelector('[data-a=back]').onclick = () => { if (bi > 0) { bi--; show(); } };
    page.querySelector('[data-a=fwd]').onclick = () => {
      if (bi < BLOCK_INFO.length - 1) { bi++; show(); return; }
      kill();
      complete(id, l.core, l.vocab);
      const nx = nextId();
      page.innerHTML = `<h1>Bravo ✓</h1><p>${esc(l.title)} done. ${l.core.length + (l.vocab || []).length} phrases and words added to your review deck (they come back in the warm-up and in Review).</p>
        <div class="row gap">${nx ? `<a class="btn primary" href="#/b1/${nx}">Next: ${esc(titleOf(nx))}</a>` : ''}<a class="btn ghost" href="#/b1">Parcours</a></div>`;
    };
    show();
  }

  async function weekLessons(week) {
    const out = [];
    for (let d = 1; d <= 5; d++) { const id = idOf(week, 'd' + d); if (isBuilt(id)) { try { out.push(await load(id)); } catch (e) { /* skip */ } } }
    return out;
  }

  async function saturdayView(root, id) {
    const p = parseId(id), w = weekOf(p.week);
    ctl.speed = bst().speed || defaultSpeed(p.week);
    const ls = await weekLessons(p.week);
    const st = FTB.store.state;
    const prev = st.writings.filter(x => x.lessonId === id).slice(-1)[0];
    root.innerHTML = '';
    const el = html(`<section class="card b1-session">${header(id)}<h1>Samedi : révision, lire, écrire</h1>
      <h2>1 · Weekly revision (10 min)</h2>
      <p class="hint">This week's words, grammar and dictation, mixed. Aim for 80 %+. Anything you miss is already in your Review deck.</p>
      <div data-rev></div>
      <h2>2 · Read (5 min)</h2>
      <p class="hint">Read this week's dialogues as texts, without audio. Underline (mentally) every structure from the week's grammar: ${esc(w.grammar.join('; '))}.</p>
      ${ls.length ? ls.map(l => `<details><summary>${esc(l.title)}</summary>${transcript(l)}</details>`).join('') : '<p class="muted">No dialogues written for this week yet.</p>'}
      <h2>3 · Write (15–20 min)</h2>
      <div class="box"><b>${esc(w.write)}</b><br><span class="small muted">DELF focus: ${esc(w.delf)}</span></div>
      <p class="hint">Use at least 3 structures from this week. Write first, look things up after.</p>
      <textarea rows="10" class="full" placeholder="Écris ici…">${esc(prev ? prev.text : '')}</textarea>
      <div class="row gap between"><span class="small muted" data-wc>0 words</span>
        <div class="row gap"><button type="button" class="btn" data-a="copy">Copy for feedback</button><button type="button" class="btn primary" data-a="save">Save + done</button></div></div>
      <div class="fb" data-fb></div>
      <h2>4 · Listen again (5 min)</h2>
      <p class="hint">Replay this week's dialogues at a faster speed with no text. Do you now catch every word?</p>
      <div class="row gap">${ls.map((l, k) => `<button type="button" class="btn small" data-pl="${k}">▶ ${k + 1}</button>`).join('')}<button type="button" class="btn small ghost" data-a="stop">■</button></div>
      <a class="btn ghost" href="#/b1">← Parcours</a></section>`);
    root.appendChild(el);
    revision(el.querySelector('[data-rev]'), ls, { vocab: 12, grammar: 8, dict: 4 }, id);
    const ta = el.querySelector('textarea'), wc = el.querySelector('[data-wc]');
    const upd = () => wc.textContent = wordCount(ta.value) + ' words'; ta.oninput = upd; upd();
    el.querySelectorAll('[data-pl]').forEach(b => b.onclick = () => { kill(); ctl.speed = Math.max(ctl.speed, 1.1); playDialogue(ls[+b.dataset.pl]); });
    el.querySelector('[data-a=stop]').onclick = kill;
    el.querySelector('[data-a=copy]').onclick = () => {
      const prompt = `I'm learning French (target ${w.level}). Correct my text. List each error with the correction and a one-line explanation in English, then give a corrected version and a more natural version.\nTask: ${w.write}\nGrammar of the week: ${w.grammar.join('; ')}\n\nMy text:\n${ta.value}`;
      navigator.clipboard.writeText(prompt).then(() => el.querySelector('[data-fb]').textContent = 'Copied. Paste it to a tutor or an AI.');
    };
    el.querySelector('[data-a=save]').onclick = () => {
      if (wordCount(ta.value) < 20) { el.querySelector('[data-fb]').textContent = 'Write at least a few sentences first.'; return; }
      st.writings.push({ id: Date.now(), lessonId: id, prompt: w.write, text: ta.value, date: todayKey(), words: wordCount(ta.value) });
      const d = FTB.store.day(); d.skills.PE++; d.skills.CE++;
      complete(id);
      el.querySelector('[data-fb]').textContent = 'Saved. Saturday done ✓';
    };
  }

  async function sundayView(root, id) {
    const p = parseId(id), w = weekOf(p.week);
    ctl.speed = bst().speed || defaultSpeed(p.week);
    const ls = await weekLessons(p.week);
    const src = B.syllabus.authentic.filter(a => a.from <= p.week);
    const pick = src[(p.week - 1) % src.length];
    root.innerHTML = '';
    const el = html(`<section class="card b1-session">${header(id)}<h1>Dimanche : vrai français</h1>
      <h2>1 · Real-world listening (15–20 min)</h2>
      <p class="hint">This week's pick: <a href="${esc(pick.url)}" target="_blank" rel="noopener">${esc(pick.name)}</a> — ${esc(pick.note)}.
        Listen once for the gist, then a second time with the transcript/subtitles in French, then a third time without. Don't look up every word.</p>
      <details><summary>Other sources for your level</summary><ul>${src.map(a => `<li><a href="${esc(a.url)}" target="_blank" rel="noopener">${esc(a.name)}</a> — ${esc(a.note)}</li>`).join('')}</ul></details>
      <h2>2 · Weekly mixed drill (10 min)</h2>
      <div data-drill></div>
      <h2>3 · Cumulative revision (5–10 min)</h2>
      <p class="hint">Words and grammar from <b>all earlier weeks</b>, so nothing fades.</p>
      <div data-rev></div>
      <button type="button" class="btn primary" data-a="done">Mark Sunday done</button> <a class="btn ghost" href="#/b1">← Parcours</a>
      <div class="fb" data-fb></div></section>`);
    root.appendChild(el);
    const items = shuffle(ls.flatMap(l => l.core)).slice(0, 24);
    if (items.length) pimsleur(el.querySelector('[data-drill]'), items.map(it => Object.assign({}, it, { build: null })));
    else el.querySelector('[data-drill]').innerHTML = '<p class="muted">No sessions written for this week yet — use the Review page instead.</p>';
    const earlier = [];
    for (const x of allIds().filter(x => /d[1-5]$/.test(x) && isBuilt(x) && parseId(x).week < p.week)) { try { earlier.push(await load(x)); } catch (e) { /* skip */ } }
    revision(el.querySelector('[data-rev]'), earlier.length ? earlier : ls, { vocab: 12, grammar: 6, dict: 2 }, id);
    el.querySelector('[data-a=done]').onclick = () => { complete(id); el.querySelector('[data-fb]').textContent = 'Sunday done ✓'; };
  }

  function weekCard(w) {
    const done = bst().done;
    return `<div class="b1-week"><p><b>Grammar:</b> ${w.grammar.map(esc).join(' · ')}</p>
      <p><b>Vocabulary:</b> ${w.vocab.map(esc).join(' · ')}</p>
      <p><b>Listening focus:</b> ${esc(w.listen)}</p>
      <p><b>Speaking:</b> ${esc(w.speak)} · <b>Writing:</b> ${esc(w.write)} · <b>DELF:</b> ${esc(w.delf)}</p>
      <ol class="b1-days">${SLOTS.map(s => { const id = idOf(w.n, s);
        return `<li class="${done[id] ? 'done' : ''}"><a href="#/b1/${id}">${esc(titleOf(id))}</a>
          <span class="small muted">${fmtDate(dateOf(id))}</span>
          ${done[id] ? '<span class="tag lesson">✓</span>' : (/d\d/.test(s) && !isBuilt(id) ? '<span class="tag planned">to write</span>' : '')}</li>`; }).join('')}</ol></div>`;
  }

  function hub(root) {
    const S = B.syllabus, b = bst();
    const total = allIds().length, doneN = Object.keys(b.done).length;
    const nx = nextId(), cal = calendarId();
    const behind = nx && cal ? Math.max(0, allIds().indexOf(cal) - allIds().indexOf(nx)) : 0;
    const daysLeft = daysBetween(new Date(), parseDateKey(S.examTarget));
    const curWeek = nx ? parseId(nx).week : S.weeks.length;
    const c = srs.counts();
    root.innerHTML = '';
    root.appendChild(html(`<div>
      <section class="card hero">
        <div class="kicker">${esc(S.title)} · ${daysLeft} days to the DELF B1 target</div>
        <h1>${nx ? esc(titleOf(nx)) : 'Parcours complete 🎉'}</h1>
        ${nx ? header(nx) : ''}
        <p class="sub">${doneN}/${total} days done${behind ? ` · <b>${behind} day(s) behind</b> the calendar — double up on a free day, or just keep going` : ' · on schedule'} · ${c.due} review cards due</p>
        <div class="row gap">${nx ? `<a class="btn primary" href="#/b1/${nx}">▶ Start today's session (~35 min)</a>` : ''}<a class="btn ghost" href="#/review">Review cards</a></div>
        <div class="meter"><div class="bar" style="width:${100 * doneN / total}%"></div></div>
        <details><summary class="small">Settings</summary>
          <label class="small">Start date (Monday of week 1) <input type="date" data-start value="${esc(b.start)}"></label>
          <p class="hint">Audio speed is chosen inside each session and remembered. Pause length: Settings → pause factor.</p></details>
      </section>
      ${S.phases.map(ph => `<section class="card"><div class="kicker">Weeks ${ph.weeks[0]}–${ph.weeks[1]} · ${esc(ph.level)}</div>
        <h2>${esc(ph.label)}</h2><p class="muted">${esc(ph.goal)}</p>
        ${S.weeks.filter(w => w.n >= ph.weeks[0] && w.n <= ph.weeks[1]).map(w => `<details ${w.n === curWeek ? 'open' : ''}><summary><b>S${w.n}</b> ${esc(w.theme)} <span class="muted small">— ${esc(w.en)}</span></summary>${weekCard(w)}</details>`).join('')}
      </section>`).join('')}
      <p class="hint center">Method and sources: docs/SYLLABUS_B1.md · Build notes: docs/ARCHITECTURE.md</p></div>`));
    root.querySelector('[data-start]').onchange = e => { if (e.target.value) { b.start = e.target.value; FTB.store.save(); hub(root); } };
  }

  FTB.views.b1 = function (root, id) {
    kill();
    const p = parseId(id);
    if (!p) return hub(root);
    if (p.slot === 'sat') return saturdayView(root, id);
    if (p.slot === 'sun') return sundayView(root, id);
    return sessionView(root, id);
  };
  window.addEventListener('hashchange', kill); // nothing auto-starts on render, so killing after the new view is safe
  B._test = { fnv1a, parseId, idOf, wordDiff, audio, ctl };
})(window.FTB);
