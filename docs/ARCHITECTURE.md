# Architecture and replication guide

How this app is built, and how to clone it for another language (for example German). Update this file whenever the structure changes.

## 1. Principles

- **Static site, no build, no dependencies.** Plain HTML/CSS/JS loaded as classic `<script>` tags (no ES modules), so it also runs from `file://`. Hosting is any static host (GitHub Pages).
- **All state in `localStorage`** (`ftb.state.v1`). There is no backend, and backup is a JSON export/import in Settings. Progress is per device, so phone and laptop are separate unless you move the backup over.
- **Content is data.** Lessons are data files. The engine is generic, so replicating the app means writing new data and leaving the engine alone.
- **Audio is pre-generated** neural TTS mp3. The browser finds each clip by hashing its text, so there's no manifest. If a clip is missing, the app falls back to device TTS.

## 2. File map

```
index.html                 shell: nav + script tags (order matters: core → content → views → app.js)
manifest.webmanifest, sw.js PWA (installable; network-first cache, so offline after first visit)
assets/style.css           all styles (CSS variables, dark mode via prefers-color-scheme)
assets/b1audio/*.mp3       generated clips for Parcours B1 (committed)
assets/audio-local/        git-ignored copyrighted book audio (never publish)
src/core/
  ns.js                    creates window.FTB namespace {core, content, views, ui}
  util.js                  esc/html helpers, dates, checkAnswer (accent-tolerant, Levenshtein "almost"), French numbers
  storage.js               state defaults + deep merge, save/export/import, active-time tracking
  fsrs.js, srs.js          FSRS-4.5 scheduler + deck (addCards, buildQueue, grade)
  speech.js                Web Speech API: TTS speak(), STT listen(), MediaRecorder
  content.js               old A1–A2 course loader/calendar
src/ui/
  b1.js                    Parcours B1: hub, Pimsleur session player, Saturday, Sunday (HOME PAGE)
  drill.js                 generic audio drill + FTB.core.buildDrillSequence (graduated interval recall)
  review.js                SRS review (all decks share one card pool)
  dashboard/lesson/exercises/syllabus/progress/settings/a11.js   older A1–A2 course
src/app.js                 hash router (#/, #/b1/<id>, #/review, …)
content/b1/syllabus_b1.js  38-week plan (phases, weeks, sessions, authentic sources)
content/b1/lessons/        bWWdD.js session files + index.js (FTB.b1.manifest)
tools/gen_b1_audio.py      edge-tts generator
docs/SYLLABUS_B1.md        research + rationale ; docs/METHOD.md (pedagogy) ; docs/CONTENT_SCHEMA.md (old lessons)
.claude/launch.json        local server: python -m http.server 8765
```

## 3. Parcours B1 data model

**Syllabus** (`FTB.b1.syllabus`): `startDate` (Monday of week 1), `examTarget`, `phases[] {level, weeks:[from,to], label, goal, rate}`, `weeks[] {n, level, theme, en, grammar[], vocab[], listen, speak, write, delf, sessions[5 titles]}`, `authentic[] {name, url, from(week), note}`.

**Day ids:** `bWW` + `d1`…`d5` (Mon–Fri sessions), `sat`, `sun`. The calendar position is `start + (week-1)*7 + slot`. "Next up" is the first id not in `state.b1.done`.

**Session file** (`content/b1/lessons/bWWdD.js`): `FTB.b1.register(<strict JSON>);`. It must be strict JSON (double quotes, no trailing commas, no comments) because the Python generator parses it.

```json
{
  "id": "b01d1", "week": 1, "day": 1, "title": "…", "goal": "…",
  "voices": { "A": "fr-FR-DeniseNeural", "B": "fr-FR-HenriNeural" },
  "dialogue": { "scene": "…", "lines": [ { "who": "A", "fr": "…", "en": "…" } ] },
  "gist":   [ { "q": "…", "options": ["…"], "answer": 0, "explain?": "…" } ],
  "decode": [ { "who": "B", "fr": "spoken form", "std?": "standard form", "note?": "…" } ],
  "vocab":  [ { "fr": "la vaisselle", "en": "the dishes", "note?": "…", "alt?": ["other accepted answer"] } ],
  "grammar": "<p>trusted HTML</p>",
  "practice": [ { "q": "Hier, je ___ (aller) au ciné.", "answer": "suis allé|suis allée", "explain?": "…" } ],
  "core":   [ { "en": "…", "fr": "…", "build?": ["end chunk", "longer", "full"], "note?": "…" } ],
  "speak":  { "prompt": "…", "en?": "…", "model": "…" }
}
```

After adding a file, append its id to `content/b1/lessons/index.js`, then run the audio generator.

