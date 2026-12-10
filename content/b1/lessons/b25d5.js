FTB.b1.register({
"id": "b25d5", "week": 25, "day": 5, "title": "Compte rendu",
"goal": "Report a meeting in writing and orally: who said what, decisions, next steps (a DELF-style compte rendu).",
"voices": {"A": "fr-FR-HenriNeural", "B": "fr-FR-DeniseNeural"},
"dialogue": {"scene": "A residents' association meeting about a shared garden. Chair Paul (A) and secretary Claire (B). Afterwards, Claire reports to a resident who was absent.", "lines": [
 {"who": "A", "fr": "Bon, premier point : le jardin partagé. La mairie nous donne le terrain derrière l'école. On commence quand ?", "en": "Right, first item: the shared garden. The town hall is giving us the land behind the school. When do we start?"},
 {"who": "B", "fr": "Je propose qu'on commence en avril. Avant, il fait trop froid pour planter.", "en": "I propose we start in April. Before that, it's too cold to plant."},
 {"who": "A", "fr": "D'accord. Monsieur Lopez s'occupera des outils. Et l'eau ? La mairie installera un robinet d'ici mars.", "en": "OK. Mr Lopez will take care of the tools. And water? The town hall will install a tap by March."},
 {"who": "B", "fr": "Parfait. Par contre, plusieurs habitants ont peur du bruit le week-end.", "en": "Perfect. However, several residents are worried about noise at weekends."},
 {"who": "A", "fr": "On fixera des horaires : de neuf heures à dix-neuf heures. Prochaine réunion le 12 mars.", "en": "We'll set hours: 9 a.m. to 7 p.m. Next meeting on 12 March."},
 {"who": "B", "fr": "Coucou Léa ! Tu as raté la réunion d'hier, alors je te fais un petit compte rendu. Paul a annoncé que la mairie nous donnait le terrain derrière l'école.", "en": "Hi Léa! You missed yesterday's meeting, so here's a little summary. Paul announced that the town hall was giving us the land behind the school."},
 {"who": "B", "fr": "J'ai proposé qu'on commence en avril, et tout le monde a été d'accord. Paul a précisé que la mairie installerait un robinet d'ici mars, et que Monsieur Lopez s'occuperait des outils.", "en": "I proposed we start in April, and everyone agreed. Paul specified that the town hall would install a tap by March and that Mr Lopez would take care of the tools."},
 {"who": "B", "fr": "Certains voisins ont dit qu'ils avaient peur du bruit, alors on a décidé que le jardin serait ouvert de neuf heures à dix-neuf heures. La prochaine réunion aura lieu le 12 mars. Tu viendras ?", "en": "Some neighbours said they were worried about noise, so we decided the garden would be open from 9 a.m. to 7 p.m. The next meeting will be on 12 March. Will you come?"}
]},
"gist": [
 {"q": "When will gardening start?", "options": ["March", "April", "May"], "answer": 1},
 {"q": "Who will handle the tools?", "options": ["Paul", "Mr Lopez", "The town hall"], "answer": 1},
 {"q": "What are the garden's opening hours?", "options": ["8 a.m.–6 p.m.", "9 a.m.–7 p.m.", "10 a.m.–8 p.m."], "answer": 1}
],
"decode": [
 {"who": "B", "fr": "Paul a annoncé que la mairie nous donnait le terrain.", "note": "« La mairie nous donne… » (présent) → nous donnait (imparfait)."},
 {"who": "B", "fr": "J'ai proposé qu'on commence en avril.", "note": "proposer que + SUBJONCTIF (commence). Not affected by the past: no « imparfait du subjonctif » in modern French."},
 {"who": "B", "fr": "Paul a précisé que la mairie installerait un robinet d'ici mars.", "note": "« installera » → installerait. préciser que = to specify."},
 {"who": "B", "fr": "La prochaine réunion aura lieu le 12 mars.", "note": "Still in the future for Léa → keep the futur (no shift needed when it's still true/future now)."}
],
"grammar": "<p><b>Writing a compte rendu</b> (meeting summary):</p><table class='conj'><tr><td>context</td><td>La réunion du … a réuni … personnes. / Tu as raté la réunion, alors…</td></tr><tr><td>who said what</td><td>X a annoncé / proposé / précisé / rappelé que… · Certains ont dit que… · Tout le monde a été d'accord pour…</td></tr><tr><td>decisions</td><td>On a décidé que… / de… · Il a été décidé que… (formal)</td></tr><tr><td>next steps</td><td>La prochaine réunion aura lieu le… · X s'occupera de…</td></tr></table><p>⚠ Reported speech shifts, but facts that are still true or still in the future can stay in the present / future: <i>Il a dit que la réunion <b>aura</b> lieu le 12 mars</i> (still to come) — both <i>aura</i> and <i>aurait</i> are heard.</p><p><b>Week 25 recap</b>: tense shifts, reported questions, reporting verbs (+ que / + de), time words (la veille, le lendemain), unconfirmed info (il paraît que, conditionnel).</p>",
"core": [
 {"en": "First item: the shared garden.", "fr": "Premier point : le jardin partagé."},
 {"en": "I propose we start in April.", "fr": "Je propose qu'on commence en avril."},
 {"en": "It's too cold to plant.", "fr": "Il fait trop froid pour planter."},
 {"en": "He'll take care of the tools.", "fr": "Il s'occupera des outils."},
 {"en": "By March.", "fr": "D'ici mars."},
 {"en": "We'll set opening hours.", "fr": "On fixera des horaires."},
 {"en": "You missed yesterday's meeting.", "fr": "Tu as raté la réunion d'hier."},
 {"en": "Here's a little summary.", "fr": "Je te fais un petit compte rendu."},
 {"en": "He announced that the town hall was giving us the land.", "fr": "Il a annoncé que la mairie nous donnait le terrain.", "build": ["que la mairie nous donnait le terrain", "il a annoncé", "Il a annoncé que la mairie nous donnait le terrain."]},
 {"en": "Everyone agreed.", "fr": "Tout le monde a été d'accord."},
 {"en": "He specified that the town hall would install a tap.", "fr": "Il a précisé que la mairie installerait un robinet."},
 {"en": "Some neighbours said they were worried about noise.", "fr": "Certains voisins ont dit qu'ils avaient peur du bruit."},
 {"en": "We decided the garden would be open from 9 to 7.", "fr": "On a décidé que le jardin serait ouvert de neuf heures à dix-neuf heures."},
 {"en": "The next meeting will take place on 12 March.", "fr": "La prochaine réunion aura lieu le 12 mars."},
 {"en": "It was decided that…", "fr": "Il a été décidé que…"}
],
"speak": {"prompt": "Fais le compte rendu d'une réunion récente (travail, famille, association) pour quelqu'un qui était absent : contexte, qui a dit quoi (4 verbes différents), décisions, prochaine étape.", "en": "Report a recent meeting to someone who was absent: context, who said what, decisions, next step.", "model": "Salut Anaïs, tu n'étais pas à la réunion d'équipe de lundi, alors voici un petit compte rendu. Le manager a annoncé que le client avait accepté notre proposition. Ensuite, Ravi a expliqué que le projet prendrait au moins six mois. Sophie a demandé si on aurait des recrutements, et le manager a répondu qu'il y aurait deux nouveaux développeurs en avril. On a décidé que chacun enverrait son planning avant vendredi. La prochaine réunion aura lieu le 3 février. Si tu as des questions, appelle-moi !"},
"vocab": [
 {"fr": "un compte rendu", "en": "a report / minutes"},
 {"fr": "une réunion", "en": "a meeting"},
 {"fr": "un point (de l'ordre du jour)", "en": "an item (on the agenda)"},
 {"fr": "l'ordre du jour", "en": "the agenda"},
 {"fr": "un jardin partagé", "en": "a shared garden"},
 {"fr": "un terrain", "en": "a plot of land"},
 {"fr": "planter", "en": "to plant"},
 {"fr": "les outils", "en": "the tools"},
 {"fr": "un robinet", "en": "a tap"},
 {"fr": "fixer des horaires", "en": "to set hours"},
 {"fr": "annoncer que", "en": "to announce that"},
 {"fr": "préciser que", "en": "to specify that"},
 {"fr": "rappeler que", "en": "to remind that"},
 {"fr": "proposer que (+ subj.)", "en": "to propose that"},
 {"fr": "décider que / de", "en": "to decide that / to"},
 {"fr": "avoir lieu", "en": "to take place"},
 {"fr": "être d'accord pour", "en": "to agree to"},
 {"fr": "s'occuper de", "en": "to take care of"},
 {"fr": "d'ici (mars)", "en": "by (March)"},
 {"fr": "une étape", "en": "a step"}
],
"practice": [
 {"q": "« La mairie nous donne le terrain. » → Il a annoncé que la mairie nous ___ le terrain.", "answer": "donnait"},
 {"q": "« La mairie installera un robinet. » → Il a précisé qu'elle ___ un robinet.", "answer": "installerait"},
 {"q": "J'ai proposé qu'on ___ en avril. (commencer, subj.)", "answer": "commence"},
 {"q": "Ils ont dit qu'ils ___ peur du bruit. (avoir)", "answer": "avaient"},
 {"q": "On a décidé que le jardin ___ ouvert. (être, cond.)", "answer": "serait"},
 {"q": "La prochaine réunion aura ___ le 12 mars. (take place)", "answer": "lieu"},
 {"q": "Il s'___ des outils. (s'occuper, futur)", "answer": "occupera"},
 {"q": "Je te fais un petit compte ___.", "answer": "rendu"},
 {"q": "Il a été ___ que… (decided)", "answer": "décidé"},
 {"q": "Premier ___ de l'ordre du jour. (item)", "answer": "point"}
]
});
