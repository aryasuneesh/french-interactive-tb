FTB.b1.register({
"id": "b22d4", "week": 22, "day": 4, "title": "Le télétravail",
"goal": "Follow a two-speaker debate and track who argues what, with structure words: d'abord, de plus, enfin.",
"voices": {"A": "fr-FR-HenriNeural", "B": "fr-FR-YvetteNeural"},
"dialogue": {"scene": "A radio debate: « Le télétravail, une bonne chose ? » Manager Bruno Delmas (A) against consultant Inès Kaci (B).", "lines": [
 {"who": "B", "fr": "Pour moi, le télétravail est un vrai progrès. D'abord, il fait gagner du temps : en Île-de-France, les gens passent en moyenne une heure et demie par jour dans les transports.", "en": "For me, remote work is real progress. First, it saves time: in the Paris region, people spend on average an hour and a half a day commuting."},
 {"who": "A", "fr": "Je vous arrête tout de suite. Ce temps gagné, beaucoup le passent à travailler plus, pas à se reposer.", "en": "Let me stop you right there. That time saved, many spend it working more, not resting."},
 {"who": "B", "fr": "C'est possible, mais de plus, les études montrent que les salariés sont plus concentrés à la maison, car il y a moins d'interruptions.", "en": "Possibly, but moreover, studies show employees are more focused at home, as there are fewer interruptions."},
 {"who": "A", "fr": "Plus concentrés, peut-être. Mais l'isolement est un vrai problème. Les jeunes, en particulier, apprennent moins, puisqu'ils n'ont personne à côté pour poser des questions.", "en": "More focused, maybe. But isolation is a real problem. Young people, in particular, learn less, since they have no one next to them to ask questions."},
 {"who": "B", "fr": "Je suis d'accord sur ce point. C'est pourquoi je défends le mode hybride : deux jours à la maison, trois au bureau.", "en": "I agree on that point. That's why I defend the hybrid model: two days at home, three at the office."},
 {"who": "A", "fr": "Là, on peut s'entendre. Enfin, il ne faut pas oublier que plus de la moitié des métiers ne peuvent pas être faits à distance : infirmiers, ouvriers, vendeurs…", "en": "There, we can agree. Finally, we mustn't forget that more than half of jobs can't be done remotely: nurses, workers, salespeople…"},
 {"who": "B", "fr": "Tout à fait. Donc le débat concerne surtout les cadres.", "en": "Absolutely. So the debate mainly concerns office workers."}
]},
"gist": [
 {"q": "Who is in favour of remote work?", "options": ["Bruno", "Inès", "Neither"], "answer": 1},
 {"q": "Bruno's main worry?", "options": ["Cost", "Isolation, especially for young people", "Security"], "answer": 1},
 {"q": "What do they agree on?", "options": ["Full remote", "The hybrid model", "No remote at all"], "answer": 1}
],
"decode": [
 {"who": "B", "fr": "D'abord, il fait gagner du temps.", "note": "d'abord = first. Listen for the next structure word: de plus, ensuite, enfin."},
 {"who": "A", "fr": "Je vous arrête tout de suite.", "note": "Debate interruption: let me stop you there. Signals disagreement."},
 {"who": "A", "fr": "Plus concentrés, peut-être. Mais…", "note": "Concession + mais = « I partly accept, but ». Typical debate move."},
 {"who": "A", "fr": "Là, on peut s'entendre.", "note": "s'entendre = to agree / get along. Là = on that point."}
],
"grammar": "<p><b>Structuring an argument</b>:</p><table class='conj'><tr><td>start</td><td>Pour moi, … / À mon avis, … / Je suis convaincu(e) que…</td></tr><tr><td>1st point</td><td><b>D'abord</b>, … / <b>Premièrement</b>, …</td></tr><tr><td>add</td><td><b>De plus</b>, … / <b>En outre</b>, … / <b>Ensuite</b>, …</td></tr><tr><td>last</td><td><b>Enfin</b>, … / <b>Pour finir</b>, …</td></tr><tr><td>conclude</td><td><b>En conclusion</b>, … / <b>Bref</b>, … / <b>Donc</b>, …</td></tr></table><p><b>Debate moves</b>: <i>Je vous arrête. / Je ne suis pas d'accord. / Je suis d'accord sur ce point. / C'est possible, mais… / Là, on peut s'entendre. / Tout à fait.</i></p>",
"core": [
 {"en": "For me, remote work is real progress.", "fr": "Pour moi, le télétravail est un vrai progrès."},
 {"en": "First, it saves time.", "fr": "D'abord, il fait gagner du temps."},
 {"en": "An hour and a half a day commuting.", "fr": "Une heure et demie par jour dans les transports."},
 {"en": "Let me stop you right there.", "fr": "Je vous arrête tout de suite."},
 {"en": "Many spend it working more.", "fr": "Beaucoup le passent à travailler plus."},
 {"en": "Moreover, studies show that…", "fr": "De plus, les études montrent que…"},
 {"en": "There are fewer interruptions.", "fr": "Il y a moins d'interruptions."},
 {"en": "Isolation is a real problem.", "fr": "L'isolement est un vrai problème."},
 {"en": "They have no one to ask questions.", "fr": "Ils n'ont personne pour poser des questions."},
 {"en": "I agree on that point.", "fr": "Je suis d'accord sur ce point."},
 {"en": "That's why I defend the hybrid model.", "fr": "C'est pourquoi je défends le mode hybride.", "build": ["je défends le mode hybride", "c'est pourquoi", "C'est pourquoi je défends le mode hybride."]},
 {"en": "There, we can agree.", "fr": "Là, on peut s'entendre."},
 {"en": "Finally, we mustn't forget that…", "fr": "Enfin, il ne faut pas oublier que…"},
 {"en": "More than half of jobs can't be done remotely.", "fr": "Plus de la moitié des métiers ne peuvent pas être faits à distance.", "build": ["ne peuvent pas être faits à distance", "plus de la moitié des métiers", "Plus de la moitié des métiers ne peuvent pas être faits à distance."]},
 {"en": "Absolutely.", "fr": "Tout à fait."}
],
"speak": {"prompt": "Donne ton avis sur le télétravail en 90 secondes : pour moi, d'abord, de plus, enfin, en conclusion. Inclus un argument de l'autre camp (c'est possible, mais…).", "en": "Give your view on remote work in 90 seconds with a clear structure and a counter-argument.", "model": "Pour moi, le télétravail est une bonne chose, à condition de bien l'organiser. D'abord, je gagne deux heures par jour, car à Bangalore, les embouteillages sont terribles. De plus, je suis plus concentré à la maison pour écrire du code. Enfin, je peux déjeuner avec ma famille. C'est vrai que certains se sentent isolés, mais on peut organiser des journées d'équipe au bureau. En conclusion, je pense que le mode hybride est la meilleure solution."},
"vocab": [
 {"fr": "le télétravail", "en": "remote work"},
 {"fr": "un progrès", "en": "progress"},
 {"fr": "faire gagner du temps", "en": "to save time"},
 {"fr": "d'abord", "en": "first"},
 {"fr": "de plus", "en": "moreover"},
 {"fr": "en outre", "en": "furthermore"},
 {"fr": "enfin", "en": "finally"},
 {"fr": "en conclusion", "en": "in conclusion"},
 {"fr": "un salarié", "en": "an employee"},
 {"fr": "concentré / concentrée", "en": "focused"},
 {"fr": "une interruption", "en": "an interruption"},
 {"fr": "l'isolement", "en": "isolation"},
 {"fr": "en particulier", "en": "in particular"},
 {"fr": "défendre", "en": "to defend / advocate"},
 {"fr": "hybride", "en": "hybrid"},
 {"fr": "s'entendre", "en": "to agree / get along"},
 {"fr": "à distance", "en": "remotely"},
 {"fr": "un cadre", "en": "an executive / office worker"},
 {"fr": "Tout à fait.", "en": "Absolutely."},
 {"fr": "un ouvrier", "en": "a (factory) worker"}
],
"practice": [
 {"q": "___, il fait gagner du temps. (first)", "answer": "D'abord"},
 {"q": "De ___, les salariés sont concentrés. (moreover)", "answer": "plus"},
 {"q": "___, il ne faut pas oublier… (finally)", "answer": "Enfin"},
 {"q": "Je vous ___ tout de suite. (stop)", "answer": "arrête"},
 {"q": "Je suis d'accord ___ ce point.", "answer": "sur"},
 {"q": "Là, on peut s'___. (agree)", "answer": "entendre"},
 {"q": "Ils ne peuvent pas être faits à ___. (remotely)", "answer": "distance"},
 {"q": "En ___, je pense que… (to conclude)", "answer": "conclusion"},
 {"q": "Il y a ___ d'interruptions. (fewer)", "answer": "moins"},
 {"q": "Tout à ___. (absolutely)", "answer": "fait"}
]
});
