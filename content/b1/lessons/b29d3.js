FTB.b1.register({
"id": "b29d3", "week": 29, "day": 3, "title": "Les réseaux sociaux",
"goal": "Add arguments with de plus, en outre, par ailleurs, d'une part … d'autre part, non seulement … mais aussi; social-media vocabulary.",
"voices": {"A": "fr-FR-DeniseNeural", "B": "fr-FR-HenriNeural"},
"dialogue": {"scene": "A radio chronicle (one speaker, about two minutes). Columnist Valérie (A) talks about teenagers and social media; host Denis (B) introduces her.", "lines": [
 {"who": "B", "fr": "Et maintenant, la chronique de Valérie. Aujourd'hui : nos ados et les réseaux sociaux. Valérie, bonjour.", "en": "And now, Valérie's column. Today: our teenagers and social media. Valérie, hello."},
 {"who": "A", "fr": "Bonjour Denis. Alors, les réseaux sociaux, ennemis ou alliés de nos enfants ? Commençons par les reproches qu'on leur fait. D'une part, ils prennent énormément de temps : un ado peut passer plusieurs heures par jour à faire défiler des vidéos.", "en": "Hello Denis. So, social media: enemies or allies of our children? Let's start with the criticisms. On the one hand, they take up a huge amount of time: a teenager can spend several hours a day scrolling through videos."},
 {"who": "A", "fr": "D'autre part, les algorithmes sont conçus pour nous garder connectés le plus longtemps possible. De plus, la comparaison permanente avec des vies « parfaites » peut faire baisser l'estime de soi. En outre, le harcèlement en ligne ne s'arrête pas à la sortie de l'école : il suit l'enfant jusque dans sa chambre.", "en": "On the other hand, algorithms are designed to keep us connected as long as possible. Moreover, constant comparison with 'perfect' lives can lower self-esteem. Furthermore, online bullying doesn't stop at the school gate: it follows the child right into their bedroom."},
 {"who": "A", "fr": "Mais attention aux caricatures. Les réseaux permettent non seulement de rester en contact avec ses amis, mais aussi de découvrir des passions : la musique, la cuisine, les langues. Par ailleurs, pour certains jeunes isolés, c'est un vrai lieu d'appartenance.", "en": "But beware of caricatures. Social networks allow you not only to stay in touch with friends, but also to discover passions: music, cooking, languages. Besides, for some isolated young people, it's a real place of belonging."},
 {"who": "A", "fr": "Alors, que faire ? Interdire ne sert pas à grand-chose. Mieux vaut accompagner : en parler, fixer des règles ensemble, et donner l'exemple. Parce que, soyons honnêtes, nous, les parents, nous sommes aussi sur nos téléphones à table.", "en": "So what to do? Banning isn't much use. It's better to guide: talk about it, set rules together, and lead by example. Because, let's be honest, we parents are on our phones at the table too."},
 {"who": "B", "fr": "Touché. Merci, Valérie.", "en": "Touché. Thank you, Valérie."}
]},
"gist": [
 {"q": "What's the columnist's overall view?", "options": ["Ban social media", "Guide rather than ban", "No problem at all"], "answer": 1},
 {"q": "Which negative is mentioned?", "options": ["Online bullying", "Data theft", "Eye damage"], "answer": 0},
 {"q": "Which positive is mentioned?", "options": ["Better grades", "Discovering passions", "Earning money"], "answer": 1}
],
"decode": [
 {"who": "A", "fr": "D'une part, ils prennent énormément de temps…", "note": "d'une part … d'autre part = on the one hand … on the other — here both are NEGATIVES (listing, not contrasting)."},
 {"who": "A", "fr": "… un ado peut passer plusieurs heures par jour à faire défiler des vidéos.", "note": "passer du temps à + inf. faire défiler = to scroll."},
 {"who": "A", "fr": "En outre, le harcèlement en ligne ne s'arrête pas à la sortie de l'école.", "note": "en outre = moreover (formal). le harcèlement = bullying / harassment."},
 {"who": "A", "fr": "Les réseaux permettent non seulement de rester en contact…, mais aussi de découvrir…", "note": "non seulement … mais aussi = not only … but also. Same structure on both sides (de + inf.)."}
],
"grammar": "<p><b>Adding arguments</b> (from neutral to formal):</p><table class='conj'><tr><td>et, aussi, en plus (spoken)</td><td><i>En plus, c'est cher.</i></td></tr><tr><td><b>de plus</b></td><td><i>De plus, la comparaison fait baisser l'estime de soi.</i></td></tr><tr><td><b>en outre</b> (formal)</td><td><i>En outre, le harcèlement ne s'arrête pas…</i></td></tr><tr><td><b>par ailleurs</b></td><td>besides / on another point: <i>Par ailleurs, pour certains jeunes…</i></td></tr><tr><td><b>d'une part … d'autre part</b></td><td>two points of the same list</td></tr><tr><td><b>non seulement … mais aussi / mais encore</b></td><td>strong addition</td></tr><tr><td>sans oublier / ajoutons que</td><td>and let's not forget…</td></tr></table><p>⚠ <i>d'une part … d'autre part</i> ADDS; <i>d'un côté … de l'autre</i> often CONTRASTS.</p>",
"core": [
 {"en": "Our teenagers and social media.", "fr": "Nos ados et les réseaux sociaux."},
 {"en": "Enemies or allies of our children?", "fr": "Ennemis ou alliés de nos enfants ?"},
 {"en": "On the one hand, they take up a huge amount of time.", "fr": "D'une part, ils prennent énormément de temps."},
 {"en": "Several hours a day scrolling through videos.", "fr": "Plusieurs heures par jour à faire défiler des vidéos."},
 {"en": "Algorithms are designed to keep us connected.", "fr": "Les algorithmes sont conçus pour nous garder connectés."},
 {"en": "Moreover, comparison can lower self-esteem.", "fr": "De plus, la comparaison peut faire baisser l'estime de soi.", "build": ["faire baisser l'estime de soi", "de plus, la comparaison peut", "De plus, la comparaison peut faire baisser l'estime de soi."]},
 {"en": "Furthermore, online bullying doesn't stop at the school gate.", "fr": "En outre, le harcèlement en ligne ne s'arrête pas à la sortie de l'école."},
 {"en": "Beware of caricatures.", "fr": "Attention aux caricatures."},
 {"en": "Not only to stay in touch, but also to discover passions.", "fr": "Non seulement de rester en contact, mais aussi de découvrir des passions.", "build": ["mais aussi de découvrir des passions", "non seulement de rester en contact", "Non seulement de rester en contact, mais aussi de découvrir des passions."]},
 {"en": "Besides, for some isolated young people…", "fr": "Par ailleurs, pour certains jeunes isolés…"},
 {"en": "A real place of belonging.", "fr": "Un vrai lieu d'appartenance."},
 {"en": "Banning isn't much use.", "fr": "Interdire ne sert pas à grand-chose."},
 {"en": "It's better to guide.", "fr": "Mieux vaut accompagner."},
 {"en": "Set rules together and lead by example.", "fr": "Fixer des règles ensemble et donner l'exemple."},
 {"en": "Let's be honest.", "fr": "Soyons honnêtes."}
],
"speak": {"prompt": "Fais une chronique radio de 2 minutes sur ton usage des réseaux sociaux ou des applis : points négatifs (d'une part, d'autre part, de plus, en outre), points positifs (non seulement… mais aussi, par ailleurs), et une conclusion pratique.", "en": "Do a 2-minute radio column on your own use of social media with addition connectors.", "model": "Bonjour à tous. Aujourd'hui, je vais vous parler de mon rapport à Instagram. D'une part, j'y perds beaucoup de temps : le soir, je fais défiler des vidéos pendant une heure sans m'en rendre compte. D'autre part, ça me fait dormir plus tard. De plus, je me compare souvent aux autres, et ce n'est pas bon pour le moral. En outre, les publicités me donnent envie d'acheter des choses inutiles. Mais Instagram me permet non seulement de suivre mes amis en France, mais aussi d'apprendre le français avec des comptes de profs. Par ailleurs, j'y ai trouvé des recettes géniales. Ma solution : pas de téléphone dans la chambre. Ça marche… presque !"},
"vocab": [
 {"fr": "les réseaux sociaux", "en": "social media"},
 {"fr": "un(e) ado", "en": "a teenager (informal)"},
 {"fr": "une chronique", "en": "a column / regular feature"},
 {"fr": "un reproche", "en": "a criticism / reproach"},
 {"fr": "faire défiler", "en": "to scroll"},
 {"fr": "un algorithme", "en": "an algorithm"},
 {"fr": "conçu / conçue pour", "en": "designed to"},
 {"fr": "l'estime de soi", "en": "self-esteem"},
 {"fr": "le harcèlement (en ligne)", "en": "(online) bullying / harassment"},
 {"fr": "d'une part … d'autre part", "en": "on the one hand … on the other"},
 {"fr": "de plus", "en": "moreover"},
 {"fr": "en outre", "en": "furthermore"},
 {"fr": "par ailleurs", "en": "besides / additionally"},
 {"fr": "non seulement … mais aussi", "en": "not only … but also"},
 {"fr": "une caricature", "en": "a caricature"},
 {"fr": "un lieu d'appartenance", "en": "a place of belonging"},
 {"fr": "ne pas servir à grand-chose", "en": "not to be much use"},
 {"fr": "accompagner", "en": "to guide / support"},
 {"fr": "donner l'exemple", "en": "to lead by example"},
 {"fr": "un compte", "en": "an account"}
],
"practice": [
 {"q": "D'une part, …; d'___ part, …", "answer": "autre"},
 {"q": "De ___, la comparaison fait baisser l'estime de soi. (moreover)", "answer": "plus"},
 {"q": "En ___, le harcèlement continue. (furthermore)", "answer": "outre"},
 {"q": "Par ___, pour certains jeunes… (besides)", "answer": "ailleurs"},
 {"q": "Non seulement…, ___ aussi…", "answer": "mais"},
 {"q": "Un ado peut passer des heures ___ faire défiler des vidéos.", "answer": "à"},
 {"q": "Les algorithmes sont ___ pour nous garder connectés. (designed)", "answer": "conçus"},
 {"q": "Interdire ne sert pas à ___-chose.", "answer": "grand"},
 {"q": "___ vaut accompagner. (better)", "answer": "Mieux"},
 {"q": "Il faut donner l'___. (lead by example)", "answer": "exemple"}
]
});
