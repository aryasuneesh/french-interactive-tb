FTB.b1.register({
"id": "b37d2", "week": 37, "day": 2, "title": "Phrases utiles PE",
"goal": "Build a writing toolkit: openings and closings for letters, emails, forum posts and articles; phrases to introduce, argue, concede, illustrate and conclude.",
"voices": {"A": "fr-FR-YvetteNeural", "B": "fr-FR-YvesNeural"},
"dialogue": {"scene": "A model formal letter read aloud (fictional). A reader writes to a magazine's editor about a recent article on remote work. Notice each fixed phrase.", "lines": [
 {"who": "A", "fr": "Madame la Rédactrice en chef,", "en": "Dear Editor-in-chief,"},
 {"who": "A", "fr": "Lectrice fidèle de votre magazine, je me permets de réagir à l'article « Le télétravail tue l'esprit d'équipe », paru dans votre numéro de mars.", "en": "As a loyal reader of your magazine, I am writing to respond to the article 'Remote work kills team spirit', published in your March issue."},
 {"who": "A", "fr": "Je partage en partie l'avis de l'auteur. En effet, il est vrai que les échanges informels, autour de la machine à café par exemple, sont plus rares quand on travaille à distance.", "en": "I partly share the author's view. Indeed, it is true that informal exchanges, around the coffee machine for example, are rarer when working remotely."},
 {"who": "A", "fr": "Cependant, je ne peux pas être d'accord avec sa conclusion. Dans mon entreprise, nous télétravaillons deux jours par semaine depuis trois ans, et l'ambiance n'a jamais été aussi bonne. Les jours au bureau sont consacrés aux réunions et aux projets communs, ce qui les rend plus utiles.", "en": "However, I cannot agree with his conclusion. In my company, we have worked from home two days a week for three years, and the atmosphere has never been so good. Office days are devoted to meetings and joint projects, which makes them more useful."},
 {"who": "A", "fr": "De plus, le télétravail permet aux salariés qui habitent loin d'éviter des heures de trajet. Ils arrivent donc moins fatigués et plus motivés.", "en": "Moreover, remote work allows employees who live far away to avoid hours of commuting. They therefore arrive less tired and more motivated."},
 {"who": "A", "fr": "En conclusion, le problème n'est pas le télétravail lui-même, mais la façon dont il est organisé. Il me semble qu'un article sur les bonnes pratiques intéresserait beaucoup vos lecteurs.", "en": "In conclusion, the problem isn't remote work itself, but how it is organised. It seems to me that an article on good practices would greatly interest your readers."},
 {"who": "A", "fr": "Je vous prie d'agréer, Madame la Rédactrice en chef, l'expression de mes salutations distinguées.", "en": "Yours faithfully. (Please accept, Madam Editor, the expression of my distinguished greetings.)"}
]},
"gist": [
 {"q": "What is the letter reacting to?", "options": ["An ad", "An article on remote work", "A new law"], "answer": 1},
 {"q": "Does the writer agree with the article?", "options": ["Completely", "Partly, but not with the conclusion", "Not at all"], "answer": 1},
 {"q": "What does she suggest?", "options": ["Banning remote work", "An article on good practices", "Cancelling her subscription"], "answer": 1}
],
"decode": [
 {"who": "A", "fr": "Lectrice fidèle de votre magazine, je me permets de réagir à l'article…", "note": "Classic opening: who you are + why you write (je me permets de…)."},
 {"who": "A", "fr": "Je partage en partie l'avis de l'auteur. En effet, il est vrai que…", "note": "Concession first. en effet = indeed (confirms, NOT « in effect »)."},
 {"who": "A", "fr": "Cependant, je ne peux pas être d'accord avec sa conclusion.", "note": "Turn of the argument: cependant / toutefois / néanmoins."},
 {"who": "A", "fr": "Je vous prie d'agréer, … l'expression de mes salutations distinguées.", "note": "Formal closing; repeat the title used at the top. Email equivalent: Cordialement."}
],
"grammar": "<p><b>Writing toolkit</b>:</p><table class='conj'><tr><td>formal letter open</td><td>Madame, Monsieur, · Je me permets de vous écrire au sujet de… · Je vous écris pour…</td></tr><tr><td>formal close</td><td>Dans l'attente de votre réponse, … · Je vous prie d'agréer, Madame, Monsieur, l'expression de mes salutations distinguées.</td></tr><tr><td>email / forum</td><td>Bonjour à tous, · Salut ! · Cordialement / Bien à vous · À bientôt !</td></tr><tr><td>introduce</td><td>Il est souvent dit que… · On entend souvent que… · Aujourd'hui, de plus en plus de…</td></tr><tr><td>argue</td><td>Tout d'abord · De plus · En outre · Par ailleurs · Enfin</td></tr><tr><td>illustrate</td><td>Par exemple · Prenons l'exemple de… · C'est le cas de…</td></tr><tr><td>concede / oppose</td><td>Il est vrai que… · Certes… mais · Cependant · Toutefois</td></tr><tr><td>conclude</td><td>En conclusion · Pour conclure · En somme · C'est pourquoi je pense que…</td></tr></table>",
"core": [
 {"en": "Dear Editor-in-chief,", "fr": "Madame la Rédactrice en chef,"},
 {"en": "As a loyal reader of your magazine…", "fr": "Lectrice fidèle de votre magazine…"},
 {"en": "I am writing to respond to the article…", "fr": "Je me permets de réagir à l'article…"},
 {"en": "Published in your March issue.", "fr": "Paru dans votre numéro de mars."},
 {"en": "I partly share the author's view.", "fr": "Je partage en partie l'avis de l'auteur."},
 {"en": "Indeed, it is true that…", "fr": "En effet, il est vrai que…"},
 {"en": "However, I cannot agree with his conclusion.", "fr": "Cependant, je ne peux pas être d'accord avec sa conclusion."},
 {"en": "The atmosphere has never been so good.", "fr": "L'ambiance n'a jamais été aussi bonne."},
 {"en": "Office days are devoted to meetings.", "fr": "Les jours au bureau sont consacrés aux réunions."},
 {"en": "Moreover, remote work allows employees to avoid commuting.", "fr": "De plus, le télétravail permet aux salariés d'éviter les trajets."},
 {"en": "The problem isn't remote work itself.", "fr": "Le problème n'est pas le télétravail lui-même."},
 {"en": "But how it is organised.", "fr": "Mais la façon dont il est organisé."},
 {"en": "Such an article would greatly interest your readers.", "fr": "Un tel article intéresserait beaucoup vos lecteurs."},
 {"en": "Looking forward to your reply,", "fr": "Dans l'attente de votre réponse,"},
 {"en": "Yours faithfully.", "fr": "Je vous prie d'agréer, Madame, Monsieur, l'expression de mes salutations distinguées.", "build": ["l'expression de mes salutations distinguées", "je vous prie d'agréer, Madame, Monsieur,", "Je vous prie d'agréer, Madame, Monsieur, l'expression de mes salutations distinguées."]}
],
"speak": {"prompt": "Écris (puis lis) un message de forum de 160 mots : « Les réseaux sociaux rapprochent-ils ou éloignent-ils les gens ? ». Utilise au moins : une formule d'ouverture de forum, il est souvent dit que, tout d'abord, de plus, prenons l'exemple de, certes… mais, en conclusion, et une question finale.", "en": "Write and read a 160-word forum post using the toolkit.", "model": "Bonjour à tous ! Il est souvent dit que les réseaux sociaux nous isolent. Personnellement, je pense que c'est plus compliqué. Tout d'abord, ils permettent de garder le contact avec des amis qui vivent loin. Prenons l'exemple de ma famille : mes cousins habitent en Australie et au Canada, et grâce à un groupe de messages, nous nous parlons presque tous les jours. De plus, les réseaux aident à trouver des gens qui partagent nos passions, comme les clubs de lecture ou de randonnée en ligne. Certes, certaines personnes passent trop de temps sur leur téléphone et oublient de regarder ceux qui sont assis à côté d'elles. Mais le problème vient de l'usage, pas de l'outil. En conclusion, les réseaux sociaux rapprochent ceux qui sont loin, à condition de ne pas éloigner ceux qui sont proches. Et vous, qu'en pensez-vous ?"},
"vocab": [
 {"fr": "le rédacteur / la rédactrice en chef", "en": "the editor-in-chief"},
 {"fr": "fidèle", "en": "loyal"},
 {"fr": "réagir à", "en": "to respond to"},
 {"fr": "paru / parue", "en": "published"},
 {"fr": "un numéro", "en": "an issue (magazine)"},
 {"fr": "partager un avis", "en": "to share a view"},
 {"fr": "en partie", "en": "partly"},
 {"fr": "en effet", "en": "indeed"},
 {"fr": "cependant", "en": "however"},
 {"fr": "toutefois", "en": "however / nevertheless"},
 {"fr": "en outre", "en": "furthermore"},
 {"fr": "par ailleurs", "en": "besides / on another note"},
 {"fr": "consacré à", "en": "devoted to"},
 {"fr": "lui-même", "en": "itself / himself"},
 {"fr": "les bonnes pratiques", "en": "good practices"},
 {"fr": "agréer", "en": "to accept (formal)"},
 {"fr": "les salutations distinguées", "en": "formal regards"},
 {"fr": "Bien à vous", "en": "Best regards"},
 {"fr": "en somme", "en": "in short"},
 {"fr": "rapprocher / éloigner", "en": "to bring together / push apart"}
],
"practice": [
 {"q": "Je me ___ de réagir à l'article. (take the liberty)", "answer": "permets"},
 {"q": "L'article ___ dans votre numéro de mars. (published)", "answer": ["paru", "publié"]},
 {"q": "Je partage en ___ l'avis de l'auteur. (partly)", "answer": "partie"},
 {"q": "___, il est vrai que… (indeed)", "answer": ["En effet", "en effet"]},
 {"q": "L'ambiance n'a jamais été ___ bonne. (so)", "answer": "aussi"},
 {"q": "Les jours au bureau sont ___ aux réunions. (devoted)", "answer": "consacrés"},
 {"q": "Le télétravail permet aux salariés ___ éviter les trajets.", "answer": "d'"},
 {"q": "Je vous prie d'___ l'expression de mes salutations distinguées.", "answer": "agréer"},
 {"q": "Dans l'___ de votre réponse… (awaiting)", "answer": "attente"},
 {"q": "___ l'exemple de ma famille. (let's take)", "answer": "Prenons"}
]
});
