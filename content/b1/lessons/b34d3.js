FTB.b1.register({
"id": "b34d3", "week": 34, "day": 3, "title": "En Suisse",
"goal": "Understand Swiss French (Suisse romande): septante, huitante, nonante; natel, bancomat, votation, panosse; a slower rhythm and Swiss politeness.",
"voices": {"A": "fr-CH-FabriceNeural", "B": "fr-CH-ArianeNeural"},
"dialogue": {"scene": "Lausanne. Priya, newly arrived for a job, asks her colleague Nicolas (A) and his wife Sandrine (B) for practical tips.", "lines": [
 {"who": "A", "fr": "Alors, Priya, tu t'habitues à Lausanne ? Tu as déjà un natel suisse ?", "en": "So, Priya, are you getting used to Lausanne? Do you have a Swiss mobile yet?"},
 {"who": "B", "fr": "Nicolas, plus personne ne dit natel, à part toi ! Les jeunes disent portable.", "en": "Nicolas, nobody says natel any more except you! Young people say portable."},
 {"who": "A", "fr": "Bon, bon. Pour l'argent, tu trouves des bancomats partout. Et ici, on paie en francs suisses, pas en euros.", "en": "OK, OK. For money, you'll find cash machines everywhere. And here, we pay in Swiss francs, not euros."},
 {"who": "B", "fr": "Et attention aux chiffres : à Lausanne, on dit septante, huitante et nonante. Le loyer de ton studio, c'est combien ?", "en": "And watch out for numbers: in Lausanne, we say septante, huitante and nonante. How much is your studio's rent?"},
 {"who": "A", "fr": "Mille huit cent nonante francs ? C'est normal pour Lausanne, malheureusement.", "en": "One thousand eight hundred and ninety francs? That's normal for Lausanne, unfortunately."},
 {"who": "B", "fr": "Autre chose : le dimanche, presque tous les magasins sont fermés. Et on évite de faire du bruit : pas de machine à laver le dimanche dans beaucoup d'immeubles !", "en": "Another thing: on Sundays, almost all shops are closed. And we avoid making noise: no washing machine on Sundays in many buildings!"},
 {"who": "A", "fr": "Et en juin, il y a une votation. Les Suisses votent plusieurs fois par an sur des sujets précis. C'est la démocratie directe.", "en": "And in June, there's a referendum. The Swiss vote several times a year on specific issues. It's direct democracy."},
 {"who": "B", "fr": "Bon, viens souper chez nous vendredi. On fera une fondue. Ce sera plus sympa que ton studio vide !", "en": "Right, come for supper at ours on Friday. We'll make a fondue. It'll be nicer than your empty studio!"}
]},
"gist": [
 {"q": "What's a « natel »?", "options": ["A bank", "A mobile phone (old Swiss word)", "A bus pass"], "answer": 1},
 {"q": "How do they say 80 in Lausanne?", "options": ["Quatre-vingts", "Huitante", "Octante"], "answer": 1},
 {"q": "What is a « votation »?", "options": ["A Swiss vote / referendum", "A holiday", "A tax"], "answer": 0}
],
"decode": [
 {"who": "B", "fr": "… à Lausanne, on dit septante, huitante et nonante.", "note": "huitante (80) is used in the cantons of Vaud, Valais and Fribourg; Geneva and others use quatre-vingts."},
 {"who": "A", "fr": "Mille huit cent nonante francs ?", "note": "1 890 CHF. Swiss francs (CHF): Switzerland is not in the euro zone."},
 {"who": "B", "fr": "… pas de machine à laver le dimanche dans beaucoup d'immeubles !", "note": "Many Swiss building rules (règlement de maison) restrict noise on Sundays and at night."},
 {"who": "A", "fr": "Les Suisses votent plusieurs fois par an sur des sujets précis.", "note": "Votation = popular vote on a specific issue; usually up to four voting dates a year."}
],
"grammar": "<p><b>Swiss French (Suisse romande) — quick guide</b>:</p><table class='conj'><tr><td>numbers</td><td>septante · <b>huitante</b> (Vaud, Valais, Fribourg) · nonante</td></tr><tr><td>meals</td><td>déjeuner · dîner · souper (like Belgium)</td></tr><tr><td>words</td><td>un natel (mobile, dated) · un bancomat (cash machine) · une votation (popular vote) · une panosse (mop) · un cornet (bag) · septante-cinq centimes</td></tr><tr><td>style</td><td>often slower, calm rhythm · « service ! » (you're welcome, in some regions) · « adieu » as hello (Vaud, Valais, informal)</td></tr></table><p>Switzerland has four national languages: German, French, Italian, Romansh. French is spoken in the west (Suisse romande).</p>",
"core": [
 {"en": "Are you getting used to Lausanne?", "fr": "Tu t'habitues à Lausanne ?"},
 {"en": "Do you have a Swiss mobile yet?", "fr": "Tu as déjà un natel suisse ?"},
 {"en": "Nobody says that any more, except you!", "fr": "Plus personne ne dit ça, à part toi !"},
 {"en": "You'll find cash machines everywhere.", "fr": "Tu trouves des bancomats partout."},
 {"en": "Here, we pay in Swiss francs, not euros.", "fr": "Ici, on paie en francs suisses, pas en euros.", "build": ["pas en euros", "ici, on paie en francs suisses", "Ici, on paie en francs suisses, pas en euros."]},
 {"en": "Watch out for numbers.", "fr": "Attention aux chiffres."},
 {"en": "How much is your studio's rent?", "fr": "Le loyer de ton studio, c'est combien ?"},
 {"en": "That's normal for Lausanne, unfortunately.", "fr": "C'est normal pour Lausanne, malheureusement."},
 {"en": "On Sundays, almost all shops are closed.", "fr": "Le dimanche, presque tous les magasins sont fermés."},
 {"en": "We avoid making noise.", "fr": "On évite de faire du bruit."},
 {"en": "In June, there's a popular vote.", "fr": "En juin, il y a une votation."},
 {"en": "The Swiss vote several times a year.", "fr": "Les Suisses votent plusieurs fois par an."},
 {"en": "It's direct democracy.", "fr": "C'est la démocratie directe."},
 {"en": "Come for supper at ours on Friday.", "fr": "Viens souper chez nous vendredi."},
 {"en": "We'll make a fondue.", "fr": "On fera une fondue."}
],
"speak": {"prompt": "Tu viens de t'installer en Suisse romande. Écris un message vocal à un(e) ami(e) en France pour expliquer trois différences pratiques (monnaie, nombres, dimanche, votations) et deux mots suisses que tu as appris.", "en": "Voice message to a friend in France: three practical differences and two Swiss words.", "model": "Salut Léa ! Ça y est, je suis à Lausanne. Trois choses m'ont surprise. D'abord, ici, on paie en francs suisses, et tout est cher : mon studio coûte mille huit cents francs. Ensuite, les nombres : on dit septante, huitante et nonante, c'est plus simple que quatre-vingt-dix-neuf ! Et le dimanche, tout est fermé, et il ne faut pas faire de bruit. J'ai appris deux mots : un bancomat, c'est un distributeur de billets, et un natel, c'est un portable, mais seulement chez les gens d'un certain âge. Bisous !"},
"vocab": [
 {"fr": "la Suisse romande", "en": "French-speaking Switzerland"},
 {"fr": "s'habituer à", "en": "to get used to"},
 {"fr": "un natel (CH)", "en": "a mobile phone (dated)"},
 {"fr": "un bancomat (CH)", "en": "a cash machine"},
 {"fr": "un distributeur de billets", "en": "a cash machine (France)"},
 {"fr": "le franc suisse (CHF)", "en": "the Swiss franc"},
 {"fr": "huitante (CH)", "en": "eighty"},
 {"fr": "un canton", "en": "a canton (Swiss state)"},
 {"fr": "une votation (CH)", "en": "a popular vote"},
 {"fr": "la démocratie directe", "en": "direct democracy"},
 {"fr": "voter", "en": "to vote"},
 {"fr": "une panosse (CH)", "en": "a mop"},
 {"fr": "un cornet (CH)", "en": "a (plastic) bag"},
 {"fr": "éviter de", "en": "to avoid"},
 {"fr": "faire du bruit", "en": "to make noise"},
 {"fr": "un immeuble", "en": "a block of flats"},
 {"fr": "une fondue", "en": "a fondue"},
 {"fr": "à part (toi)", "en": "except (you)"},
 {"fr": "presque", "en": "almost"},
 {"fr": "Ça y est.", "en": "That's it. / Done."}
],
"practice": [
 {"q": "80 in Lausanne = ___", "answer": "huitante"},
 {"q": "1 890 in Lausanne = mille huit cent ___", "answer": "nonante"},
 {"q": "Swiss cash machine = un ___", "answer": "bancomat"},
 {"q": "Swiss popular vote = une ___", "answer": "votation"},
 {"q": "Ici, on paie en francs ___.", "answer": "suisses"},
 {"q": "Tu t'___ à Lausanne ? (getting used)", "answer": "habitues"},
 {"q": "On ___ de faire du bruit. (avoid)", "answer": "évite"},
 {"q": "Plus personne ne dit natel, à ___ toi. (except)", "answer": "part"},
 {"q": "Viens ___ chez nous vendredi. (have supper)", "answer": "souper"},
 {"q": "Le dimanche, ___ tous les magasins sont fermés. (almost)", "answer": "presque"}
]
});
