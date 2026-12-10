FTB.b1.register({
"id": "b20d5", "week": 20, "day": 5, "title": "Résumer une info",
"goal": "Summarise a news item in your own words: who, what, where, when, why, numbers — in 30 seconds.",
"voices": {"A": "fr-FR-DeniseNeural", "B": "fr-FR-HenriNeural"},
"dialogue": {"scene": "A radio segment « Le saviez-vous ? » on a French law (A), then two friends: Thomas (B) summarises it for Émilie (A), who missed it.", "lines": [
 {"who": "A", "fr": "Le saviez-vous ? Depuis 2016, en France, les supermarchés de plus de quatre cents mètres carrés sont obligés de proposer leurs invendus alimentaires à des associations. Il leur est aussi interdit de jeter ou de détruire de la nourriture encore consommable. Les magasins ne respectant pas la loi risquent une amende de trois mille sept cent cinquante euros. Selon l'ADEME, environ dix millions de tonnes de nourriture sont encore gaspillées chaque année en France.", "en": "Did you know? Since 2016, in France, supermarkets over 400 square metres have been obliged to offer their unsold food to charities. They are also forbidden to throw away or destroy food that is still edible. Shops not respecting the law face a fine of 3,750 euros. According to ADEME, about ten million tonnes of food are still wasted every year in France."},
 {"who": "A", "fr": "Thomas, tu as entendu l'émission ce matin ? Je l'ai ratée.", "en": "Thomas, did you hear the programme this morning? I missed it."},
 {"who": "B", "fr": "Oui. En gros, depuis 2016, les grands supermarchés doivent donner la nourriture qu'ils ne vendent pas à des associations, au lieu de la jeter.", "en": "Yes. Basically, since 2016, big supermarkets have to give the food they don't sell to charities, instead of throwing it away."},
 {"who": "A", "fr": "Et s'ils ne le font pas ?", "en": "And if they don't?"},
 {"who": "B", "fr": "Ils paient une amende de trois mille sept cent cinquante euros. L'objectif, c'est de lutter contre le gaspillage.", "en": "They pay a 3,750-euro fine. The goal is to fight waste."},
 {"who": "A", "fr": "Et ça marche ?", "en": "And does it work?"},
 {"who": "B", "fr": "En partie. D'après l'ADEME, on gaspille encore environ dix millions de tonnes de nourriture par an. C'est énorme.", "en": "Partly. According to ADEME, we still waste about ten million tonnes of food a year. That's huge."},
 {"who": "A", "fr": "C'est une bonne loi. Bien qu'à mon avis, il faudrait aussi agir chez les particuliers !", "en": "It's a good law. Although in my opinion, we should also act in people's homes!"}
]},
"gist": [
 {"q": "Which supermarkets are concerned?", "options": ["All shops", "Over 400 m²", "Only chains"], "answer": 1},
 {"q": "What's the fine?", "options": ["375 €", "3,750 €", "37,500 €"], "answer": 1},
 {"q": "What's the goal of the law?", "options": ["Lower prices", "Fight food waste", "Help farmers"], "answer": 1}
],
"decode": [
 {"who": "A", "fr": "Les supermarchés de plus de quatre cents mètres carrés sont obligés de proposer leurs invendus.", "note": "mètres carrés = m². invendus = unsold goods. être obligé de = to be required to."},
 {"who": "A", "fr": "Les magasins ne respectant pas la loi risquent une amende.", "note": "Participe présent = qui ne respectent pas. Written/news style."},
 {"who": "B", "fr": "En gros, depuis 2016…", "note": "en gros = basically. The #1 word for starting a spoken summary."},
 {"who": "B", "fr": "L'objectif, c'est de lutter contre le gaspillage.", "note": "lutter contre = to fight. le gaspillage = waste."}
],
"grammar": "<p><b>Summarising (DELF skill)</b>:</p><table class='conj'><tr><td>1. Announce</td><td>En gros, … / Il s'agit de… / L'info, c'est que…</td></tr><tr><td>2. Key fact</td><td>who + what + when (simplify: <i>invendus → la nourriture qu'ils ne vendent pas</i>)</td></tr><tr><td>3. Number</td><td>Selon / D'après l'ADEME, environ…</td></tr><tr><td>4. Goal / cause</td><td>L'objectif, c'est de… / C'est parce que…</td></tr><tr><td>5. Your reaction</td><td>C'est une bonne loi, mais… / À mon avis…</td></tr></table><p>Rephrase, don't copy: <i>sont obligés de proposer → doivent donner; ne respectant pas → s'ils ne le font pas</i>.</p><p>Real fact: this is the <b>loi Garot</b> (February 2016). ADEME = the French environment and energy agency.</p><p><b>Week 20 recap</b>: gérondif (en + -ant), tout en + -ant, participe présent (recognition), news vocabulary.</p>",
"core": [
 {"en": "Did you know?", "fr": "Le saviez-vous ?"},
 {"en": "Since 2016, supermarkets have been obliged to…", "fr": "Depuis 2016, les supermarchés sont obligés de…"},
 {"en": "Shops not respecting the law.", "fr": "Les magasins ne respectant pas la loi."},
 {"en": "They face a fine.", "fr": "Ils risquent une amende."},
 {"en": "Did you hear the programme this morning?", "fr": "Tu as entendu l'émission ce matin ?"},
 {"en": "I missed it.", "fr": "Je l'ai ratée."},
 {"en": "Basically, since 2016…", "fr": "En gros, depuis 2016…"},
 {"en": "They have to give the food they don't sell.", "fr": "Ils doivent donner la nourriture qu'ils ne vendent pas.", "build": ["la nourriture qu'ils ne vendent pas", "ils doivent donner", "Ils doivent donner la nourriture qu'ils ne vendent pas."]},
 {"en": "Instead of throwing it away.", "fr": "Au lieu de la jeter."},
 {"en": "And if they don't?", "fr": "Et s'ils ne le font pas ?"},
 {"en": "The goal is to fight waste.", "fr": "L'objectif, c'est de lutter contre le gaspillage.", "build": ["de lutter contre le gaspillage", "l'objectif, c'est", "L'objectif, c'est de lutter contre le gaspillage."]},
 {"en": "Partly.", "fr": "En partie."},
 {"en": "We still waste about ten million tonnes a year.", "fr": "On gaspille encore environ dix millions de tonnes par an."},
 {"en": "It's about…", "fr": "Il s'agit de…"},
 {"en": "Although in my opinion, we should also act in homes.", "fr": "Bien qu'à mon avis, il faudrait aussi agir chez les particuliers."}
],
"speak": {"prompt": "Résume une info que tu as entendue ou lue cette semaine (dans n'importe quelle langue) en français, en 30–45 secondes : en gros, qui, quoi, quand, un chiffre, l'objectif, ta réaction.", "en": "Summarise a news item from this week in French, 30–45 seconds.", "model": "En gros, ma ville a décidé d'interdire les sacs en plastique dans les marchés à partir du mois prochain. Les commerçants qui ne respectent pas la règle paieront une amende. D'après la mairie, des tonnes de plastique finissent chaque semaine dans le lac. L'objectif, c'est de réduire la pollution de l'eau. À mon avis, c'est une bonne idée, mais il faudra proposer des sacs en tissu pas chers."},
"vocab": [
 {"fr": "en gros", "en": "basically / roughly"},
 {"fr": "il s'agit de", "en": "it's about"},
 {"fr": "résumer", "en": "to summarise"},
 {"fr": "un résumé", "en": "a summary"},
 {"fr": "Le saviez-vous ?", "en": "Did you know?"},
 {"fr": "les invendus", "en": "unsold goods"},
 {"fr": "alimentaire", "en": "food (adj.)"},
 {"fr": "consommable", "en": "edible / usable"},
 {"fr": "une association", "en": "a charity"},
 {"fr": "une amende", "en": "a fine"},
 {"fr": "risquer", "en": "to risk / face"},
 {"fr": "la loi", "en": "the law"},
 {"fr": "être obligé de", "en": "to be required to"},
 {"fr": "détruire", "en": "to destroy"},
 {"fr": "au lieu de", "en": "instead of"},
 {"fr": "une tonne", "en": "a tonne"},
 {"fr": "lutter contre", "en": "to fight against"},
 {"fr": "le gaspillage", "en": "waste"},
 {"fr": "d'après", "en": "according to"},
 {"fr": "les particuliers", "en": "private individuals / households"}
],
"practice": [
 {"q": "Detail: shop size > ___ m²", "answer": ["quatre cents", "400"]},
 {"q": "Detail: the fine = ___ euros (digits)", "answer": ["3750", "3 750"]},
 {"q": "___ gros, les supermarchés doivent… (basically)", "answer": "En"},
 {"q": "Il s'___ d'une loi contre le gaspillage.", "answer": "agit"},
 {"q": "Lutter ___ le gaspillage.", "answer": "contre"},
 {"q": "___ l'ADEME, … (according to)", "answer": ["D'après", "Selon"]},
 {"q": "Ils sont ___ de proposer leurs invendus. (required)", "answer": "obligés"},
 {"q": "Les magasins ne ___ pas la loi… (respecter, participe)", "answer": "respectant"},
 {"q": "Au ___ de la jeter. (instead)", "answer": "lieu"},
 {"q": "Bien qu'il ___ tard… (être)", "answer": "soit"}
]
});
