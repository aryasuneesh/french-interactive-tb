FTB.b1.register({
"id": "b20d3", "week": 20, "day": 3, "title": "Le journal du jour",
"goal": "Follow a short radio news bulletin (RFI facile style): dense nouns, no fillers, fast pace.",
"voices": {"A": "fr-FR-HenriNeural", "B": "fr-FR-DeniseNeural"},
"dialogue": {"scene": "A one-minute radio news bulletin. Two presenters: Paul (A) and Sophie (B).", "lines": [
 {"who": "A", "fr": "Il est sept heures. Bonjour, voici les titres de l'actualité.", "en": "It's seven o'clock. Good morning, here are the headlines."},
 {"who": "B", "fr": "En France, le gouvernement a présenté hier un plan pour réduire le prix des transports en commun. Les abonnements de train baisseront de quinze pour cent dès le mois de mars.", "en": "In France, the government yesterday presented a plan to reduce public transport prices. Train passes will drop by fifteen percent from March."},
 {"who": "A", "fr": "À l'international, des élections législatives se tiennent aujourd'hui au Sénégal. Plus de sept millions d'électeurs sont appelés aux urnes.", "en": "Internationally, legislative elections are being held today in Senegal. More than seven million voters are called to the polls."},
 {"who": "B", "fr": "Santé : une nouvelle étude montre que les Français dorment en moyenne six heures quarante par nuit, soit environ une heure et demie de moins qu'il y a cinquante ans.", "en": "Health: a new study shows that the French sleep an average of 6 hours 40 per night, about an hour and a half less than fifty years ago."},
 {"who": "A", "fr": "Sport : en football, Lyon s'est imposé deux buts à un face à Marseille, hier soir, au terme d'un match très disputé.", "en": "Sport: in football, Lyon beat Marseille two goals to one last night, at the end of a hard-fought match."},
 {"who": "B", "fr": "Et la météo : des orages sont attendus cet après-midi dans le sud-est. Ailleurs, le soleil dominera, avec des températures comprises entre dix-huit et vingt-quatre degrés.", "en": "And the weather: storms are expected this afternoon in the south-east. Elsewhere, sun will dominate, with temperatures between 18 and 24 degrees."},
 {"who": "A", "fr": "C'était le journal. Prochain rendez-vous à huit heures.", "en": "That was the news. Next bulletin at eight."}
]},
"gist": [
 {"q": "By how much will train passes drop?", "options": ["5%", "15%", "50%"], "answer": 1},
 {"q": "Where are elections being held?", "options": ["Mali", "Senegal", "Morocco"], "answer": 1},
 {"q": "Who won the football match?", "options": ["Lyon, 2–1", "Marseille, 2–1", "A draw"], "answer": 0}
],
"decode": [
 {"who": "B", "fr": "Les abonnements de train baisseront de quinze pour cent dès le mois de mars.", "note": "baisser de = to drop by. dès = from / as early as. News uses the future a lot."},
 {"who": "A", "fr": "Plus de sept millions d'électeurs sont appelés aux urnes.", "note": "appelés aux urnes = called to vote. plus de = more than [plydə]."},
 {"who": "B", "fr": "… soit environ une heure et demie de moins qu'il y a cinquante ans.", "note": "soit [swa] = that is / i.e. (in news). Not the subjunctive!"},
 {"who": "A", "fr": "Lyon s'est imposé deux buts à un face à Marseille.", "note": "s'imposer = to win. deux buts à un = 2–1. face à = against."}
],
"grammar": "<p><b>News register</b>:</p><table class='conj'><tr><td>structure</td><td>Rubric (<i>En France / À l'international / Santé / Sport / Météo</i>) → fact → number → detail</td></tr><tr><td>tenses</td><td>passé composé (yesterday), présent (today), futur (planned)</td></tr><tr><td>passive / nouns</td><td><i>des élections se tiennent, les électeurs sont appelés, une étude montre</i></td></tr><tr><td>key connectors</td><td><i>soit</i> (i.e.), <i>dès</i> (from), <i>selon</i> (according to), <i>en moyenne</i> (on average), <i>au terme de</i> (at the end of)</td></tr></table><p>🎧 Strategy: after each rubric word, write 3 things: <b>who / what / number</b>.</p>",
"core": [
 {"en": "Here are the headlines.", "fr": "Voici les titres de l'actualité."},
 {"en": "The government presented a plan.", "fr": "Le gouvernement a présenté un plan."},
 {"en": "To reduce public transport prices.", "fr": "Pour réduire le prix des transports en commun."},
 {"en": "Train passes will drop by fifteen percent.", "fr": "Les abonnements de train baisseront de quinze pour cent.", "build": ["baisseront de quinze pour cent", "les abonnements de train", "Les abonnements de train baisseront de quinze pour cent."]},
 {"en": "From March.", "fr": "Dès le mois de mars."},
 {"en": "Elections are being held today.", "fr": "Des élections se tiennent aujourd'hui."},
 {"en": "More than seven million voters.", "fr": "Plus de sept millions d'électeurs."},
 {"en": "A new study shows that…", "fr": "Une nouvelle étude montre que…"},
 {"en": "On average.", "fr": "En moyenne."},
 {"en": "An hour and a half less than fifty years ago.", "fr": "Une heure et demie de moins qu'il y a cinquante ans."},
 {"en": "Lyon beat Marseille 2–1.", "fr": "Lyon s'est imposé deux buts à un face à Marseille.", "build": ["face à Marseille", "Lyon s'est imposé deux buts à un", "Lyon s'est imposé deux buts à un face à Marseille."]},
 {"en": "A hard-fought match.", "fr": "Un match très disputé."},
 {"en": "Storms are expected this afternoon.", "fr": "Des orages sont attendus cet après-midi."},
 {"en": "Between 18 and 24 degrees.", "fr": "Entre dix-huit et vingt-quatre degrés."},
 {"en": "Next bulletin at eight.", "fr": "Prochain rendez-vous à huit heures."}
],
"speak": {"prompt": "Présente un mini-journal de 45 secondes avec quatre rubriques : En France (ou dans ton pays), International, Sport, Météo. Utilise des chiffres.", "en": "Present a 45-second mini news bulletin with four sections and numbers.", "model": "Il est vingt heures, voici les titres. En Inde, le gouvernement a annoncé aujourd'hui la construction de trois nouvelles lignes de métro à Bombay. Les travaux commenceront dès janvier. À l'international, le Japon a accueilli hier plus de cent mille touristes en une seule journée, un record. Sport : en cricket, l'Inde s'est imposée face à l'Australie. Et la météo : de fortes pluies sont attendues au Kerala, avec des températures autour de vingt-huit degrés."},
"vocab": [
 {"fr": "l'actualité", "en": "the news / current affairs"},
 {"fr": "les titres", "en": "the headlines"},
 {"fr": "le journal (télévisé / radio)", "en": "the news bulletin"},
 {"fr": "le gouvernement", "en": "the government"},
 {"fr": "les transports en commun", "en": "public transport"},
 {"fr": "un abonnement", "en": "a subscription / pass"},
 {"fr": "baisser / augmenter", "en": "to go down / up"},
 {"fr": "dès", "en": "from / as early as"},
 {"fr": "une élection", "en": "an election"},
 {"fr": "un électeur / une électrice", "en": "a voter"},
 {"fr": "aux urnes", "en": "to the polls"},
 {"fr": "une étude", "en": "a study"},
 {"fr": "en moyenne", "en": "on average"},
 {"fr": "soit", "en": "i.e. / that is"},
 {"fr": "s'imposer", "en": "to win"},
 {"fr": "un but", "en": "a goal"},
 {"fr": "disputé / disputée", "en": "hard-fought"},
 {"fr": "un orage", "en": "a storm"},
 {"fr": "comprises entre … et …", "en": "ranging between … and …"},
 {"fr": "selon", "en": "according to"}
],
"practice": [
 {"q": "News: train passes drop by ___ percent", "answer": ["quinze", "15"]},
 {"q": "News: voters in Senegal = plus de ___ millions", "answer": ["sept", "7"]},
 {"q": "News: average sleep = six heures ___", "answer": ["quarante", "40"]},
 {"q": "Les prix ___ de 15 % dès mars. (baisser, futur)", "answer": "baisseront"},
 {"q": "___ le mois de mars (from)", "answer": "Dès"},
 {"q": "Les Français dorment en ___ 6 h 40. (on average)", "answer": "moyenne"},
 {"q": "Une heure et demie de moins, ___ 90 minutes. (i.e.)", "answer": "soit"},
 {"q": "Lyon s'est ___ face à Marseille. (won)", "answer": "imposé"},
 {"q": "Des orages sont ___ cet après-midi. (expected)", "answer": "attendus"},
 {"q": "___ une étude, … (according to)", "answer": "Selon"}
]
});
