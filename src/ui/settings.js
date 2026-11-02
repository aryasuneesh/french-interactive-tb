(function (FTB) {
  'use strict';
  const { esc } = FTB.core.util;
  const speech = FTB.core.speech;

  FTB.views.settings = function (root) {
    const st = FTB.store.state;
    const s = st.settings;
    speech.loadVoices();
    const fr = speech.voicesFor('fr'), en = speech.voicesFor('en');
    const opt = (list, cur) => `<option value="">Automatic</option>` + list.map(v => `<option value="${esc(v.voiceURI)}" ${v.voiceURI === cur ? 'selected' : ''}>${esc(v.name)} (${esc(v.lang)})</option>`).join('');

    root.innerHTML = `<section class="card"><h1>Settings</h1>
      <form class="form" onsubmit="return false">
        <label>Week 1 start date (a Monday)<input type="date" name="startDate" value="${s.startDate}"></label>
        <label>Target / enrolment date<input type="date" name="targetDate" value="${s.targetDate}"></label>
        <label>Daily goal (minutes)<input type="number" name="dailyGoalMin" min="10" max="240" value="${s.dailyGoalMin}"></label>
        <label>New cards per day<input type="number" name="newCardsPerDay" min="0" max="100" value="${s.newCardsPerDay}">
          <small>25 fits 45 min/day. Each new card costs ~5–7 reviews over the next month.</small></label>
        <label>Desired retention<select name="retention">${[0.85, 0.88, 0.9, 0.92, 0.95].map(v => `<option ${v === s.retention ? 'selected' : ''}>${v}</option>`).join('')}</select>
          <small>Higher = more reviews. 0.90 is the sweet spot.</small></label>
        <label>French voice<select name="frVoice">${opt(fr, s.frVoice)}</select>
          <small>${fr.length ? `${fr.length} French voice(s) found.` : 'None found — install a French voice in your OS settings.'} "Natural"/"Online" voices in Edge sound best.</small></label>
        <label>English voice (drill prompts)<select name="enVoice">${opt(en, s.enVoice)}</select></label>
        <label>French speaking rate <output>${s.rate}</output><input type="range" name="rate" min="0.6" max="1.2" step="0.05" value="${s.rate}"></label>
        <label>Drill pause length <output>${s.pauseFactor}×</output><input type="range" name="pauseFactor" min="0.6" max="2" step="0.1" value="${s.pauseFactor}"></label>
        <div class="row gap"><button type="button" class="btn small ghost" data-act="test">🔊 Test voice</button></div>
      </form></section>
      <section class="card"><h2>Backup</h2>
        <p>Your progress lives in this browser. Export regularly (e.g. every Sunday) — clearing browser data deletes it.</p>
        <div class="row gap"><button type="button" class="btn" data-act="export">Export backup</button>
        <label class="btn ghost">Import backup<input type="file" accept="application/json" hidden data-act="import"></label>
        <button type="button" class="btn danger" data-act="reset">Reset everything</button></div>
        <div class="fb"></div></section>`;

    const form = root.querySelector('form');
    form.addEventListener('input', e => {
      const t = e.target; if (!t.name) return;
      let v = t.value;
      if (['dailyGoalMin', 'newCardsPerDay'].includes(t.name)) v = Math.max(0, parseInt(v, 10) || 0);
      if (['rate', 'pauseFactor', 'retention'].includes(t.name)) v = parseFloat(v);
      if ((t.name === 'startDate' || t.name === 'targetDate') && !v) return;
      s[t.name] = v;
      const o = t.parentNode.querySelector('output'); if (o) o.textContent = t.name === 'pauseFactor' ? v + '×' : v;
      FTB.store.save();
    });
    root.querySelector('[data-act=test]').onclick = () => speech.speak('Bonjour ! Je m\'appelle Camille. Aujourd\'hui, il fait beau à Paris.');
    root.querySelector('[data-act=export]').onclick = () => {
      const blob = new Blob([FTB.store.exportJSON()], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `francais-actif-backup-${FTB.core.util.todayKey()}.json`;
      document.body.appendChild(a); a.click(); a.remove();
    };
    root.querySelector('[data-act=import]').onchange = async e => {
      const f = e.target.files[0]; if (!f) return;
      const fb = root.querySelector('.fb');
      try { FTB.store.importJSON(await f.text()); fb.className = 'fb ok'; fb.textContent = 'Backup restored.'; setTimeout(() => FTB.views.settings(root), 600); }
      catch (err) { fb.className = 'fb bad'; fb.textContent = err.message; }
    };
    root.querySelector('[data-act=reset]').onclick = () => {
      if (!confirm('Delete ALL progress, cards and writing? Export a backup first if unsure.')) return;
      FTB.store.reset(); location.hash = '#/';
    };
  };
})(window.FTB);
