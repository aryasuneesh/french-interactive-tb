# Writing a lesson

Lessons are plain JavaScript files in `content/lessons/`, named `wWWdD.js` (e.g. `w03d2.js` = week 3, day 2). Each calls `FTB.content.register({...})`. After creating a file, add its id to `content/lessons/index.js`. The syllabus (titles, focus, dates) comes from `content/syllabus.js`.

There's no build step. The files load as classic scripts, so the app also runs from `file://`.

```js
FTB.content.register({
  id: 'w03d1', week: 3, day: 1, level: 'A1.2', minutes: 45,
  title: 'Hier, j\'ai…',
  subtitle: 'one line',
  goals: ['Can-do statement', '...'],
  plan: ['optional custom step pills'],
  sections: [ /* see below, rendered in order */ ],
  cards: [{ fr: '...', en: '...', note: '...' }]   // optional extra SRS cards
});
```

## Section types

| type | fields | notes |
|---|---|---|
| `intro`, `grammar`, `culture`, `tip` | `title?`, `html` | trusted HTML; use `<table class="conj">`, `<div class="box">`, `<div class="box warn">` |
| `numbers` | `title`, `from`+`to` (+`group?` = numbers per collapsible block) or `list`, `html?`, `after?` | clickable number chart (France French), rows playable |
| `numberlab` | `title`, `html?`, `max?`, `ranges?` | any-number converter + listening quiz (scored after 10 tries) |
| `dialogue` | `title`, `scene?`, `lines: [{who, fr, en}]`, `skill?` | text hidden by default (listen first) |
| `vocab` | `title`, `items: [{fr, en, note?, card?}]` | every item becomes an SRS card unless `card: false` |
| `sounds` | `title`, `html?`, `items: [{fr, note?, build?: [...]}]` | `build` = backward build-up chips |
| `exercise` | `kind`, `title`, `instructions?`, `skill?`, `items` | see kinds below; scored |
| `reading` | `title`, `text` (HTML), `questions: [mcq items]`, `skill: 'CE'` | DELF CE style |
| `listening` | `title`, `script: [{who?, fr}]`, `questions`, `skill: 'CO'` | TTS plays the script; transcript toggle |
| `drill` | `title`, `items: [{en, fr, note?}]` | Pimsleur audio drill; each item also becomes an SRS card |
| `write` | `title`, `prompt` (HTML), `minWords?`, `checklist?`, `model?`, `skill: 'PE'` | saved to the writing log |
| `speak` | `title`, `prompt` (HTML), `prep?` (seconds), `checklist?`, `model?`, `skill: 'PO'` | prep timer + recorder |

## Exercise kinds

| kind | item shape | check |
|---|---|---|
| `mcq` | `{q?, audio?, options: [], answer: index, explain?}` | `audio` = text spoken instead of / before the question |
| `fill` | `{q: 'Je ___ étudiant.', answer: 'suis' or ['a','b'] for several blanks, hint?, explain?}` | `|` separates accepted alternatives |
| `transform`, `translate` | `{q, answer, hint?, explain?}` | full-sentence input |
| `dictation` | `{fr, alt?}` | `alt` = other accepted spellings, e.g. digits |
| `order` | `{en?, answer}` | the answer is split into word chips |
| `match` | items = `[[left, right], ...]` | one score for the whole set |

Answer checking ignores case, punctuation and spacing. Accent-only mistakes are accepted with a warning, and near-misses (1–2 letters off) are flagged as "almost".

## Content rules (for public release)

- **Original content only.** Never copy dialogues, texts or exercises from commercial textbooks. Follow their *scope and sequence* (which is common to all CEFR-aligned courses), not their wording.
- Characters in the stories are fictional.
- `skill` tags (`CO`, `CE`, `PE`, `PO`) feed the DELF-balance chart, so tag every task.
