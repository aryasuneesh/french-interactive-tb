FTB.b1.register({
  "id": "b01d4",
  "week": 1,
  "day": 4,
  "title": "Je n'ai rien fait !",
  "goal": "Negate in the past: pas, rien, jamais, personne, plus — and catch them when the « ne » vanishes.",
  "voices": {
    "A": "fr-FR-YvetteNeural",
    "B": "fr-FR-HenriNeural"
  },
  "dialogue": {
    "scene": "Flatmates. Inès (A) comes home and the kitchen is a mess. Tom (B) is on the sofa.",
    "lines": [
      {
        "who": "A",
        "fr": "Tom ! T'as pas fait la vaisselle ?",
        "en": "Tom! You didn't do the dishes?"
      },
      {
        "who": "B",
        "fr": "Euh… non. J'ai pas eu le temps.",
        "en": "Um… no. I didn't have time."
      },
      {
        "who": "A",
        "fr": "T'as été là toute la journée ! Qu'est-ce que t'as fait ?",
        "en": "You've been here all day! What did you do?"
      },
      {
        "who": "B",
        "fr": "Rien. J'ai rien fait. J'suis malade, je crois.",
        "en": "Nothing. I didn't do anything. I'm ill, I think."
      },
      {
        "who": "A",
        "fr": "Malade ? T'as vu personne, t'as appelé personne ?",
        "en": "Ill? You didn't see anyone, didn't call anyone?"
      },
      {
        "who": "B",
        "fr": "Non, personne. Et j'ai plus de médicaments.",
        "en": "No, nobody. And I don't have any more medicine."
      },
      {
        "who": "A",
        "fr": "Bon… T'as jamais été malade depuis qu'on habite ensemble. Ça va ?",
        "en": "OK… You've never been ill since we've lived together. Are you OK?"
      },
      {
        "who": "B",
        "fr": "Bof. J'ai pas mangé depuis ce matin.",
        "en": "Meh. I haven't eaten since this morning."
      },
      {
        "who": "A",
        "fr": "Bon, je fais la vaisselle et je te prépare une soupe. Mais demain, c'est toi !",
        "en": "OK, I'll do the dishes and make you a soup. But tomorrow it's you!"
      }
    ]
  },
  "gist": [
    {
      "q": "What is Inès annoyed about at first?",
      "options": [
        "The noise",
        "The dishes",
        "The rent"
      ],
      "answer": 1
    },
    {
      "q": "What does Tom say is wrong?",
      "options": [
        "He is ill",
        "He was at work",
        "He lost his keys"
      ],
      "answer": 0
    },
    {
      "q": "What will Inès do?",
      "options": [
        "Call a doctor",
        "Do the dishes and make soup",
        "Go out"
      ],
      "answer": 1
    }
  ],
  "decode": [
    {
      "who": "A",
      "fr": "T'as pas fait la vaisselle ?",
      "std": "Tu n'as pas fait la vaisselle ?",
      "note": "Question by intonation only, and no ne. Listen for the rising end."
    },
    {
      "who": "A",
      "fr": "T'as vu personne ?",
      "std": "Tu n'as vu personne ?",
      "note": "personne comes AFTER the participle: vu personne (not personne vu)."
    },
    {
      "who": "B",
      "fr": "J'ai plus de médicaments.",
      "std": "Je n'ai plus de médicaments.",
      "note": "Negative « plus » = [ply], no s. (Positive « plus » in « j'en veux plus » can be [plys].)"
    },
    {
      "who": "A",
      "fr": "T'as jamais été malade.",
      "std": "Tu n'as jamais été malade.",
      "note": "jamais_été: liaison-like glide [ʒamɛete]."
    }
  ],
  "grammar": "<p>Negation in the passé composé wraps the <b>auxiliary</b>:</p><table class=\"conj\"><tr><td>ne … pas</td><td>je <b>n'</b>ai <b>pas</b> mangé</td></tr><tr><td>ne … rien</td><td>je <b>n'</b>ai <b>rien</b> fait</td></tr><tr><td>ne … jamais</td><td>je <b>ne</b> suis <b>jamais</b> allé</td></tr><tr><td>ne … plus</td><td>je <b>n'</b>ai <b>plus</b> fumé</td></tr><tr><td>ne … personne ⚠</td><td>je <b>n'</b>ai vu <b>personne</b> (after the participle!)</td></tr></table><p>In speech the <b>ne</b> nearly always drops, so the negative word is your only clue: <i>j'ai rien fait, j'ai vu personne</i>. After a negative, <i>du/de la/des</i> → <b>de</b>: <i>j'ai plus <b>de</b> médicaments</i>.</p>",
  "core": [
    {
      "en": "You didn't do the dishes?",
      "fr": "Tu n'as pas fait la vaisselle ?"
    },
    {
      "en": "I didn't have time.",
      "fr": "Je n'ai pas eu le temps.",
      "build": [
        "le temps",
        "je n'ai pas eu le temps",
        "Je n'ai pas eu le temps."
      ]
    },
    {
      "en": "I didn't do anything.",
      "fr": "Je n'ai rien fait."
    },
    {
      "en": "I didn't see anyone.",
      "fr": "Je n'ai vu personne."
    },
    {
      "en": "Nobody called me.",
      "fr": "Personne ne m'a appelé.",
      "note": "personne as subject comes first"
    },
    {
      "en": "I've never been to Marseille.",
      "fr": "Je ne suis jamais allé à Marseille.",
      "build": [
        "à Marseille",
        "jamais allé à Marseille",
        "Je ne suis jamais allé à Marseille."
      ]
    },
    {
      "en": "I don't have any more medicine.",
      "fr": "Je n'ai plus de médicaments."
    },
    {
      "en": "I haven't eaten since this morning.",
      "fr": "Je n'ai pas mangé depuis ce matin.",
      "build": [
        "depuis ce matin",
        "je n'ai pas mangé",
        "Je n'ai pas mangé depuis ce matin."
      ]
    },
    {
      "en": "Nothing happened.",
      "fr": "Rien ne s'est passé."
    },
    {
      "en": "I'm ill, I think.",
      "fr": "Je suis malade, je crois."
    },
    {
      "en": "Tomorrow, it's your turn!",
      "fr": "Demain, c'est toi !"
    },
    {
      "en": "I'll make you a soup.",
      "fr": "Je te prépare une soupe."
    },
    {
      "en": "Meh. (so-so)",
      "fr": "Bof."
    },
    {
      "en": "We've never argued.",
      "fr": "On ne s'est jamais disputés."
    }
  ],
  "speak": {
    "prompt": "Parle d'une journée où tu n'as rien fait. Utilise pas, rien, personne, jamais, plus.",
    "en": "Talk about a day when you did nothing. Use pas, rien, personne, jamais, plus.",
    "model": "Dimanche dernier, j'ai rien fait. J'ai pas mis de réveil, je suis pas sorti, j'ai vu personne. J'ai même pas cuisiné : il y avait plus rien dans le frigo, alors j'ai commandé une pizza. D'habitude, je reste jamais à la maison tout le week-end, mais j'étais vraiment fatigué."
  },
  "vocab": [
    {
      "fr": "ne … pas",
      "en": "not"
    },
    {
      "fr": "ne … rien",
      "en": "nothing"
    },
    {
      "fr": "ne … personne",
      "en": "nobody",
      "note": "after the participle"
    },
    {
      "fr": "ne … jamais",
      "en": "never"
    },
    {
      "fr": "ne … plus",
      "en": "no longer, no more"
    },
    {
      "fr": "ne … pas encore",
      "en": "not yet"
    },
    {
      "fr": "personne ne…",
      "en": "nobody (subject)"
    },
    {
      "fr": "rien ne…",
      "en": "nothing (subject)"
    },
    {
      "fr": "malade",
      "en": "ill"
    },
    {
      "fr": "un médicament",
      "en": "a medicine"
    },
    {
      "fr": "une soupe",
      "en": "a soup"
    },
    {
      "fr": "le colocataire / le coloc",
      "en": "the flatmate"
    },
    {
      "fr": "faire la vaisselle",
      "en": "to do the dishes"
    },
    {
      "fr": "avoir le temps",
      "en": "to have time"
    },
    {
      "fr": "depuis",
      "en": "since / for"
    },
    {
      "fr": "bof",
      "en": "meh"
    },
    {
      "fr": "ensemble",
      "en": "together"
    },
    {
      "fr": "se disputer",
      "en": "to argue"
    }
  ],
  "practice": [
    {
      "q": "Je n'ai ___ vu. (nobody)",
      "answer": "personne",
      "explain": "personne after the participle"
    },
    {
      "q": "Il n'a ___ mangé. (nothing)",
      "answer": "rien",
      "explain": "rien before the participle"
    },
    {
      "q": "Nous ne sommes ___ allés en Italie. (never)",
      "answer": "jamais"
    },
    {
      "q": "Elle n'a ___ de travail. (no more)",
      "answer": "plus"
    },
    {
      "q": "___ ne m'a appelé. (nobody)",
      "answer": "Personne"
    },
    {
      "q": "Tu as du pain ? — Non, je n'ai pas ___ pain.",
      "answer": "de",
      "explain": "du/de la/des → de after negation"
    },
    {
      "q": "Je n'ai pas ___ fini. (not yet)",
      "answer": "encore"
    },
    {
      "q": "Spoken → standard: J'ai rien fait. → Je ___ rien fait.",
      "answer": "n'ai"
    },
    {
      "q": "Make it negative: J'ai vu quelqu'un. → Je n'ai vu ___.",
      "answer": "personne"
    }
  ]
});
