(function (FTB) {
  'use strict';
  const app = document.getElementById('app');

  function route() {
    const parts = (location.hash.replace(/^#\/?/, '') || '').split('/');
    const [name, arg] = parts;
    FTB.core.speech.cancel();
    document.querySelectorAll('#nav a').forEach(a => a.classList.toggle('active', a.dataset.route === (name === 'b1' ? '' : name || '')));
    window.scrollTo(0, 0);
    try {
      switch (name) {
        case '': case undefined: case 'b1': FTB.views.b1(app, arg); break; // Parcours B1 is the home page
        case 'a2': FTB.views.dashboard(app); break;
        case 'a11': FTB.views.a11(app, arg); break;
        case 'syllabus': FTB.views.syllabus(app); break;
        case 'lesson': FTB.views.lesson(app, arg); break;
        case 'review': FTB.views.review(app); break;
        case 'drill': FTB.views.drill(app, arg); break;
        case 'progress': FTB.views.progress(app); break;
        case 'settings': FTB.views.settings(app); break;
        default: app.innerHTML = '<section class="card"><h1>Not found</h1><a class="btn" href="#/">Home</a></section>';
      }
    } catch (e) {
      console.error(e);
      app.innerHTML = `<section class="card"><h1>Something broke</h1><pre>${FTB.core.util.esc(e.stack || e.message)}</pre></section>`;
    }
  }

  window.addEventListener('hashchange', route);
  // Voices load asynchronously in Chrome; re-render the dashboard once so the "no French voice" warning is accurate.
  if (window.speechSynthesis) {
    let rerendered = false;
    window.speechSynthesis.addEventListener && window.speechSynthesis.addEventListener('voiceschanged', () => {
      if (!rerendered && (location.hash === '' || location.hash === '#/')) { rerendered = true; route(); }
    });
  }
  route();

  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  }
})(window.FTB);
