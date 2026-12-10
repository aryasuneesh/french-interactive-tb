FTB.b1.register({
  "id": "b01d2",
  "week": 1,
  "day": 2,
  "title": "Je suis sorti(e)",
  "goal": "Use the passé composé with être (movement verbs) and make the participle agree; hear « j'suis » in fast speech.",
  "voices": {
    "A": "fr-FR-YvetteNeural",
    "B": "fr-FR-RemyMultilingualNeural"
  },
  "dialogue": {
    "scene": "Phone call. Camille (A) calls her brother Antoine (B), who didn't answer last night.",
    "lines": [
      {
        "who": "A",
        "fr": "Allô, Antoine ? J'ai essayé de t'appeler hier soir. T'étais où ?",
        "en": "Hello, Antoine? I tried to call you last night. Where were you?"
      },
      {
        "who": "B",
        "fr": "Ah, désolé ! J'suis sorti avec Karim. On est allés au concert.",
        "en": "Oh, sorry! I went out with Karim. We went to the concert."
      },
      {
        "who": "A",
        "fr": "Quel concert ?",
        "en": "What concert?"
      },
      {
        "who": "B",
        "fr": "Un petit groupe de jazz, dans un bar près de la gare. On est arrivés à neuf heures.",
        "en": "A little jazz band, in a bar near the station. We arrived at nine."
      },
      {
        "who": "A",
        "fr": "Et vous êtes rentrés à quelle heure ?",
        "en": "And what time did you get home?"
      },
      {
        "who": "B",
        "fr": "Euh… tard. Karim est parti vers minuit, mais moi, j'suis resté jusqu'à la fin.",
        "en": "Um… late. Karim left around midnight, but I stayed until the end."
      },
      {
        "who": "A",
        "fr": "Ah, d'accord. Moi, j'suis allée chez maman. Elle est tombée dans l'escalier la semaine dernière.",
        "en": "Ah, OK. I went to Mum's. She fell down the stairs last week."
      },
      {
        "who": "B",
        "fr": "Quoi ? Elle va bien ?",
        "en": "What? Is she OK?"
      },
      {
        "who": "A",
        "fr": "Oui, oui, t'inquiète. Elle est allée chez le médecin, c'est rien de grave.",
        "en": "Yes, yes, don't worry. She went to the doctor; it's nothing serious."
      }
    ]
  },
  "gist": [
    {
      "q": "Why didn't Antoine answer?",
      "options": [
        "He was asleep",
        "He was at a concert",
        "He was at his mother's"
      ],
      "answer": 1
    },
    {
      "q": "Who left the concert early?",
      "options": [
        "Antoine",
        "Karim",
        "Camille"
      ],
      "answer": 1
    },
    {
      "q": "What happened to their mother?",
      "options": [
        "She fell",
        "She moved house",
        "She went to a concert"
      ],
      "answer": 0
    }
  ],
  "decode": [
    {
      "who": "B",
      "fr": "J'suis sorti avec Karim.",
      "std": "Je suis sorti avec Karim.",
      "note": "« je suis » shrinks to [ʃɥi] — sounds like « chui »."
    },
    {
      "who": "B",
      "fr": "On est allés au concert.",
      "note": "Liaison: on_est [ɔ̃nɛ], then est_allés [ɛtale]."
    },
    {
      "who": "A",
      "fr": "Vous êtes rentrés à quelle heure ?",
      "note": "êtes_rentrés: no liaison here, but « quelle heure » links: [kɛlœʁ]."
    },
    {
      "who": "A",
      "fr": "Elle est tombée dans l'escalier.",
      "note": "« elle est » = [ɛlɛ]; same sound as « elle ait »."
    }
  ],
  "grammar": "<p>About 14 verbs (mostly movement) use <b>être</b>, not avoir: <i>aller, venir, arriver, partir, entrer, sortir, monter, descendre, naître, mourir, rester, tomber, retourner, passer</i> (+ <i>rentrer, devenir, revenir</i>).</p><p>With être, the participle <b>agrees</b> with the subject like an adjective: <i>il est allé · elle est allé<b>e</b> · ils sont allé<b>s</b> · elles sont allé<b>es</b></i>. With <i>on</i> = « we », people often write the plural: <i>on est allés</i>.</p><div class=\"box warn\">You can't hear most agreement (allé / allée sound the same), so in speech you just need the right auxiliary.</div>",
  "core": [
    {
      "en": "I went out with Karim.",
      "fr": "Je suis sorti avec Karim.",
      "note": "A woman says: je suis sortie"
    },
    {
      "en": "We went to the concert.",
      "fr": "On est allés au concert."
    },
    {
      "en": "We arrived at nine.",
      "fr": "On est arrivés à neuf heures.",
      "build": [
        "à neuf heures",
        "on est arrivés",
        "On est arrivés à neuf heures."
      ]
    },
    {
      "en": "What time did you (plural) get home?",
      "fr": "Vous êtes rentrés à quelle heure ?",
      "build": [
        "à quelle heure",
        "vous êtes rentrés",
        "Vous êtes rentrés à quelle heure ?"
      ]
    },
    {
      "en": "He left around midnight.",
      "fr": "Il est parti vers minuit."
    },
    {
      "en": "I stayed until the end.",
      "fr": "Je suis resté jusqu'à la fin.",
      "build": [
        "jusqu'à la fin",
        "Je suis resté jusqu'à la fin."
      ]
    },
    {
      "en": "I went to my mother's.",
      "fr": "Je suis allé chez ma mère."
    },
    {
      "en": "She fell down the stairs.",
      "fr": "Elle est tombée dans l'escalier."
    },
    {
      "en": "She went to the doctor.",
      "fr": "Elle est allée chez le médecin."
    },
    {
      "en": "It's nothing serious.",
      "fr": "Ce n'est rien de grave.",
      "note": "Spoken: c'est rien de grave"
    },
    {
      "en": "Don't worry. (casual)",
      "fr": "T'inquiète.",
      "note": "Short for « ne t'inquiète pas »"
    },
    {
      "en": "Where were you? (casual)",
      "fr": "T'étais où ?"
    },
    {
      "en": "I tried to call you.",
      "fr": "J'ai essayé de t'appeler."
    },
    {
      "en": "She came back yesterday.",
      "fr": "Elle est revenue hier."
    },
    {
      "en": "They (f.) left early.",
      "fr": "Elles sont parties tôt."
    }
  ],
  "speak": {
    "prompt": "Raconte ta dernière sortie : où tu es allé(e), avec qui, à quelle heure tu es parti(e) et rentré(e).",
    "en": "Tell about your last night out: where you went, who with, what time you left and got home.",
    "model": "Vendredi dernier, je suis sorti avec deux amis. On est allés dans un restaurant indien près de chez moi. Je suis parti de la maison à sept heures et demie et on est arrivés au restaurant à huit heures. Après, on est allés boire un verre. Mes amis sont restés jusqu'à minuit, mais moi, je suis rentré à onze heures parce que j'étais fatigué."
  },
  "vocab": [
    {
      "fr": "aller",
      "en": "to go",
      "note": "être: je suis allé"
    },
    {
      "fr": "venir",
      "en": "to come",
      "note": "je suis venu"
    },
    {
      "fr": "arriver",
      "en": "to arrive"
    },
    {
      "fr": "partir",
      "en": "to leave"
    },
    {
      "fr": "entrer",
      "en": "to go in"
    },
    {
      "fr": "sortir",
      "en": "to go out"
    },
    {
      "fr": "monter",
      "en": "to go up"
    },
    {
      "fr": "descendre",
      "en": "to go down",
      "note": "pp: descendu"
    },
    {
      "fr": "rester",
      "en": "to stay"
    },
    {
      "fr": "tomber",
      "en": "to fall"
    },
    {
      "fr": "rentrer",
      "en": "to go/come home"
    },
    {
      "fr": "revenir",
      "en": "to come back",
      "note": "pp: revenu"
    },
    {
      "fr": "naître",
      "en": "to be born",
      "note": "pp: né"
    },
    {
      "fr": "mourir",
      "en": "to die",
      "note": "pp: mort"
    },
    {
      "fr": "la gare",
      "en": "the station"
    },
    {
      "fr": "un bar",
      "en": "a bar"
    },
    {
      "fr": "l'escalier",
      "en": "the stairs (m.)"
    },
    {
      "fr": "le médecin",
      "en": "the doctor"
    },
    {
      "fr": "tard",
      "en": "late"
    },
    {
      "fr": "tôt",
      "en": "early"
    },
    {
      "fr": "vers minuit",
      "en": "around midnight"
    }
  ],
  "practice": [
    {
      "q": "Elle ___ (aller) au cinéma.",
      "answer": "est allée",
      "explain": "être verb: agree with elle → -e"
    },
    {
      "q": "Nous ___ (arriver) à neuf heures.",
      "answer": "sommes arrivés|sommes arrivées"
    },
    {
      "q": "Ils ___ (partir) tôt.",
      "answer": "sont partis"
    },
    {
      "q": "Je ___ (rester) chez moi. (man speaking)",
      "answer": "suis resté"
    },
    {
      "q": "Marie ___ (tomber) dans l'escalier.",
      "answer": "est tombée"
    },
    {
      "q": "Tu ___ (venir) à pied ?",
      "answer": "es venu|es venue",
      "explain": "venir → venu"
    },
    {
      "q": "Mes parents ___ (naître) en 1970.",
      "answer": "sont nés",
      "explain": "naître → né"
    },
    {
      "q": "Vous ___ (descendre) à quelle station ?",
      "answer": "êtes descendu|êtes descendus|êtes descendue|êtes descendues",
      "explain": "descendre → descendu"
    },
    {
      "q": "avoir or être? J'___ mangé et je ___ sorti.",
      "answer": "ai, suis|ai suis"
    },
    {
      "q": "On ___ (rentrer) à minuit.",
      "answer": "est rentrés|est rentré",
      "explain": "on = we: plural agreement is common in writing"
    }
  ]
});
