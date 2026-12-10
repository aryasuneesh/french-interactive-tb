FTB.b1.register({
"id": "b38d1", "week": 38, "day": 1, "title": "Mock #3 (écrits)",
"goal": "Final written mock at full exam timing: one listening document (two hearings), then a 45-minute opinion essay of at least 160 words. Treat it as the real day.",
"voices": {"A": "fr-FR-YvesNeural", "B": "fr-FR-YvetteNeural"},
"dialogue": {"scene": "Mock #3 (fictional). Listening document: a radio chronicle about « la déconnexion » (switching off) on holiday. Then the writing task. No transcript for the first two hearings.", "lines": [
 {"who": "A", "fr": "Bonjour à tous. Cet été, une tendance se confirme : les vacances déconnectées. Des hôtels proposent même de garder votre téléphone dans un coffre pendant tout le séjour.", "en": "Hello everyone. This summer, a trend is confirmed: switched-off holidays. Some hotels even offer to keep your phone in a safe for the whole stay."},
 {"who": "B", "fr": "J'ai testé : cinq jours sans téléphone dans un gîte en Ardèche. Les deux premiers jours, j'étais nerveuse, je cherchais mon portable dans ma poche toutes les dix minutes. Et puis, petit à petit, j'ai retrouvé le plaisir de lire, de marcher sans but, de parler avec les autres clients.", "en": "I tested it: five days without a phone in a holiday cottage in the Ardèche. The first two days, I was nervous, I reached for my phone in my pocket every ten minutes. And then, little by little, I rediscovered the pleasure of reading, walking aimlessly, talking with the other guests."},
 {"who": "A", "fr": "Mais tout le monde ne peut pas se le permettre. Les parents de jeunes enfants, les indépendants, les personnes qui s'occupent d'un proche malade doivent rester joignables.", "en": "But not everyone can afford to. Parents of young children, freelancers, people caring for a sick relative must remain reachable."},
 {"who": "B", "fr": "C'est vrai. C'est pourquoi je conseille plutôt une déconnexion partielle : on regarde ses messages une fois par jour, le soir, et on désactive les notifications. Ce n'est pas tout ou rien.", "en": "True. That's why I'd rather recommend partial disconnection: check your messages once a day, in the evening, and turn off notifications. It's not all or nothing."},
 {"who": "A", "fr": "Sujet d'expression écrite. Sur le site d'un magazine, vous lisez : « Pour être vraiment en vacances, il faut laisser son téléphone à la maison. » Vous réagissez dans un article : êtes-vous d'accord ? Donnez des arguments et des exemples. Cent soixante mots minimum.", "en": "Writing task. On a magazine's website, you read: 'To really be on holiday, you have to leave your phone at home.' You respond in an article: do you agree? Give arguments and examples. 160 words minimum."}
]},
"gist": [
 {"q": "What do some hotels offer?", "options": ["Free Wi-Fi", "Keeping your phone in a safe", "Phone rental"], "answer": 1},
 {"q": "How did the journalist feel the first two days?", "options": ["Relaxed", "Nervous", "Bored"], "answer": 1},
 {"q": "What does she recommend?", "options": ["Total disconnection", "Partial disconnection", "No change"], "answer": 1}
],
"decode": [
 {"who": "B", "fr": "… cinq jours sans téléphone dans un gîte en Ardèche.", "note": "gîte = rented holiday cottage. Ardèche = rural department in south-east France."},
 {"who": "B", "fr": "Et puis, petit à petit, j'ai retrouvé le plaisir de lire…", "note": "petit à petit = gradually. Change of feeling = typical exam question."},
 {"who": "A", "fr": "Mais tout le monde ne peut pas se le permettre.", "note": "se permettre qqch = to afford (time, money, freedom)."},
 {"who": "B", "fr": "Ce n'est pas tout ou rien.", "note": "Speaker's main opinion: partial, not total disconnection."}
],
"grammar": "<p><b>Exam day — written papers</b>:</p><table class='conj'><tr><td>listening</td><td>read questions first · 1st hearing: gist + easy answers · 2nd: numbers and changes · never leave blanks</td></tr><tr><td>reading</td><td>grid for matching · justify with exact quotes · title + last paragraph = author's view</td></tr><tr><td>writing</td><td>5 min plan · 30 min write · 10 min check · count words (≥ 160) · title for an article</td></tr></table><p><b>Last-minute grammar check</b>: si + imparfait · bien que / pour que / il faut que + subj. · participle agreement with être and COD before avoir · dont / ce que / ce qui.</p>",
"core": [
 {"en": "This summer, a trend is confirmed.", "fr": "Cet été, une tendance se confirme."},
 {"en": "Keeping your phone in a safe for the whole stay.", "fr": "Garder votre téléphone dans un coffre pendant tout le séjour."},
 {"en": "Five days without a phone.", "fr": "Cinq jours sans téléphone."},
 {"en": "The first two days, I was nervous.", "fr": "Les deux premiers jours, j'étais nerveuse."},
 {"en": "Little by little, I rediscovered the pleasure of reading.", "fr": "Petit à petit, j'ai retrouvé le plaisir de lire.", "build": ["j'ai retrouvé le plaisir de lire", "petit à petit,", "Petit à petit, j'ai retrouvé le plaisir de lire."]},
 {"en": "Walking aimlessly.", "fr": "Marcher sans but."},
 {"en": "Not everyone can afford to.", "fr": "Tout le monde ne peut pas se le permettre."},
 {"en": "They must remain reachable.", "fr": "Ils doivent rester joignables."},
 {"en": "People caring for a sick relative.", "fr": "Les personnes qui s'occupent d'un proche malade."},
 {"en": "I'd rather recommend partial disconnection.", "fr": "Je conseille plutôt une déconnexion partielle."},
 {"en": "You check your messages once a day.", "fr": "On regarde ses messages une fois par jour."},
 {"en": "Turn off notifications.", "fr": "Désactiver les notifications."},
 {"en": "It's not all or nothing.", "fr": "Ce n'est pas tout ou rien."},
 {"en": "To really be on holiday…", "fr": "Pour être vraiment en vacances…"},
 {"en": "Do you agree?", "fr": "Êtes-vous d'accord ?"}
],
"speak": {"prompt": "Écris ton article en 45 minutes (160–200 mots), comme le jour de l'examen. Puis lis-le à voix haute et vérifie avec la grille de la semaine 36 : tâche, cohérence, vocabulaire, grammaire. Compare avec le modèle seulement à la fin.", "en": "Write the 45-minute article as on exam day, read it aloud, self-check with the grid.", "model": "Vacances : faut-il vraiment laisser son téléphone à la maison ? On entend souvent que, pour se reposer, il faut se déconnecter complètement. Je suis en partie d'accord. D'abord, le téléphone nous empêche de profiter du moment présent. L'été dernier, à Goa, j'ai vu une famille entière au restaurant, chacun les yeux sur son écran, devant un magnifique coucher de soleil. Ensuite, recevoir des e-mails du travail pendant les congés, c'est ne jamais vraiment partir. Cependant, laisser son téléphone à la maison me paraît excessif. Il sert aussi de carte, d'appareil photo et de billet de train. De plus, certaines personnes doivent rester joignables pour leurs enfants ou leurs parents âgés. Il me semble donc qu'une solution intermédiaire est préférable : on garde son téléphone, mais on désactive les notifications et on fixe une heure par jour pour ses messages. En conclusion, ce n'est pas le téléphone qui gâche les vacances, c'est la façon dont on l'utilise. Et vous, oseriez-vous partir sans portable ?"},
"vocab": [
 {"fr": "une tendance", "en": "a trend"},
 {"fr": "déconnecté / déconnectée", "en": "switched off / offline"},
 {"fr": "la déconnexion", "en": "disconnection"},
 {"fr": "un coffre", "en": "a safe"},
 {"fr": "un séjour", "en": "a stay"},
 {"fr": "un gîte", "en": "a holiday cottage"},
 {"fr": "nerveux / nerveuse", "en": "nervous / jittery"},
 {"fr": "petit à petit", "en": "little by little"},
 {"fr": "retrouver", "en": "to rediscover / get back"},
 {"fr": "sans but", "en": "aimlessly"},
 {"fr": "se permettre", "en": "to afford"},
 {"fr": "un(e) indépendant(e)", "en": "a freelancer"},
 {"fr": "s'occuper de", "en": "to look after"},
 {"fr": "un proche", "en": "a relative / loved one"},
 {"fr": "joignable", "en": "reachable"},
 {"fr": "partiel / partielle", "en": "partial"},
 {"fr": "désactiver", "en": "to turn off"},
 {"fr": "tout ou rien", "en": "all or nothing"},
 {"fr": "excessif / excessive", "en": "excessive"},
 {"fr": "gâcher", "en": "to spoil"}
],
"practice": [
 {"q": "Doc detail: the journalist stayed ___ days without a phone", "answer": ["5", "cinq"]},
 {"q": "Doc detail: she checked her pocket every ___ minutes", "answer": ["10", "dix"]},
 {"q": "Doc detail: region of the gîte = l'___", "answer": "Ardèche"},
 {"q": "Doc detail: recommended check = once a ___, in the evening", "answer": ["jour", "day"]},
 {"q": "Petit ___ petit, j'ai retrouvé le plaisir de lire.", "answer": "à"},
 {"q": "Tout le monde ne peut pas se le ___. (afford)", "answer": "permettre"},
 {"q": "Ils doivent rester ___. (reachable)", "answer": "joignables"},
 {"q": "Les personnes qui s'___ d'un proche malade. (look after)", "answer": "occupent"},
 {"q": "Ce n'est pas le téléphone qui ___ les vacances. (spoil)", "answer": "gâche"},
 {"q": "Le téléphone nous ___ de profiter du moment. (prevent)", "answer": "empêche"}
]
});
