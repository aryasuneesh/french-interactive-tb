// FSRS-4.5 memory model (Free Spaced Repetition Scheduler, open-spaced-repetition project),
// using the published default weights. Pure functions; no storage.
(function (FTB) {
  'use strict';

  const W = [0.4872, 1.4003, 3.7145, 13.8206, 5.1618, 1.2298, 0.8975, 0.031, 1.6474, 0.1367,
    1.0461, 2.1072, 0.0793, 0.3246, 1.587, 0.2272, 2.8755];
  const DECAY = -0.5;
  const FACTOR = 19 / 81; // makes R = 0.9 when t = S
  const AGAIN = 1, HARD = 2, GOOD = 3, EASY = 4;

  const clamp = (x, lo, hi) => Math.min(hi, Math.max(lo, x));

  function retrievability(elapsedDays, S) {
    return Math.pow(1 + FACTOR * elapsedDays / S, DECAY);
  }

  function intervalFor(S, retention) {
    return S / FACTOR * (Math.pow(retention, 1 / DECAY) - 1);
  }

  function initStability(g) { return Math.max(W[g - 1], 0.1); }
  function initDifficulty(g) { return clamp(W[4] - (g - 3) * W[5], 1, 10); }

  function nextDifficulty(D, g) {
    const d = D - W[6] * (g - 3);
    return clamp(W[7] * initDifficulty(EASY) + (1 - W[7]) * d, 1, 10);
  }

  function stabilityAfterSuccess(D, S, R, g) {
    const hard = g === HARD ? W[15] : 1;
    const easy = g === EASY ? W[16] : 1;
    return S * (Math.exp(W[8]) * (11 - D) * Math.pow(S, -W[9]) * (Math.exp(W[10] * (1 - R)) - 1) * hard * easy + 1);
  }

  function stabilityAfterFailure(D, S, R) {
    return Math.min(S, W[11] * Math.pow(D, -W[12]) * (Math.pow(S + 1, W[13]) - 1) * Math.exp(W[14] * (1 - R)));
  }

  // card: { s, d, last (ms|null), reps, lapses }  -> returns updated memory + interval (days, may be fractional for AGAIN)
  function schedule(card, g, now, retention) {
    retention = retention || 0.9;
    let s, d;
    if (!card.reps || !card.s) {
      s = initStability(g);
      d = initDifficulty(g);
    } else {
      const elapsed = Math.max(0, (now - (card.last || now)) / 86400000);
      const R = retrievability(elapsed, card.s);
      d = nextDifficulty(card.d, g);
      s = g === AGAIN ? stabilityAfterFailure(card.d, card.s, R) : stabilityAfterSuccess(card.d, card.s, R, g);
    }
    let ivl;
    if (g === AGAIN) {
      ivl = 10 / 1440; // 10 minutes: relearn today
    } else {
      ivl = Math.max(1, Math.round(intervalFor(s, retention)));
      if (ivl > 2) { // fuzz so cards learned together drift apart
        const f = Math.max(1, Math.round(ivl * 0.05));
        ivl += Math.round((Math.random() * 2 - 1) * f);
      }
      if (g === HARD) ivl = Math.max(1, Math.min(ivl, Math.round(intervalFor(s, retention) * 0.8) || 1));
      ivl = Math.min(ivl, 365);
    }
    return { s, d, ivl };
  }

  // Preview intervals for all four buttons (for button labels).
  function preview(card, now, retention) {
    return [AGAIN, HARD, GOOD, EASY].map(g => schedule(Object.assign({}, card), g, now, retention).ivl);
  }

  function fmtIvl(days) {
    if (days < 1) return Math.round(days * 1440) + 'm';
    if (days < 30) return Math.round(days) + 'd';
    if (days < 365) return (days / 30).toFixed(1).replace('.0', '') + 'mo';
    return (days / 365).toFixed(1) + 'y';
  }

  FTB.core.fsrs = { W, AGAIN, HARD, GOOD, EASY, retrievability, intervalFor, schedule, preview, fmtIvl };
})(window.FTB);
