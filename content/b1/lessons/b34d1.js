FTB.b1.register({
"id": "b34d1", "week": 34, "day": 1, "title": "Septante et nonante",
"goal": "Understand Belgian French: septante / nonante, déjeuner–dîner–souper, and common Belgicisms (GSM, à tantôt, une drache, savoir = pouvoir).",
"voices": {"A": "fr-BE-GerardNeural", "B": "fr-BE-CharlineNeural"},
"dialogue": {"scene": "Brussels. Ravi, a French learner, is staying with a Belgian family. The father, Luc (A), and daughter, Amélie (B), explain how they speak.", "lines": [
 {"who": "A", "fr": "Bienvenue à Bruxelles ! Tu as fait bon voyage ? Le train a mis combien de temps depuis Paris ?", "en": "Welcome to Brussels! Did you have a good trip? How long did the train take from Paris?"},
 {"who": "B", "fr": "Papa, il ne va pas comprendre tes nombres. Ici, on dit septante pour soixante-dix et nonante pour quatre-vingt-dix.", "en": "Dad, he won't understand your numbers. Here, we say septante for seventy and nonante for ninety."},
 {"who": "A", "fr": "C'est beaucoup plus logique ! Septante et un, septante-deux… Par contre, pour quatre-vingts, on dit comme en France.", "en": "It's much more logical! Seventy-one, seventy-two… But for eighty, we say it like in France."},
 {"who": "B", "fr": "Et attention aux repas : le matin, c'est le déjeuner. À midi, c'est le dîner. Et le soir, le souper.", "en": "And watch out for meals: in the morning, it's 'déjeuner'. At noon, it's 'dîner'. And in the evening, 'souper'."},
 {"who": "A", "fr": "D'ailleurs, ce soir, on soupe à dix-neuf heures. Il y aura des boulets à la liégeoise et des frites, évidemment.", "en": "By the way, tonight, we have supper at seven. There'll be Liège-style meatballs and chips, of course."},
 {"who": "B", "fr": "Prends ton parapluie si tu sors : ils annoncent une drache cet après-midi.", "en": "Take your umbrella if you go out: they're forecasting a downpour this afternoon."},
 {"who": "A", "fr": "Et donne-moi ton numéro de GSM, s'il te plaît, au cas où.", "en": "And give me your mobile number, please, just in case."},
 {"who": "B", "fr": "Moi, je ne sais pas venir avec toi au musée demain, j'ai cours. Mais on se voit au souper. À tantôt !", "en": "I can't come with you to the museum tomorrow, I have class. But we'll see each other at supper. See you later!"}
]},
"gist": [
 {"q": "What do Belgians say for 90?", "options": ["Quatre-vingt-dix", "Nonante", "Huitante"], "answer": 1},
 {"q": "In Belgium, what is « le dîner »?", "options": ["Breakfast", "Lunch", "Dinner"], "answer": 1},
 {"q": "What is « une drache »?", "options": ["A downpour", "A dessert", "A train"], "answer": 0}
],
"decode": [
 {"who": "B", "fr": "Ici, on dit septante pour soixante-dix et nonante pour quatre-vingt-dix.", "note": "True for Belgium and Switzerland. Belgians keep quatre-vingts for 80 (some Swiss cantons say huitante)."},
 {"who": "B", "fr": "Le matin, c'est le déjeuner. À midi, c'est le dîner. Et le soir, le souper.", "note": "Belgium, Switzerland and Québec use the older French meal names. France: petit-déjeuner, déjeuner, dîner."},
 {"who": "A", "fr": "… donne-moi ton numéro de GSM…", "note": "GSM = mobile phone in Belgium (France: portable)."},
 {"who": "B", "fr": "Moi, je ne sais pas venir avec toi…", "note": "Belgicism: savoir = pouvoir (be able). France: je ne peux pas venir. À tantôt = à tout à l'heure."}
],
"grammar": "<p><b>Belgian French — quick guide</b>:</p><table class='conj'><tr><td>numbers</td><td>70 <b>septante</b> · 71 septante et un · 80 quatre-vingts · 90 <b>nonante</b> · 99 nonante-neuf</td></tr><tr><td>meals</td><td><b>déjeuner</b> (breakfast) · <b>dîner</b> (lunch) · <b>souper</b> (dinner)</td></tr><tr><td>words</td><td>un GSM (mobile) · une drache (downpour) · à tantôt (see you later) · une fois (filler) · un kot (student room)</td></tr><tr><td>grammar</td><td>savoir = pouvoir: <i>je ne sais pas venir</i></td></tr></table><p>🎧 Belgian accent: often slightly slower, clearer final syllables; [ɥi] often becomes [wi] (<i>huit</i> → [wit], <i>lui</i> → [lwi]).</p><p>Understanding these is enough: speak « standard » French and everyone understands you.</p>",
"core": [
 {"en": "Welcome to Brussels!", "fr": "Bienvenue à Bruxelles !"},
 {"en": "Did you have a good trip?", "fr": "Tu as fait bon voyage ?"},
 {"en": "How long did the train take?", "fr": "Le train a mis combien de temps ?"},
 {"en": "Here, we say septante for seventy.", "fr": "Ici, on dit septante pour soixante-dix.", "build": ["pour soixante-dix", "ici, on dit septante", "Ici, on dit septante pour soixante-dix."]},
 {"en": "And nonante for ninety.", "fr": "Et nonante pour quatre-vingt-dix."},
 {"en": "It's much more logical!", "fr": "C'est beaucoup plus logique !"},
 {"en": "Watch out for meals.", "fr": "Attention aux repas."},
 {"en": "In the morning, it's 'déjeuner'.", "fr": "Le matin, c'est le déjeuner."},
 {"en": "Tonight, we have supper at seven.", "fr": "Ce soir, on soupe à dix-neuf heures."},
 {"en": "Take your umbrella if you go out.", "fr": "Prends ton parapluie si tu sors."},
 {"en": "They're forecasting a downpour.", "fr": "Ils annoncent une drache."},
 {"en": "Give me your mobile number, just in case.", "fr": "Donne-moi ton numéro de GSM, au cas où."},
 {"en": "I can't come tomorrow. (Belgian)", "fr": "Je ne sais pas venir demain."},
 {"en": "We'll see each other at supper.", "fr": "On se voit au souper."},
 {"en": "See you later! (Belgian)", "fr": "À tantôt !"}
],
"speak": {"prompt": "Dis les nombres à la belge puis à la française : 70, 75, 80, 91, 97. Ensuite, explique à un(e) Français(e) ce que veulent dire déjeuner, dîner et souper en Belgique, et traduis « Je ne sais pas venir, à tantôt ! ».", "en": "Say numbers the Belgian and French way, explain the meal names, translate a Belgicism.", "model": "Septante, soixante-dix. Septante-cinq, soixante-quinze. Quatre-vingts, pareil des deux côtés. Nonante et un, quatre-vingt-onze. Nonante-sept, quatre-vingt-dix-sept. En Belgique, le déjeuner, c'est le petit-déjeuner français. Le dîner, c'est le repas de midi, donc le déjeuner en France. Et le souper, c'est le repas du soir, le dîner français. Enfin, « Je ne sais pas venir, à tantôt ! », en France, on dirait : « Je ne peux pas venir, à tout à l'heure ! »."},
"vocab": [
 {"fr": "septante", "en": "seventy (BE, CH)"},
 {"fr": "nonante", "en": "ninety (BE, CH)"},
 {"fr": "huitante", "en": "eighty (some Swiss cantons)"},
 {"fr": "le déjeuner (BE)", "en": "breakfast (Belgium)"},
 {"fr": "le dîner (BE)", "en": "lunch (Belgium)"},
 {"fr": "le souper", "en": "dinner / supper"},
 {"fr": "souper", "en": "to have supper"},
 {"fr": "un GSM", "en": "a mobile phone (BE)"},
 {"fr": "une drache", "en": "a downpour (BE)"},
 {"fr": "à tantôt", "en": "see you later (BE)"},
 {"fr": "savoir (= pouvoir, BE)", "en": "to be able to (Belgium)"},
 {"fr": "un kot", "en": "a student room (BE)"},
 {"fr": "les boulets à la liégeoise", "en": "Liège-style meatballs"},
 {"fr": "les frites", "en": "chips / fries"},
 {"fr": "logique", "en": "logical"},
 {"fr": "au cas où", "en": "just in case"},
 {"fr": "mettre (du temps)", "en": "to take (time)"},
 {"fr": "faire bon voyage", "en": "to have a good trip"},
 {"fr": "un belgicisme", "en": "a Belgian expression"},
 {"fr": "la francophonie", "en": "the French-speaking world"}
],
"practice": [
 {"q": "70 in Belgium = ___", "answer": "septante"},
 {"q": "90 in Belgium = ___", "answer": "nonante"},
 {"q": "80 in Belgium = ___", "answer": ["quatre-vingts", "quatre-vingt"]},
 {"q": "Belgian lunch = le ___", "answer": "dîner"},
 {"q": "Belgian dinner = le ___", "answer": "souper"},
 {"q": "Belgian breakfast = le ___", "answer": "déjeuner"},
 {"q": "Mobile phone in Belgium = un ___", "answer": "GSM"},
 {"q": "Je ne sais pas venir. (France) → Je ne ___ pas venir.", "answer": "peux"},
 {"q": "À tantôt ! (France) → À tout à l'___ !", "answer": "heure"},
 {"q": "Le train a ___ combien de temps ? (took)", "answer": "mis"}
]
});
