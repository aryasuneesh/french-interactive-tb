FTB.b1.register({
"id": "b36d1", "week": 36, "day": 1, "title": "Stratégies CO",
"goal": "Listening-paper strategy: predict from the questions, catch numbers, times and opinions, and use the two hearings differently. Practise on a fast, natural announcement and a phone message.",
"voices": {"A": "fr-FR-YvesNeural", "B": "fr-FR-YvetteNeural"},
"dialogue": {"scene": "Two practice recordings in exam style (fictional). Recording 1: a station announcement. Recording 2: a voicemail from a friend. Listen once with only the questions, then again with the text.", "lines": [
 {"who": "A", "fr": "Mesdames et messieurs, votre attention s'il vous plaît. En raison d'un incident technique, le TER à destination de Grenoble, prévu à quatorze heures douze, partira avec un retard d'environ vingt-cinq minutes.", "en": "Ladies and gentlemen, your attention please. Due to a technical incident, the regional train to Grenoble, scheduled at 14:12, will leave about twenty-five minutes late."},
 {"who": "A", "fr": "Il partira de la voie B, et non de la voie D comme indiqué. Les voyageurs en correspondance pour Chambéry sont invités à se présenter au guichet. Nous vous prions de nous excuser pour ce désagrément.", "en": "It will leave from platform B, not platform D as shown. Passengers connecting to Chambéry are asked to go to the ticket office. We apologise for the inconvenience."},
 {"who": "B", "fr": "Salut, c'est Inès ! Écoute, pour samedi, changement de programme : le resto italien est complet, du coup j'ai réservé au libanais, rue des Carmes, à vingt heures trente au lieu de vingt heures.", "en": "Hi, it's Inès! Listen, for Saturday, change of plan: the Italian restaurant is full, so I booked the Lebanese one, rue des Carmes, at 8:30 instead of 8."},
 {"who": "B", "fr": "Par contre, Hugo ne pourra pas venir, il est malade. On sera donc cinq, pas six. Et c'est l'anniversaire de Zoé, alors n'oublie pas : chacun met dix euros pour le cadeau. Je pensais à un bon pour un cours de poterie, elle en parle depuis des mois. Rappelle-moi si t'as une autre idée. Bisous !", "en": "However, Hugo can't come, he's ill. So we'll be five, not six. And it's Zoé's birthday, so don't forget: everyone puts in ten euros for the present. I was thinking of a voucher for a pottery class, she's been talking about it for months. Call me back if you have another idea. Love!"}
]},
"gist": [
 {"q": "Rec. 1: how late will the train be?", "options": ["About 12 minutes", "About 25 minutes", "About 45 minutes"], "answer": 1},
 {"q": "Rec. 1: which platform?", "options": ["B", "D", "Not given"], "answer": 0},
 {"q": "Rec. 2: why did Inès change restaurant?", "options": ["Too expensive", "The Italian one is full", "Zoé doesn't like Italian"], "answer": 1},
 {"q": "Rec. 2: how many people will come?", "options": ["Five", "Six", "Seven"], "answer": 0}
],
"decode": [
 {"who": "A", "fr": "… prévu à quatorze heures douze, partira avec un retard d'environ vingt-cinq minutes.", "note": "Trap: two numbers close together (14 h 12, 25 min). Note both with their label."},
 {"who": "A", "fr": "Il partira de la voie B, et non de la voie D comme indiqué.", "note": "« et non » = correction. The exam asks for the NEW information."},
 {"who": "B", "fr": "… à vingt heures trente au lieu de vingt heures.", "note": "« au lieu de » = instead of. Old info comes AFTER it."},
 {"who": "B", "fr": "On sera donc cinq, pas six.", "note": "Changes are the favourite exam questions: listen for par contre, finalement, au lieu de, et non."}
],
"grammar": "<p><b>DELF B1 listening paper</b>: about 25 minutes, 3 exercises, 25 points. Each recording is played twice.</p><table class='conj'><tr><td>before</td><td>read every question; underline <b>who / when / how much / why</b>; guess the situation</td></tr><tr><td>1st hearing</td><td>global idea + easy answers; keywords only</td></tr><tr><td>between</td><td>answer what you can; mark the gaps</td></tr><tr><td>2nd hearing</td><td>gaps only; check numbers and changes</td></tr></table><p><b>Signal words</b>: change (au lieu de, et non, finalement, par contre) · cause (en raison de, à cause de, suite à) · opinion (je trouve, à mon avis, selon) · contrast (mais, en revanche, pourtant).</p><p>Never leave a question blank: a guess can score.</p>",
"core": [
 {"en": "Your attention please.", "fr": "Votre attention s'il vous plaît."},
 {"en": "Due to a technical incident…", "fr": "En raison d'un incident technique…"},
 {"en": "The train to Grenoble, scheduled at 14:12…", "fr": "Le train à destination de Grenoble, prévu à quatorze heures douze…"},
 {"en": "It will leave about twenty-five minutes late.", "fr": "Il partira avec un retard d'environ vingt-cinq minutes.", "build": ["avec un retard d'environ vingt-cinq minutes", "il partira", "Il partira avec un retard d'environ vingt-cinq minutes."]},
 {"en": "From platform B, not platform D.", "fr": "De la voie B, et non de la voie D."},
 {"en": "Connecting passengers are asked to go to the ticket office.", "fr": "Les voyageurs en correspondance sont invités à se présenter au guichet."},
 {"en": "We apologise for the inconvenience.", "fr": "Nous vous prions de nous excuser pour ce désagrément."},
 {"en": "Change of plan.", "fr": "Changement de programme."},
 {"en": "The Italian restaurant is full.", "fr": "Le resto italien est complet."},
 {"en": "At 8:30 instead of 8.", "fr": "À vingt heures trente au lieu de vingt heures."},
 {"en": "Hugo can't come, he's ill.", "fr": "Hugo ne pourra pas venir, il est malade."},
 {"en": "So we'll be five, not six.", "fr": "On sera donc cinq, pas six."},
 {"en": "Everyone puts in ten euros for the present.", "fr": "Chacun met dix euros pour le cadeau."},
 {"en": "She's been talking about it for months.", "fr": "Elle en parle depuis des mois."},
 {"en": "Call me back if you have another idea.", "fr": "Rappelle-moi si t'as une autre idée."}
],
"speak": {"prompt": "Réécoute le message d'Inès sans lire, puis résume-le en 30 secondes comme si tu le transmettais à Hugo : où, quand, combien de personnes, quoi apporter, quelle idée de cadeau. Utilise au lieu de et finalement.", "en": "Summarise Inès's message from memory in 30 seconds.", "model": "Inès a appelé pour samedi. Finalement, on ne va pas à l'italien, il est complet : elle a réservé au restaurant libanais, rue des Carmes, à vingt heures trente au lieu de vingt heures. Toi, tu es malade, donc on sera cinq. C'est l'anniversaire de Zoé : chacun donne dix euros, et Inès pense lui offrir un cours de poterie."},
"vocab": [
 {"fr": "en raison de", "en": "due to"},
 {"fr": "un incident technique", "en": "a technical incident"},
 {"fr": "à destination de", "en": "bound for"},
 {"fr": "prévu / prévue à", "en": "scheduled at"},
 {"fr": "environ", "en": "about"},
 {"fr": "la voie", "en": "the platform / track"},
 {"fr": "et non", "en": "and not (correction)"},
 {"fr": "comme indiqué", "en": "as shown"},
 {"fr": "en correspondance", "en": "connecting"},
 {"fr": "le guichet", "en": "the ticket office / counter"},
 {"fr": "un désagrément", "en": "an inconvenience"},
 {"fr": "un TER", "en": "a regional train"},
 {"fr": "changement de programme", "en": "change of plan"},
 {"fr": "complet / complète", "en": "full (booked)"},
 {"fr": "au lieu de", "en": "instead of"},
 {"fr": "un bon (cadeau)", "en": "a (gift) voucher"},
 {"fr": "la poterie", "en": "pottery"},
 {"fr": "une écoute", "en": "a hearing / listen"},
 {"fr": "repérer", "en": "to spot"},
 {"fr": "deviner", "en": "to guess"}
],
"practice": [
 {"q": "Rec. 1 detail: scheduled departure = 14 h ___", "answer": ["12", "douze"]},
 {"q": "Rec. 1 detail: delay ≈ ___ minutes", "answer": ["25", "vingt-cinq"]},
 {"q": "Rec. 1 detail: connecting passengers go to the ___", "answer": "guichet"},
 {"q": "Rec. 2 detail: new time = ___ h 30", "answer": ["20", "vingt"]},
 {"q": "Rec. 2 detail: each person gives ___ euros", "answer": ["10", "dix"]},
 {"q": "Rec. 2 detail: gift idea = a ___ class", "answer": ["poterie", "pottery"]},
 {"q": "En ___ d'un incident technique… (due to)", "answer": "raison"},
 {"q": "À vingt heures trente au ___ de vingt heures.", "answer": "lieu"},
 {"q": "Nous vous prions de nous excuser pour ce ___.", "answer": "désagrément"},
 {"q": "Elle en parle ___ des mois. (for)", "answer": "depuis"}
]
});
