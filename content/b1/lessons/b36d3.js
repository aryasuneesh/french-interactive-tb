FTB.b1.register({
"id": "b36d3", "week": 36, "day": 3, "title": "Mock #1 (écrits)",
"goal": "Timed written mock: one listening document (two hearings, no text), then a 45-minute essay of at least 160 words. Use the model only AFTER writing your own.",
"voices": {"A": "fr-FR-HenriNeural", "B": "fr-FR-DeniseNeural"},
"dialogue": {"scene": "Mock #1 (fictional). Listening document: a radio report on a « repair café ». Then the writing task. Hide the transcript for the first two hearings.", "lines": [
 {"who": "A", "fr": "Ce samedi, comme chaque premier samedi du mois, la salle des fêtes de Villeneuve s'est transformée en atelier de réparation. Grille-pain, vélos, vêtements déchirés : les habitants apportent leurs objets cassés, et des bénévoles les aident à les réparer gratuitement.", "en": "This Saturday, like every first Saturday of the month, the Villeneuve village hall turned into a repair workshop. Toasters, bikes, torn clothes: residents bring their broken objects, and volunteers help them repair them for free."},
 {"who": "B", "fr": "Je suis électricienne à la retraite. Ici, je ne répare pas à la place des gens : je leur montre comment faire. Comme ça, la prochaine fois, ils se débrouilleront seuls. Aujourd'hui, on a sauvé une quinzaine d'appareils.", "en": "I'm a retired electrician. Here, I don't repair things for people: I show them how to do it. That way, next time, they'll manage alone. Today, we saved about fifteen appliances."},
 {"who": "A", "fr": "Selon les organisateurs, environ deux objets sur trois repartent en état de marche. Les autres ne sont pas réparables, souvent parce que les pièces de rechange n'existent plus ou coûtent trop cher.", "en": "According to the organisers, about two objects out of three leave in working order. The others can't be repaired, often because spare parts no longer exist or cost too much."},
 {"who": "B", "fr": "Ce qui me plaît, c'est l'ambiance. On boit un café, on discute, des gens de tous les âges se rencontrent. Le mois dernier, un ado de quinze ans a appris à un monsieur de quatre-vingts ans à réparer sa tablette !", "en": "What I like is the atmosphere. We have a coffee, we chat, people of all ages meet. Last month, a fifteen-year-old taught an eighty-year-old man to repair his tablet!"},
 {"who": "A", "fr": "Sujet d'expression écrite. Le journal de votre ville lance un débat : « Aujourd'hui, on jette trop facilement. Faut-il apprendre la réparation à l'école ? » Vous écrivez un article pour donner votre opinion, avec des arguments et des exemples précis. Cent soixante mots minimum.", "en": "Writing task. Your town's newspaper launches a debate: 'Today, we throw things away too easily. Should repair be taught at school?' You write an article giving your opinion, with arguments and precise examples. 160 words minimum."}
]},
"gist": [
 {"q": "How often does the repair café take place?", "options": ["Every Saturday", "First Saturday of the month", "Once a year"], "answer": 1},
 {"q": "What does the retired electrician do?", "options": ["Repairs objects for people", "Shows people how to repair", "Sells spare parts"], "answer": 1},
 {"q": "Why can't some objects be repaired?", "options": ["Too old to open", "Spare parts missing or too expensive", "No volunteers"], "answer": 1}
],
"decode": [
 {"who": "B", "fr": "Ici, je ne répare pas à la place des gens : je leur montre comment faire.", "note": "à la place de = instead of (someone). A typical « why » question: autonomy."},
 {"who": "A", "fr": "… environ deux objets sur trois repartent en état de marche.", "note": "deux sur trois = 2/3 ≈ 66 %. The exam may write the figure in another form."},
 {"who": "A", "fr": "… souvent parce que les pièces de rechange n'existent plus ou coûtent trop cher.", "note": "Two reasons joined by ou: give both for full marks."},
 {"who": "B", "fr": "Ce qui me plaît, c'est l'ambiance.", "note": "Opinion question: « Qu'est-ce que la bénévole apprécie ? » → l'ambiance / les rencontres."}
],
"grammar": "<p><b>Writing paper: timing (45 min)</b>: 5 min plan · 30 min writing · 10 min checking.</p><p><b>Article plan</b>:</p><table class='conj'><tr><td>title</td><td>short, catchy: « Réparer, ça s'apprend ! »</td></tr><tr><td>intro</td><td>situation + question + your position</td></tr><tr><td>argument 1</td><td>+ concrete example (repair café, personal story)</td></tr><tr><td>argument 2</td><td>+ example or figure</td></tr><tr><td>concession</td><td>certes / il est vrai que… mais…</td></tr><tr><td>conclusion</td><td>sum-up + proposal / question to readers</td></tr></table><p><b>Checklist</b>: ≥ 160 words · agreements · one subjunctive (il faut que, bien que) · one conditional · varied connectors · no SMS spelling.</p>",
"core": [
 {"en": "Like every first Saturday of the month.", "fr": "Comme chaque premier samedi du mois."},
 {"en": "Residents bring their broken objects.", "fr": "Les habitants apportent leurs objets cassés."},
 {"en": "Volunteers help them repair them for free.", "fr": "Des bénévoles les aident à les réparer gratuitement."},
 {"en": "I don't repair things for people.", "fr": "Je ne répare pas à la place des gens."},
 {"en": "I show them how to do it.", "fr": "Je leur montre comment faire."},
 {"en": "Next time, they'll manage alone.", "fr": "La prochaine fois, ils se débrouilleront seuls."},
 {"en": "We saved about fifteen appliances.", "fr": "On a sauvé une quinzaine d'appareils."},
 {"en": "Two objects out of three leave in working order.", "fr": "Deux objets sur trois repartent en état de marche.", "build": ["en état de marche", "deux objets sur trois repartent", "Deux objets sur trois repartent en état de marche."]},
 {"en": "Spare parts no longer exist.", "fr": "Les pièces de rechange n'existent plus."},
 {"en": "What I like is the atmosphere.", "fr": "Ce qui me plaît, c'est l'ambiance."},
 {"en": "People of all ages meet.", "fr": "Des gens de tous les âges se rencontrent."},
 {"en": "We throw things away too easily.", "fr": "On jette trop facilement."},
 {"en": "Should repair be taught at school?", "fr": "Faut-il apprendre la réparation à l'école ?"},
 {"en": "Repair can be learned!", "fr": "Réparer, ça s'apprend !"},
 {"en": "It is true that… but…", "fr": "Il est vrai que… mais…"}
],
"speak": {"prompt": "Écris ton article (45 min chrono, 160–200 mots) sur papier ou dans tes notes. Puis lis-le à voix haute et compare avec le modèle : as-tu un titre, une intro avec ta position, deux arguments avec exemples, une concession, une conclusion ?", "en": "Write your 160–200-word article in 45 minutes, read it aloud, then compare with the model.", "model": "Réparer, ça s'apprend ! Aujourd'hui, quand un grille-pain tombe en panne, on en achète un neuf. Faut-il apprendre la réparation à l'école ? À mon avis, oui. D'abord, ce serait bon pour la planète : chaque objet réparé, c'est un déchet en moins. Dans ma ville, le repair café sauve une quinzaine d'appareils chaque mois. Imaginez si tous les élèves savaient en faire autant ! Ensuite, réparer développe la confiance en soi. Quand j'ai réparé mon vélo seul pour la première fois, j'étais très fier. Il est vrai que les programmes sont déjà chargés et que les écoles manquent de moyens. Mais il suffirait d'une heure par mois, avec l'aide de bénévoles retraités, par exemple. En conclusion, il faut que l'école prépare les enfants à la vie réelle, et savoir réparer en fait partie. Et vous, quel objet avez-vous réparé récemment ?"},
"vocab": [
 {"fr": "un repair café", "en": "a repair café"},
 {"fr": "la salle des fêtes", "en": "the village / town hall (events)"},
 {"fr": "un atelier", "en": "a workshop"},
 {"fr": "un grille-pain", "en": "a toaster"},
 {"fr": "déchiré / déchirée", "en": "torn"},
 {"fr": "cassé / cassée", "en": "broken"},
 {"fr": "un(e) bénévole", "en": "a volunteer"},
 {"fr": "gratuitement", "en": "for free"},
 {"fr": "à la retraite", "en": "retired"},
 {"fr": "à la place de", "en": "instead of (sb)"},
 {"fr": "un appareil", "en": "an appliance / device"},
 {"fr": "une quinzaine", "en": "about fifteen"},
 {"fr": "en état de marche", "en": "in working order"},
 {"fr": "réparable", "en": "repairable"},
 {"fr": "une pièce de rechange", "en": "a spare part"},
 {"fr": "un ado", "en": "a teen"},
 {"fr": "jeter", "en": "to throw away"},
 {"fr": "un déchet", "en": "a piece of waste"},
 {"fr": "la confiance en soi", "en": "self-confidence"},
 {"fr": "les moyens", "en": "means / resources"}
],
"practice": [
 {"q": "Doc detail: the café takes place every first ___ of the month", "answer": ["samedi", "Saturday"]},
 {"q": "Doc detail: objects saved today ≈ ___", "answer": ["15", "quinze", "une quinzaine"]},
 {"q": "Doc detail: success rate = deux sur ___", "answer": ["trois", "3"]},
 {"q": "Doc detail: the teenager was ___ years old", "answer": ["15", "quinze"]},
 {"q": "Je ne répare pas à la ___ des gens. (instead of)", "answer": "place"},
 {"q": "La prochaine fois, ils se ___ seuls. (se débrouiller, futur)", "answer": "débrouilleront"},
 {"q": "Les pièces de ___ n'existent plus. (spare)", "answer": "rechange"},
 {"q": "Ce ___ me plaît, c'est l'ambiance.", "answer": "qui"},
 {"q": "Il faut que l'école ___ les enfants à la vie réelle. (préparer)", "answer": "prépare"},
 {"q": "Il ___ d'une heure par mois. (suffire, cond.)", "answer": "suffirait"}
]
});
