# Syllabus research and design

**Goal:** go from mid-A1.1 (2 Nov 2026) to the end of A2 (A2.2), DELF A2-ready, by 15 Feb 2027 (university enrolment).
**Budget:** 15 weeks × (5 × 30–60 min + 2 × 60–90 min) ≈ **90–120 h** of self-study, on top of university classes.

## 1. Reality check on the timeline

- CEFR guidance (Alliance Française / FEI estimates) puts A2 at roughly **180–200 cumulative guided hours** from zero, and A1 at ~60–100.
- You're at ~A1.1/2, so you've done maybe 30–50 h. The plan adds ~100+ h of focused work plus your classes. That reaches A2, **but only if the daily sessions actually happen**. Missing 3 days a week makes this a 6-month plan, not 3.5.
- The weakest skill for self-learners is **listening to real native speech**. Browser TTS is clean and slow. From week 8, the dashboard sends you to external authentic audio (RFI *Journal en français facile*, TV5Monde *Apprendre le français*) on weekends. Don't skip it.
- The other gap is **feedback on writing and speaking**. The app saves your texts and recordings and has a "Copy for feedback" button. Get a teacher, tandem partner or AI tutor to correct at least the weekend writing tasks.

## 2. What the exams test

### DELF A1 (tout public): 100 points total, pass = 50, minimum 5/25 per section
| Section | Time | Points | Tasks |
|---|---|---|---|
| Compréhension de l'oral (CO) | ~20 min | 25 | 4 exercises: short recordings (announcements, voicemails, dialogues), each played twice; multiple choice |
| Compréhension des écrits (CE) | 30 min | 25 | 4–5 short documents (messages, notices, ads, timetables) |
| Production écrite (PE) | 30 min | 25 | 1) fill in a form; 2) short message, 40–50 words |
| Production orale (PO) | 5–7 min (+10 min prep) | 25 | entretien dirigé · échange d'informations · dialogue simulé |

### DELF A2 (tout public): 100 points total, pass = 50, minimum 5/25 per section
| Section | Time | Points | Tasks |
|---|---|---|---|
| CO | ~25 min | 25 | 4 exercises, short documents of daily life (since the 2020 format: all multiple choice) |
| CE | 30 min | 25 | 4 exercises: practical documents, messages, short articles |
| PE | 45 min | 25 | 2 texts of **60+ words**: 1) describe an event/personal experience; 2) a message (invite, thank, apologise, request, inform, congratulate) |
| PO | 6–8 min (+10 min prep) | 25 | entretien dirigé · monologue suivi · exercice en interaction (role-play) |

Collective sections (CO+CE+PE) take about 1 h 40. The 2020 reform changed the listening and reading papers to multiple choice and introduced new marking grids. Exam centres were still running both formats during the transition, so check your centre. Every lesson tags its tasks with CO/CE/PE/PO, and the Progress page shows the balance across the four.

## 3. Textbook scope: what A1 and A2 cover across the major series

Sources compared: the Council of Europe/Didier referentials *Niveau A1 pour le français* and *Niveau A2 pour le français* (Beacco et al.), the tables of contents of the widely used series **Alter Ego+ 1–2** (Hachette), **Édito A1–A2** (Didier), **Cosmopolite 1–2** (Hachette), **Inspire 1–2** (Hachette), **Défi 1–2** (Maison des Langues), and your university's **Bonjour et bienvenue ! A1.1 / A1.2** (Didier; 8 short lessons per volume). All of these sequence the same core, with small differences in order.

| Point | Usual level | This plan |
|---|---|---|
| être, avoir, -er verbs, articles, negation, questions, possessives, adjective agreement, numbers | A1.1 | W1 |
| aller/venir + à/de contractions, countries, pronominal verbs, time, faire/prendre/vouloir/pouvoir, partitives, demonstratives | A1.1–A1.2 | W1–W2 |
| futur proche, passé récent, il y a, imperative, prepositions of place | A1.2 (some books A1.1) | W2 |
| passé composé with avoir/être, participle agreement with être | A1.2 (Bonjour et bienvenue A1.2, Alter Ego+ 1 end, Édito A1 second half) | W3–W4 |
| COD pronouns, comparatives, adjective position, devoir / il faut, body/health | A1.2 → A2.1 | W5 |
| stressed pronouns, ne…jamais/rien/personne/plus, savoir/connaître | A1.2 | W6 |
| imparfait; imparfait vs passé composé | A2.1 (core of every A2 book) | W7–W8 |
| COI pronouns, y, en, pronoun position | A2.1 | W9 |
| futur simple; si + présent → futur; depuis/pendant/il y a | A2.1 | W10 |
| relative pronouns qui/que/où, superlatives | A2.1–A2.2 | W11 |
| conditionnel présent (politeness, advice, wishes), si + imparfait (intro) | A2.2 | W12 |
| opinion, cause/consequence, subjonctif présent after *il faut que / vouloir que* | A2.2 (Alter Ego+ 2 end, Édito A2 end, Cosmopolite 2) | W13 |
| demonstrative pronouns, adverbs in -ment, reported speech in the present | A2.2 | W14 |

