FTB.b1.register({
"id": "b23d3", "week": 23, "day": 3, "title": "Alors que moi…",
"goal": "Contrast two people or things: alors que, tandis que, par contre, en revanche, au contraire.",
"voices": {"A": "fr-FR-YvetteNeural", "B": "fr-FR-RemyMultilingualNeural"},
"dialogue": {"scene": "Twins Léa (A) and Théo (B) are interviewed for a school podcast about being twins. They often talk over each other.", "lines": [
 {"who": "A", "fr": "Alors, on se ressemble physiquement, mais pour le caractère, on est très différents.", "en": "So, we look alike physically, but in personality, we're very different."},
 {"who": "B", "fr": "Complètement ! Moi, je suis du matin, alors qu'elle, elle se lève à midi le week-end.", "en": "Completely! I'm a morning person, whereas she gets up at noon at weekends."},
 {"who": "A", "fr": "Pas à midi, à onze heures ! Bon. Théo adore le sport, tandis que moi, je préfère la musique.", "en": "Not at noon, at eleven! Anyway. Théo loves sport, while I prefer music."},
 {"who": "B", "fr": "Elle joue du piano depuis l'âge de six ans. Moi, par contre, je n'ai aucun talent musical.", "en": "She's played the piano since she was six. Me, on the other hand, I have no musical talent."},
 {"who": "A", "fr": "En revanche, il est bien meilleur que moi en maths. Il m'aide pour les devoirs.", "en": "On the other hand, he's much better than me at maths. He helps me with homework."},
 {"who": "B", "fr": "Et on n'est jamais d'accord sur les films. Elle aime les films d'horreur, alors que moi, j'ai peur dans le noir !", "en": "And we never agree on films. She likes horror films, whereas I'm scared of the dark!"},
 {"who": "A", "fr": "Mais on se dispute rarement. Au contraire, on se défend toujours.", "en": "But we rarely argue. On the contrary, we always stand up for each other."},
 {"who": "B", "fr": "C'est vrai. Si quelqu'un l'embête, il a affaire à moi.", "en": "That's true. If someone bothers her, he has me to deal with."}
]},
"gist": [
 {"q": "Who is the morning person?", "options": ["Léa", "Théo", "Both"], "answer": 1},
 {"q": "What is Théo good at?", "options": ["Piano", "Maths", "Drawing"], "answer": 1},
 {"q": "How do the twins get on?", "options": ["They argue all the time", "They rarely argue and defend each other", "They don't talk"], "answer": 1}
],
"decode": [
 {"who": "B", "fr": "Moi, je suis du matin, alors qu'elle, elle se lève à midi.", "note": "alors que = whereas (contrast). [alɔʁkɛl]. Moi… elle… = stressed pronouns mark the two sides."},
 {"who": "A", "fr": "Théo adore le sport, tandis que moi, je préfère la musique.", "note": "tandis que [tɑ̃dikə] = while / whereas. A bit more written than alors que."},
 {"who": "A", "fr": "En revanche, il est bien meilleur que moi en maths.", "note": "en revanche = on the other hand (formal). Spoken = par contre."},
 {"who": "A", "fr": "Au contraire, on se défend toujours.", "note": "au contraire = on the contrary: it REVERSES the previous idea (rarely argue → always defend)."}
],
"grammar": "<p><b>Opposition / contrast</b>:</p><table class='conj'><tr><td><b>alors que</b> + indicatif</td><td>Je suis du matin, alors qu'elle se lève tard.</td></tr><tr><td><b>tandis que</b> + indicatif</td><td>Il adore le sport, tandis que je préfère la musique.</td></tr><tr><td><b>par contre</b> (spoken)</td><td>Moi, par contre, je n'ai aucun talent.</td></tr><tr><td><b>en revanche</b> (written)</td><td>En revanche, il est bon en maths.</td></tr><tr><td><b>au contraire</b></td><td>reverses the idea: <i>Ce n'est pas cher. Au contraire !</i></td></tr></table><p>⚠ <b>alors que</b> can also mean « while » in time: <i>Il est arrivé alors que je partais.</i> Context decides.</p><p>Opposition (two different things) ≠ concession (a fact that should have stopped something: bien que, malgré).</p>",
"core": [
 {"en": "We look alike physically.", "fr": "On se ressemble physiquement."},
 {"en": "We're very different in personality.", "fr": "Pour le caractère, on est très différents."},
 {"en": "I'm a morning person, whereas she gets up at noon.", "fr": "Je suis du matin, alors qu'elle se lève à midi.", "build": ["alors qu'elle se lève à midi", "je suis du matin", "Je suis du matin, alors qu'elle se lève à midi."]},
 {"en": "He loves sport, while I prefer music.", "fr": "Il adore le sport, tandis que je préfère la musique."},
 {"en": "She's played the piano since she was six.", "fr": "Elle joue du piano depuis l'âge de six ans."},
 {"en": "On the other hand, I have no musical talent.", "fr": "Par contre, je n'ai aucun talent musical."},
 {"en": "He's much better than me at maths.", "fr": "Il est bien meilleur que moi en maths."},
 {"en": "He helps me with homework.", "fr": "Il m'aide pour les devoirs."},
 {"en": "We never agree on films.", "fr": "On n'est jamais d'accord sur les films."},
 {"en": "I'm scared of the dark.", "fr": "J'ai peur dans le noir."},
 {"en": "We rarely argue.", "fr": "On se dispute rarement."},
 {"en": "On the contrary, we always stand up for each other.", "fr": "Au contraire, on se défend toujours."},
 {"en": "He has me to deal with.", "fr": "Il a affaire à moi."},
 {"en": "He arrived while I was leaving.", "fr": "Il est arrivé alors que je partais."},
 {"en": "In Paris it's raining, whereas in Nice it's sunny.", "fr": "À Paris, il pleut, alors qu'à Nice, il fait beau."}
],
"speak": {"prompt": "Compare-toi avec un frère, une sœur, un(e) ami(e) ou ton/ta partenaire : caractère, habitudes, goûts. Utilise alors que, tandis que, par contre, en revanche.", "en": "Compare yourself with a sibling, friend or partner using four contrast words.", "model": "Ma sœur et moi, on est très différentes. Elle est très organisée, alors que moi, je perds toujours mes clés. Elle se couche à vingt-deux heures, tandis que je travaille souvent jusqu'à minuit. Elle adore cuisiner ; moi, par contre, je fais brûler les pâtes. En revanche, je suis plus patiente qu'elle, surtout avec les enfants. Mais on s'entend très bien : contrairement à beaucoup de sœurs, on ne se dispute presque jamais."},
"vocab": [
 {"fr": "alors que", "en": "whereas / while"},
 {"fr": "tandis que", "en": "while / whereas"},
 {"fr": "par contre", "en": "on the other hand (spoken)"},
 {"fr": "en revanche", "en": "on the other hand (formal)"},
 {"fr": "au contraire", "en": "on the contrary"},
 {"fr": "se ressembler", "en": "to look alike"},
 {"fr": "physiquement", "en": "physically"},
 {"fr": "le caractère", "en": "personality"},
 {"fr": "être du matin", "en": "to be a morning person"},
 {"fr": "être du soir", "en": "to be a night owl"},
 {"fr": "un talent", "en": "a talent"},
 {"fr": "musical / musicale", "en": "musical"},
 {"fr": "un film d'horreur", "en": "a horror film"},
 {"fr": "avoir peur du noir", "en": "to be scared of the dark"},
 {"fr": "rarement", "en": "rarely"},
 {"fr": "se défendre", "en": "to stand up for each other"},
 {"fr": "embêter", "en": "to bother / annoy"},
 {"fr": "avoir affaire à", "en": "to have to deal with"},
 {"fr": "des jumeaux / des jumelles", "en": "twins"},
 {"fr": "s'entendre bien", "en": "to get on well"}
],
"practice": [
 {"q": "Je suis du matin, ___ ___ elle se lève tard. (whereas)", "answer": "alors qu'"},
 {"q": "Il adore le sport, ___ que je préfère lire. (while)", "answer": "tandis"},
 {"q": "Moi, par ___, je n'ai aucun talent.", "answer": "contre"},
 {"q": "En ___, il est bon en maths. (on the other hand, formal)", "answer": "revanche"},
 {"q": "On ne se dispute pas. Au ___, on s'aide.", "answer": "contraire"},
 {"q": "Elle joue du piano ___ l'âge de six ans.", "answer": "depuis"},
 {"q": "Il est bien ___ que moi en maths. (better)", "answer": "meilleur"},
 {"q": "On se ___ physiquement. (look alike)", "answer": "ressemble"},
 {"q": "Il a ___ à moi. (he has me to deal with)", "answer": "affaire"},
 {"q": "Il est arrivé alors que je ___. (partir, imparfait)", "answer": "partais"}
]
});
