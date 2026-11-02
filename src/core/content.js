// Content registry + lazy loader + calendar (date -> week/day of the syllabus).
(function (FTB) {
  'use strict';
  const { parseDateKey, daysBetween } = FTB.core.util;
  const C = FTB.content;

  C.register = function (lesson) { C.lessons[lesson.id] = lesson; };

  C.lessonId = (week, day) => `w${String(week).padStart(2, '0')}d${day}`;
  C.isBuilt = id => C.manifest.includes(id);

  const pending = {};
  C.load = function (id) {
    if (C.lessons[id]) return Promise.resolve(C.lessons[id]);
    if (!C.isBuilt(id)) return Promise.reject(new Error(`Lesson ${id} isn't written yet.`));
    if (pending[id]) return pending[id];
    pending[id] = new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = `content/lessons/${id}.js`;
      s.onload = () => C.lessons[id] ? resolve(C.lessons[id]) : reject(new Error(`Lesson file ${id} did not register.`));
      s.onerror = () => { delete pending[id]; reject(new Error(`Could not load lesson ${id}.`)); };
      document.head.appendChild(s);
    });
    return pending[id];
  };

  // All syllabus days flattened, with dates.
  C.days = function () {
    const start = parseDateKey(FTB.store.state.settings.startDate);
    const out = [];
    (C.syllabus ? C.syllabus.weeks : []).forEach(w => w.days.forEach((d, i) => {
      const date = new Date(start); date.setDate(start.getDate() + (w.n - 1) * 7 + i);
      out.push(Object.assign({ week: w.n, day: i + 1, id: C.lessonId(w.n, i + 1), date, level: w.level }, d));
    }));
    return out;
  };

  // Which syllabus day is "today" by calendar.
  C.today = function () {
    const days = C.days();
    if (!days.length) return null;
    const idx = daysBetween(days[0].date, new Date());
    if (idx < 0) return Object.assign({ beforeStart: -idx }, days[0]);
    if (idx >= days.length) return Object.assign({ afterEnd: true }, days[days.length - 1]);
    return days[idx];
  };

  // The first syllabus day not yet completed — what the learner should actually do next.
  C.nextUp = function () {
    const done = FTB.store.state.lessons;
    return C.days().find(d => !(done[d.id] && done[d.id].completed)) || null;
  };

  C.week = n => C.syllabus.weeks.find(w => w.n === n);
})(window.FTB);
