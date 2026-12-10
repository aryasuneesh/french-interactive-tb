FTB.b1.register({
"id": "b21d4", "week": 21, "day": 4, "title": "Des chiffres",
"goal": "Catch numbers, percentages and statistics in a documentary-style recording.",
"voices": {"A": "fr-FR-YvesNeural", "B": "fr-FR-DeniseNeural"},
"dialogue": {"scene": "A short documentary on French household waste. Narrator (A) and an expert, Dr Anne Morel (B).", "lines": [
 {"who": "A", "fr": "Chaque Français produit en moyenne cinq cent quatre-vingts kilos de déchets par an. C'est deux fois plus qu'en 1960.", "en": "Each French person produces on average 580 kilos of waste a year. That's twice as much as in 1960."},
 {"who": "B", "fr": "Le problème, c'est que moins de la moitié de ces déchets est recyclée. Le reste est brûlé ou enfoui.", "en": "The problem is that less than half of this waste is recycled. The rest is burnt or buried."},
 {"who": "A", "fr": "Et les emballages ? Ils représentent près de la moitié du volume de nos poubelles.", "en": "And packaging? It represents nearly half the volume of our bins."},
 {"who": "B", "fr": "Exactement. Le plastique, par exemple : en France, à peine vingt-cinq pour cent des emballages en plastique sont recyclés, contre plus de cinquante pour cent en Allemagne.", "en": "Exactly. Plastic, for example: in France, barely 25% of plastic packaging is recycled, compared with over 50% in Germany."},
 {"who": "A", "fr": "Quant à la nourriture, dix millions de tonnes sont gaspillées chaque année, soit environ cent cinquante euros par personne.", "en": "As for food, ten million tonnes are wasted every year, about 150 euros per person."},
 {"who": "B", "fr": "Ce qui est encourageant, c'est que depuis 2024, le tri des biodéchets est obligatoire pour tous les foyers.", "en": "What's encouraging is that since 2024, sorting food waste has been compulsory for all households."},
 {"who": "A", "fr": "L'objectif fixé par la loi en 2015 : réduire de moitié la quantité de déchets enfouis d'ici 2025, par rapport à 2010.", "en": "The goal set by law in 2015: halve the amount of buried waste by 2025, compared with 2010."}
]},
"gist": [
 {"q": "How much waste per person per year?", "options": ["58 kg", "380 kg", "580 kg"], "answer": 2},
 {"q": "How much waste is recycled?", "options": ["Less than half", "Three quarters", "Almost all"], "answer": 0},
 {"q": "What has been compulsory since 2024?", "options": ["Sorting food waste", "Paying for each bin", "Buying in bulk"], "answer": 0}
],
"decode": [
 {"who": "A", "fr": "Cinq cent quatre-vingts kilos de déchets par an.", "note": "580 = cinq cent quatre-vingts. Write digits as you hear: 5 / 100 / 80."},
 {"who": "B", "fr": "Moins de la moitié de ces déchets est recyclée.", "note": "moins de la moitié = less than half. un tiers = 1/3, la moitié = 1/2, un quart = 1/4, les trois quarts = 3/4."},
 {"who": "B", "fr": "À peine vingt-cinq pour cent, contre plus de cinquante pour cent en Allemagne.", "note": "à peine = barely. contre = compared with (in stats)."},
 {"who": "A", "fr": "Réduire de moitié… d'ici 2025.", "note": "réduire de moitié = to halve. d'ici = by (deadline)."}
],
"grammar": "<p><b>Statistics language</b>:</p><table class='conj'><tr><td>fractions</td><td>la moitié (1/2), un tiers (1/3), un quart (1/4), les deux tiers, les trois quarts</td></tr><tr><td>change</td><td>augmenter / progresser / baisser / diminuer <b>de</b> 40 % (by)</td></tr><tr><td>comparison</td><td>deux fois plus que, contre 50 % en Allemagne, par rapport à</td></tr><tr><td>approximation</td><td>environ, près de, à peine, plus de, moins de, en moyenne</td></tr><tr><td>deadline</td><td><b>d'ici</b> 2030 (by 2030)</td></tr></table><p>Agreement: <i>un tiers des déchets <b>est</b> recyclé</i> (or <b>sont</b> — both accepted).</p><p>🎧 Big numbers: 1 000 = mille, 1 000 000 = un million (de), 1 000 000 000 = un milliard (de).</p>",
"core": [
 {"en": "Each person produces 580 kilos a year.", "fr": "Chaque personne produit cinq cent quatre-vingts kilos par an."},
 {"en": "That's twice as much as in 1960.", "fr": "C'est deux fois plus qu'en mille neuf cent soixante."},
 {"en": "Less than half is recycled.", "fr": "Moins de la moitié est recyclée."},
 {"en": "The rest is burnt or buried.", "fr": "Le reste est brûlé ou enfoui."},
 {"en": "Nearly half the volume of our bins.", "fr": "Près de la moitié du volume de nos poubelles.", "build": ["du volume de nos poubelles", "près de la moitié", "Près de la moitié du volume de nos poubelles."]},
 {"en": "Barely 25% is recycled.", "fr": "À peine vingt-cinq pour cent sont recyclés."},
 {"en": "Compared with over 50% in Germany.", "fr": "Contre plus de cinquante pour cent en Allemagne."},
 {"en": "As for food…", "fr": "Quant à la nourriture…"},
 {"en": "Ten million tonnes are wasted every year.", "fr": "Dix millions de tonnes sont gaspillées chaque année."},
 {"en": "About 150 euros per person.", "fr": "Environ cent cinquante euros par personne."},
 {"en": "What's encouraging is that…", "fr": "Ce qui est encourageant, c'est que…"},
 {"en": "Sorting food waste has been compulsory since 2024.", "fr": "Le tri des biodéchets est obligatoire depuis 2024.", "build": ["est obligatoire depuis 2024", "le tri des biodéchets", "Le tri des biodéchets est obligatoire depuis 2024."]},
 {"en": "Halve the amount by 2025.", "fr": "Réduire de moitié la quantité d'ici 2025."},
 {"en": "Three quarters of people.", "fr": "Les trois quarts des gens."},
 {"en": "A billion euros.", "fr": "Un milliard d'euros."}
],
"speak": {"prompt": "Présente trois statistiques sur ton pays ou ta ville (population, transport, langues…) avec des fractions, des pourcentages et des comparaisons. Invente si besoin.", "en": "Present three statistics about your country or city with fractions, percentages, comparisons.", "model": "L'Inde compte environ un milliard quatre cents millions d'habitants, soit près d'un cinquième de la population mondiale. Plus de la moitié des Indiens ont moins de trente ans, contre un tiers en France. À Bombay, les trains de banlieue transportent environ sept millions de passagers par jour. Ce qui est encourageant, c'est que l'énergie solaire a plus que triplé en cinq ans. L'objectif du gouvernement : que la moitié de la capacité électrique soit non fossile d'ici 2030."},
"vocab": [
 {"fr": "la moitié", "en": "half"},
 {"fr": "un tiers", "en": "a third"},
 {"fr": "un quart", "en": "a quarter"},
 {"fr": "les trois quarts", "en": "three quarters"},
 {"fr": "deux fois plus", "en": "twice as much"},
 {"fr": "en moyenne", "en": "on average"},
 {"fr": "à peine", "en": "barely"},
 {"fr": "près de", "en": "nearly"},
 {"fr": "contre", "en": "compared with / versus"},
 {"fr": "quant à", "en": "as for"},
 {"fr": "progresser de", "en": "to rise by"},
 {"fr": "diminuer de", "en": "to fall by"},
 {"fr": "réduire de moitié", "en": "to halve"},
 {"fr": "d'ici (2030)", "en": "by (2030)"},
 {"fr": "enfoui / enfouie", "en": "buried"},
 {"fr": "les emballages", "en": "packaging"},
 {"fr": "gaspiller", "en": "to waste"},
 {"fr": "encourageant / encourageante", "en": "encouraging"},
 {"fr": "un milliard", "en": "a billion"},
 {"fr": "la quantité", "en": "the amount"}
],
"practice": [
 {"q": "Write as number: cinq cent quatre-vingts", "answer": "580"},
 {"q": "1/3 = un ___", "answer": "tiers"},
 {"q": "1/2 = la ___", "answer": "moitié"},
 {"q": "3/4 = les trois ___", "answer": "quarts"},
 {"q": "Les prix ont progressé ___ 40 %. (by)", "answer": "de"},
 {"q": "Réduire de moitié ___ 2030. (by)", "answer": "d'ici"},
 {"q": "___ peine 25 % sont recyclés. (barely)", "answer": "À"},
 {"q": "25 % en France, ___ 50 % en Allemagne. (compared with)", "answer": "contre"},
 {"q": "___ à la nourriture… (as for)", "answer": "Quant"},
 {"q": "1 000 000 000 = un ___", "answer": "milliard"}
]
});
