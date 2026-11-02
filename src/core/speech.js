// Text-to-speech and speech recognition wrappers around the Web Speech API.
(function (FTB) {
  'use strict';
  const synth = window.speechSynthesis;
  const Recog = window.SpeechRecognition || window.webkitSpeechRecognition;
  let voices = [];

  function loadVoices() { voices = synth ? synth.getVoices() : []; }
  if (synth) {
    loadVoices();
    synth.addEventListener && synth.addEventListener('voiceschanged', loadVoices);
  }

  function rankFr(v) {
    let score = 0;
    if (/^fr[-_]FR/i.test(v.lang)) score += 10; else if (/^fr/i.test(v.lang)) score += 5;
    if (/google|natural|neural|online|premium|enhanced/i.test(v.name)) score += 4;
    if (/amélie|thomas|denise|henri|audrey|julie|paul/i.test(v.name)) score += 1;
    return score;
  }

  function voicesFor(prefix) { return voices.filter(v => v.lang && v.lang.toLowerCase().startsWith(prefix)); }

  function pick(lang) {
    const s = FTB.store.state.settings;
    const want = lang.startsWith('fr') ? s.frVoice : s.enVoice;
    if (want) { const v = voices.find(v => v.voiceURI === want); if (v) return v; }
    const list = voicesFor(lang.slice(0, 2));
    if (!list.length) return null;
    if (lang.startsWith('fr')) return list.slice().sort((a, b) => rankFr(b) - rankFr(a))[0];
    return list.find(v => /en[-_](US|GB)/i.test(v.lang)) || list[0];
  }

  let token = 0;
  // Resolves when speech ends (or is cancelled). Never rejects.
  function speak(text, opts) {
    opts = opts || {};
    const lang = opts.lang || 'fr-FR';
    if (!synth || !text) return Promise.resolve();
    const my = ++token;
    return new Promise(resolve => {
      const u = new SpeechSynthesisUtterance(text);
      u.lang = lang;
      const v = pick(lang); if (v) u.voice = v;
      u.rate = opts.rate || (lang.startsWith('fr') ? FTB.store.state.settings.rate : 1);
      let done = false;
      const finish = () => { if (!done) { done = true; clearTimeout(guard); resolve(my === token); } };
      u.onend = finish; u.onerror = finish;
      // Some browsers never fire onend; guard with an estimate.
      const guard = setTimeout(finish, 1500 + text.length * 110 / (u.rate || 1));
      if (!opts.queue) synth.cancel();
      synth.speak(u);
    });
  }

  function cancel() { token++; if (synth) synth.cancel(); }

  // Listen once in French. Resolves with { text, alternatives } or null if unsupported/failed.
  function listen(opts) {
    opts = opts || {};
    if (!Recog) return Promise.resolve(null);
    return new Promise(resolve => {
      const r = new Recog();
      r.lang = opts.lang || 'fr-FR';
      r.interimResults = false;
      r.maxAlternatives = 5;
      let result = null;
      r.onresult = e => {
        const alts = Array.from(e.results[0]).map(a => a.transcript);
        result = { text: alts[0], alternatives: alts };
      };
      r.onerror = () => {};
      r.onend = () => { clearTimeout(t); resolve(result); };
      const t = setTimeout(() => { try { r.stop(); } catch (e) {} }, opts.timeout || 7000);
      try { r.start(); } catch (e) { clearTimeout(t); resolve(null); }
    });
  }

  // Simple recorder for speaking practice (self-assessment playback).
  async function startRecording() {
    if (!navigator.mediaDevices || !window.MediaRecorder) throw new Error('Recording is not supported in this browser.');
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const rec = new MediaRecorder(stream);
    const chunks = [];
    rec.ondataavailable = e => chunks.push(e.data);
    rec.start();
    return {
      stop: () => new Promise(resolve => {
        rec.onstop = () => { stream.getTracks().forEach(t => t.stop()); resolve(URL.createObjectURL(new Blob(chunks, { type: rec.mimeType || 'audio/webm' }))); };
        rec.stop();
      })
    };
  }

  FTB.core.speech = {
    speak, cancel, listen, startRecording,
    get ttsSupported() { return !!synth; },
    get sttSupported() { return !!Recog; },
    hasFrenchVoice() { return voicesFor('fr').length > 0; },
    voicesFor, loadVoices
  };
})(window.FTB);
