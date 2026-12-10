FTB.b1.register({
"id": "b36d2", "week": 36, "day": 2, "title": "Stratégies CE",
"goal": "Reading-paper strategy: match people's needs to offers (criteria grid), and answer questions on an opinion article (true/false + justification, reformulation).",
"voices": {"A": "fr-FR-DeniseNeural", "B": "fr-FR-HenriNeural"},
"dialogue": {"scene": "Exam-style reading text, read aloud (fictional). Read the text first in silence; then listen for the structure: problem, viewpoints, the author's opinion.", "lines": [
 {"who": "A", "fr": "Les cantines scolaires passent au végétarien : une bonne idée ?", "en": "School canteens go vegetarian: a good idea?"},
 {"who": "B", "fr": "Depuis 2019, la loi impose aux cantines scolaires françaises de proposer au moins un menu végétarien par semaine. Certaines villes sont allées plus loin et proposent désormais une option végétarienne tous les jours.", "en": "Since 2019, the law has required French school canteens to offer at least one vegetarian menu a week. Some towns have gone further and now offer a vegetarian option every day."},
 {"who": "B", "fr": "Pour leurs défenseurs, ces menus présentent deux avantages : ils réduisent l'impact environnemental des repas et ils permettent de mieux payer la viande servie les autres jours, en choisissant des produits locaux ou bio.", "en": "For their supporters, these menus have two advantages: they reduce the environmental impact of meals and they make it possible to pay more for the meat served on other days, by choosing local or organic products."},
 {"who": "B", "fr": "Les critiques, eux, mettent en avant la nutrition. Selon certains parents, un enfant ne mangerait pas assez de protéines sans viande. Les nutritionnistes rappellent pourtant qu'un repas à base de lentilles, d'œufs ou de fromage peut être tout aussi équilibré, à condition d'être bien préparé.", "en": "Critics, for their part, emphasise nutrition. According to some parents, a child supposedly wouldn't eat enough protein without meat. Nutritionists point out, however, that a meal based on lentils, eggs or cheese can be just as balanced, provided it's well prepared."},
 {"who": "B", "fr": "Mais le vrai problème est peut-être ailleurs : le gaspillage. Quand le plat végétarien est fade, les élèves le laissent dans l'assiette. La réussite de la mesure dépend donc moins du menu que du talent des cuisiniers et de leur formation.", "en": "But the real problem may lie elsewhere: waste. When the vegetarian dish is bland, pupils leave it on the plate. The success of the measure therefore depends less on the menu than on the cooks' skill and training."}
]},
"gist": [
 {"q": "What has the law required since 2019?", "options": ["Vegetarian food every day", "At least one vegetarian menu a week", "No meat on Fridays"], "answer": 1},
 {"q": "What do critics worry about?", "options": ["Cost", "Nutrition / protein", "Taste only"], "answer": 1},
 {"q": "According to the author, success depends mainly on…", "options": ["The menu", "The cooks' skill and training", "The parents"], "answer": 1}
],
"decode": [
 {"who": "B", "fr": "Depuis 2019, la loi impose aux cantines scolaires françaises de proposer au moins un menu végétarien par semaine.", "note": "True: loi EGalim (trial from Nov. 2019, made permanent in 2021)."},
 {"who": "B", "fr": "Selon certains parents, un enfant ne mangerait pas assez de protéines…", "note": "Conditional = the author reports the view without taking it on. Exam: « Vrai ou faux : l'auteur pense que… » → FAUX."},
 {"who": "B", "fr": "Les nutritionnistes rappellent pourtant qu'un repas… peut être tout aussi équilibré…", "note": "pourtant = signal of a counter-argument. Usually the answer to a justification question."},
 {"who": "B", "fr": "La réussite de la mesure dépend donc moins du menu que du talent des cuisiniers…", "note": "donc + conclusion = the author's opinion. Last paragraph often holds it."}
],
"grammar": "<p><b>DELF B1 reading paper</b>: 45 minutes, 2 exercises, 25 points.</p><table class='conj'><tr><td>Exercise type 1: match needs to offers</td><td>make a grid: one row per criterion (price, place, date, age…), one column per offer; tick ✔ / ✘. Pick the offer with all ✔.</td></tr><tr><td>Exercise type 2: article</td><td>skim title + first and last paragraph · find the author's opinion (donc, en fait, le vrai problème) · separate reported views (selon, conditionnel)</td></tr><tr><td>Vrai / Faux + justification</td><td>copy the <b>exact</b> short phrase from the text that proves it; no answer without justification = 0</td></tr><tr><td>reformulation</td><td>the question uses synonyms: impose = oblige · fade = sans goût · gaspillage = nourriture jetée</td></tr></table>",
"core": [
 {"en": "School canteens go vegetarian.", "fr": "Les cantines scolaires passent au végétarien."},
 {"en": "The law requires canteens to offer a vegetarian menu.", "fr": "La loi impose aux cantines de proposer un menu végétarien.", "build": ["de proposer un menu végétarien", "la loi impose aux cantines", "La loi impose aux cantines de proposer un menu végétarien."]},
 {"en": "At least once a week.", "fr": "Au moins une fois par semaine."},
 {"en": "Some towns have gone further.", "fr": "Certaines villes sont allées plus loin."},
 {"en": "For their supporters, these menus have two advantages.", "fr": "Pour leurs défenseurs, ces menus présentent deux avantages."},
 {"en": "They reduce the environmental impact of meals.", "fr": "Ils réduisent l'impact environnemental des repas."},
 {"en": "Local or organic products.", "fr": "Des produits locaux ou bio."},
 {"en": "Critics emphasise nutrition.", "fr": "Les critiques mettent en avant la nutrition."},
 {"en": "A child supposedly wouldn't eat enough protein.", "fr": "Un enfant ne mangerait pas assez de protéines."},
 {"en": "A meal can be just as balanced.", "fr": "Un repas peut être tout aussi équilibré."},
 {"en": "Provided it's well prepared.", "fr": "À condition d'être bien préparé."},
 {"en": "The real problem may lie elsewhere.", "fr": "Le vrai problème est peut-être ailleurs."},
 {"en": "When the dish is bland, pupils leave it.", "fr": "Quand le plat est fade, les élèves le laissent."},
 {"en": "Success depends less on the menu than on the cooks.", "fr": "La réussite dépend moins du menu que des cuisiniers.", "build": ["que des cuisiniers", "la réussite dépend moins du menu", "La réussite dépend moins du menu que des cuisiniers."]},
 {"en": "Their training.", "fr": "Leur formation."}
],
"speak": {"prompt": "Résume l'article en 4 phrases (sujet, deux arguments pour, l'argument contre et sa réponse, l'avis de l'auteur), sans recopier : reformule avec tes propres mots. Puis donne ton avis en deux phrases.", "en": "Summarise the article in four sentences in your own words, then give your view.", "model": "L'article parle des repas végétariens à la cantine, obligatoires une fois par semaine en France depuis 2019. Leurs partisans disent qu'ils sont meilleurs pour la planète et qu'ils permettent d'acheter de la viande de meilleure qualité. Certains parents ont peur que les enfants manquent de protéines, mais les spécialistes répondent qu'un repas sans viande peut être équilibré. Pour l'auteur, le plus important, c'est que les plats soient bons, sinon ils finissent à la poubelle. Personnellement, je suis d'accord : en Inde, beaucoup de gens sont végétariens et mangent très bien. Il faut simplement former les cuisiniers."},
"vocab": [
 {"fr": "une cantine scolaire", "en": "a school canteen"},
 {"fr": "imposer à qqn de", "en": "to require sb to"},
 {"fr": "proposer", "en": "to offer"},
 {"fr": "désormais", "en": "from now on / now"},
 {"fr": "aller plus loin", "en": "to go further"},
 {"fr": "un défenseur", "en": "a supporter"},
 {"fr": "présenter un avantage", "en": "to have an advantage"},
 {"fr": "réduire", "en": "to reduce"},
 {"fr": "bio", "en": "organic"},
 {"fr": "mettre en avant", "en": "to emphasise"},
 {"fr": "les protéines", "en": "protein"},
 {"fr": "les lentilles", "en": "lentils"},
 {"fr": "équilibré / équilibrée", "en": "balanced"},
 {"fr": "ailleurs", "en": "elsewhere"},
 {"fr": "le gaspillage", "en": "waste"},
 {"fr": "fade", "en": "bland"},
 {"fr": "la réussite", "en": "success"},
 {"fr": "la formation", "en": "training"},
 {"fr": "une justification", "en": "a justification"},
 {"fr": "reformuler", "en": "to rephrase"}
],
"practice": [
 {"q": "Text detail: since 2019, at least ___ vegetarian menu a week", "answer": ["un", "1", "one"]},
 {"q": "Vrai ou faux: l'auteur pense que les enfants manquent de protéines. → ___", "answer": ["faux", "false"]},
 {"q": "Justification word that signals the counter-argument: ___", "answer": "pourtant"},
 {"q": "Reformulation: fade = sans ___", "answer": "goût"},
 {"q": "Reformulation: le gaspillage = la nourriture ___ (thrown away)", "answer": "jetée"},
 {"q": "Reformulation: impose = ___ (obliges)", "answer": "oblige"},
 {"q": "Certaines villes sont ___ plus loin. (aller)", "answer": "allées"},
 {"q": "Les critiques mettent en ___ la nutrition.", "answer": "avant"},
 {"q": "Un enfant ne ___ pas assez de protéines. (manger, cond.)", "answer": "mangerait"},
 {"q": "La réussite dépend ___ du menu que des cuisiniers. (less)", "answer": "moins"}
]
});
