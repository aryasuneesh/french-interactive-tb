FTB.b1.register({
  "id": "b01d5",
  "week": 1,
  "day": 5,
  "title": "Raconte-moi ton week-end",
  "goal": "Tell a short story with avoir + être + pronominal verbs and time connectors, then react to someone else's story.",
  "voices": {
    "A": "fr-FR-DeniseNeural",
    "B": "fr-FR-RemyMultilingualNeural"
  },
  "dialogue": {
    "scene": "Two friends, Julie (A) and Nico (B), meet on Monday evening. Nico had a weekend in Lyon.",
    "lines": [
      {
        "who": "A",
        "fr": "Alors, Lyon ? Raconte !",
        "en": "So, Lyon? Tell me!"
      },
      {
        "who": "B",
        "fr": "Alors, d'abord, on a raté le train de huit heures.",
        "en": "So, first, we missed the eight o'clock train."
      },
      {
        "who": "A",
        "fr": "Non ! Comment vous avez fait ?",
        "en": "No! What did you do?"
      },
      {
        "who": "B",
        "fr": "On a pris le suivant, une heure après. Du coup, on est arrivés vers midi.",
        "en": "We took the next one, an hour later. So we arrived around noon."
      },
      {
        "who": "B",
        "fr": "Ensuite, on a déjeuné dans un bouchon, et l'après-midi, on s'est promenés dans le Vieux Lyon.",
        "en": "Then we had lunch in a bouchon, and in the afternoon we walked around Old Lyon."
      },
      {
        "who": "A",
        "fr": "Trop bien. Et le soir ?",
        "en": "Great. And in the evening?"
      },
      {
        "who": "B",
        "fr": "Le soir, on est montés à Fourvière pour voir la ville la nuit. C'était magnifique.",
        "en": "In the evening we went up to Fourvière to see the city at night. It was magnificent."
      },
      {
        "who": "B",
        "fr": "Et dimanche, on s'est levés tard, on a fait un peu de shopping, et on est rentrés.",
        "en": "And on Sunday we got up late, did a bit of shopping, and came home."
      },
      {
        "who": "A",
        "fr": "Bref, un super week-end, malgré le train !",
        "en": "In short, a great weekend, despite the train!"
      },
      {
        "who": "B",
        "fr": "Ouais, finalement, c'était parfait.",
        "en": "Yeah, in the end it was perfect."
      }
    ]
  },
  "gist": [
    {
      "q": "What went wrong at the start?",
      "options": [
        "They missed their train",
        "It rained",
        "The hotel was closed"
      ],
      "answer": 0
    },
    {
      "q": "What did they do in the evening?",
      "options": [
        "Went to a concert",
        "Went up to Fourvière",
        "Went shopping"
      ],
      "answer": 1
    },
    {
      "q": "Overall, the weekend was…",
      "options": [
        "a disaster",
        "average",
        "perfect"
      ],
      "answer": 2
    }
  ],
  "decode": [
    {
      "who": "B",
      "fr": "Du coup, on est arrivés vers midi.",
      "note": "« du coup » = so / as a result. Very frequent filler in spoken French."
    },
    {
      "who": "B",
      "fr": "On s'est promenés dans le Vieux Lyon.",
      "note": "on s'est = [ɔ̃sɛ]. The participle agrees with the real « we »."
    },
    {
      "who": "A",
      "fr": "Comment vous avez fait ?",
      "std": "Comment est-ce que vous avez fait ?",
      "note": "vous_avez: liaison [vuzave]."
    },
    {
      "who": "B",
      "fr": "Finalement, c'était parfait.",
      "note": "c'était: the imparfait appears for the judgement — you'll study this in week 4–5."
    }
  ],
  "grammar": "<p><b>Story connectors</b> give your listener structure: <i><b>d'abord</b> → <b>ensuite</b> / <b>après</b> → <b>puis</b> → <b>finalement</b> / <b>enfin</b></i>. Spoken extras: <i><b>du coup</b></i> (so), <i><b>bref</b></i> (anyway, in short).</p><p>Choose the auxiliary per verb: <i>on <b>a</b> pris</i> · <i>on <b>est</b> arrivés</i> · <i>on <b>s'est</b> levés</i>. <b>monter</b> uses être when it's movement: <i>on est montés à Fourvière</i>.</p><p>Opinion about the whole thing: <i>c'était</i> + adjective (super, nul, magnifique).</p>",
  "core": [
    {
      "en": "So? Tell me!",
      "fr": "Alors ? Raconte !"
    },
    {
      "en": "First, we missed the train.",
      "fr": "D'abord, on a raté le train.",
      "build": [
        "le train",
        "on a raté le train",
        "D'abord, on a raté le train."
      ]
    },
    {
      "en": "We took the next one.",
      "fr": "On a pris le suivant."
    },
    {
      "en": "So we arrived around noon.",
      "fr": "Du coup, on est arrivés vers midi.",
      "build": [
        "vers midi",
        "on est arrivés vers midi",
        "Du coup, on est arrivés vers midi."
      ]
    },
    {
      "en": "Then we had lunch in a little restaurant.",
      "fr": "Ensuite, on a déjeuné dans un petit restaurant."
    },
    {
      "en": "We walked around the old town.",
      "fr": "On s'est promenés dans la vieille ville."
    },
    {
      "en": "We went up to see the city.",
      "fr": "On est montés pour voir la ville."
    },
    {
      "en": "It was magnificent.",
      "fr": "C'était magnifique."
    },
    {
      "en": "We got up late.",
      "fr": "On s'est levés tard."
    },
    {
      "en": "And then we came home.",
      "fr": "Et puis on est rentrés."
    },
    {
      "en": "In short, a great weekend!",
      "fr": "Bref, un super week-end !"
    },
    {
      "en": "In the end, it was perfect.",
      "fr": "Finalement, c'était parfait."
    },
    {
      "en": "What did you do? (vous)",
      "fr": "Comment vous avez fait ?"
    },
    {
      "en": "Great! (casual)",
      "fr": "Trop bien !"
    }
  ],
  "speak": {
    "prompt": "Raconte un voyage ou une sortie récente en 1 minute avec d'abord, ensuite, du coup, finalement.",
    "en": "Tell about a recent trip or outing in 1 minute using d'abord, ensuite, du coup, finalement.",
    "model": "Le mois dernier, je suis allé à la mer avec des amis. D'abord, on a eu un problème : la voiture n'a pas démarré. Du coup, on a pris le bus. On est arrivés vers onze heures. Ensuite, on s'est baignés et on a mangé sur la plage. L'après-midi, on s'est promenés sur le port. Finalement, on est rentrés tard, mais c'était une super journée."
  },
  "vocab": [
    {
      "fr": "d'abord",
      "en": "first"
    },
    {
      "fr": "ensuite",
      "en": "then, next"
    },
    {
      "fr": "puis",
      "en": "then"
    },
    {
      "fr": "après",
      "en": "after(wards)"
    },
    {
      "fr": "finalement",
      "en": "in the end"
    },
    {
      "fr": "enfin",
      "en": "finally, at last"
    },
    {
      "fr": "du coup",
      "en": "so, as a result",
      "note": "spoken"
    },
    {
      "fr": "bref",
      "en": "in short, anyway"
    },
    {
      "fr": "tout à coup",
      "en": "suddenly"
    },
    {
      "fr": "rater",
      "en": "to miss (a train, an exam)"
    },
    {
      "fr": "le suivant",
      "en": "the next one"
    },
    {
      "fr": "déjeuner",
      "en": "to have lunch"
    },
    {
      "fr": "la vieille ville",
      "en": "the old town"
    },
    {
      "fr": "la nuit",
      "en": "the night"
    },
    {
      "fr": "magnifique",
      "en": "magnificent"
    },
    {
      "fr": "parfait",
      "en": "perfect"
    },
    {
      "fr": "malgré",
      "en": "despite"
    },
    {
      "fr": "trop bien !",
      "en": "great! (casual)"
    },
    {
      "fr": "un voyage",
      "en": "a trip"
    },
    {
      "fr": "la mer",
      "en": "the sea"
    }
  ],
  "practice": [
    {
      "q": "___, on a raté le train. (first)",
      "answer": "D'abord"
    },
    {
      "q": "On ___ (prendre) le train suivant.",
      "answer": "a pris"
    },
    {
      "q": "On ___ (arriver) vers midi.",
      "answer": "est arrivés|est arrivé"
    },
    {
      "q": "Ensuite, on ___ (se promener) en ville.",
      "answer": "s'est promenés|s'est promené"
    },
    {
      "q": "Le soir, nous ___ (monter) à Fourvière.",
      "answer": "sommes montés|sommes montées",
      "explain": "monter = movement → être"
    },
    {
      "q": "Il ___ (monter) les valises. (+ object)",
      "answer": "a monté",
      "explain": "monter + direct object → avoir"
    },
    {
      "q": "C'___ magnifique ! (it was)",
      "answer": "était",
      "explain": "opinion about the past → c'était"
    },
    {
      "q": "___, un super week-end ! (in short)",
      "answer": "Bref"
    },
    {
      "q": "On a raté le bus, ___ on est arrivés en retard. (so, spoken)",
      "answer": "du coup"
    }
  ]
});
