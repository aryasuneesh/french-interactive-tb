FTB.b1.register({
"id": "b32d1", "week": 32, "day": 1, "title": "Parlez-moi de vous",
"goal": "Answer « Parlez-moi de vous » in 90 seconds: present career path with depuis / pendant / il y a, experience and current role.",
"voices": {"A": "fr-FR-DeniseNeural", "B": "fr-FR-RemyMultilingualNeural"},
"dialogue": {"scene": "A job interview at a logistics company in Lyon. HR manager Madame Bertrand (A) interviews Aditya (B) for a supply-chain analyst position.", "lines": [
 {"who": "A", "fr": "Bonjour monsieur, asseyez-vous. Pour commencer, parlez-moi un peu de vous.", "en": "Hello, have a seat. To start, tell me a bit about yourself."},
 {"who": "B", "fr": "Bien sûr. Je m'appelle Aditya Rao, j'ai vingt-neuf ans, et je suis ingénieur industriel de formation. J'ai fait mes études à Pune, en Inde.", "en": "Of course. My name is Aditya Rao, I'm twenty-nine, and I'm an industrial engineer by training. I studied in Pune, India."},
 {"who": "B", "fr": "Après mon diplôme, j'ai travaillé pendant trois ans chez un fabricant de pièces automobiles, où je gérais les stocks de deux usines.", "en": "After my degree, I worked for three years at a car parts manufacturer, where I managed the stock of two factories."},
 {"who": "B", "fr": "Il y a deux ans, je suis arrivé en France pour un master en logistique à Grenoble. Depuis un an, je travaille comme analyste chez un distributeur, en CDD.", "en": "Two years ago, I came to France for a master's in logistics in Grenoble. For a year, I've been working as an analyst at a distributor, on a fixed-term contract."},
 {"who": "A", "fr": "Et qu'est-ce que vous faites concrètement, dans ce poste ?", "en": "And what do you actually do in this job?"},
 {"who": "B", "fr": "J'analyse les données de livraison et je propose des solutions pour réduire les délais. Par exemple, j'ai réorganisé les tournées d'un entrepôt, ce qui a permis de gagner une demi-journée par semaine.", "en": "I analyse delivery data and propose solutions to cut lead times. For example, I reorganised the routes of a warehouse, which saved half a day a week."},
 {"who": "A", "fr": "Intéressant. Et pourquoi vous voulez changer ?", "en": "Interesting. And why do you want to change?"},
 {"who": "B", "fr": "Mon contrat se termine en juin, et je cherche un poste en CDI, avec plus de responsabilités, dans une entreprise internationale comme la vôtre.", "en": "My contract ends in June, and I'm looking for a permanent position with more responsibility, in an international company like yours."}
]},
"gist": [
 {"q": "Where did Aditya study his master's?", "options": ["Pune", "Grenoble", "Lyon"], "answer": 1},
 {"q": "What did his warehouse reorganisation save?", "options": ["Half a day a week", "Ten percent of costs", "Two employees"], "answer": 0},
 {"q": "What type of contract is he looking for?", "options": ["CDD", "CDI (permanent)", "Internship"], "answer": 1}
],
"decode": [
 {"who": "B", "fr": "… je suis ingénieur industriel de formation.", "note": "de formation = by training. No article before professions: je suis ingénieur."},
 {"who": "B", "fr": "… j'ai travaillé pendant trois ans chez un fabricant…, où je gérais les stocks…", "note": "pendant + finished period (PC). Imparfait for the ongoing responsibility."},
 {"who": "B", "fr": "Il y a deux ans, je suis arrivé en France… Depuis un an, je travaille…", "note": "il y a = ago (point in the past); depuis + PRESENT = for / since (still true)."},
 {"who": "B", "fr": "… en CDD. … un poste en CDI…", "note": "CDD = contrat à durée déterminée (fixed-term); CDI = contrat à durée indéterminée (permanent)."}
],
"grammar": "<p><b>« Parlez-moi de vous »</b> — 90-second structure: <b>who → past → present → why you're here</b>.</p><table class='conj'><tr><td>who</td><td>Je suis … de formation. · J'ai … ans d'expérience dans…</td></tr><tr><td>past (PC + imparfait)</td><td>J'ai travaillé <b>pendant</b> trois ans chez…, où je <b>gérais</b>…</td></tr><tr><td>time markers</td><td><b>il y a</b> deux ans (ago) · <b>depuis</b> un an + présent (for, still) · <b>pendant</b> trois ans (finished)</td></tr><tr><td>present + example</td><td>Actuellement, je… Par exemple, j'ai…, ce qui a permis de…</td></tr><tr><td>why this job</td><td>Je cherche… · Votre entreprise m'intéresse parce que…</td></tr></table><p>⚠ No article with professions after être: <i>je suis analyste</i> (not « un analyste »), unless there's an adjective: <i>je suis un analyste rigoureux</i>.</p>",
"core": [
 {"en": "Tell me a bit about yourself.", "fr": "Parlez-moi un peu de vous."},
 {"en": "I'm an industrial engineer by training.", "fr": "Je suis ingénieur industriel de formation."},
 {"en": "I studied in Pune.", "fr": "J'ai fait mes études à Pune."},
 {"en": "I worked for three years at a manufacturer.", "fr": "J'ai travaillé pendant trois ans chez un fabricant."},
 {"en": "Where I managed the stock of two factories.", "fr": "Où je gérais les stocks de deux usines."},
 {"en": "Two years ago, I came to France.", "fr": "Il y a deux ans, je suis arrivé en France."},
 {"en": "For a year, I've been working as an analyst.", "fr": "Depuis un an, je travaille comme analyste.", "build": ["comme analyste", "depuis un an, je travaille", "Depuis un an, je travaille comme analyste."]},
 {"en": "What do you actually do?", "fr": "Qu'est-ce que vous faites concrètement ?"},
 {"en": "I analyse delivery data.", "fr": "J'analyse les données de livraison."},
 {"en": "I propose solutions to cut lead times.", "fr": "Je propose des solutions pour réduire les délais."},
 {"en": "Which saved half a day a week.", "fr": "Ce qui a permis de gagner une demi-journée par semaine.", "build": ["de gagner une demi-journée par semaine", "ce qui a permis", "Ce qui a permis de gagner une demi-journée par semaine."]},
 {"en": "Why do you want to change?", "fr": "Pourquoi vous voulez changer ?"},
 {"en": "My contract ends in June.", "fr": "Mon contrat se termine en juin."},
 {"en": "I'm looking for a permanent position.", "fr": "Je cherche un poste en CDI."},
 {"en": "In an international company like yours.", "fr": "Dans une entreprise internationale comme la vôtre."}
],
"speak": {"prompt": "Réponds à « Parlez-moi de vous » en 90 secondes pour un poste qui t'intéresse : formation, expérience (pendant, il y a, depuis), un exemple concret de réussite (ce qui a permis de…), et pourquoi tu postules.", "en": "Answer 'Tell me about yourself' in 90 seconds with depuis / il y a / pendant and a concrete success.", "model": "Je m'appelle Priya, je suis développeuse web de formation. J'ai fait mes études à Bangalore, puis j'ai travaillé pendant quatre ans dans une start-up de paiement en ligne, où je développais l'application mobile. Il y a un an, j'ai rejoint une banque comme cheffe de projet. Depuis, je gère une équipe de cinq personnes. Par exemple, nous avons refait le site client, ce qui a permis de réduire les appels au service client de vingt pour cent. Aujourd'hui, je souhaiterais travailler en France, dans une entreprise qui a un impact social, comme la vôtre."},
"vocab": [
 {"fr": "un entretien d'embauche", "en": "a job interview"},
 {"fr": "de formation", "en": "by training"},
 {"fr": "faire ses études", "en": "to study (at university)"},
 {"fr": "un diplôme", "en": "a degree / diploma"},
 {"fr": "un fabricant", "en": "a manufacturer"},
 {"fr": "gérer", "en": "to manage"},
 {"fr": "les stocks", "en": "stock / inventory"},
 {"fr": "une usine", "en": "a factory"},
 {"fr": "un distributeur", "en": "a distributor"},
 {"fr": "un CDD", "en": "a fixed-term contract"},
 {"fr": "un CDI", "en": "a permanent contract"},
 {"fr": "concrètement", "en": "in practice / actually"},
 {"fr": "les données", "en": "data"},
 {"fr": "réduire les délais", "en": "to cut lead times"},
 {"fr": "une tournée", "en": "a (delivery) route"},
 {"fr": "ce qui a permis de", "en": "which made it possible to"},
 {"fr": "se terminer", "en": "to end"},
 {"fr": "rejoindre", "en": "to join"},
 {"fr": "postuler", "en": "to apply"},
 {"fr": "actuellement", "en": "currently"}
],
"practice": [
 {"q": "Je suis ingénieur de ___. (by training)", "answer": "formation"},
 {"q": "J'ai travaillé ___ trois ans chez Renault. (for, finished)", "answer": "pendant"},
 {"q": "___ deux ans, je suis arrivé en France. (ago)", "answer": "Il y a"},
 {"q": "___ un an, je travaille comme analyste. (for, still)", "answer": "Depuis"},
 {"q": "Je ___ les stocks de deux usines. (gérer, imparfait)", "answer": "gérais"},
 {"q": "Ce qui a ___ de gagner une demi-journée. (made it possible)", "answer": "permis"},
 {"q": "Je cherche un poste en ___. (permanent contract)", "answer": "CDI"},
 {"q": "Une entreprise comme la ___. (yours, formal)", "answer": "vôtre"},
 {"q": "Je suis ___ analyste rigoureux. (article needed with adjective)", "answer": "un"},
 {"q": "Mon contrat se ___ en juin. (ends)", "answer": "termine"}
]
});
