FTB.b1.register({
"id": "b31d5", "week": 31, "day": 5, "title": "Micro-trottoir",
"goal": "Understand short street interviews (micro-trottoir): different ages, speeds and slang, with hesitations (euh, bah, en fait, genre, du coup).",
"voices": {"A": "fr-FR-HenriNeural", "B": "fr-FR-YvetteNeural"},
"dialogue": {"scene": "A radio journalist (A) asks people in the street: « Qu'est-ce que vous faites pour vous détendre ? ». Voice B plays three different passers-by. (Fictional interviews.)", "lines": [
 {"who": "A", "fr": "Bonjour, une petite question pour la radio : qu'est-ce que vous faites pour vous détendre ?", "en": "Hello, a quick question for the radio: what do you do to relax?"},
 {"who": "B", "fr": "Euh… bah, moi, en fait, je fais du skate avec mes potes. Genre tous les soirs, au parc. Ça me vide la tête, quoi.", "en": "Er… well, me, actually, I skate with my mates. Like every evening, at the park. It clears my head, you know."},
 {"who": "A", "fr": "Et vous, madame ?", "en": "And you, madam?"},
 {"who": "B", "fr": "Oh, moi, je jardine. J'ai un petit potager derrière la maison. Les tomates, les haricots… Et puis je lis beaucoup. À mon âge, on a le temps !", "en": "Oh, I garden. I have a small vegetable patch behind the house. Tomatoes, beans… And I read a lot. At my age, you have time!"},
 {"who": "A", "fr": "Monsieur, vous avez une minute ?", "en": "Sir, have you got a minute?"},
 {"who": "B", "fr": "Une minute, pas plus, hein, je suis à la bourre. Moi, pour me détendre… honnêtement, je me détends pas. Entre le boulot et les gamins, c'est chaud. Du coup, le soir, je regarde une série, et je m'endors devant.", "en": "A minute, no more, I'm running late. To relax… honestly, I don't relax. Between work and the kids, it's tough. So in the evening, I watch a series and fall asleep in front of it."},
 {"who": "A", "fr": "Merci à tous. Et vous, chers auditeurs, vous faites quoi pour souffler ? Écrivez-nous.", "en": "Thanks to everyone. And you, dear listeners, what do you do to unwind? Write to us."}
]},
"gist": [
 {"q": "What does the young person do to relax?", "options": ["Video games", "Skateboarding with friends", "Running"], "answer": 1},
 {"q": "What does the older woman do?", "options": ["Gardening and reading", "Swimming", "Knitting"], "answer": 0},
 {"q": "Why doesn't the man relax?", "options": ["He's ill", "Work and kids keep him busy", "He doesn't want to"], "answer": 1}
],
"decode": [
 {"who": "B", "fr": "Euh… bah, moi, en fait, je fais du skate avec mes potes. Genre tous les soirs…", "note": "Hesitation stack: euh, bah, moi, en fait. genre = like (youth filler). Ignore fillers, catch the verb: je fais du skate."},
 {"who": "B", "fr": "Ça me vide la tête, quoi.", "note": "quoi at the end = you know / that's it (filler, not a question)."},
 {"who": "B", "fr": "… je suis à la bourre.", "note": "être à la bourre = to be running late (familiar)."},
 {"who": "B", "fr": "Entre le boulot et les gamins, c'est chaud. Du coup…", "note": "les gamins = kids (familiar). c'est chaud = it's tough. du coup = so (very frequent)."}
],
"grammar": "<p><b>Fillers & discourse markers</b> — learn to filter them out:</p><table class='conj'><tr><td>euh, bah, ben</td><td>hesitation</td></tr><tr><td>en fait</td><td>actually / in fact (very frequent, often empty)</td></tr><tr><td>genre</td><td>like (youth)</td></tr><tr><td>du coup</td><td>so / as a result</td></tr><tr><td>quoi (at the end)</td><td>you know</td></tr><tr><td>hein</td><td>right? / eh</td></tr><tr><td>enfin</td><td>well / I mean (self-correction)</td></tr><tr><td>tu vois / vous voyez</td><td>you see</td></tr></table><p><b>Listening strategy</b>: in a micro-trottoir, each person gives ONE main answer. Ignore the fillers and catch the <b>first verb after « moi »</b>: <i>moi, je jardine / moi, je fais du skate</i>.</p><p><b>Week 31 recap</b>: spoken syntax, familiar vocab, verlan, register switching, fillers.</p>",
"core": [
 {"en": "A quick question for the radio.", "fr": "Une petite question pour la radio."},
 {"en": "What do you do to relax?", "fr": "Qu'est-ce que vous faites pour vous détendre ?"},
 {"en": "Well, actually, I skate with my mates.", "fr": "Bah, en fait, je fais du skate avec mes potes."},
 {"en": "It clears my head.", "fr": "Ça me vide la tête."},
 {"en": "I garden.", "fr": "Je jardine."},
 {"en": "I have a small vegetable patch behind the house.", "fr": "J'ai un petit potager derrière la maison.", "build": ["derrière la maison", "j'ai un petit potager", "J'ai un petit potager derrière la maison."]},
 {"en": "At my age, you have time!", "fr": "À mon âge, on a le temps !"},
 {"en": "Have you got a minute?", "fr": "Vous avez une minute ?"},
 {"en": "I'm running late.", "fr": "Je suis à la bourre."},
 {"en": "Honestly, I don't relax.", "fr": "Honnêtement, je ne me détends pas."},
 {"en": "Between work and the kids, it's tough.", "fr": "Entre le boulot et les gamins, c'est chaud.", "build": ["c'est chaud", "entre le boulot et les gamins", "Entre le boulot et les gamins, c'est chaud."]},
 {"en": "So in the evening, I watch a series.", "fr": "Du coup, le soir, je regarde une série."},
 {"en": "I fall asleep in front of it.", "fr": "Je m'endors devant."},
 {"en": "Thanks to everyone.", "fr": "Merci à tous."},
 {"en": "What do you do to unwind?", "fr": "Vous faites quoi pour souffler ?"}
],
"speak": {"prompt": "Réponds à trois questions de micro-trottoir comme un(e) Français(e) dans la rue, avec des hésitations naturelles (euh, en fait, du coup, quoi) : 1) Qu'est-ce que vous faites pour vous détendre ? 2) Vous allez où en vacances cette année ? 3) Le meilleur conseil qu'on vous ait donné ?", "en": "Answer three street-interview questions naturally, with fillers.", "model": "Euh… pour me détendre ? Bah, en fait, je cours. Genre trois fois par semaine, le long de la rivière. Ça me vide la tête, quoi. — Les vacances ? Honnêtement, cette année, c'est compliqué, j'ai pas trop de thune. Du coup, je vais chez mes parents, à la campagne. — Le meilleur conseil ? Hmm… ma grand-mère m'a dit : « Ne pars jamais fâché avec quelqu'un. » Et elle avait raison, hein."},
"vocab": [
 {"fr": "un micro-trottoir", "en": "a vox pop / street interview"},
 {"fr": "se détendre", "en": "to relax"},
 {"fr": "souffler", "en": "to unwind (lit. breathe)"},
 {"fr": "en fait", "en": "actually"},
 {"fr": "genre", "en": "like (filler)"},
 {"fr": "du coup", "en": "so / as a result"},
 {"fr": "quoi (fin de phrase)", "en": "you know"},
 {"fr": "hein", "en": "eh / right?"},
 {"fr": "faire du skate", "en": "to skateboard"},
 {"fr": "vider la tête", "en": "to clear one's head"},
 {"fr": "jardiner", "en": "to garden"},
 {"fr": "un potager", "en": "a vegetable patch"},
 {"fr": "les haricots", "en": "beans"},
 {"fr": "être à la bourre", "en": "to be running late"},
 {"fr": "les gamins", "en": "the kids (informal)"},
 {"fr": "C'est chaud.", "en": "It's tough."},
 {"fr": "s'endormir", "en": "to fall asleep"},
 {"fr": "un auditeur / une auditrice", "en": "a listener"},
 {"fr": "un passant / une passante", "en": "a passer-by"},
 {"fr": "fâché / fâchée", "en": "on bad terms / angry"}
],
"practice": [
 {"q": "Qu'est-ce que vous faites pour vous ___ ? (relax)", "answer": "détendre"},
 {"q": "Ça me ___ la tête. (clears)", "answer": "vide"},
 {"q": "J'ai un petit ___ derrière la maison. (vegetable patch)", "answer": "potager"},
 {"q": "Je suis à la ___. (running late)", "answer": "bourre"},
 {"q": "Entre le boulot et les ___, c'est chaud. (kids)", "answer": "gamins"},
 {"q": "Du ___, le soir, je regarde une série. (so)", "answer": "coup"},
 {"q": "Je m'___ devant la télé. (fall asleep)", "answer": "endors"},
 {"q": "Vous faites quoi pour ___ ? (unwind)", "answer": "souffler"},
 {"q": "Chers ___, écrivez-nous ! (listeners)", "answer": "auditeurs"},
 {"q": "Bah, en ___, je fais du skate. (actually)", "answer": "fait"}
]
});
