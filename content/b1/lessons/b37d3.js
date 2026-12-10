FTB.b1.register({
"id": "b37d3", "week": 37, "day": 3, "title": "Mock #2 (écrits)",
"goal": "Timed written mock #2: a fast radio interview (two hearings), then a formal letter of complaint/request (160+ words, 45 min).",
"voices": {"A": "fr-FR-DeniseNeural", "B": "fr-FR-RemyMultilingualNeural"},
"dialogue": {"scene": "Mock #2 (fictional). Listening document: a radio interview with a city official about a new bike-sharing scheme. Then the writing task. No transcript for the first two hearings.", "lines": [
 {"who": "A", "fr": "Bonjour Monsieur Garnier. Votre ville lance le mois prochain un nouveau service de vélos en libre-service. Comment ça va fonctionner ?", "en": "Hello Mr Garnier. Your town is launching a new bike-sharing service next month. How will it work?"},
 {"who": "B", "fr": "Alors, on aura trois cents vélos, dont la moitié électriques, répartis dans quarante stations. On prend un vélo avec l'application ou avec sa carte de transport, et on le dépose dans n'importe quelle station.", "en": "So, we'll have three hundred bikes, half of them electric, spread across forty stations. You take a bike with the app or your transport card, and leave it at any station."},
 {"who": "A", "fr": "Et les tarifs ?", "en": "And the prices?"},
 {"who": "B", "fr": "L'abonnement annuel coûtera trente euros, et la première demi-heure de chaque trajet sera gratuite. Pour les étudiants et les demandeurs d'emploi, ce sera quinze euros par an.", "en": "The annual subscription will cost thirty euros, and the first half-hour of each trip will be free. For students and jobseekers, it'll be fifteen euros a year."},
 {"who": "A", "fr": "Certains habitants craignent les vols et les dégradations. Que leur répondez-vous ?", "en": "Some residents fear theft and vandalism. What do you say to them?"},
 {"who": "B", "fr": "C'est une inquiétude légitime. Les vélos sont équipés d'un GPS, et chaque utilisateur est responsable du vélo pendant son trajet. Dans les villes qui ont ce système, les vols ont beaucoup diminué en quelques années.", "en": "It's a legitimate concern. The bikes are fitted with GPS, and each user is responsible for the bike during their trip. In towns that have this system, thefts have fallen a lot within a few years."},
 {"who": "A", "fr": "Sujet d'expression écrite. Vous êtes abonné(e) à ce service depuis trois mois. Il n'y a jamais de vélo électrique disponible dans la station près de chez vous, et l'application ne fonctionne pas bien. Vous écrivez au service client pour exprimer votre mécontentement et demander des solutions. Cent soixante mots minimum.", "en": "Writing task. You've subscribed to this service for three months. There's never an electric bike available at the station near your home, and the app doesn't work well. You write to customer service to express your dissatisfaction and ask for solutions. 160 words minimum."}
]},
"gist": [
 {"q": "How many bikes will there be?", "options": ["40", "300", "150"], "answer": 1},
 {"q": "How much is the standard annual subscription?", "options": ["€15", "€30", "€45"], "answer": 1},
 {"q": "What do some residents fear?", "options": ["Noise", "Theft and vandalism", "Higher taxes"], "answer": 1}
],
"decode": [
 {"who": "B", "fr": "… trois cents vélos, dont la moitié électriques, répartis dans quarante stations.", "note": "dont = including / of which. 300 bikes, 150 electric, 40 stations: three numbers in one sentence."},
 {"who": "B", "fr": "… la première demi-heure de chaque trajet sera gratuite.", "note": "Detail question: « Combien de temps peut-on rouler gratuitement ? » → 30 min."},
 {"who": "B", "fr": "Pour les étudiants et les demandeurs d'emploi, ce sera quinze euros par an.", "note": "demandeur d'emploi = jobseeker. Reduced price: €15."},
 {"who": "B", "fr": "C'est une inquiétude légitime.", "note": "Officials often concede before answering. The real answer follows: GPS + user responsibility."}
],
"grammar": "<p><b>Complaint letter plan</b> (160–200 words):</p><table class='conj'><tr><td>header</td><td>Madame, Monsieur,</td></tr><tr><td>1 · context</td><td>Abonné(e) à votre service depuis…, je me permets de vous écrire au sujet de…</td></tr><tr><td>2 · problem 1 + fact</td><td>En effet, depuis…, il n'y a jamais… (dates, places)</td></tr><tr><td>3 · problem 2 + consequence</td><td>De plus, l'application… Par conséquent, j'ai dû…</td></tr><tr><td>4 · request</td><td>Je souhaiterais donc que vous… (subj.) · Je vous serais reconnaissant(e) de…</td></tr><tr><td>close</td><td>Dans l'attente de votre réponse, je vous prie d'agréer…</td></tr></table><p>Tone: firm but polite. Facts, not insults. One conditional of politeness, one subjunctive.</p>",
"core": [
 {"en": "A new bike-sharing service.", "fr": "Un nouveau service de vélos en libre-service."},
 {"en": "Three hundred bikes, half of them electric.", "fr": "Trois cents vélos, dont la moitié électriques."},
 {"en": "Spread across forty stations.", "fr": "Répartis dans quarante stations."},
 {"en": "You leave it at any station.", "fr": "On le dépose dans n'importe quelle station."},
 {"en": "The annual subscription will cost thirty euros.", "fr": "L'abonnement annuel coûtera trente euros."},
 {"en": "The first half-hour will be free.", "fr": "La première demi-heure sera gratuite."},
 {"en": "For students and jobseekers.", "fr": "Pour les étudiants et les demandeurs d'emploi."},
 {"en": "Some residents fear theft.", "fr": "Certains habitants craignent les vols."},
 {"en": "It's a legitimate concern.", "fr": "C'est une inquiétude légitime."},
 {"en": "Each user is responsible for the bike.", "fr": "Chaque utilisateur est responsable du vélo."},
 {"en": "Thefts have fallen a lot.", "fr": "Les vols ont beaucoup diminué."},
 {"en": "As a subscriber for three months…", "fr": "Abonné à votre service depuis trois mois…"},
 {"en": "To express my dissatisfaction.", "fr": "Pour exprimer mon mécontentement."},
 {"en": "I would like you to find a solution.", "fr": "Je souhaiterais que vous trouviez une solution.", "build": ["que vous trouviez une solution", "je souhaiterais", "Je souhaiterais que vous trouviez une solution."]},
 {"en": "I would be grateful if you could reply quickly.", "fr": "Je vous serais reconnaissant de me répondre rapidement."}
],
"speak": {"prompt": "Écris ta lettre de réclamation (45 min, 160–200 mots) puis lis-la à voix haute. Vérifie : contexte, deux problèmes avec faits, une conséquence, une demande au subjonctif, une formule de politesse au conditionnel, la formule finale.", "en": "Write and read your 160–200-word complaint letter, then check it against the plan.", "model": "Madame, Monsieur, abonné à votre service de vélos en libre-service depuis trois mois, je me permets de vous écrire pour exprimer mon mécontentement. En effet, il n'y a presque jamais de vélo électrique disponible à la station de la place Carnot, près de chez moi. Depuis septembre, j'ai vérifié chaque matin vers huit heures : sur vingt jours, j'ai trouvé un vélo électrique seulement trois fois. De plus, l'application se bloque souvent au moment du paiement. Par conséquent, j'ai dû prendre le bus et je suis arrivé en retard au travail à plusieurs reprises. Je souhaiterais donc que vous ajoutiez des vélos électriques dans cette station et que vous corrigiez les problèmes de l'application. Par ailleurs, je vous serais reconnaissant de m'accorder un mois d'abonnement gratuit en compensation. Dans l'attente de votre réponse, je vous prie d'agréer, Madame, Monsieur, l'expression de mes salutations distinguées."},
"vocab": [
 {"fr": "le libre-service", "en": "self-service"},
 {"fr": "des vélos en libre-service", "en": "bike sharing"},
 {"fr": "dont", "en": "including / of which"},
 {"fr": "la moitié", "en": "half"},
 {"fr": "réparti / répartie", "en": "spread / distributed"},
 {"fr": "déposer", "en": "to leave / drop off"},
 {"fr": "n'importe quel / quelle", "en": "any"},
 {"fr": "un abonnement annuel", "en": "an annual subscription"},
 {"fr": "une demi-heure", "en": "half an hour"},
 {"fr": "un demandeur d'emploi", "en": "a jobseeker"},
 {"fr": "un vol", "en": "a theft"},
 {"fr": "les dégradations", "en": "vandalism / damage"},
 {"fr": "une inquiétude", "en": "a concern"},
 {"fr": "légitime", "en": "legitimate"},
 {"fr": "équipé de", "en": "fitted with"},
 {"fr": "le mécontentement", "en": "dissatisfaction"},
 {"fr": "se bloquer", "en": "to freeze / crash"},
 {"fr": "à plusieurs reprises", "en": "on several occasions"},
 {"fr": "être reconnaissant(e) de", "en": "to be grateful for"},
 {"fr": "en compensation", "en": "as compensation"}
],
"practice": [
 {"q": "Doc detail: number of stations = ___", "answer": ["40", "quarante"]},
 {"q": "Doc detail: electric bikes = la ___ des vélos", "answer": "moitié"},
 {"q": "Doc detail: free time per trip = ___ minutes", "answer": ["30", "trente"]},
 {"q": "Doc detail: price for jobseekers = ___ € per year", "answer": ["15", "quinze"]},
 {"q": "Trois cents vélos, ___ la moitié électriques.", "answer": "dont"},
 {"q": "On le dépose dans n'___ quelle station.", "answer": "importe"},
 {"q": "Je souhaiterais que vous ___ une solution. (trouver)", "answer": "trouviez"},
 {"q": "Je vous ___ reconnaissant de me répondre. (être, cond.)", "answer": "serais"},
 {"q": "Je suis arrivé en retard à plusieurs ___.", "answer": "reprises"},
 {"q": "Pour exprimer mon ___. (dissatisfaction)", "answer": "mécontentement"}
]
});
