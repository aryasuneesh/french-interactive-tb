# Français Actif

**Home page = Parcours B1:** 38 weeks of Pimsleur-style daily sessions (30–40 min), from an A1.2 review to a solid **B1 / DELF B1** by September 2027. The plan is listening-first: neural-voice dialogues at natural speed, micro-dictation of connected speech, shadowing, then Pimsleur anticipation drills and free speaking. See [`docs/SYLLABUS_B1.md`](docs/SYLLABUS_B1.md) (research + plan) and [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) (how it's built and how to clone it for another language).

The older A1 → A2 course below is still there, at `#/a2`.

An interactive French course from **mid-A1.1 to the end of A2 (A2.2)** in 15 weeks, aligned to the **DELF A1/A2** exams and to the scope of the main CEFR textbooks. It combines:

- **Interactive lessons**: dialogues with audio, grammar, pronunciation, exercises with instant feedback, and writing/speaking tasks.
- **Spaced repetition** using the FSRS algorithm (the modern successor to Anki's SM-2).
- **Pimsleur-style audio drills**: hear English, say the French aloud, hear the model; phrases return at graduated intervals; hands-free mode.
- **DELF-format practice** every weekend, plus mock exams in weeks 6, 14 and 15.

Status: the **full 15-week syllabus** is fixed (see the Syllabus page or [`docs/SYLLABUS.md`](docs/SYLLABUS.md)). **Weeks 1–2 (14 sessions)** are written; later weeks show their planned content.

## Run it

No install, no build, no server needed.

1. Download/clone the repo.
2. Open `index.html` in **Chrome or Edge** (best speech support).

That's it. Progress is saved in the browser (localStorage). **Export a backup weekly** from Settings.

Optional: run a local server so the offline/installable (PWA) mode works:

```bash
python -m http.server 8000
```

Then open http://localhost:8000.

### French voice (important)

All audio uses your device's text-to-speech. Install a French voice:
- **Windows 10/11:** Settings → Time & language → Speech → Manage voices → Add voices → *Français (France)*. In Microsoft Edge, the "Natural/Online" French voices sound much better.
- **macOS:** System Settings → Accessibility → Spoken Content → System voice → Manage voices → French.
- **Android/iOS:** French TTS voices are usually already installed.

## Daily routine

| Step | Time | What |
|---|---|---|
| 1 | ~10 min | **Review**: all due cards, out loud |
| 2 | ~25 min | **Lesson** of the day |
| 3 | ~10 min | **Audio drill**: speak out loud |
| 4 | 5–10 min | Shadow the dialogue / free listening |

Weekends: longer sessions with timed DELF-format tasks; Sunday = cumulative test.

## Project structure

```
index.html            app shell
assets/               CSS, icon
src/core/             util, storage, FSRS, SRS deck, speech (TTS/STT/recording), content loader
src/ui/               views: dashboard, syllabus, lesson + exercise renderers, review, drill, progress, settings
content/syllabus.js   the 15-week plan
content/lessons/      one file per session (lazy-loaded) + index.js manifest
docs/                 SYLLABUS.md (research + plan), METHOD.md (pedagogy), CONTENT_SCHEMA.md (how to write lessons)
```

Plain JavaScript with no dependencies and no bundler.

## Publishing

The app is static, so it can be hosted on **GitHub Pages** as is (Settings → Pages → deploy from branch, root folder). All lesson content is original (no textbook material is reproduced), which keeps it publishable. Choose and add a license before making it public.

## Roadmap

- Write weeks 3–15 following `content/syllabus.js` and `docs/CONTENT_SCHEMA.md`.
- Optional higher-quality pre-generated audio for dialogues.
- Optional cloud sync of progress.