Topics (*thèmes*) shared across all series: identity, family, leisure, daily routine, food & shopping, housing, city & directions, travel & transport, weather, clothes, health, studies & work, memories/childhood, celebrations, relationships & communication, future plans, consumption, environment, media.

Pronunciation thread (from the *phonétique* pages of these series): silent final consonants → liaison/enchaînement → nasal vowels → [y]/[u], [ø]/[œ] → [e]/[ɛ]/[ə] (essential for passé composé vs imparfait) → [ʁ] → [ʃ]/[ʒ] → intonation.

> **Note:** I couldn't access the publisher catalogues from the build environment, so this table reflects the standard sequencing of these series, not a page-by-page check. Uploading the *sommaire* (contents) pages of *Bonjour et bienvenue A1.1 / A1.2* would let me re-align the week order to your classes exactly. The app's content is original: no textbook text is reproduced, which is what makes it publishable.

## 4. The 15-week plan

Full detail (can-do statements, grammar, vocabulary, phonetics, culture, DELF focus, and 7 sessions per week) lives in `content/syllabus.js` and on the **Syllabus** page of the app.

| Week | Dates | Level | Theme | Key grammar |
|---|---|---|---|---|
| 1 | 2–8 Nov | A1.1 | Moi, toi, les autres | être/avoir, -er, questions, possessives, articles, à/de, countries |
| 2 | 9–15 Nov | A1.1→A1.2 | Mon quotidien | pronominals, time, partitives, vouloir/pouvoir, ce/cet, futur proche, imperative · **A1.1 checkpoint** |
| 3 | 16–22 Nov | A1.2 | Raconter le week-end | passé composé + avoir, irregular participles |
| 4 | 23–29 Nov | A1.2 | En voyage | passé composé + être, pronominals in PC, imperative |
| 5 | 30 Nov–6 Dec | A1.2 | Shopping et santé | COD pronouns, comparatives, adjective position, il faut |
| 6 | 7–13 Dec | A1.2 | Bilan A1 | negations, stressed pronouns, savoir/connaître · **DELF A1 mock** |
| 7 | 14–20 Dec | A2.1 | Je me souviens | imparfait |
| 8 | 21–27 Dec | A2.1 | Il était une fois | PC vs imparfait, narrative connectors (holiday week) |
| 9 | 28 Dec–3 Jan | A2.1 | Relations et communication | COI, y, en, pronoun position |
| 10 | 4–10 Jan | A2.1 | Projets et avenir | futur simple, si + présent, time expressions · **A2.1 checkpoint** |
| 11 | 11–17 Jan | A2.2 | Chez soi, en ville | qui/que/où, superlatives |
| 12 | 18–24 Jan | A2.2 | Consommer, voyager | conditionnel, polite requests, complaints |
| 13 | 25–31 Jan | A2.2 | Opinions et société | opinion, cause/consequence, subjonctif (intro) |
| 14 | 1–7 Feb | A2.2 | Travail et bien-être | celui/celle, -ment adverbs, reported speech · **DELF A2 mock 1** |
| 15 | 8–14 Feb | A2.2 | Prêt pour A2.2 | error clinic, oral simulations · **DELF A2 mock 2**, placement test |

**Safety net:** if you have to enrol based on what you've reached, the **week-10 A2.1 checkpoint** is the point where placement into A2.2 is defensible. Weeks 11–15 then make A2.2 comfortable instead of a struggle.

## 5. Weekly rhythm

- **Mon–Fri (30–60 min):** SRS reviews (10) → lesson (20–30) → audio drill (10) → shadowing (5–10).
- **Saturday (60–90 min):** longer lesson + one full DELF-format task (timed).
- **Sunday (60–75 min):** cumulative review test across all four skills, plus a backup export.
