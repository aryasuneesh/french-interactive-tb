FTB.b1.register({
"id": "b33d4", "week": 33, "day": 4, "title": "L'école de demain",
"goal": "Argue about education and technology with a full chain of connectors: cause, consequence, opposition, concession, condition, purpose.",
"voices": {"A": "fr-FR-DeniseNeural", "B": "fr-FR-HenriNeural"},
"dialogue": {"scene": "A parents' evening debate. A mother, Sophie (A), and a maths teacher, Monsieur Roche (B), discuss AI tools and homework.", "lines": [
 {"who": "A", "fr": "Mon fils utilise un outil d'intelligence artificielle pour ses devoirs. Est-ce que je dois l'en empêcher ?", "en": "My son uses an AI tool for his homework. Should I stop him?"},
 {"who": "B", "fr": "Tout dépend de la façon dont il l'utilise. S'il lui demande d'expliquer une notion, c'est un bon outil. En revanche, s'il copie les réponses, il n'apprend rien.", "en": "It all depends on how he uses it. If he asks it to explain a concept, it's a good tool. On the other hand, if he copies the answers, he learns nothing."},
 {"who": "A", "fr": "Justement, je ne peux pas vérifier, puisque je ne comprends pas les maths de troisième !", "en": "That's the thing, I can't check, since I don't understand year-10 maths!"},
 {"who": "B", "fr": "C'est pourquoi, dans ma classe, les exercices importants se font en classe, à la main. Ainsi, je vois ce que chaque élève sait vraiment faire.", "en": "That's why, in my class, the important exercises are done in class, by hand. That way, I see what each pupil really knows how to do."},
 {"who": "A", "fr": "Mais alors, les devoirs à la maison servent encore à quelque chose ?", "en": "But then, is homework still any use?"},
 {"who": "B", "fr": "Oui, à condition qu'ils soient courts et qu'on les corrige ensemble. Bien que certains collègues ne soient pas d'accord, je pense que l'école doit apprendre aux élèves à utiliser ces outils, pas les interdire.", "en": "Yes, provided they're short and we correct them together. Although some colleagues disagree, I think school should teach pupils to use these tools, not ban them."},
 {"who": "A", "fr": "Et pour qu'ils gardent l'esprit critique ?", "en": "And so they keep their critical thinking?"},
 {"who": "B", "fr": "Je leur montre les erreurs de l'IA. Par conséquent, ils comprennent qu'il faut toujours vérifier. Malgré ses limites, c'est un outil puissant, comme la calculatrice à son époque.", "en": "I show them the AI's mistakes. As a result, they understand they must always check. Despite its limits, it's a powerful tool, like the calculator in its time."}
]},
"gist": [
 {"q": "When is AI a good tool, according to the teacher?", "options": ["To copy answers", "To explain a concept", "Never"], "answer": 1},
 {"q": "Where are the important exercises done?", "options": ["At home", "In class, by hand", "Online"], "answer": 1},
 {"q": "What does he compare AI to?", "options": ["The internet", "The calculator", "Television"], "answer": 1}
],
"decode": [
 {"who": "B", "fr": "Tout dépend de la façon dont il l'utilise.", "note": "la façon dont = the way (in which). dont because « de la façon »."},
 {"who": "A", "fr": "Justement, je ne peux pas vérifier, puisque je ne comprends pas les maths de troisième !", "note": "puisque = since (obvious cause). la troisième = last year of collège (age ~14–15)."},
 {"who": "B", "fr": "Ainsi, je vois ce que chaque élève sait vraiment faire.", "note": "ainsi = that way / thus (consequence / method)."},
 {"who": "B", "fr": "… à condition qu'ils soient courts et qu'on les corrige ensemble.", "note": "à condition que + subj. Repeat que before the second verb."}
],
"grammar": "<p><b>Connector toolbox</b> (all B1 relations):</p><table class='conj'><tr><td>cause</td><td>parce que · puisque · comme · grâce à / à cause de + noun</td></tr><tr><td>consequence</td><td>donc · c'est pourquoi · ainsi · par conséquent · si bien que</td></tr><tr><td>opposition</td><td>mais · en revanche · par contre · alors que · tandis que</td></tr><tr><td>concession</td><td>bien que + <b>subj.</b> · même si + ind. · malgré + noun · pourtant · cependant</td></tr><tr><td>condition</td><td>si · à condition que + <b>subj.</b> · à condition de + inf.</td></tr><tr><td>purpose</td><td>pour + inf. · pour que + <b>subj.</b> · afin de / afin que</td></tr></table><p>DELF tip: vary connectors — never two « mais » in a row.</p>",
"core": [
 {"en": "Should I stop him?", "fr": "Est-ce que je dois l'en empêcher ?"},
 {"en": "It all depends on how he uses it.", "fr": "Tout dépend de la façon dont il l'utilise.", "build": ["de la façon dont il l'utilise", "tout dépend", "Tout dépend de la façon dont il l'utilise."]},
 {"en": "If he asks it to explain a concept, it's a good tool.", "fr": "S'il lui demande d'expliquer une notion, c'est un bon outil."},
 {"en": "On the other hand, if he copies, he learns nothing.", "fr": "En revanche, s'il copie, il n'apprend rien."},
 {"en": "I can't check, since I don't understand the maths.", "fr": "Je ne peux pas vérifier, puisque je ne comprends pas les maths."},
 {"en": "That's why the important exercises are done in class.", "fr": "C'est pourquoi les exercices importants se font en classe."},
 {"en": "That way, I see what each pupil really knows how to do.", "fr": "Ainsi, je vois ce que chaque élève sait vraiment faire."},
 {"en": "Is homework still any use?", "fr": "Les devoirs servent encore à quelque chose ?"},
 {"en": "Provided they're short.", "fr": "À condition qu'ils soient courts."},
 {"en": "Although some colleagues disagree…", "fr": "Bien que certains collègues ne soient pas d'accord…"},
 {"en": "School should teach pupils to use these tools.", "fr": "L'école doit apprendre aux élèves à utiliser ces outils."},
 {"en": "So that they keep their critical thinking.", "fr": "Pour qu'ils gardent l'esprit critique."},
 {"en": "As a result, they understand they must always check.", "fr": "Par conséquent, ils comprennent qu'il faut toujours vérifier."},
 {"en": "Despite its limits, it's a powerful tool.", "fr": "Malgré ses limites, c'est un outil puissant."},
 {"en": "Like the calculator in its time.", "fr": "Comme la calculatrice à son époque."}
],
"speak": {"prompt": "Défends ton opinion (2 minutes) : « Faut-il remplacer les livres scolaires par des tablettes ? ». Utilise au moins un connecteur de chaque catégorie : cause, conséquence, opposition, concession (+ subj.), condition, but.", "en": "Argue for 2 minutes on tablets replacing schoolbooks, using one connector from each category.", "model": "Je suis plutôt contre le remplacement total des livres par des tablettes. D'abord, parce que lire sur un écran fatigue les yeux. Ensuite, les tablettes coûtent cher, si bien que certaines familles ne pourraient pas les remplacer en cas de casse. En revanche, je reconnais qu'elles sont plus légères que dix livres dans un cartable. Bien que les élèves soient habitués aux écrans, ils ont besoin de papier pour se concentrer. Je serais donc d'accord pour utiliser des tablettes à condition qu'elles complètent les livres, pour que chaque élève puisse choisir ce qui lui convient."},
"vocab": [
 {"fr": "un outil", "en": "a tool"},
 {"fr": "l'intelligence artificielle (IA)", "en": "artificial intelligence (AI)"},
 {"fr": "empêcher qqn de", "en": "to stop sb from"},
 {"fr": "la façon dont", "en": "the way in which"},
 {"fr": "une notion", "en": "a concept"},
 {"fr": "copier", "en": "to copy"},
 {"fr": "puisque", "en": "since (obvious cause)"},
 {"fr": "la troisième", "en": "year 10 / last year of collège"},
 {"fr": "ainsi", "en": "that way / thus"},
 {"fr": "à la main", "en": "by hand"},
 {"fr": "servir à quelque chose", "en": "to be of use"},
 {"fr": "corriger", "en": "to correct"},
 {"fr": "l'esprit critique", "en": "critical thinking"},
 {"fr": "par conséquent", "en": "as a result"},
 {"fr": "les limites", "en": "limits"},
 {"fr": "puissant / puissante", "en": "powerful"},
 {"fr": "une calculatrice", "en": "a calculator"},
 {"fr": "à son époque", "en": "in its time"},
 {"fr": "si bien que", "en": "so that (result)"},
 {"fr": "un cartable", "en": "a school bag"}
],
"practice": [
 {"q": "Tout dépend de la façon ___ il l'utilise.", "answer": "dont"},
 {"q": "Je ne peux pas vérifier, ___ je ne comprends pas. (since, obvious)", "answer": "puisque"},
 {"q": "C'est ___ les exercices se font en classe. (that's why)", "answer": "pourquoi"},
 {"q": "À condition qu'ils ___ courts. (être)", "answer": "soient"},
 {"q": "Bien que certains collègues ne ___ pas d'accord… (être)", "answer": "soient"},
 {"q": "Pour qu'ils ___ l'esprit critique. (garder)", "answer": "gardent"},
 {"q": "___ ses limites, c'est un outil puissant. (despite)", "answer": "Malgré"},
 {"q": "Par ___, ils comprennent qu'il faut vérifier.", "answer": "conséquent"},
 {"q": "Est-ce que je dois l'___ empêcher ? (from it)", "answer": "en"},
 {"q": "Elles coûtent cher, si ___ que certaines familles… (so that, result)", "answer": "bien"}
]
});
