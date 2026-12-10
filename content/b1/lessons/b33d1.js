FTB.b1.register({
"id": "b33d1", "week": 33, "day": 1, "title": "Je doute que…",
"goal": "Express doubt, possibility and certainty precisely: je doute que / il est possible que / il est peu probable que + subj. vs il est probable / certain que + ind.",
"voices": {"A": "fr-FR-HenriNeural", "B": "fr-FR-DeniseNeural"},
"dialogue": {"scene": "A radio debate on whether cities should make public transport free. Host Paul (A) and urban-planning researcher Claire Dumas (B).", "lines": [
 {"who": "A", "fr": "Claire Dumas, plusieurs villes françaises ont rendu leurs transports en commun gratuits, comme Dunkerque. Est-ce que ça peut marcher partout ?", "en": "Claire Dumas, several French cities have made public transport free, like Dunkirk. Can it work everywhere?"},
 {"who": "B", "fr": "Je doute que ce soit possible dans une très grande ville. À Dunkerque, la fréquentation des bus a fortement augmenté, mais le réseau est relativement petit.", "en": "I doubt it's possible in a very large city. In Dunkirk, bus ridership rose sharply, but the network is relatively small."},
 {"who": "A", "fr": "Et à Paris, par exemple ?", "en": "And in Paris, for example?"},
 {"who": "B", "fr": "Il est peu probable que Paris puisse financer la gratuité totale : les tickets rapportent beaucoup d'argent. En revanche, il est possible que certaines catégories en profitent, comme les jeunes ou les personnes âgées.", "en": "It's unlikely Paris could fund full free transport: tickets bring in a lot of money. On the other hand, it's possible that certain groups benefit, such as young or elderly people."},
 {"who": "A", "fr": "Les automobilistes vont-ils vraiment laisser leur voiture ?", "en": "Will drivers really leave their cars?"},
 {"who": "B", "fr": "Il est probable que certains le feront, mais il n'est pas certain que ce soit la majorité. Souvent, la gratuité attire d'abord des piétons et des cyclistes.", "en": "It's likely some will, but it's not certain it'll be the majority. Often, free transport first attracts pedestrians and cyclists."},
 {"who": "A", "fr": "Donc, vous êtes contre ?", "en": "So you're against it?"},
 {"who": "B", "fr": "Non, je suis convaincue que c'est une bonne mesure sociale. Mais je ne pense pas que ce soit la solution miracle contre la pollution.", "en": "No, I'm convinced it's a good social measure. But I don't think it's the miracle solution to pollution."}
]},
"gist": [
 {"q": "Which city is the example of free transport?", "options": ["Lyon", "Dunkirk", "Marseille"], "answer": 1},
 {"q": "Why is full free transport unlikely in Paris?", "options": ["Too many tourists", "Tickets bring in a lot of money", "The law forbids it"], "answer": 1},
 {"q": "What's her overall view?", "options": ["Against", "A good social measure, but not a miracle", "A perfect anti-pollution solution"], "answer": 1}
],
"decode": [
 {"who": "A", "fr": "… plusieurs villes françaises ont rendu leurs transports en commun gratuits, comme Dunkerque.", "note": "True: Dunkirk made its buses free in 2018. rendre + adjective = to make (something) + adj."},
 {"who": "B", "fr": "Je doute que ce soit possible dans une très grande ville.", "note": "douter que + SUBJ."},
 {"who": "B", "fr": "Il est peu probable que Paris puisse financer la gratuité totale…", "note": "peu probable → subj. (puisse). But: il est probable que + IND. (certains le feront)."},
 {"who": "B", "fr": "… il n'est pas certain que ce soit la majorité.", "note": "certain que → ind.; NOT certain que → subj."}
],
"grammar": "<p><b>Degrees of certainty</b>:</p><table class='conj'><tr><td>+ <b>indicatif</b></td><td>Je suis sûr(e) / convaincu(e) que… · Il est certain / évident que… · Il est <b>probable</b> que… · Je pense / crois que…</td></tr><tr><td>+ <b>subjonctif</b></td><td>Il est <b>possible</b> que… · Il est <b>peu probable</b> que… · Il n'est pas certain que… · Je doute que… · Je ne pense pas que… · Il se peut que…</td></tr></table><p>⚠ Tricky pair: <b>il est probable que</b> + IND. but <b>il est possible que</b> + SUBJ.</p><p>Same subject → infinitive is impossible here; use a noun instead if you want: <i>Je doute de sa réussite.</i></p>",
"core": [
 {"en": "Several cities have made public transport free.", "fr": "Plusieurs villes ont rendu leurs transports en commun gratuits."},
 {"en": "Can it work everywhere?", "fr": "Est-ce que ça peut marcher partout ?"},
 {"en": "I doubt it's possible in a very large city.", "fr": "Je doute que ce soit possible dans une très grande ville.", "build": ["dans une très grande ville", "je doute que ce soit possible", "Je doute que ce soit possible dans une très grande ville."]},
 {"en": "Bus ridership rose sharply.", "fr": "La fréquentation des bus a fortement augmenté."},
 {"en": "The network is relatively small.", "fr": "Le réseau est relativement petit."},
 {"en": "It's unlikely Paris could fund it.", "fr": "Il est peu probable que Paris puisse le financer."},
 {"en": "Tickets bring in a lot of money.", "fr": "Les tickets rapportent beaucoup d'argent."},
 {"en": "It's possible that certain groups benefit.", "fr": "Il est possible que certaines catégories en profitent."},
 {"en": "Will drivers really leave their cars?", "fr": "Les automobilistes vont-ils vraiment laisser leur voiture ?"},
 {"en": "It's likely some will.", "fr": "Il est probable que certains le feront."},
 {"en": "It's not certain it'll be the majority.", "fr": "Il n'est pas certain que ce soit la majorité."},
 {"en": "So you're against it?", "fr": "Donc, vous êtes contre ?"},
 {"en": "I'm convinced it's a good social measure.", "fr": "Je suis convaincue que c'est une bonne mesure sociale."},
 {"en": "I don't think it's the miracle solution.", "fr": "Je ne pense pas que ce soit la solution miracle."},
 {"en": "It may be that…", "fr": "Il se peut que…"}
],
"speak": {"prompt": "Donne ton avis nuancé sur une mesure (semaine de quatre jours, interdiction des voitures en centre-ville, uniforme à l'école…). Utilise au moins six expressions de certitude/doute, avec le bon mode (indicatif ou subjonctif).", "en": "Give a nuanced opinion on a measure using six certainty/doubt expressions with the right mood.", "model": "La semaine de quatre jours ? Je suis convaincu que c'est bon pour le moral des salariés. Il est probable que la productivité restera la même dans les bureaux. En revanche, je doute que ce soit possible dans les hôpitaux ou les écoles. Il est peu probable que les petites entreprises puissent s'organiser facilement. Il est possible que certaines journées deviennent trop longues. Bref, je ne pense pas que ce soit une solution pour tout le monde, mais il est certain que ça mérite d'être testé."},
"vocab": [
 {"fr": "douter que (+ subj.)", "en": "to doubt that"},
 {"fr": "il est possible que (+ subj.)", "en": "it's possible that"},
 {"fr": "il est peu probable que (+ subj.)", "en": "it's unlikely that"},
 {"fr": "il est probable que (+ ind.)", "en": "it's likely that"},
 {"fr": "il se peut que (+ subj.)", "en": "it may be that"},
 {"fr": "convaincu(e) que", "en": "convinced that"},
 {"fr": "la gratuité", "en": "being free of charge"},
 {"fr": "les transports en commun", "en": "public transport"},
 {"fr": "la fréquentation", "en": "ridership / attendance"},
 {"fr": "fortement", "en": "sharply / strongly"},
 {"fr": "le réseau", "en": "the network"},
 {"fr": "relativement", "en": "relatively"},
 {"fr": "financer", "en": "to fund"},
 {"fr": "rapporter (de l'argent)", "en": "to bring in (money)"},
 {"fr": "en profiter", "en": "to benefit (from it)"},
 {"fr": "un automobiliste", "en": "a driver"},
 {"fr": "un piéton", "en": "a pedestrian"},
 {"fr": "un cycliste", "en": "a cyclist"},
 {"fr": "une mesure", "en": "a measure (policy)"},
 {"fr": "une solution miracle", "en": "a miracle solution"}
],
"practice": [
 {"q": "Je doute que ce ___ possible. (être)", "answer": "soit"},
 {"q": "Il est peu probable que Paris ___ le financer. (pouvoir)", "answer": "puisse"},
 {"q": "Il est probable que certains le ___. (faire, futur)", "answer": "feront"},
 {"q": "Il est possible que certaines catégories en ___. (profiter)", "answer": "profitent"},
 {"q": "Il n'est pas certain que ce ___ la majorité. (être)", "answer": "soit"},
 {"q": "Je suis convaincue que c'___ une bonne mesure. (être)", "answer": "est"},
 {"q": "Il se peut qu'il ___. (pleuvoir)", "answer": "pleuve"},
 {"q": "Il est certain que ça ___ d'être testé. (mériter)", "answer": "mérite"},
 {"q": "La ___ des bus a fortement augmenté. (ridership)", "answer": "fréquentation"},
 {"q": "Les tickets ___ beaucoup d'argent. (bring in)", "answer": "rapportent"}
]
});
