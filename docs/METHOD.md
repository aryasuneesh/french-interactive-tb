# Teaching method

Four mechanisms, each with a specific job.

## 1. Spaced repetition (FSRS)

- Every vocabulary item and every drill sentence becomes a card when you finish a lesson.
- Scheduling uses **FSRS-4.5** (Free Spaced Repetition Scheduler) with its published default parameters. FSRS models each card's *stability* and *difficulty* and schedules the next review for when recall probability drops to your target retention (default 90%). For the same retention it needs noticeably fewer reviews than the old SM-2/Anki algorithm.
- Cards are reviewed in the **production direction** (English → you say/type French → hear the model). Production is what the DELF writing and speaking papers test, and recognition comes along for free.
- New cards are capped per day (default 25). The backlog is released gradually, so a big lesson never turns into a wall of reviews.
- A card that fails comes back later in the same session until you get it. Cards forgotten 3+ times are listed as **leeches** on the Progress page and feed the "clinique des erreurs" days.

Code: `src/core/fsrs.js` (pure model), `src/core/srs.js` (deck, queue, grading).

## 2. Pimsleur-style audio drills

Each lesson ends with 12–15 core phrases drilled by audio:

- **Anticipation:** you hear the English prompt, *say the French out loud* during a timed pause, then hear the model and repeat it. Retrieving before you see the answer is what builds speaking fluency.
- **Graduated interval recall inside the session:** each phrase is introduced, then recalled after roughly 2, 5, 11 and 24 intervening prompts, interleaved with new phrases. That is Pimsleur's short-term spacing; FSRS handles the long-term spacing across days.
- **Backward build-up** for long or tricky phrases, in the pronunciation sections: *printemps → au printemps → fait-il au printemps → Quel temps fait-il au printemps ?* Starting from the end keeps the French sentence melody, which is final-stress.
- **Hands-free mode** for walks or commutes. There is also an optional **microphone check** (Chrome/Edge speech recognition) that tells you whether it understood you.
- The **mixed drill** combines phrases from your two most recent lessons with your weakest older ones.

Code: `src/ui/drill.js`.

## 3. Interactive textbook lessons

Every lesson follows the same arc (it also mirrors how the major FLE textbooks structure a unit):

1. **Dialogue (input):** listen first with the text hidden, then read along, then shadow.
2. **Vocabulary:** with audio and a self-test mode.
3. **Grammar:** explained for an English speaker, with tables and the classic traps.
4. **Pronunciation:** the sound points that matter for comprehension and DELF.
5. **Practice:** multiple choice, gap-fill, transformations, word ordering, dictation, matching, listening discrimination. Answer checking separates accent slips from real errors.
6. **Audio drill** (see 2).
7. **Production:** a writing task (word counter, checklist, model answer, saved to your history) or a speaking task (prep timer, recording, playback, model answer).
8. **Culture** where useful.

Weekend sessions add timed **DELF-format** reading/listening/writing/speaking tasks with strategy notes. Sunday sessions are cumulative tests where every question points back to the lesson it came from.

## 4. Feedback loop

- Lesson scores, minutes per day, a streak, a 4-skill balance (CO/CE/PE/PO), a review forecast and leeches are all on the Progress page.
- The dashboard compares lessons completed against the calendar ("2 days behind"). That keeps the timeline honest.
- Writing tasks have **Copy for feedback**: it builds a correction prompt you can send to a teacher, tandem partner or AI tutor.
