// Deck management on top of FSRS: introduce cards from lessons, build review queues, record grades.
(function (FTB) {
  'use strict';
  const { todayKey, DAY } = FTB.core.util;
  const fsrs = FTB.core.fsrs;

  function st() { return FTB.store.state; }

  function endOfToday() {
    const d = new Date(); d.setHours(23, 59, 59, 999); return d.getTime();
  }

  // item: { id, fr, en, note?, kind? }  kind: 'vocab' | 'sentence' | 'grammar'
  function addCards(lessonId, items) {
    const cards = st().cards;
    let added = 0;
    items.forEach(it => {
      const id = it.id || `${lessonId}:${it.fr}`;
      if (cards[id]) { // refresh content in case lesson text was corrected
        Object.assign(cards[id], { fr: it.fr, en: it.en, note: it.note || '' });
        return;
      }
      cards[id] = {
        id, fr: it.fr, en: it.en, note: it.note || '', src: lessonId, kind: it.kind || 'vocab',
        state: 'new', due: Date.now(), s: 0, d: 0, reps: 0, lapses: 0, last: null, added: Date.now()
      };
      added++;
    });
    FTB.store.save();
    return added;
  }

  function counts() {
    const now = endOfToday();
    let due = 0, fresh = 0, learning = 0, review = 0, mature = 0;
    for (const c of Object.values(st().cards)) {
      if (c.state === 'new') fresh++;
      else {
        if (c.due <= now) due++;
        if (c.state === 'learning') learning++; else review++;
        if (c.s >= 21) mature++;
      }
    }
    const newLeft = Math.max(0, st().settings.newCardsPerDay - FTB.store.day().newCards);
    return { due, fresh, learning, review, mature, newToday: Math.min(fresh, newLeft), total: Object.keys(st().cards).length };
  }

  // Due reviews first (most overdue relative to stability first), then new cards in lesson order.
  function buildQueue(opts) {
    opts = opts || {};
    const now = endOfToday();
    const all = Object.values(st().cards);
    const due = all.filter(c => c.state !== 'new' && c.due <= now)
      .sort((a, b) => (a.due - b.due));
    const c = counts();
    const fresh = all.filter(c => c.state === 'new').sort((a, b) => a.added - b.added).slice(0, opts.noNew ? 0 : c.newToday);
    // Interleave new cards among reviews so a session never starts with a wall of unknowns.
    const q = [];
    let i = 0, j = 0;
    while (i < due.length || j < fresh.length) {
      for (let k = 0; k < 4 && i < due.length; k++) q.push(due[i++]);
      if (j < fresh.length) q.push(fresh[j++]);
    }
    return opts.limit ? q.slice(0, opts.limit) : q;
  }

  function grade(cardId, g) {
    const c = st().cards[cardId];
    if (!c) return;
    const now = Date.now();
    const wasNew = c.state === 'new';
    const r = fsrs.schedule(c, g, now, st().settings.retention);
    c.s = r.s; c.d = r.d; c.last = now; c.reps++;
    if (g === fsrs.AGAIN && !wasNew) c.lapses++;
    c.state = g === fsrs.AGAIN ? 'learning' : 'review';
    c.due = now + r.ivl * DAY;
    const day = FTB.store.day();
    day.reviews++;
    if (wasNew) day.newCards++;
    FTB.store.save();
    return r.ivl;
  }

  // Estimated recall probability across reviewed cards (current).
  function retentionNow() {
    const now = Date.now();
    const rs = Object.values(st().cards).filter(c => c.state !== 'new' && c.s).map(c => fsrs.retrievability((now - c.last) / DAY, c.s));
    if (!rs.length) return null;
    return rs.reduce((a, b) => a + b, 0) / rs.length;
  }

  // Forecast of due counts for the next n days.
  function forecast(n) {
    const out = Array(n).fill(0);
    const start = new Date(); start.setHours(0, 0, 0, 0);
    for (const c of Object.values(st().cards)) {
      if (c.state === 'new') continue;
      const idx = Math.max(0, Math.floor((c.due - start.getTime()) / DAY));
      if (idx < n) out[idx]++;
    }
    return out;
  }

  FTB.core.srs = { addCards, counts, buildQueue, grade, retentionNow, forecast, todayKey };
})(window.FTB);
