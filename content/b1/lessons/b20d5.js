FTB.b1.register({
"id": "b20d5", "week": 20, "day": 5, "title": "Résumer une info",
"goal": "Summarise a news item in your own words: who, what, where, when, why, numbers — in 30 seconds.",
"voices": {"A": "fr-FR-DeniseNeural", "B": "fr-FR-HenriNeural"},
"dialogue": {"scene": "A news item on a new law (A), then two friends: Thomas (B) summarises it for Émilie (A), who missed it.", "lines": [
 {"who": "A", "fr": "À partir du premier janvier, les supermarchés de plus de quatre cents mètres carrés devront donner leurs invendus alimentaires à des associations. Les magasins ne respectant pas la loi risquent une amende de dix mille euros. Selon le ministère, cette mesure permettra de redistribuer quarante mille tonnes de nourriture par an.", "en": "From 1st January, supermarkets over 400 square metres will have to give their unsold food to charities. Shops not respecting the law face a 10,000-euro fine. According to the ministry, this measure will make it possible to redistribute 40,000 tonnes of food a year."},
 {"who": "A", "fr": "Thomas, tu as entendu l'info ce matin ? Je l'ai ratée.", "en": "Thomas, did you hear the news this morning? I missed it."},
 {"who": "B", "fr": "Oui. En gros, à partir de janvier, les grands supermarchés seront obligés de donner la nourriture qu'ils ne vendent pas à des associations.", "en": "Yes. Basically, from January, big supermarkets will be obliged to give the food they don't sell to charities."},
 {"who": "A", "fr": "Et s'ils ne le font pas ?", "en": "And if they don't?"},
 {"who": "B", "fr": "Ils paieront une amende de dix mille euros. L'objectif, c'est de lutter contre le gaspillage.", "en": "They'll pay a 10,000-euro fine. The goal is to fight waste."},
 {"who": "A", "fr": "Ça représente combien de nourriture ?", "en": "How much food does that represent?"},
 {"who": "B", "fr": "D'après le ministère, environ quarante mille tonnes par an. C'est énorme.", "en": "According to the ministry, about 40,000 tonnes a year. That's huge."},
 {"who": "A", "fr": "C'est une bonne nouvelle. Bien qu'à mon avis, ce soit un peu tard !", "en": "That's good news. Although in my opinion, it's a bit late!"}
]},
"gist": [
 {"q": "Which supermarkets are concerned?", "options": ["All shops", "Over 400 m²", "Only chains"], "answer": 1},
 {"q": "What's the fine?", "options": ["1,000 €", "10,000 €", "40,000 €"], "answer": 1},
 {"q": "What's the goal of the law?", "options": ["Lower prices", "Fight food waste", "Help farmers"], "answer": 1}
],
"decode": [
 {"who": "A", "fr": "Les supermarchés de plus de quatre cents mètres carrés devront donner leurs invendus.", "note": "mètres carrés = m². invendus = unsold goods. devront = will have to."},
 {"who": "A", "fr": "Les magasins ne respectant pas la loi risquent une amende.", "note": "Participe présent = qui ne respectent pas. Written/news style."},
 {"who": "B", "fr": "En gros, à partir de janvier…", "note": "en gros = basically. The #1 word for starting a spoken summary."},
 {"who": "B", "fr": "L'objectif, c'est de lutter contre le gaspillage.", "note": "lutter contre = to fight. le gaspillage = waste."}
],
"grammar": "<p><b>Summarising (DELF skill)</b>:</p><table class='conj'><tr><td>1. Announce</td><td>En gros, … / Il s'agit de… / L'info, c'est que…</td></tr><tr><td>2. Key fact</td><td>who + what + when (simplify: <i>invendus → la nourriture qu'ils ne vendent pas</i>)</td></tr><tr><td>3. Number</td><td>Selon / D'après le ministère, environ…</td></tr><tr><td>4. Goal / cause</td><td>L'objectif, c'est de… / C'est parce que…</td></tr><tr><td>5. Your reaction</td><td>C'est une bonne nouvelle, mais… / À mon avis…</td></tr></table><p>Rephrase, don't copy: <i>devront → seront obligés de; ne respectant pas → s'ils ne le font pas</i>.</p><p><b>Week 20 recap</b>: gérondif (en + -ant), tout en + -ant, participe présent (recognition), news vocabulary.</p>",
"core": [
 {"en": "From 1st January.", "fr": "À partir du premier janvier."},
 {"en": "They will have to give their unsold food.", "fr": "Ils devront donner leurs invendus alimentaires."},
 {"en": "Shops not respecting the law.", "fr": "Les magasins ne respectant pas la loi."},
 {"en": "They face a fine.", "fr": "Ils risquent une amende."},
 {"en": "Did you hear the news this morning?", "fr": "Tu as entendu l'info ce matin ?"},
 {"en": "I missed it.", "fr": "Je l'ai ratée."},
 {"en": "Basically, from January…", "fr": "En gros, à partir de janvier…"},
 {"en": "They'll be obliged to give the food they don't sell.", "fr": "Ils seront obligés de donner la nourriture qu'ils ne vendent pas.", "build": ["la nourriture qu'ils ne vendent pas", "ils seront obligés de donner", "Ils seront obligés de donner la nourriture qu'ils ne vendent pas."]},
 {"en": "And if they don't?", "fr": "Et s'ils ne le font pas ?"},
 {"en": "The goal is to fight waste.", "fr": "L'objectif, c'est de lutter contre le gaspillage.", "build": ["de lutter contre le gaspillage", "l'objectif, c'est", "L'objectif, c'est de lutter contre le gaspillage."]},
 {"en": "How much food does that represent?", "fr": "Ça représente combien de nourriture ?"},
 {"en": "According to the ministry, about 40,000 tonnes.", "fr": "D'après le ministère, environ quarante mille tonnes."},
 {"en": "That's huge.", "fr": "C'est énorme."},
 {"en": "It's about…", "fr": "Il s'agit de…"},
 {"en": "Although in my opinion it's a bit late.", "fr": "Bien qu'à mon avis, ce soit un peu tard."}
],
"speak": {"prompt": "Résume une info que tu as entendue ou lue cette semaine (dans n'importe quelle langue) en français, en 30–45 secondes : en gros, qui, quoi, quand, un chiffre, l'objectif, ta réaction.", "en": "Summarise a news item from this week in French, 30–45 seconds.", "model": "En gros, la ville de Pune a décidé d'interdire les sacs en plastique dans tous les marchés à partir du mois prochain. Les commerçants qui ne respectent pas la règle paieront une amende de cinq mille roupies. D'après la mairie, la ville produit environ cent tonnes de déchets plastiques par jour. L'objectif, c'est de réduire la pollution des rivières. À mon avis, c'est une bonne idée, mais il faudra proposer des sacs en tissu pas chers."},
"vocab": [
 {"fr": "en gros", "en": "basically / roughly"},
 {"fr": "il s'agit de", "en": "it's about"},
 {"fr": "résumer", "en": "to summarise"},
 {"fr": "un résumé", "en": "a summary"},
 {"fr": "à partir de", "en": "from (date)"},
 {"fr": "les invendus", "en": "unsold goods"},
 {"fr": "alimentaire", "en": "food (adj.)"},
 {"fr": "la nourriture", "en": "food"},
 {"fr": "une association", "en": "a charity"},
 {"fr": "une amende", "en": "a fine"},
 {"fr": "risquer", "en": "to risk / face"},
 {"fr": "la loi", "en": "the law"},
 {"fr": "le ministère", "en": "the ministry"},
 {"fr": "une mesure", "en": "a measure"},
 {"fr": "redistribuer", "en": "to redistribute"},
 {"fr": "une tonne", "en": "a tonne"},
 {"fr": "lutter contre", "en": "to fight against"},
 {"fr": "le gaspillage", "en": "waste"},
 {"fr": "d'après", "en": "according to"},
 {"fr": "un mètre carré", "en": "a square metre"}
],
"practice": [
 {"q": "News detail: shop size > ___ m²", "answer": ["quatre cents", "400"]},
 {"q": "News detail: food redistributed = ___ tonnes per year", "answer": ["quarante mille", "40000", "40 000"]},
 {"q": "___ gros, les supermarchés devront… (basically)", "answer": "En"},
 {"q": "Il s'___ d'une nouvelle loi.", "answer": "agit"},
 {"q": "Lutter ___ le gaspillage.", "answer": "contre"},
 {"q": "___ le ministère, … (according to)", "answer": ["D'après", "Selon"]},
 {"q": "Ils ___ donner leurs invendus. (devoir, futur)", "answer": "devront"},
 {"q": "Les magasins ne ___ pas la loi… (respecter, participe)", "answer": "respectant"},
 {"q": "Ils risquent une ___. (fine)", "answer": "amende"},
 {"q": "Bien que ce ___ un peu tard. (être)", "answer": "soit"}
]
});
