FTB.b1.register({
"id": "b33d2", "week": 33, "day": 2, "title": "Il semble que",
"goal": "Distinguish il semble que (+ subj.) and il me semble que (+ ind.); report impressions and studies cautiously (on dirait que, d'après une étude, il paraîtrait que).",
"voices": {"A": "fr-FR-YvetteNeural", "B": "fr-FR-YvesNeural"},
"dialogue": {"scene": "Two teachers in a staffroom, Nathalie (A) and Olivier (B), talk about the ban on mobile phones at school.", "lines": [
 {"who": "A", "fr": "Tu as remarqué ? Depuis que les portables sont interdits au collège, il me semble que les élèves se parlent plus dans la cour.", "en": "Have you noticed? Since phones were banned at the collège, it seems to me the pupils talk to each other more in the playground."},
 {"who": "B", "fr": "C'est vrai. On dirait qu'ils ont redécouvert le ballon et les cartes.", "en": "True. It looks like they've rediscovered the ball and cards."},
 {"who": "A", "fr": "Il semble que ce soit le cas dans beaucoup d'établissements. J'ai lu un article là-dessus.", "en": "It seems that's the case in many schools. I read an article about it."},
 {"who": "B", "fr": "Attention quand même. D'après certaines études, l'effet sur les résultats scolaires serait faible. Il ne faut pas tout mélanger.", "en": "Careful though. According to some studies, the effect on school results is reportedly small. You shouldn't mix everything up."},
 {"who": "A", "fr": "Je ne parle pas des notes, je parle de l'ambiance. Et du harcèlement : il me semble qu'il y a moins de photos qui circulent.", "en": "I'm not talking about grades, I'm talking about the atmosphere. And bullying: it seems to me there are fewer photos circulating."},
 {"who": "B", "fr": "Pendant les cours, peut-être. Mais le soir, ils ont leur téléphone à la maison. Le problème ne disparaît pas, il se déplace.", "en": "During lessons, maybe. But in the evening, they have their phones at home. The problem doesn't disappear, it moves."},
 {"who": "A", "fr": "Tu marques un point. Il semblerait que l'école ne puisse pas tout régler seule.", "en": "Fair point. It would seem the school can't fix everything alone."},
 {"who": "B", "fr": "Exactement. Il faut que les parents s'impliquent aussi.", "en": "Exactly. Parents need to get involved too."}
]},
"gist": [
 {"q": "What did the school ban?", "options": ["Sweets", "Mobile phones", "Football"], "answer": 1},
 {"q": "What does Olivier say about school results?", "options": ["Huge improvement", "Effect reportedly small", "Results got worse"], "answer": 1},
 {"q": "What does Olivier say about the problem of bullying?", "options": ["It disappears", "It moves to home", "It gets worse at school"], "answer": 1}
],
"decode": [
 {"who": "A", "fr": "Depuis que les portables sont interdits au collège…", "note": "True: French law (2018) bans phone use in écoles and collèges. collège = middle school (11–15)."},
 {"who": "A", "fr": "… il me semble que les élèves se parlent plus dans la cour.", "note": "il ME semble que = I think → INDICATIF (se parlent is ind. here)."},
 {"who": "A", "fr": "Il semble que ce soit le cas dans beaucoup d'établissements.", "note": "il semble que (no me) = it appears (less certain) → SUBJONCTIF (soit)."},
 {"who": "B", "fr": "D'après certaines études, l'effet… serait faible.", "note": "Conditional of caution (week 25): reported, not personally confirmed."}
],
"grammar": "<p><b>Impressions</b>:</p><table class='conj'><tr><td>il <b>me</b> semble que + <b>ind.</b></td><td>personal opinion ≈ je pense que: <i>Il me semble qu'il y <b>a</b> moins de photos.</i></td></tr><tr><td>il semble que + <b>subj.</b></td><td>appearance, uncertain: <i>Il semble que ce <b>soit</b> le cas.</i></td></tr><tr><td>il semblerait que + subj.</td><td>even more cautious</td></tr><tr><td>on dirait que + ind.</td><td>it looks like (spoken): <i>On dirait qu'ils <b>ont</b> redécouvert…</i></td></tr><tr><td>d'après / selon + conditionnel</td><td>reported fact: <i>l'effet <b>serait</b> faible</i></td></tr></table><p><b>Agreeing with nuance</b>: Tu marques un point. · Je te l'accorde. · Certes, mais… · Il ne faut pas tout mélanger.</p>",
"core": [
 {"en": "Since phones were banned at school…", "fr": "Depuis que les portables sont interdits au collège…"},
 {"en": "It seems to me the pupils talk to each other more.", "fr": "Il me semble que les élèves se parlent plus.", "build": ["que les élèves se parlent plus", "il me semble", "Il me semble que les élèves se parlent plus."]},
 {"en": "It looks like they've rediscovered the ball.", "fr": "On dirait qu'ils ont redécouvert le ballon."},
 {"en": "It seems that's the case in many schools.", "fr": "Il semble que ce soit le cas dans beaucoup d'établissements."},
 {"en": "I read an article about it.", "fr": "J'ai lu un article là-dessus."},
 {"en": "Careful though.", "fr": "Attention quand même."},
 {"en": "According to some studies, the effect is reportedly small.", "fr": "D'après certaines études, l'effet serait faible."},
 {"en": "You shouldn't mix everything up.", "fr": "Il ne faut pas tout mélanger."},
 {"en": "I'm talking about the atmosphere.", "fr": "Je parle de l'ambiance."},
 {"en": "There are fewer photos circulating.", "fr": "Il y a moins de photos qui circulent."},
 {"en": "The problem doesn't disappear, it moves.", "fr": "Le problème ne disparaît pas, il se déplace."},
 {"en": "Fair point.", "fr": "Tu marques un point."},
 {"en": "It would seem the school can't fix everything alone.", "fr": "Il semblerait que l'école ne puisse pas tout régler seule."},
 {"en": "Parents need to get involved too.", "fr": "Il faut que les parents s'impliquent aussi."},
 {"en": "I'll grant you that.", "fr": "Je te l'accorde."}
],
"speak": {"prompt": "Parle d'un changement récent que tu as observé (au travail, dans ta ville, dans ta famille). Donne tes impressions (il me semble que, on dirait que), une info rapportée (d'après…, conditionnel), une nuance (il semble que + subj.), et une concession (je te l'accorde, certes).", "en": "Describe a recent change with impressions, reported info, a cautious nuance and a concession.", "model": "Depuis que mon entreprise a imposé deux jours de bureau par semaine, il me semble que l'ambiance est meilleure. On dirait que les gens ont envie de se revoir. D'après la direction, la productivité aurait augmenté, mais je n'ai pas vu les chiffres. Il semble que certains collègues soient moins contents, surtout ceux qui habitent loin. Certes, les trajets coûtent cher et prennent du temps, je te l'accorde. Mais pour moi, voir mes collègues en vrai, ça change tout."},
"vocab": [
 {"fr": "il me semble que (+ ind.)", "en": "it seems to me that"},
 {"fr": "il semble que (+ subj.)", "en": "it appears that"},
 {"fr": "on dirait que", "en": "it looks like"},
 {"fr": "un portable", "en": "a mobile phone"},
 {"fr": "interdit / interdite", "en": "banned"},
 {"fr": "le collège", "en": "middle school (11–15)"},
 {"fr": "la cour (de récréation)", "en": "the playground"},
 {"fr": "un établissement (scolaire)", "en": "a school (institution)"},
 {"fr": "là-dessus", "en": "about it / on that"},
 {"fr": "une étude", "en": "a study"},
 {"fr": "faible", "en": "small / weak"},
 {"fr": "les résultats scolaires", "en": "school results"},
 {"fr": "mélanger", "en": "to mix up"},
 {"fr": "circuler", "en": "to circulate"},
 {"fr": "disparaître", "en": "to disappear"},
 {"fr": "se déplacer", "en": "to move / shift"},
 {"fr": "marquer un point", "en": "to make a fair point"},
 {"fr": "régler", "en": "to fix / sort out"},
 {"fr": "s'impliquer", "en": "to get involved"},
 {"fr": "certes", "en": "admittedly"}
],
"practice": [
 {"q": "Il me semble que les élèves se ___ plus. (parler, ind.)", "answer": "parlent"},
 {"q": "Il semble que ce ___ le cas. (être, subj.)", "answer": "soit"},
 {"q": "On dirait qu'ils ___ redécouvert le ballon. (avoir)", "answer": "ont"},
 {"q": "D'après certaines études, l'effet ___ faible. (être, cond.)", "answer": "serait"},
 {"q": "Il semblerait que l'école ne ___ pas tout régler. (pouvoir)", "answer": "puisse"},
 {"q": "Il faut que les parents s'___. (impliquer)", "answer": "impliquent"},
 {"q": "Tu marques un ___. (you have a fair argument)", "answer": "point"},
 {"q": "Je te l'___. (grant)", "answer": "accorde"},
 {"q": "Le problème ne ___ pas. (disappear)", "answer": "disparaît"},
 {"q": "J'ai lu un article là-___. (about it)", "answer": "dessus"}
]
});
