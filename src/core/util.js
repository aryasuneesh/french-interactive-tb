(function (FTB) {
  'use strict';

  const DAY = 86400000;

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  // Build a DOM node from an HTML string.
  function html(str) {
    const t = document.createElement('template');
    t.innerHTML = str.trim();
    return t.content.firstElementChild;
  }

  function todayKey(d) {
    d = d || new Date();
    const y = d.getFullYear(), m = String(d.getMonth() + 1).padStart(2, '0'), day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function parseDateKey(k) {
    const [y, m, d] = k.split('-').map(Number);
    return new Date(y, m - 1, d);
  }

  function daysBetween(a, b) {
    return Math.round((parseDateKey(todayKey(b)) - parseDateKey(todayKey(a))) / DAY);
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function stripAccents(s) {
    return s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/œ/g, 'oe').replace(/æ/g, 'ae');
  }

  function norm(s) {
    return String(s || '')
      .normalize('NFC')
      .toLowerCase()
      .replace(/[’‘`´]/g, "'")
      .replace(/ /g, ' ')
      .replace(/[.!?,;:«»"“”()\-–—]/g, ' ')
      .replace(/\s*'\s*/g, "'")
      .replace(/\s+/g, ' ')
      .trim();
  }

  function levenshtein(a, b) {
    if (a === b) return 0;
    const m = a.length, n = b.length;
    if (!m) return n; if (!n) return m;
    let prev = Array.from({ length: n + 1 }, (_, i) => i);
    for (let i = 1; i <= m; i++) {
      const cur = [i];
      for (let j = 1; j <= n; j++) {
        cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      }
      prev = cur;
    }
    return prev[n];
  }

  // answers: string with alternatives separated by "|", or an array.
  // Returns { ok, level: 'exact' | 'accent' | 'close' | 'wrong', expected }
  function checkAnswer(input, answers) {
    const list = (Array.isArray(answers) ? answers : String(answers).split('|')).map(s => s.trim()).filter(Boolean);
    const got = norm(input);
    if (!got) return { ok: false, level: 'wrong', expected: list[0] };
    for (const a of list) if (norm(a) === got) return { ok: true, level: 'exact', expected: a };
    for (const a of list) if (stripAccents(norm(a)) === stripAccents(got)) return { ok: true, level: 'accent', expected: a };
    for (const a of list) {
      const na = stripAccents(norm(a)), ng = stripAccents(got);
      const tol = na.length > 12 ? 2 : na.length > 5 ? 1 : 0;
      if (tol && levenshtein(na, ng) <= tol) return { ok: false, level: 'close', expected: a };
    }
    return { ok: false, level: 'wrong', expected: list[0] };
  }

  function feedbackText(res) {
    if (res.level === 'exact') return 'Correct.';
    if (res.level === 'accent') return `Right, but watch the accents: ${res.expected}`;
    if (res.level === 'close') return `Almost — check spelling: ${res.expected}`;
    return `Answer: ${res.expected}`;
  }

  function wordCount(s) {
    return (String(s).trim().match(/[\p{L}\p{N}'’-]+/gu) || []).length;
  }

  function fmtDate(d, opts) {
    return d.toLocaleDateString(undefined, opts || { weekday: 'short', day: 'numeric', month: 'short' });
  }

  // Standard French (France) number words, 0 – 999 999 999 999, traditional spelling (hyphens below 100 only).
  // Agreement rules: quatre-vingts / deux cents take -s only when nothing follows them
  // (and also not before "mille", which is invariable); "million"/"milliard" are nouns and do take -s.
  const UNITS = ['zéro', 'un', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf', 'dix', 'onze', 'douze', 'treize', 'quatorze', 'quinze', 'seize', 'dix-sept', 'dix-huit', 'dix-neuf'];
  const TENS = { 2: 'vingt', 3: 'trente', 4: 'quarante', 5: 'cinquante', 6: 'soixante' };
  function below100(n, beforeMille) {
    if (n < 20) return UNITS[n];
    if (n < 70) {
      const t = TENS[Math.floor(n / 10)], u = n % 10;
      return u === 0 ? t : u === 1 ? t + ' et un' : t + '-' + UNITS[u];
    }
    if (n < 80) return n === 71 ? 'soixante et onze' : 'soixante-' + UNITS[n - 60];
    if (n === 80) return beforeMille ? 'quatre-vingt' : 'quatre-vingts';
    return 'quatre-vingt-' + UNITS[n - 80];
  }
  function below1000(n, beforeMille) {
    if (n < 100) return below100(n, beforeMille);
    const h = Math.floor(n / 100), r = n % 100;
    const head = h === 1 ? 'cent' : UNITS[h] + ' cent' + (r === 0 && !beforeMille ? 's' : '');
    return r === 0 ? head : head + ' ' + below100(r, beforeMille);
  }
  function frNumber(n) {
    n = Math.floor(Math.abs(Number(n)));
    if (!isFinite(n) || n >= 1e12) return String(n);
    if (n === 0) return 'zéro';
    const parts = [];
    const bil = Math.floor(n / 1e9), mil = Math.floor(n / 1e6) % 1000, th = Math.floor(n / 1000) % 1000, rest = n % 1000;
    if (bil) parts.push(bil === 1 ? 'un milliard' : below1000(bil, false) + ' milliards');
    if (mil) parts.push(mil === 1 ? 'un million' : below1000(mil, false) + ' millions');
    if (th) parts.push(th === 1 ? 'mille' : below1000(th, true) + ' mille');
    if (rest) parts.push(below1000(rest, false));
    return parts.join(' ');
  }
  // 1234567 -> "1 234 567" (French thousands separator)
  function frDigits(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' '); }

  function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }

  FTB.core.util = { DAY, esc, html, todayKey, parseDateKey, daysBetween, shuffle, stripAccents, norm, levenshtein, checkAnswer, feedbackText, wordCount, fmtDate, sleep, frNumber, frDigits };
})(window.FTB);
