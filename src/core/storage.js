(function (FTB) {
  'use strict';
  const { todayKey } = FTB.core.util;
  const KEY = 'ftb.state.v1';

  function defaults() {
    return {
      version: 1,
      settings: {
        startDate: '2026-11-02',      // Monday of Week 1
        targetDate: '2027-02-15',     // enrolment day
        dailyGoalMin: 45,
        newCardsPerDay: 25,
        retention: 0.9,               // FSRS desired retention
        rate: 0.9,                    // French TTS speaking rate
        pauseFactor: 1.0,             // multiplier for Pimsleur think-pauses
        frVoice: '',
        enVoice: '',
        showDrillText: true,
        theme: 'auto'
      },
      cards: {},      // id -> { id, fr, en, note, src, kind, state, due, s, d, reps, lapses, last }
      lessons: {},    // id -> { started, completed, score: {right, total}, sections: {idx: true} }
      log: {},        // 'YYYY-MM-DD' -> { min, reviews, newCards, lessons: [], drills: 0, skills: {CO,CE,PE,PO} }
      writings: [],   // { id, lessonId, prompt, text, date, words }
      drills: {}      // lessonId -> { runs, lastRun }
    };
  }

  function merge(base, over) {
    if (!over || typeof over !== 'object' || Array.isArray(over)) return over === undefined ? base : over;
    const out = Array.isArray(base) ? base.slice() : Object.assign({}, base);
    for (const k of Object.keys(over)) {
      out[k] = (base && typeof base[k] === 'object' && !Array.isArray(base[k]) && base[k] !== null)
        ? merge(base[k], over[k]) : over[k];
    }
    return out;
  }

  let state;
  let memoryOnly = false;
  try {
    const raw = localStorage.getItem(KEY);
    state = raw ? merge(defaults(), JSON.parse(raw)) : defaults();
  } catch (e) {
    memoryOnly = true;
    state = defaults();
  }

  let saveTimer = null;
  function save() {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(saveNow, 150);
  }
  function saveNow() {
    if (memoryOnly) return;
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { memoryOnly = true; }
  }
  window.addEventListener('beforeunload', saveNow);

  function day(key) {
    key = key || todayKey();
    if (!state.log[key]) state.log[key] = { min: 0, reviews: 0, newCards: 0, lessons: [], drills: 0, skills: { CO: 0, CE: 0, PE: 0, PO: 0 } };
    const d = state.log[key];
    d.skills = Object.assign({ CO: 0, CE: 0, PE: 0, PO: 0 }, d.skills);
    return d;
  }

  function exportJSON() {
    return JSON.stringify(state, null, 2);
  }

  function importJSON(text) {
    const obj = JSON.parse(text);
    if (!obj || typeof obj !== 'object' || !obj.settings) throw new Error('Not a Français Actif backup file.');
    state = merge(defaults(), obj);
    saveNow();
  }

  function reset() {
    state = defaults();
    saveNow();
  }

  // Active-time tracking: counts time only while the tab is visible and the learner did something in the last 90s.
  let lastActivity = Date.now();
  ['pointerdown', 'keydown', 'scroll', 'touchstart'].forEach(ev => window.addEventListener(ev, () => { lastActivity = Date.now(); }, { passive: true }));
  FTB.core.markActive = () => { lastActivity = Date.now(); };
  setInterval(() => {
    const speaking = window.speechSynthesis && window.speechSynthesis.speaking;
    if (document.visibilityState === 'visible' && (Date.now() - lastActivity < 90000 || speaking)) {
      day().min = Math.round((day().min + 0.25) * 100) / 100;
      save();
    }
  }, 15000);

  FTB.store = { get state() { return state; }, save, saveNow, day, exportJSON, importJSON, reset, defaults, get memoryOnly() { return memoryOnly; } };
})(window.FTB);
