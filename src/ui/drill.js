// Pimsleur-style audio drill: anticipation (prompt -> you say it -> model answer) with
// graduated interval recall inside the session, plus a hands-free mode.
(function (FTB) {
  'use strict';
  const { esc, html, shuffle, checkAnswer, todayKey } = FTB.core.util;
  const { speech } = FTB.core;
  const C = FTB.content;

  // Graduated interval recall: after introduction an item returns after ~2, 5, 11, 24 other steps.
  const OFFSETS = [2, 5, 11, 24];

  function buildSequence(items) {
    const seq = [], pending = [];
    let t = 0, next = 0;
    while (next < items.length || pending.length) {
      pending.sort((a, b) => a.at - b.at);
      if (pending.length && pending[0].at <= t) {
        const p = pending.shift();
        seq.push({ item: p.item, mode: 'recall', stage: p.stage });
        if (p.stage + 1 < OFFSETS.length) pending.push({ item: p.item, stage: p.stage + 1, at: t + OFFSETS[p.stage + 1] });
      } else if (next < items.length) {
        const item = items[next++];
        seq.push({ item, mode: 'intro', stage: -1 });
        pending.push({ item, stage: 0, at: t + OFFSETS[0] });
      } else {
        t = pending[0].at; continue;
      }
      t++;
    }
    return seq;
  }

  async function gatherMixed() {
    const st = FTB.store.state;
    const done = C.days().filter(d => st.lessons[d.id] && st.lessons[d.id].completed && C.isBuilt(d.id));
    const lessons = [];
    for (const d of done) { try { lessons.push(await C.load(d.id)); } catch (e) { /* skip */ } }
    const itemsOf = l => l.sections.filter(s => s.type === 'drill').flatMap(s => s.items);
    const recent = lessons.slice(-2).flatMap(itemsOf);
    const older = shuffle(lessons.slice(0, -2).flatMap(itemsOf));
    // Prefer older items whose SRS cards are weak (low stability).
    older.sort((a, b) => ((st.cards[cardIdFor(lessons, a)] || {}).s || 0) - ((st.cards[cardIdFor(lessons, b)] || {}).s || 0));
    return shuffle(recent).slice(0, 14).concat(older.slice(0, 10));
  }
  function cardIdFor(lessons, item) {
    const l = lessons.find(l => l.sections.some(s => s.type === 'drill' && s.items.includes(item)));
    return l ? `${l.id}:${item.fr}` : '';
  }

  FTB.views.drill = async function (root, lessonId) {
    root.innerHTML = '<p class="muted">Preparing drill…</p>';
    let items, title;
    if (lessonId) {
      try {
        const l = await C.load(lessonId);
        items = l.sections.filter(s => s.type === 'drill').flatMap(s => s.items);
        title = `${l.title} — audio drill`;
      } catch (e) { root.innerHTML = `<section class="card"><p>${esc(e.message)}</p></section>`; return; }
    } else {
      items = await gatherMixed();
      title = 'Mixed audio drill (recent + weakest)';
    }
    if (!items.length) {
      root.innerHTML = `<section class="card center"><h1>No drill yet</h1><p>Complete a lesson first; its phrases feed the mixed drill.</p><a class="btn" href="#/">Back</a></section>`;
      return;
    }
    if (!speech.ttsSupported) {
      root.innerHTML = `<section class="card"><h1>Audio not available</h1><p>This browser has no speech synthesis. Use Chrome or Edge on desktop, or Safari/Chrome on a phone.</p></section>`;
      return;
    }
    const st = FTB.store.state;
    const opts = { hands: true, text: st.settings.showDrillText, mic: false };
    let seq = buildSequence(items);
    const missed = new Set();

    root.innerHTML = '';
    const el = html(`<section class="card drill">
      <div class="kicker">Audio drill</div><h1>${esc(title)}</h1>
      ${speech.hasFrenchVoice() ? '' : '<p class="fb bad">No French voice found on this device. On Windows: Settings → Time & language → Speech → Add voices → French (France). Then restart the browser.</p>'}
      <div class="row gap opts">
        <label><input type="checkbox" data-o="hands" checked> Hands-free</label>
        <label><input type="checkbox" data-o="text" ${opts.text ? 'checked' : ''}> Show text</label>
        ${speech.sttSupported ? '<label><input type="checkbox" data-o="mic"> Check my pronunciation (mic)</label>' : ''}
      </div>
      <div class="stage">
        <div class="phase muted">Press start. Use headphones and speak out loud — whispering doesn't count.</div>
        <div class="big en"></div>
        <div class="big fr"></div>
        <div class="think"><div class="bar"></div></div>
        <div class="heard"></div>
      </div>
      <div class="meter"><div class="bar prog"></div></div>
      <div class="row gap center controls">
        <button type="button" class="btn primary" data-act="start">▶ Start</button>
        <button type="button" class="btn" data-act="next" hidden>Next ⏭</button>
        <button type="button" class="btn ghost" data-act="miss" hidden>I missed that</button>
        <button type="button" class="btn ghost" data-act="pause" hidden>Pause</button>
        <button type="button" class="btn ghost" data-act="stop" hidden>Stop</button>
      </div>
      <p class="hint">How it works: you hear English, then you have a few seconds to say the French yourself. Then you hear the model — repeat it, matching the melody. Items return at growing intervals until they stick. Adjust pause length in Settings.</p>
    </section>`);
    root.appendChild(el);
    const $ = s => el.querySelector(s);
    el.querySelectorAll('[data-o]').forEach(cb => cb.onchange = () => {
      opts[cb.dataset.o] = cb.checked;
      if (cb.dataset.o === 'text') { st.settings.showDrillText = cb.checked; FTB.store.save(); }
      $('[data-act=next]').hidden = opts.hands || !running;
    });

    let running = false, paused = false, stopped = false, i = 0, skip = null;

    // Cancellable wait: resolves early when the user presses Next, and holds while paused.
    function wait(ms, bar, manual) {
      return new Promise(resolve => {
        const t0 = Date.now(); let acc = 0, last = t0;
        skip = () => { skip = null; resolve(); };
        const tick = () => {
          if (stopped || !skip) { if (skip) { skip = null; } return resolve(); }
          const now = Date.now();
          if (!paused) acc += now - last;
          last = now;
          if (bar) bar.style.width = Math.min(100, 100 * acc / ms) + '%';
          if (acc >= ms && (opts.hands || !manual)) { skip = null; return resolve(); }
          requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      });
    }
    // In manual mode these waits hold until the learner presses Next.
    const waitManual = (bar, ms) => wait(ms, bar, true);
    const thinkMs = s => (2200 + s.length * 85) * st.settings.pauseFactor;
    const repeatMs = s => (900 + s.length * 70) * st.settings.pauseFactor;

    async function say(text, lang) {
      while (paused && !stopped) await new Promise(r => setTimeout(r, 200));
      if (stopped) return;
      await speech.speak(text, { lang });
    }

    function show(step) {
      $('.phase').textContent = step.mode === 'intro' ? 'New phrase — listen, then repeat' : 'How do you say…? Say it before the answer.';
      $('.en').textContent = step.item.en;
      $('.fr').textContent = '';
      $('.heard').textContent = '';
      $('.fr').classList.toggle('blur', !opts.text);
      $('.en').classList.toggle('blur', !opts.text);
    }

    async function run() {
      running = true;
      ['next', 'miss', 'pause', 'stop'].forEach(a => $(`[data-act=${a}]`).hidden = false);
      $('[data-act=next]').hidden = opts.hands;
      $('[data-act=start]').hidden = true;
      for (; i < seq.length && !stopped; i++) {
        const step = seq[i];
        $('.prog').style.width = (100 * i / seq.length) + '%';
        show(step);
        const fr = step.item.fr, en = step.item.en;
        const bar = $('.think .bar'); bar.style.width = '0%';
        if (step.mode === 'intro') {
          await say(en, 'en-US');
          $('.fr').textContent = fr;
          await say(fr);
          await wait(repeatMs(fr), bar);
          await say(fr);
          await waitManual(bar, repeatMs(fr));
        } else {
          await say(en, 'en-US');
          if (opts.mic) {
            $('.heard').textContent = '🎤 listening…';
            const res = await speech.listen({ timeout: thinkMs(fr) + 1500 });
            if (res) {
              const best = res.alternatives.map(a => checkAnswer(a, fr)).sort((a, b) => (b.ok - a.ok))[0];
              $('.heard').innerHTML = `${best.ok ? '✅' : best.level === 'close' ? '🟡' : '❌'} heard: “${esc(res.text)}”`;
              if (!best.ok && best.level !== 'close') missed.add(step.item);
            } else $('.heard').textContent = '(nothing heard)';
          } else {
            await wait(thinkMs(fr), bar, true);
          }
          $('.fr').textContent = fr;
          await say(fr);
          await waitManual(bar, repeatMs(fr));
        }
      }
      if (!stopped) end();
    }

    function end() {
      running = false;
      speech.cancel();
      const rec = st.drills[lessonId || 'mixed'] || { runs: 0 };
      rec.runs++; rec.lastRun = todayKey(); st.drills[lessonId || 'mixed'] = rec;
      const d = FTB.store.day(); d.drills++; d.skills.PO++; d.skills.CO++;
      FTB.store.save();
      const miss = Array.from(missed);
      el.querySelector('.stage').innerHTML = `<h2>Drill complete</h2>
        <p>${seq.length} prompts, ${items.length} phrases.${miss.length ? ` You flagged ${miss.length}:` : ' Nothing flagged — run it again tomorrow anyway; Pimsleur works by repetition across days.'}</p>
        ${miss.length ? `<ul>${miss.map(m => `<li>${FTB.ui.sayBtn(m.fr)} ${esc(m.fr)} — <span class="muted">${esc(m.en)}</span></li>`).join('')}</ul>` : ''}
        <div class="row gap">${miss.length ? '<button type="button" class="btn primary" data-act="again">Drill the missed ones</button>' : ''}<a class="btn ghost" href="#/">Back to today</a></div>`;
      ['next', 'miss', 'pause', 'stop'].forEach(a => $(`[data-act=${a}]`).hidden = true);
      const ag = el.querySelector('[data-act=again]');
      if (ag) ag.onclick = () => { FTB.views.drillItems(root, miss, 'Missed phrases'); };
    }

    $('[data-act=start]').onclick = () => { stopped = false; run(); };
    $('[data-act=next]').onclick = () => { speech.cancel(); if (skip) skip(); };
    $('[data-act=miss]').onclick = () => {
      const step = seq[i]; if (!step) return;
      missed.add(step.item);
      seq.splice(Math.min(i + 3, seq.length), 0, { item: step.item, mode: 'recall', stage: 0 });
      $('.heard').textContent = 'Flagged — it will come back in a moment.';
    };
    $('[data-act=pause]').onclick = e => {
      paused = !paused; e.target.textContent = paused ? 'Resume' : 'Pause';
      if (paused) speech.cancel();
    };
    $('[data-act=stop]').onclick = () => { stopped = true; speech.cancel(); if (skip) skip(); end(); };
    window.addEventListener('hashchange', function h() { stopped = true; speech.cancel(); window.removeEventListener('hashchange', h); });

    FTB.views._drillState = { buildSequence };
  };

  // Drill an arbitrary list (used for "missed" re-runs).
  FTB.views.drillItems = function (root, items, title) {
    const fakeId = '__adhoc';
    C.lessons[fakeId] = { id: fakeId, title, sections: [{ type: 'drill', items }] };
    if (!C.manifest.includes(fakeId)) C.manifest.push(fakeId);
    FTB.views.drill(root, fakeId);
  };

  FTB.core.buildDrillSequence = buildSequence;
})(window.FTB);
