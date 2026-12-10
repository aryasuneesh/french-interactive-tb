FTB.b1.register({
"id": "b14d4", "week": 14, "day": 4, "title": "Un tournant",
"goal": "Follow a long (40–60 s) natural-speed life story and talk about life events: déménager, quitter, réussir.",
"voices": {"A": "fr-FR-HenriNeural", "B": "fr-FR-YvetteNeural"},
"dialogue": {"scene": "A podcast « Parcours ». Host Thibault (A) interviews Amina (B), who left banking to become a primary-school teacher.", "lines": [
 {"who": "A", "fr": "Amina, vous avez travaillé dix ans dans une banque, et puis tout a changé. Qu'est-ce qui s'est passé ?", "en": "Amina, you worked ten years in a bank, and then everything changed. What happened?"},
 {"who": "B", "fr": "Bon, en fait, j'avais fait une école de commerce parce que mes parents voulaient que j'aie un bon salaire. J'ai trouvé un poste à la Défense, je gagnais bien ma vie, mais je m'ennuyais. Chaque matin, je prenais le RER, je regardais les gens, et je me disais : c'est ça, ma vie ?", "en": "Well, actually, I had gone to business school because my parents wanted me to have a good salary. I found a job at La Défense, I earned a good living, but I was bored. Every morning I took the RER, I looked at people, and I said to myself: is this my life?"},
 {"who": "A", "fr": "Et le déclic ?", "en": "And the trigger?"},
 {"who": "B", "fr": "Le déclic, c'est ma nièce. Elle avait des difficultés à l'école, et un week-end, je l'ai aidée à faire ses devoirs. Deux mois plus tard, elle avait eu sa première bonne note en maths. Elle était tellement fière ! Et moi, j'ai ressenti quelque chose que je n'avais jamais ressenti au travail.", "en": "The trigger was my niece. She was struggling at school, and one weekend I helped her with her homework. Two months later, she had got her first good maths mark. She was so proud! And I felt something I had never felt at work."},
 {"who": "A", "fr": "Et vous avez démissionné ?", "en": "And you resigned?"},
 {"who": "B", "fr": "Pas tout de suite. D'abord, j'ai passé le concours de professeur des écoles, en cachette. Quand j'ai appris que je l'avais réussi, j'ai démissionné le lendemain.", "en": "Not right away. First, I took the primary-teacher exam, in secret. When I found out I had passed, I resigned the next day."},
 {"who": "A", "fr": "Et vos parents ?", "en": "And your parents?"},
 {"who": "B", "fr": "Ils étaient choqués au début. Maintenant, ils sont fiers. Et moi, je gagne moins, mais je ne m'ennuie plus jamais.", "en": "They were shocked at first. Now they're proud. And me, I earn less, but I'm never bored anymore."}
]},
"gist": [
 {"q": "Why had Amina gone to business school?", "options": ["She loved finance", "Her parents wanted her to earn well", "Her friends did"], "answer": 1},
 {"q": "What was the trigger?", "options": ["Helping her niece with homework", "Losing her job", "A trip abroad"], "answer": 0},
 {"q": "When did she resign?", "options": ["Before the exam", "The day after learning she'd passed", "After a year of teaching"], "answer": 1}
],
"decode": [
 {"who": "B", "fr": "Bon, en fait, j'avais fait une école de commerce…", "note": "« Bon, en fait » = fillers that start a long answer. Don't panic: the content comes after."},
 {"who": "B", "fr": "Je gagnais bien ma vie, mais je m'ennuyais.", "note": "gagner sa vie = to earn a living. s'ennuyer [sɑ̃nɥije] = to be bored."},
 {"who": "B", "fr": "Elle avait eu sa première bonne note.", "note": "avait eu [avɛty] — PQP of avoir. Easy to miss: listen for « eu » [y]."},
 {"who": "B", "fr": "J'ai passé le concours en cachette.", "note": "passer un concours = TAKE an exam. réussir = pass. en cachette = in secret."}
],
"grammar": "<p><b>Long answers — listening strategy</b>:</p><table class='conj'><tr><td>1</td><td>Fillers at the start (<i>bon, en fait, alors, ben</i>) = no info. Wait.</td></tr><tr><td>2</td><td>Listen for the <b>turning words</b>: <i>mais, et puis, le déclic, un jour, tout à coup, d'abord, quand</i>.</td></tr><tr><td>3</td><td>Track the tense: imparfait = routine before; PC = the event; PQP = earlier cause.</td></tr></table><p><b>Life events vocabulary</b>: <i>déménager, quitter (son travail / quelqu'un), démissionner, se reconvertir, réussir un examen, rater un examen, passer un concours, gagner sa vie, tomber amoureux, se marier, divorcer</i>.</p><p>⚠ <b>passer un examen</b> = to take it; <b>réussir</b> = to pass.</p>",
"core": [
 {"en": "Then everything changed.", "fr": "Et puis tout a changé."},
 {"en": "I had gone to business school.", "fr": "J'avais fait une école de commerce."},
 {"en": "My parents wanted me to have a good salary.", "fr": "Mes parents voulaient que j'aie un bon salaire."},
 {"en": "I earned a good living, but I was bored.", "fr": "Je gagnais bien ma vie, mais je m'ennuyais.", "build": ["mais je m'ennuyais", "je gagnais bien ma vie", "Je gagnais bien ma vie, mais je m'ennuyais."]},
 {"en": "Is this my life?", "fr": "C'est ça, ma vie ?"},
 {"en": "And the trigger?", "fr": "Et le déclic ?"},
 {"en": "She was struggling at school.", "fr": "Elle avait des difficultés à l'école."},
 {"en": "I helped her with her homework.", "fr": "Je l'ai aidée à faire ses devoirs."},
 {"en": "I felt something I had never felt.", "fr": "J'ai ressenti quelque chose que je n'avais jamais ressenti.", "build": ["que je n'avais jamais ressenti", "j'ai ressenti quelque chose", "J'ai ressenti quelque chose que je n'avais jamais ressenti."]},
 {"en": "Did you resign?", "fr": "Vous avez démissionné ?"},
 {"en": "Not right away.", "fr": "Pas tout de suite."},
 {"en": "I took the exam in secret.", "fr": "J'ai passé le concours en cachette."},
 {"en": "When I found out I had passed…", "fr": "Quand j'ai appris que je l'avais réussi…"},
 {"en": "They were shocked at first.", "fr": "Ils étaient choqués au début."},
 {"en": "I'm never bored anymore.", "fr": "Je ne m'ennuie plus jamais."}
],
"speak": {"prompt": "Parle d'un tournant dans ta vie (déménagement, changement d'études ou de travail). Parle 60 secondes : avant (imparfait), le déclic (PC + PQP), maintenant (présent).", "en": "Talk for 60 seconds about a turning point: before, the trigger, now.", "model": "Avant, j'habitais à Chennai et je travaillais dans une entreprise d'informatique. Je gagnais bien ma vie, mais je voyageais très peu. Le déclic, c'est un voyage en France en 2022. Un ami m'avait invité à son mariage à Lyon, et j'ai adoré la ville. Quand je suis rentré, j'ai commencé à apprendre le français. Un an plus tard, j'ai trouvé un poste à Lyon et j'ai déménagé. Maintenant, je parle français tous les jours, et je ne regrette rien."},
"vocab": [
 {"fr": "un tournant", "en": "a turning point"},
 {"fr": "le déclic", "en": "the trigger / click"},
 {"fr": "déménager", "en": "to move house"},
 {"fr": "quitter", "en": "to leave"},
 {"fr": "démissionner", "en": "to resign"},
 {"fr": "se reconvertir", "en": "to change career"},
 {"fr": "passer un examen", "en": "to take an exam"},
 {"fr": "réussir un examen", "en": "to pass an exam"},
 {"fr": "rater un examen", "en": "to fail an exam"},
 {"fr": "un concours", "en": "a competitive exam"},
 {"fr": "gagner sa vie", "en": "to earn a living"},
 {"fr": "s'ennuyer", "en": "to be bored"},
 {"fr": "ressentir", "en": "to feel (emotion)"},
 {"fr": "en cachette", "en": "in secret"},
 {"fr": "une école de commerce", "en": "a business school"},
 {"fr": "un professeur des écoles", "en": "a primary-school teacher"},
 {"fr": "les devoirs", "en": "homework"},
 {"fr": "une note", "en": "a mark / grade"},
 {"fr": "choqué / choquée", "en": "shocked"},
 {"fr": "regretter", "en": "to regret"}
],
"practice": [
 {"q": "Je gagnais bien ma ___. (living)", "answer": "vie"},
 {"q": "Je m'___ au travail. (s'ennuyer, imparfait)", "answer": "ennuyais"},
 {"q": "Elle ___ eu une bonne note. (avoir, PQP)", "answer": "avait"},
 {"q": "J'ai ___ le concours. (took, not passed)", "answer": "passé"},
 {"q": "J'ai ___ l'examen ! (passed)", "answer": "réussi"},
 {"q": "Il a ___ son travail en mars. (resigned from: quitter)", "answer": "quitté"},
 {"q": "Je n'avais ___ ressenti ça. (never)", "answer": "jamais"},
 {"q": "Je ne m'ennuie ___ jamais. (anymore)", "answer": "plus"},
 {"q": "J'ai passé le concours en ___. (in secret)", "answer": "cachette"},
 {"q": "Nous avons ___ à Lyon l'an dernier. (moved house)", "answer": "déménagé"}
]
});
