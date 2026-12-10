FTB.b1.register({
"id": "b35d4", "week": 35, "day": 4, "title": "Mock B1 #0",
"goal": "Exam conditions: three recordings (listen TWICE only, no transcript, note numbers/times/opinions), then the writing task and an oral part 3 on the same theme.",
"voices": {"A": "fr-FR-DeniseNeural", "B": "fr-FR-YvesNeural"},
"dialogue": {"scene": "DELF B1 practice paper. Doc 1: a museum's answering machine. Doc 2: a radio news item. Doc 3: an interview about volunteering abroad. (Fictional documents.)", "lines": [
 {"who": "A", "fr": "Document 1. Vous êtes bien au musée des Beaux-Arts. Le musée est ouvert du mercredi au dimanche, de dix heures à dix-huit heures, et jusqu'à vingt et une heures le jeudi. L'entrée est gratuite pour les moins de vingt-six ans et le premier dimanche du mois. Pour les visites de groupe, merci de réserver au moins quinze jours à l'avance.", "en": "Document 1. You've reached the Fine Arts museum. The museum is open Wednesday to Sunday, 10 a.m. to 6 p.m., and until 9 p.m. on Thursdays. Entry is free for under-26s and on the first Sunday of the month. For group visits, please book at least fifteen days in advance."},
 {"who": "B", "fr": "Document 2. Bonne nouvelle pour les cyclistes : la ville a annoncé hier la création de douze kilomètres de pistes cyclables supplémentaires d'ici l'été prochain. Ces travaux coûteront quatre millions d'euros. Selon l'adjointe au maire, l'objectif est de doubler le nombre de cyclistes en cinq ans. Les commerçants du centre, eux, craignent de perdre des places de stationnement.", "en": "Document 2. Good news for cyclists: the city announced yesterday the creation of twelve extra kilometres of cycle lanes by next summer. The work will cost four million euros. According to the deputy mayor, the goal is to double the number of cyclists in five years. Shopkeepers in the centre, for their part, fear losing parking spaces."},
 {"who": "A", "fr": "Document 3. Camille, vous êtes partie six mois au Pérou comme volontaire. Pourquoi ce choix ?", "en": "Document 3. Camille, you went to Peru for six months as a volunteer. Why that choice?"},
 {"who": "B", "fr": "En fait, c'est Camille qui répond, mais je lis ses mots : « Après mon master, je ne savais pas quoi faire. Je voulais être utile avant de commencer à travailler. J'ai enseigné l'anglais dans une école de village. Au début, c'était dur : je ne parlais presque pas espagnol, et l'altitude me fatiguait. Mais j'ai appris à me débrouiller, et aujourd'hui, je suis beaucoup plus patiente. Si c'était à refaire, je partirais plus longtemps. »", "en": "Actually, it's Camille answering, but I'm reading her words: 'After my master's, I didn't know what to do. I wanted to be useful before starting work. I taught English in a village school. At first, it was hard: I barely spoke Spanish, and the altitude tired me. But I learned to manage, and today I'm much more patient. If I had to do it again, I'd go for longer.'"},
 {"who": "A", "fr": "Expression écrite. Vous avez lu sur un forum : « Partir faire du volontariat à l'étranger, c'est une perte de temps pour sa carrière. » Vous répondez en donnant votre opinion, avec des arguments et des exemples. Cent soixante mots minimum.", "en": "Written task. You read on a forum: 'Going to volunteer abroad is a waste of time for your career.' Reply giving your opinion, with arguments and examples. 160 words minimum."}
]},
"gist": [
 {"q": "Doc 1: when is the museum open late?", "options": ["Wednesday", "Thursday", "Sunday"], "answer": 1},
 {"q": "Doc 2: how many km of new cycle lanes?", "options": ["Four", "Twelve", "Twenty"], "answer": 1},
 {"q": "Doc 3: what did Camille do in Peru?", "options": ["Built houses", "Taught English", "Worked in a hospital"], "answer": 1}
],
"decode": [
 {"who": "A", "fr": "… de dix heures à dix-huit heures, et jusqu'à vingt et une heures le jeudi.", "note": "Exam trap: TWO closing times. Write 18 h AND 21 h (jeudi)."},
 {"who": "A", "fr": "L'entrée est gratuite pour les moins de vingt-six ans et le premier dimanche du mois.", "note": "Two free conditions; questions often ask for one of them."},
 {"who": "B", "fr": "Les commerçants du centre, eux, craignent de perdre des places de stationnement.", "note": "« eux » = contrast: a different group's opinion. Opinion questions target these lines."},
 {"who": "B", "fr": "Si c'était à refaire, je partirais plus longtemps.", "note": "Fixed phrase: si c'était à refaire = if I had to do it again (+ conditionnel)."}
],
"grammar": "<p><b>Mock exam strategy</b>:</p><table class='conj'><tr><td>before</td><td>read all questions; underline numbers, times, who/what/why</td></tr><tr><td>listening 1</td><td>write keywords only, no full sentences</td></tr><tr><td>listening 2</td><td>check numbers and opinions (« eux », « en revanche », « selon »)</td></tr><tr><td>writing (45 min)</td><td>5 min plan · 30 min writing · 10 min checking agreements, subjunctives, accents</td></tr></table><p><b>Forum reply plan (160+ words)</b>: hook + opinion · argument 1 + example · argument 2 + example · concession (certes…, mais) · conclusion + question to readers.</p>",
"core": [
 {"en": "You've reached the Fine Arts museum.", "fr": "Vous êtes bien au musée des Beaux-Arts."},
 {"en": "Open Wednesday to Sunday.", "fr": "Ouvert du mercredi au dimanche."},
 {"en": "Until 9 p.m. on Thursdays.", "fr": "Jusqu'à vingt et une heures le jeudi."},
 {"en": "Entry is free for under-26s.", "fr": "L'entrée est gratuite pour les moins de vingt-six ans."},
 {"en": "Please book at least fifteen days in advance.", "fr": "Merci de réserver au moins quinze jours à l'avance."},
 {"en": "Twelve extra kilometres of cycle lanes.", "fr": "Douze kilomètres de pistes cyclables supplémentaires."},
 {"en": "The goal is to double the number of cyclists.", "fr": "L'objectif est de doubler le nombre de cyclistes."},
 {"en": "Shopkeepers fear losing parking spaces.", "fr": "Les commerçants craignent de perdre des places de stationnement.", "build": ["de perdre des places de stationnement", "les commerçants craignent", "Les commerçants craignent de perdre des places de stationnement."]},
 {"en": "I wanted to be useful before starting work.", "fr": "Je voulais être utile avant de commencer à travailler."},
 {"en": "I taught English in a village school.", "fr": "J'ai enseigné l'anglais dans une école de village."},
 {"en": "At first, it was hard.", "fr": "Au début, c'était dur."},
 {"en": "I learned to manage.", "fr": "J'ai appris à me débrouiller."},
 {"en": "Today I'm much more patient.", "fr": "Aujourd'hui, je suis beaucoup plus patiente."},
 {"en": "If I had to do it again, I'd go for longer.", "fr": "Si c'était à refaire, je partirais plus longtemps.", "build": ["je partirais plus longtemps", "si c'était à refaire", "Si c'était à refaire, je partirais plus longtemps."]},
 {"en": "A waste of time for your career.", "fr": "Une perte de temps pour sa carrière."}
],
"speak": {"prompt": "Écris (puis lis à voix haute) ta réponse au forum, 160–180 mots : « Partir faire du volontariat à l'étranger, c'est une perte de temps pour sa carrière. » Ensuite, défends ton avis oralement contre l'objection : « Mais les recruteurs veulent de l'expérience professionnelle, pas des vacances utiles ! »", "en": "Write and read your 160–180-word forum reply, then answer the objection orally.", "model": "Je ne suis pas du tout d'accord avec ce message. À mon avis, une expérience de volontariat peut au contraire être un vrai atout. D'abord, on développe des compétences que les entreprises recherchent : l'adaptation, la patience, le travail en équipe. Par exemple, mon cousin a passé un an dans une ONG au Népal ; aujourd'hui, il gère des projets internationaux, et son employeur lui a dit que cette expérience avait fait la différence. Ensuite, on apprend une langue sur le terrain, ce qui est très utile dans un monde globalisé. Certes, partir six mois retarde l'entrée dans la vie active. Mais si on sait expliquer ce qu'on a appris, ce n'est jamais du temps perdu. Et vous, seriez-vous prêts à partir ? — L'objection ? Je comprends, mais le volontariat n'est pas des vacances : c'est un vrai travail, avec des responsabilités. Il suffit de le présenter comme tel dans son CV."},
"vocab": [
 {"fr": "un répondeur", "en": "an answering machine"},
 {"fr": "le musée des Beaux-Arts", "en": "the Fine Arts museum"},
 {"fr": "à l'avance", "en": "in advance"},
 {"fr": "une visite de groupe", "en": "a group visit"},
 {"fr": "supplémentaire", "en": "extra / additional"},
 {"fr": "l'adjoint(e) au maire", "en": "the deputy mayor"},
 {"fr": "doubler", "en": "to double"},
 {"fr": "un commerçant", "en": "a shopkeeper"},
 {"fr": "craindre de", "en": "to fear"},
 {"fr": "une place de stationnement", "en": "a parking space"},
 {"fr": "un(e) volontaire", "en": "a volunteer"},
 {"fr": "le volontariat", "en": "volunteering"},
 {"fr": "enseigner", "en": "to teach"},
 {"fr": "l'altitude", "en": "altitude"},
 {"fr": "se débrouiller", "en": "to manage / get by"},
 {"fr": "patient / patiente", "en": "patient"},
 {"fr": "Si c'était à refaire…", "en": "If I had to do it again…"},
 {"fr": "une perte de temps", "en": "a waste of time"},
 {"fr": "un atout", "en": "an asset"},
 {"fr": "la vie active", "en": "working life"}
],
"practice": [
 {"q": "Doc 1 detail: Thursday closing time = ___ h", "answer": ["21", "vingt et une"]},
 {"q": "Doc 1 detail: free for under ___ (age)", "answer": ["26", "vingt-six"]},
 {"q": "Doc 1 detail: group visits: book ___ days ahead", "answer": ["15", "quinze"]},
 {"q": "Doc 2 detail: cost = ___ million euros", "answer": ["4", "quatre"]},
 {"q": "Doc 2 detail: goal = ___ the number of cyclists in 5 years", "answer": ["doubler", "double"]},
 {"q": "Doc 3 detail: Camille spent ___ months in Peru", "answer": ["6", "six"]},
 {"q": "Les commerçants ___ de perdre des places. (fear)", "answer": "craignent"},
 {"q": "J'ai appris à me ___. (manage)", "answer": "débrouiller"},
 {"q": "Si c'était à refaire, je ___ plus longtemps. (partir, cond.)", "answer": "partirais"},
 {"q": "Une expérience de volontariat peut être un vrai ___. (asset)", "answer": "atout"}
]
});