**Speakers:** `voices` may hold any keys, not just A/B (week 33 and 34 use `C` for three-person panels). Both `b1.js` (`voiceOf`) and the generator fall back to `NARRATOR` for a missing key. Regional voices go here too (week 34: fr-BE, fr-CA, fr-CH).

**Content per session:** 15 `core`, 20 `vocab`, 10 `practice` (every `q` contains `___`; a hint in brackets must not contain the answer), 3+ `gist`, 4 `decode`.

**Weekly workflow (how weeks 2–38 were written):**
1. Read the week's row in `syllabus_b1.js`.
2. Write the 5 session files.
3. Fact-check every real-world claim (laws, dates, figures, regional usage) and every French sentence; prefer fictional documents for exam mocks so nothing needs to be current.
4. `python tools/lint_b1.py weekNN` (or a single file). It checks build chunks, duplicate core lines, gist answer indexes, practice `___` and answer-in-hint, and regexes for common French errors (si + conditionnel, *j'ai allé*, sentences starting with *Car*…). Deliberate error-demo sentences go in its `ALLOW` set. It exits 1 on any issue.
5. Regenerate `index.js`, commit the week, then run the audio generator until it reports 0 generated.

**State** (`state.b1`): `{ start, done: {id: 'YYYY-MM-DD'}, speed, rev: {satOrSunId: scorePercent} }`. Finishing a session adds its `core` phrases (kind `sentence`) and its `vocab` (kind `vocab`) as SRS cards (`id = lessonId:fr`), so they reappear in Review and in the next sessions' warm-up.

## 4. Session engine (src/ui/b1.js)

There are eight blocks, defined in `BLOCK_INFO`/`BLOCKS` (minutes in brackets, ~40 in total):
1. **warm** [3]: Pimsleur recall of the last 6 core items of the previous lesson plus 4 random older ones.
2. **listen** [6]: plays the whole dialogue with no text, then gist MCQ, with the transcript hidden in `<details>`.
3. **decode** [4]: micro-dictation. Either the spoken or the standard form is accepted; `wordDiff()` highlights missed words and treats elisions as full words (j' = je).
4. **words** [4]: the theme word list with audio and "Play all", then a typed EN → FR test (`quiz`). `'a / b'` accepts either part.
5. **grammar** [4]: explanation HTML, then typed `practice` items (`quiz`). `|` separates accepted answers.
6. **core** [12]: `pimsleur(items)`. Each item gets intro (EN → FR → repeat pause → backward build chunks → FR), then recalls at +2/+5/+11 steps. The +24 recall is dropped to stay under 40 minutes, since FSRS handles long-term spacing. The sequence comes from `buildDrillSequence` in drill.js. The optional mic check uses Web Speech STT.
7. **shadow** [3]: every line, then a pause scaled to its length. Round 2 runs at +0.15 speed.
8. **speak** [4]: prompt, MediaRecorder recording, playback, model answer.

**Weekend revision:** `revision(box, lessons, {vocab, grammar, dict}, key)` samples from lesson data, so the weekend needs no extra content files.
- **Saturday:** 12 words + 8 grammar items + 4 dictations from *this week*, then reading, writing and listening again.
- **Sunday:** real-world listening, then a mixed drill of this week's core, then **cumulative** revision (12 words + 6 grammar items + 2 dictations from *all earlier weeks*).
- Scores are saved in `state.b1.rev`.

**Playback control:** a single reused `Audio` element. Reusing it keeps Android's autoplay unlock after the first tap. `play(voice, text, rate)` resolves on end, error (falling back to TTS) or stop. Every loop captures `ctl.gen` and exits once `kill()` increments it. `kill()` runs on block change, Stop and any navigation. Waits use `setTimeout`, not `requestAnimationFrame`, so they keep running with the screen off or the tab in the background. Speed is the `playbackRate`, applied in the browser with pitch preserved. The phase default comes from `phase.rate`.

**Pacing:** `thinkMs = (2200 + 85·chars) × pauseFactor` and `repeatMs = (1000 + 75·chars) × pauseFactor`. `pauseFactor` is set in Settings.

## 5. Audio pipeline

```
pip install edge-tts
python tools/gen_b1_audio.py            # all lessons; skips clips that already exist
python tools/gen_b1_audio.py b02d3      # one lesson
python tools/gen_b1_audio.py --selftest # checks the hash
```

- The filename is `fnv1a_32(voice + "|" + text)` as 8 hex characters. Python (`fnv1a`) and JS (`fnv1a` in b1.js) must stay identical. The self-test pins `fnv1a('a') = e40c292c`.
- Clips are made for dialogue lines (speaker voice), decode chunks (speaker voice), core + build chunks (NARRATOR) and the speak model (NARRATOR). The `clips()` function in Python must match what b1.js plays.
- **Voices that work (Dec 2026):** fr-FR Denise, Henri, Eloise (child), Remy/Vivienne Multilingual, Yves, Yvette; fr-BE Charline, Gerard; fr-CA Sylvie, Antoine, Jean, Thierry; fr-CH Ariane, Fabrice. `--list-voices` doesn't list all of them; test a voice by generating one clip.
- Size is ~20 KB per sentence, ~4 MB per week, ~150 MB for 38 weeks. That's fine for GitHub Pages (1 GB soft limit).
- English prompts use device TTS, which is fine on Android.
- The concurrency limit is 3. At 6, the endpoint dropped connections. Rerun the script until it reports no failures; it skips clips that already exist.

## 6. Deploy (GitHub Pages)

1. The repo must be public, or on a paid plan for private Pages. `assets/audio-local/` is git-ignored, so copyrighted audio is never published.
2. Go to GitHub, then Settings → Pages → Deploy from branch → pick the branch → `/ (root)`. `.nojekyll` is already present.
3. On the phone, open `https://<user>.github.io/<repo>/` in Chrome, then ⋮ → **Add to Home screen**. It runs full screen as a PWA.
4. Progress lives in each browser. Use Settings → Export / Import to move it between laptop and phone.

## 7. Replicating for German, step by step

1. Copy the repo and rename the brand in `index.html`, `manifest.webmanifest` and the `storage.js` KEY. A new KEY keeps both apps' data separate if they share an origin.
2. **Language-specific spots:**
   - `speech.js`: `rankFr` and `lang 'fr-FR'` defaults. Change them to `de-DE` and German voice names.
   - `util.js`: `frNumber` and `frDigits` (French numbers, only used by the old course). `checkAnswer` works for German too, and `stripAccents` handles umlauts as accents (ä → a).
   - `b1.js`: `NARRATOR`, `wordDiff.canon` (French elisions j' l' d' … — for German, return `t` unchanged), the UI strings in French (Semaine, Samedi, Dimanche), and the `play()` fallback language (`voice.slice(0,5)`, already generic).
   - `gen_b1_audio.py`: `NARRATOR`. German voices: `de-DE-KatjaNeural`, `de-DE-ConradNeural`, `de-DE-ChristophNeural`, `de-DE-TanjaNeural`, `de-DE-AmalaNeural`, `de-DE-KillianNeural`, `de-DE-SeraphinaMultilingualNeural`, `de-DE-FlorianMultilingualNeural`, `de-AT-IngridNeural`, `de-AT-JonasNeural`, `de-CH-LeniNeural`, `de-CH-JanNeural`. All tested OK on 2026-12-09. `--list-voices` doesn't list every working voice.
3. **Syllabus:** rewrite `syllabus_b1.js` from the German CEFR inventory (Goethe-Institut / *Profile Deutsch*) and the Goethe-Zertifikat or telc exam format. Keep the shape: the `listen` field per week covers German reductions (e.g. *haste = hast du, gibt's, 'n = ein, ich hab*), separable verbs, and case endings that disappear in fast speech.
4. **Sources for German:** Deutsche Welle *Nicos Weg* / *Langsam gesprochene Nachrichten*, *Easy German* (YouTube), *Slow German* podcast, ZDF logo! (news for kids).
5. Write the session files in the same JSON shape, run the generator, then deploy.

## 8. Decisions log

| Date | Decision | Why |
|---|---|---|
| 2026-12-09 | Pre-generated edge-tts mp3 instead of device TTS | Listening is the weak skill. Neural voices with fillers and reductions sound human. |
| 2026-12-09 | Hash-addressed clips, no manifest | Editing lesson text just creates new clips. The JS and Python sides need nothing in sync except the hash function. |
| 2026-12-09 | Speed through `playbackRate`, not separate files | One clip per text keeps the repo ~3× smaller. |
| 2026-12-09 | setTimeout waits instead of rAF | rAF stops when the screen is off or the tab is hidden, which froze the drills. |
| 2026-12-09 | B1 hub is the home page; old A1–A2 course at `#/a2` | The phone should open straight to today's session. |
| 2026-12-10 | Words + Grammar blocks, weekend revision auto-built from lesson data | User asked for more vocab/grammar and weekend revision; generating from data means no extra files per week. |
| 2026-12-10 | Dropped the +24 in-session recall | Keeps the 8-block session at about 40 min. |
| 2026-12-10 | Lint script gate before each week's commit | Catches mechanical and common grammar slips; human fact-check still required. |
| 2026-12-09 | Strict JSON inside lesson .js files | Lets the files load via `<script>` (works from file://) and be parsed in Python. |
