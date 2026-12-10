FTB.b1.register({
"id": "b04d4", "week": 4, "day": 4, "title": "Avant, c'était mieux ?",
"goal": "Compare then and now: avant (imparfait) vs maintenant (présent), with plus de / moins de.",
"voices": {"A": "fr-FR-HenriNeural", "B": "fr-FR-DeniseNeural"},
"dialogue": {"scene": "A father, Gérard (A), and his daughter Manon (B) argue gently over dinner.", "lines": [
 {"who": "A", "fr": "Franchement, avant, c'était mieux. Les gens se parlaient, ils regardaient pas leur téléphone toute la journée.", "en": "Honestly, it was better before. People talked to each other, they didn't look at their phones all day."},
 {"who": "B", "fr": "Papa, t'exagères. Avant, on pouvait pas appeler sa famille à l'étranger gratuitement.", "en": "Dad, you're exaggerating. Before, you couldn't call your family abroad for free."},
 {"who": "A", "fr": "C'est vrai. Mais on écrivait des lettres. C'était plus personnel.", "en": "True. But we wrote letters. It was more personal."},
 {"who": "B", "fr": "Et ça prenait deux semaines ! Maintenant, j'envoie un message, et ma copine à Montréal répond en deux minutes.", "en": "And it took two weeks! Now I send a message and my friend in Montreal replies in two minutes."},
 {"who": "A", "fr": "D'accord. Mais avant, y'avait moins de voitures, l'air était plus propre.", "en": "OK. But before, there were fewer cars, the air was cleaner."},
 {"who": "B", "fr": "Ça, oui. Mais les gens fumaient partout, même dans les restaurants !", "en": "That, yes. But people smoked everywhere, even in restaurants!"},
 {"who": "A", "fr": "Ha ! C'est vrai, ton grand-père fumait la pipe à table.", "en": "Ha! True, your grandfather smoked a pipe at the table."},
 {"who": "B", "fr": "Tu vois ? C'était pas mieux, c'était différent.", "en": "See? It wasn't better, it was different."}
]},
"gist": [
 {"q": "What does the father think?", "options": ["Life was better before", "Phones are useful", "Letters were slow"], "answer": 0},
 {"q": "Where does Manon's friend live?", "options": ["In Paris", "In Brussels", "In Montreal"], "answer": 2},
 {"q": "What is Manon's conclusion?", "options": ["It was worse before", "It wasn't better, just different", "Her father is right"], "answer": 1}
],
"decode": [
 {"who": "A", "fr": "Ils regardaient pas leur téléphone.", "std": "Ils ne regardaient pas leur téléphone.", "note": "Ils regardaient = il regardait in sound! [iʁəɡaʁdɛ]. « leur » tells you it's plural."},
 {"who": "B", "fr": "Papa, t'exagères.", "std": "Papa, tu exagères.", "note": "t'exagères [tɛɡzaʒɛʁ] — tu + vowel → t'."},
 {"who": "A", "fr": "Avant, y'avait moins de voitures.", "std": "Avant, il y avait moins de voitures.", "note": "moins de [mwɛ̃d]: the e drops, « de » becomes just [d]."},
 {"who": "B", "fr": "C'était pas mieux, c'était différent.", "std": "Ce n'était pas mieux, c'était différent.", "note": "c'était [setɛ] twice — the rhythm carries the contrast."}
],
"grammar": "<p><b>Then vs now</b>:</p><table class='conj'><tr><td>avant / à l'époque / autrefois + <b>imparfait</b></td><td>Avant, les gens <b>écrivaient</b> des lettres.</td></tr><tr><td>maintenant / aujourd'hui / de nos jours + <b>présent</b></td><td>Maintenant, on <b>envoie</b> des messages.</td></tr></table><p><b>Comparing quantities:</b> <i>plus de / moins de / autant de</i> + noun: <i>il y avait <b>moins de</b> voitures</i>. Comparing qualities: <i>l'air était <b>plus</b> propre</i>; <i>c'était <b>mieux</b></i> (« c'était bien » → mieux).</p><p>Imparfait of irregular-looking verbs (all regular from <i>nous</i>): écrire → <i>nous écrivons</i> → j'écrivais; pouvoir → je pouvais; prendre → je prenais; boire → je buvais.</p>",
"core": [
 {"en": "Honestly, it was better before.", "fr": "Franchement, avant, c'était mieux."},
 {"en": "People talked to each other.", "fr": "Les gens se parlaient."},
 {"en": "You're exaggerating.", "fr": "Tu exagères."},
 {"en": "You couldn't call abroad.", "fr": "On ne pouvait pas appeler à l'étranger.", "build": ["à l'étranger", "on ne pouvait pas appeler", "On ne pouvait pas appeler à l'étranger."]},
 {"en": "We wrote letters.", "fr": "On écrivait des lettres."},
 {"en": "It was more personal.", "fr": "C'était plus personnel."},
 {"en": "It took two weeks.", "fr": "Ça prenait deux semaines."},
 {"en": "Now, I send a message.", "fr": "Maintenant, j'envoie un message."},
 {"en": "There were fewer cars.", "fr": "Il y avait moins de voitures.", "build": ["moins de voitures", "il y avait", "Il y avait moins de voitures."]},
 {"en": "The air was cleaner.", "fr": "L'air était plus propre."},
 {"en": "People smoked everywhere.", "fr": "Les gens fumaient partout."},
 {"en": "Even in restaurants.", "fr": "Même dans les restaurants."},
 {"en": "It wasn't better, it was different.", "fr": "Ce n'était pas mieux, c'était différent."},
 {"en": "Nowadays, everyone has a phone.", "fr": "De nos jours, tout le monde a un téléphone."},
 {"en": "See?", "fr": "Tu vois ?"}
],
"speak": {"prompt": "Compare ta vie il y a dix ans et maintenant. Qu'est-ce qui était mieux ? Qu'est-ce qui est mieux maintenant ?", "en": "Compare your life ten years ago and now. What was better? What is better now?", "model": "Il y a dix ans, j'étais étudiante. J'avais moins d'argent, mais j'avais plus de temps libre. Je voyais mes amis tous les jours. Maintenant, je travaille, je gagne ma vie et je voyage plus. Mais je dors moins ! Avant, c'était plus simple, mais maintenant, je suis plus indépendante. Donc c'était pas mieux, c'était différent."},
"vocab": [
 {"fr": "autrefois", "en": "in the old days"},
 {"fr": "de nos jours", "en": "nowadays"},
 {"fr": "maintenant", "en": "now"},
 {"fr": "franchement", "en": "honestly"},
 {"fr": "exagérer", "en": "to exaggerate"},
 {"fr": "à l'étranger", "en": "abroad"},
 {"fr": "gratuitement", "en": "for free"},
 {"fr": "une lettre", "en": "a letter"},
 {"fr": "personnel / personnelle", "en": "personal"},
 {"fr": "propre", "en": "clean"},
 {"fr": "sale", "en": "dirty"},
 {"fr": "fumer", "en": "to smoke"},
 {"fr": "partout", "en": "everywhere"},
 {"fr": "même", "en": "even"},
 {"fr": "les gens", "en": "people"},
 {"fr": "se parler", "en": "to talk to each other"},
 {"fr": "différent / différente", "en": "different"},
 {"fr": "autant de", "en": "as much / as many"},
 {"fr": "il y a dix ans", "en": "ten years ago"},
 {"fr": "gagner sa vie", "en": "to earn a living"}
],
"practice": [
 {"q": "Avant, on ___ des lettres. (écrire)", "answer": "écrivait"},
 {"q": "Maintenant, on ___ des messages. (envoyer, présent)", "answer": "envoie"},
 {"q": "À l'époque, je ___ du lait tous les matins. (boire)", "answer": "buvais"},
 {"q": "Nous ne ___ pas appeler gratuitement. (pouvoir)", "answer": "pouvions"},
 {"q": "Il y avait ___ de voitures. (fewer)", "answer": "moins"},
 {"q": "Aujourd'hui, il y a ___ de pollution. (more)", "answer": "plus"},
 {"q": "Avant, c'était ___ ? (better, from « bien »)", "answer": "mieux"},
 {"q": "Ça ___ deux semaines. (prendre, imparfait)", "answer": "prenait"},
 {"q": "Les gens ___ partout. (fumer, imparfait)", "answer": "fumaient"},
 {"q": "___ nos jours, tout le monde a un portable.", "answer": "De"}
]
});
