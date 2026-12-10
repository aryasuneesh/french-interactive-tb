FTB.b1.register({
"id": "b36d5", "week": 36, "day": 5, "title": "Correction",
"goal": "Self-mark Mock #1 with the official criteria idea (task done, coherence, vocabulary range, grammar control) and fix the typical errors found in B1 essays.",
"voices": {"A": "fr-FR-DeniseNeural", "B": "fr-FR-RemyMultilingualNeural"},
"dialogue": {"scene": "Tutor Hélène (A) gives feedback on Arjun's (B) mock essay about repair at school.", "lines": [
 {"who": "A", "fr": "Bon, Arjun, ton article. Bonne nouvelle : tu as fait ce qu'on te demandait. Il y a un titre, ton opinion est claire, et tu as deux arguments avec des exemples.", "en": "Right, Arjun, your article. Good news: you did what was asked. There's a title, your opinion is clear, and you have two arguments with examples."},
 {"who": "B", "fr": "Et la longueur ? J'avais peur d'être trop court.", "en": "And the length? I was afraid of being too short."},
 {"who": "A", "fr": "Cent soixante-quinze mots, c'est bien. En dessous de cent soixante, tu perds des points. Maintenant, la cohérence : tu as utilisé « mais » quatre fois. Varie : en revanche, pourtant, cependant.", "en": "175 words, that's fine. Below 160, you lose points. Now, coherence: you used « mais » four times. Vary: en revanche, pourtant, cependant."},
 {"who": "B", "fr": "D'accord. Et la grammaire ?", "en": "OK. And the grammar?"},
 {"who": "A", "fr": "Trois erreurs qui reviennent. Tu as écrit « il faut que l'école prépare » : parfait. Mais aussi « bien que c'est difficile » : après bien que, subjonctif, donc « bien que ce soit difficile ».", "en": "Three recurring errors. You wrote « il faut que l'école prépare »: perfect. But also « bien que c'est difficile »: after bien que, subjunctive, so « bien que ce soit difficile »."},
 {"who": "A", "fr": "Ensuite, « les élèves sont intéressé » : accord ! Intéressés, avec un s. Et enfin, « si l'école proposerait des cours » : jamais de conditionnel après si. On dit « si l'école proposait des cours, les élèves apprendraient ».", "en": "Next, « les élèves sont intéressé »: agreement! Intéressés, with an s. And finally, « si l'école proposerait des cours »: never the conditional after si. We say « si l'école proposait des cours, les élèves apprendraient »."},
 {"who": "B", "fr": "Ah, encore le si ! Et le vocabulaire, ça va ?", "en": "Ah, the si again! And the vocabulary, is it OK?"},
 {"who": "A", "fr": "Plutôt riche : « pièces de rechange », « gaspillage », « confiance en soi ». Évite juste de répéter « chose » : dis « objet », « appareil », « outil ». Au final, je te mettrais environ dix-huit sur vingt-cinq. Avec ces corrections, tu peux viser vingt.", "en": "Fairly rich: « pièces de rechange », « gaspillage », « confiance en soi ». Just avoid repeating « chose »: say « objet », « appareil », « outil ». Overall, I'd give you about 18 out of 25. With these corrections, you can aim for 20."}
]},
"gist": [
 {"q": "How long was Arjun's essay?", "options": ["150 words", "175 words", "250 words"], "answer": 1},
 {"q": "What connector did he overuse?", "options": ["donc", "mais", "parce que"], "answer": 1},
 {"q": "What mark does the tutor give?", "options": ["About 12/25", "About 18/25", "About 23/25"], "answer": 1}
],
"decode": [
 {"who": "A", "fr": "En dessous de cent soixante, tu perds des points.", "note": "DELF B1 essays must be at least 160 words."},
 {"who": "A", "fr": "Après bien que, subjonctif, donc « bien que ce soit difficile ».", "note": "Concession: bien que + subj.; même si + ind."},
 {"who": "A", "fr": "… jamais de conditionnel après si.", "note": "si + imparfait → conditionnel. The #1 B1 error."},
 {"who": "A", "fr": "Au final, je te mettrais environ dix-huit sur vingt-cinq.", "note": "mettre une note = to give a mark. Each DELF paper is out of 25."}
],
"grammar": "<p><b>Self-marking grid for your essays</b> (simplified):</p><table class='conj'><tr><td>task</td><td>right genre (article / letter / forum post) · ≥ 160 words · clear opinion</td></tr><tr><td>coherence</td><td>paragraphs · varied connectors · logical order</td></tr><tr><td>vocabulary</td><td>precise words (objet, appareil, outil, not « chose ») · few repetitions</td></tr><tr><td>grammar</td><td>agreements · moods (subj. after il faut que, bien que, pour que) · si + imparfait · tenses</td></tr><tr><td>spelling</td><td>accents · no SMS</td></tr></table><p><b>Error log</b>: write each mistake you make in a list with its correction. Re-read the list before every mock.</p>",
"core": [
 {"en": "You did what was asked.", "fr": "Tu as fait ce qu'on te demandait."},
 {"en": "Your opinion is clear.", "fr": "Ton opinion est claire."},
 {"en": "I was afraid of being too short.", "fr": "J'avais peur d'être trop court."},
 {"en": "Below 160, you lose points.", "fr": "En dessous de cent soixante, tu perds des points."},
 {"en": "Vary your connectors.", "fr": "Varie tes connecteurs."},
 {"en": "Three recurring errors.", "fr": "Trois erreurs qui reviennent."},
 {"en": "Although it's difficult…", "fr": "Bien que ce soit difficile…"},
 {"en": "The pupils are interested.", "fr": "Les élèves sont intéressés."},
 {"en": "If the school offered classes, pupils would learn.", "fr": "Si l'école proposait des cours, les élèves apprendraient.", "build": ["les élèves apprendraient", "si l'école proposait des cours", "Si l'école proposait des cours, les élèves apprendraient."]},
 {"en": "Never the conditional after si.", "fr": "Jamais de conditionnel après si."},
 {"en": "The vocabulary is fairly rich.", "fr": "Le vocabulaire est plutôt riche."},
 {"en": "Avoid repeating « chose ».", "fr": "Évite de répéter « chose »."},
 {"en": "I'd give you about 18 out of 25.", "fr": "Je te mettrais environ dix-huit sur vingt-cinq."},
 {"en": "You can aim for 20.", "fr": "Tu peux viser vingt."},
 {"en": "With these corrections…", "fr": "Avec ces corrections…"}
],
"speak": {"prompt": "Relis ton propre article du Mock #1 et corrige-le à voix haute avec la grille : longueur, connecteurs répétés, trois erreurs de grammaire (dis la phrase fausse puis la bonne), un mot trop vague à remplacer. Donne-toi une note sur 25 et dis ce que tu vas améliorer.", "en": "Self-correct your Mock #1 essay aloud with the grid and give yourself a mark.", "model": "Mon article fait cent soixante-huit mots, donc c'est bon. J'ai répété « aussi » trois fois : je vais mettre « de plus » et « en outre ». Erreur un : j'ai écrit « pour que les enfants peuvent », il faut « pour que les enfants puissent ». Erreur deux : « les réparations sont gratuit », il faut « gratuites ». Erreur trois : « si on apprendrait », il faut « si on apprenait ». Et j'ai écrit « des choses cassées » : je vais dire « des objets cassés ». Je me mettrais seize sur vingt-cinq. La prochaine fois, je relirai les accords et les modes."},
"vocab": [
 {"fr": "une correction", "en": "a correction / marking"},
 {"fr": "une grille d'évaluation", "en": "a marking grid"},
 {"fr": "la longueur", "en": "the length"},
 {"fr": "en dessous de", "en": "below"},
 {"fr": "perdre des points", "en": "to lose points"},
 {"fr": "la cohérence", "en": "coherence"},
 {"fr": "un connecteur", "en": "a connector"},
 {"fr": "varier", "en": "to vary"},
 {"fr": "revenir (erreur)", "en": "to recur"},
 {"fr": "l'accord", "en": "agreement"},
 {"fr": "riche", "en": "rich"},
 {"fr": "vague", "en": "vague"},
 {"fr": "précis / précise", "en": "precise"},
 {"fr": "une note", "en": "a mark"},
 {"fr": "mettre une note", "en": "to give a mark"},
 {"fr": "viser", "en": "to aim for"},
 {"fr": "améliorer", "en": "to improve"},
 {"fr": "relire", "en": "to re-read"},
 {"fr": "un carnet d'erreurs", "en": "an error log"},
 {"fr": "au final", "en": "overall / in the end"}
],
"practice": [
 {"q": "Fix it: bien que c'est difficile → bien que ce ___ difficile", "answer": "soit"},
 {"q": "Fix it: les élèves sont intéressé → intéress___", "answer": "és"},
 {"q": "Fix it: si l'école proposerait → si l'école ___", "answer": "proposait"},
 {"q": "Si l'école proposait des cours, les élèves ___. (apprendre)", "answer": "apprendraient"},
 {"q": "Fix it: pour que les enfants peuvent → pour que les enfants ___", "answer": "puissent"},
 {"q": "Fix it: les réparations sont gratuit → ___", "answer": "gratuites"},
 {"q": "Replace the vague word: des choses cassées → des ___ cassés", "answer": ["objets", "appareils"]},
 {"q": "En ___ de cent soixante mots, tu perds des points. (below)", "answer": "dessous"},
 {"q": "Je te ___ dix-huit sur vingt-cinq. (mettre, cond.)", "answer": "mettrais"},
 {"q": "Tu peux ___ vingt. (aim for)", "answer": "viser"}
]
});
