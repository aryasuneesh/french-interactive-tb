FTB.b1.register({
"id": "b37d5", "week": 37, "day": 5, "title": "Correction",
"goal": "Compare Mock #1 and Mock #2, find what improved and what still fails, and fix the errors typical of spoken B1: missing liaison/elision, wrong auxiliary, gender, and false friends.",
"voices": {"A": "fr-FR-YvetteNeural", "B": "fr-FR-YvesNeural"},
"dialogue": {"scene": "Tutor Nathalie (A) and learner Rohan (B) listen back to his Mock #2 oral recording.", "lines": [
 {"who": "A", "fr": "Alors, Rohan, on compare avec le premier oral. Tu parles beaucoup plus longtemps dans la première partie : bravo. Tu donnes des raisons et des exemples.", "en": "So, Rohan, let's compare with the first oral. You speak much longer in part one: well done. You give reasons and examples."},
 {"who": "B", "fr": "Merci. Mais j'ai l'impression d'avoir fait beaucoup de fautes dans l'interaction.", "en": "Thanks. But I feel I made a lot of mistakes in the interaction."},
 {"who": "A", "fr": "Quelques-unes, oui. Tu as dit « je suis rentré la voiture dans le garage ». Avec un complément d'objet, rentrer prend avoir : « j'ai rentré la voiture ».", "en": "A few, yes. You said « je suis rentré la voiture dans le garage ». With a direct object, rentrer takes avoir: « j'ai rentré la voiture »."},
 {"who": "B", "fr": "Ah oui, comme « j'ai sorti la poubelle ».", "en": "Ah yes, like « j'ai sorti la poubelle »."},
 {"who": "A", "fr": "Exactement. Ensuite, attention au genre : tu as dit « un problème » correctement, mais « le voiture ». C'est « la voiture ». Et tu as dit « je suis excité de vous rencontrer » : ça peut être mal compris. Dis plutôt « je suis ravi » ou « j'ai hâte ».", "en": "Exactly. Next, watch the gender: you said « un problème » correctly, but « le voiture ». It's « la voiture ». And you said « je suis excité de vous rencontrer »: that can be misunderstood. Say « je suis ravi » or « j'ai hâte » instead."},
 {"who": "B", "fr": "Oups ! Et la prononciation ?", "en": "Oops! And the pronunciation?"},
 {"who": "A", "fr": "Beaucoup mieux. Fais juste les liaisons obligatoires : « les_enfants », « vous_avez », « ils_ont ». Sinon, « ils sont » et « ils ont » se confondent. Résultat : la note passe d'environ quinze à dix-neuf sur vingt-cinq.", "en": "Much better. Just make the compulsory liaisons: « les_enfants », « vous_avez », « ils_ont ». Otherwise « ils sont » and « ils ont » get confused. Result: the mark goes from about 15 to 19 out of 25."},
 {"who": "B", "fr": "Super ! Il reste une semaine avant le dernier mock. Je vais m'entraîner sur les liaisons tous les jours.", "en": "Great! There's one week left before the last mock. I'll practise liaisons every day."}
]},
"gist": [
 {"q": "What improved since Mock #1?", "options": ["Spelling", "Longer answers in part 1", "Vocabulary only"], "answer": 1},
 {"q": "Why avoid « je suis excité de vous rencontrer »?", "options": ["It's too formal", "It can be misunderstood", "It's grammatically wrong"], "answer": 1},
 {"q": "Rohan's mark went from about…", "options": ["10 to 15", "15 to 19", "19 to 23"], "answer": 1}
],
"decode": [
 {"who": "A", "fr": "Avec un complément d'objet, rentrer prend avoir : « j'ai rentré la voiture ».", "note": "Same for sortir, monter, descendre, passer: je suis sorti ↔ j'ai sorti la poubelle."},
 {"who": "A", "fr": "Dis plutôt « je suis ravi » ou « j'ai hâte ».", "note": "False friend: excité can have a sexual sense. Enthusiasm: ravi, enthousiaste, j'ai hâte de…"},
 {"who": "A", "fr": "Sinon, « ils sont » et « ils ont » se confondent.", "note": "ils_ont [ilzɔ̃] vs ils sont [ilsɔ̃]: the liaison IS the difference."},
 {"who": "A", "fr": "… la note passe d'environ quinze à dix-neuf sur vingt-cinq.", "note": "passer de… à… = go from… to…"}
],
"grammar": "<p><b>Spoken B1 error list</b>:</p><table class='conj'><tr><td>❌ je suis rentré la voiture</td><td>✔ j'<b>ai</b> rentré la voiture (+ object = avoir)</td></tr><tr><td>❌ le voiture, le maison</td><td>✔ <b>la</b> voiture, <b>la</b> maison (learn nouns with their article)</td></tr><tr><td>❌ je suis excité de…</td><td>✔ je suis ravi(e) de… / j'ai hâte de…</td></tr><tr><td>❌ ils [s]ont (for ils ont)</td><td>✔ ils_[z]ont · les_[z]enfants · vous_[z]avez</td></tr><tr><td>❌ je suis d'accord avec ça (in every answer)</td><td>✔ vary: je partage cet avis · tout à fait · c'est vrai</td></tr><tr><td>❌ c'est très bon idée</td><td>✔ c'est une très <b>bonne</b> idée</td></tr><tr><td>❌ je suis 29 ans</td><td>✔ j'<b>ai</b> 29 ans</td></tr></table>",
"core": [
 {"en": "Let's compare with the first oral.", "fr": "On compare avec le premier oral."},
 {"en": "You speak much longer in part one.", "fr": "Tu parles beaucoup plus longtemps dans la première partie."},
 {"en": "I feel I made a lot of mistakes.", "fr": "J'ai l'impression d'avoir fait beaucoup de fautes."},
 {"en": "I put the car in the garage.", "fr": "J'ai rentré la voiture dans le garage."},
 {"en": "I took out the bin.", "fr": "J'ai sorti la poubelle."},
 {"en": "Watch the gender.", "fr": "Attention au genre."},
 {"en": "I'm delighted to meet you.", "fr": "Je suis ravi de vous rencontrer."},
 {"en": "I'm looking forward to it.", "fr": "J'ai hâte."},
 {"en": "Just make the compulsory liaisons.", "fr": "Fais juste les liaisons obligatoires."},
 {"en": "Otherwise « ils sont » and « ils ont » get confused.", "fr": "Sinon, « ils sont » et « ils ont » se confondent."},
 {"en": "The mark goes from 15 to 19.", "fr": "La note passe de quinze à dix-neuf."},
 {"en": "There's one week left.", "fr": "Il reste une semaine."},
 {"en": "I'll practise every day.", "fr": "Je vais m'entraîner tous les jours."},
 {"en": "It's a very good idea.", "fr": "C'est une très bonne idée."},
 {"en": "I'm twenty-nine.", "fr": "J'ai vingt-neuf ans."}
],
"speak": {"prompt": "Lis ces paires à voix haute en exagérant la différence : ils sont / ils_ont · elles sont / elles_ont · nous savons / nous_avons. Puis corrige à l'oral : « Je suis sorti le chien », « le maison est grand », « je suis 30 ans », « je suis excité pour le voyage », « c'est très bon idée ».", "en": "Read liaison pairs, then correct five spoken mistakes aloud.", "model": "Ils sont, ils_ont. Elles sont, elles_ont. Nous savons, nous_avons. Corrections : j'ai sorti le chien. La maison est grande. J'ai trente ans. J'ai hâte de partir en voyage, ou : je suis très content de ce voyage. C'est une très bonne idée."},
"vocab": [
 {"fr": "comparer", "en": "to compare"},
 {"fr": "une faute", "en": "a mistake"},
 {"fr": "avoir l'impression de", "en": "to feel that"},
 {"fr": "rentrer (qqch)", "en": "to bring / put (sth) in"},
 {"fr": "sortir la poubelle", "en": "to take out the bin"},
 {"fr": "un complément d'objet", "en": "a direct object"},
 {"fr": "le genre", "en": "gender"},
 {"fr": "ravi / ravie", "en": "delighted"},
 {"fr": "avoir hâte de", "en": "to look forward to"},
 {"fr": "un faux ami", "en": "a false friend"},
 {"fr": "mal compris", "en": "misunderstood"},
 {"fr": "une liaison obligatoire", "en": "a compulsory liaison"},
 {"fr": "se confondre", "en": "to be confused / merge"},
 {"fr": "passer de… à…", "en": "to go from… to…"},
 {"fr": "il reste", "en": "there is … left"},
 {"fr": "s'entraîner", "en": "to practise / train"},
 {"fr": "enthousiaste", "en": "enthusiastic"},
 {"fr": "exagérer", "en": "to exaggerate"},
 {"fr": "progresser", "en": "to make progress"},
 {"fr": "un enregistrement", "en": "a recording"}
],
"practice": [
 {"q": "Fix it: je suis rentré la voiture → j'___ rentré la voiture", "answer": "ai"},
 {"q": "Fix it: je suis sorti le chien → j'ai ___ le chien", "answer": "sorti"},
 {"q": "Fix it: le voiture → ___ voiture", "answer": "la"},
 {"q": "Fix it: je suis excité de vous rencontrer → je suis ___ de vous rencontrer", "answer": ["ravi", "ravie"]},
 {"q": "Fix it: je suis 30 ans → j'___ 30 ans", "answer": "ai"},
 {"q": "Fix it: c'est très bon idée → c'est une très ___ idée", "answer": "bonne"},
 {"q": "Fix it: le maison est grand → la maison est ___", "answer": "grande"},
 {"q": "J'ai ___ de partir en voyage. (looking forward)", "answer": "hâte"},
 {"q": "La note passe ___ quinze à dix-neuf.", "answer": "de"},
 {"q": "Il ___ une semaine. (is left)", "answer": "reste"}
]
});
