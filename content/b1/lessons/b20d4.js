FTB.b1.register({
"id": "b20d4", "week": 20, "day": 4, "title": "La grève",
"goal": "Understand a strike announcement and discuss its impact; vocabulary of strikes, unions and transport.",
"voices": {"A": "fr-FR-YvesNeural", "B": "fr-FR-YvetteNeural"},
"dialogue": {"scene": "A radio flash about a transport strike (A), then colleagues Marc (A) and Léa (B) discuss how to get to work.", "lines": [
 {"who": "A", "fr": "Flash info. À l'appel de plusieurs syndicats, une grève touchera les transports parisiens jeudi. La RATP prévoit un métro sur trois sur la plupart des lignes. Les lignes 1 et 14, automatiques, fonctionneront normalement.", "en": "News flash. At the call of several unions, a strike will hit Paris transport on Thursday. The RATP expects one metro in three on most lines. Lines 1 and 14, which are automatic, will run normally."},
 {"who": "B", "fr": "Encore une grève ! Je vais faire comment jeudi, moi ? J'habite sur la ligne 8.", "en": "Another strike! How am I going to manage on Thursday? I live on line 8."},
 {"who": "A", "fr": "Tu peux télétravailler, non ? En prévenant ton chef aujourd'hui.", "en": "You can work from home, can't you? If you tell your boss today."},
 {"who": "B", "fr": "J'ai une réunion avec un client. Je vais y aller à vélo, en partant tôt.", "en": "I have a meeting with a client. I'll go by bike, leaving early."},
 {"who": "A", "fr": "Douze kilomètres à vélo ! Bon courage. Ils font grève pour quoi, cette fois ?", "en": "Twelve kilometres by bike! Good luck. What are they striking for this time?"},
 {"who": "B", "fr": "Pour les salaires. Les conducteurs demandent une augmentation de cinq pour cent. La direction propose deux.", "en": "For wages. The drivers are asking for a five percent rise. Management is offering two."},
 {"who": "A", "fr": "Moi, je les comprends. Avec l'inflation, tout a augmenté.", "en": "I understand them. With inflation, everything has gone up."},
 {"who": "B", "fr": "Oui, tout en étant agacée, je les soutiens aussi. Mais pourvu que ça ne dure pas une semaine !", "en": "Yes, while being annoyed, I support them too. But let's hope it doesn't last a week!"}
]},
"gist": [
 {"q": "When is the strike?", "options": ["Tuesday", "Thursday", "All week"], "answer": 1},
 {"q": "Which lines will run normally?", "options": ["1 and 14", "8 and 14", "None"], "answer": 0},
 {"q": "What are the drivers asking for?", "options": ["Shorter hours", "A 5% rise", "More staff"], "answer": 1}
],
"decode": [
 {"who": "A", "fr": "À l'appel de plusieurs syndicats, une grève touchera les transports.", "note": "à l'appel de = at the call of. toucher = to affect. Classic strike-news formula."},
 {"who": "A", "fr": "La RATP prévoit un métro sur trois.", "note": "un sur trois = one in three. Key info in strike news: the ratio."},
 {"who": "A", "fr": "Tu peux télétravailler, non ? En prévenant ton chef aujourd'hui.", "note": "Gérondif = condition: if you tell…"},
 {"who": "B", "fr": "Je les soutiens aussi.", "note": "soutenir = to support. je soutiens [sutjɛ̃]."}
],
"grammar": "<p><b>Strike and social news vocabulary</b>:</p><table class='conj'><tr><td>faire grève / être en grève</td><td>to strike / be on strike</td></tr><tr><td>un syndicat</td><td>a union</td></tr><tr><td>la direction</td><td>management</td></tr><tr><td>une manifestation (une manif)</td><td>a demonstration</td></tr><tr><td>les revendications</td><td>demands</td></tr><tr><td>un préavis de grève</td><td>strike notice</td></tr><tr><td>perturbé / le trafic sera perturbé</td><td>disrupted</td></tr><tr><td>un sur deux / trois</td><td>one in two / three</td></tr></table><p>Expressing a nuanced reaction: <i>tout en étant agacé, je les soutiens; je les comprends, mais…; pourvu que ça ne dure pas</i>.</p>",
"core": [
 {"en": "A strike will hit Paris transport on Thursday.", "fr": "Une grève touchera les transports parisiens jeudi.", "build": ["les transports parisiens jeudi", "une grève touchera", "Une grève touchera les transports parisiens jeudi."]},
 {"en": "At the call of several unions.", "fr": "À l'appel de plusieurs syndicats."},
 {"en": "One metro in three on most lines.", "fr": "Un métro sur trois sur la plupart des lignes."},
 {"en": "They will run normally.", "fr": "Elles fonctionneront normalement."},
 {"en": "Another strike!", "fr": "Encore une grève !"},
 {"en": "How am I going to manage?", "fr": "Je vais faire comment ?"},
 {"en": "If you tell your boss today.", "fr": "En prévenant ton chef aujourd'hui."},
 {"en": "I'll go by bike, leaving early.", "fr": "Je vais y aller à vélo, en partant tôt."},
 {"en": "Good luck.", "fr": "Bon courage."},
 {"en": "What are they striking for?", "fr": "Ils font grève pour quoi ?"},
 {"en": "The drivers are asking for a five percent rise.", "fr": "Les conducteurs demandent une augmentation de cinq pour cent."},
 {"en": "Management is offering two.", "fr": "La direction en propose deux."},
 {"en": "With inflation, everything has gone up.", "fr": "Avec l'inflation, tout a augmenté."},
 {"en": "While being annoyed, I support them.", "fr": "Tout en étant agacée, je les soutiens.", "build": ["je les soutiens", "tout en étant agacée", "Tout en étant agacée, je les soutiens."]},
 {"en": "Let's hope it doesn't last a week!", "fr": "Pourvu que ça ne dure pas une semaine !"}
],
"speak": {"prompt": "Une grève des transports est annoncée demain. Explique comment tu vas t'organiser (gérondif), pourquoi les gens font grève, et donne ton opinion nuancée.", "en": "A transport strike is announced. Explain how you'll manage, why people strike, and give a nuanced opinion.", "model": "Demain, il y a une grève des trains. Je vais m'organiser en partant à six heures en bus, ou en faisant du covoiturage avec une collègue. Les cheminots font grève pour leurs retraites : ils ne veulent pas travailler deux ans de plus. Tout en étant un peu énervé, je les comprends : c'est un métier difficile. Mais je pense que les syndicats et le gouvernement devraient discuter avant de bloquer tout le pays."},
"vocab": [
 {"fr": "une grève", "en": "a strike"},
 {"fr": "faire grève", "en": "to go on strike"},
 {"fr": "un gréviste", "en": "a striker"},
 {"fr": "un syndicat", "en": "a union"},
 {"fr": "la direction", "en": "management"},
 {"fr": "une manifestation", "en": "a demonstration"},
 {"fr": "les revendications", "en": "demands"},
 {"fr": "un préavis", "en": "notice"},
 {"fr": "perturbé / perturbée", "en": "disrupted"},
 {"fr": "fonctionner", "en": "to work / run"},
 {"fr": "la plupart de", "en": "most of"},
 {"fr": "un conducteur", "en": "a driver"},
 {"fr": "un cheminot", "en": "a railway worker"},
 {"fr": "les salaires", "en": "wages"},
 {"fr": "l'inflation", "en": "inflation"},
 {"fr": "soutenir", "en": "to support"},
 {"fr": "agacé / agacée", "en": "annoyed"},
 {"fr": "le covoiturage", "en": "car-sharing"},
 {"fr": "télétravailler", "en": "to work from home"},
 {"fr": "Bon courage !", "en": "Good luck! / Hang in there!"}
],
"practice": [
 {"q": "Strike day: ___ (jeudi / mardi)", "answer": "jeudi"},
 {"q": "Ratio: un métro sur ___", "answer": ["trois", "3"]},
 {"q": "Les conducteurs font ___ pour les salaires.", "answer": "grève"},
 {"q": "Un ___ = a union", "answer": "syndicat"},
 {"q": "Je vais y aller à vélo en ___ tôt. (partir)", "answer": "partant"},
 {"q": "Tout en étant agacée, je les ___. (soutenir)", "answer": "soutiens"},
 {"q": "Pourvu que ça ne ___ pas une semaine. (durer, subj.)", "answer": "dure"},
 {"q": "Le trafic sera ___. (disrupted)", "answer": "perturbé"},
 {"q": "À l'___ de plusieurs syndicats…", "answer": "appel"},
 {"q": "La ___ propose deux pour cent. (management)", "answer": "direction"}
]
});
