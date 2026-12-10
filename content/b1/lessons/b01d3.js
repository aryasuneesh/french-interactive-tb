FTB.b1.register({
  "id": "b01d3",
  "week": 1,
  "day": 3,
  "title": "Je me suis levé(e) tard",
  "goal": "Tell your morning routine in the past with pronominal verbs (always être); hear « on s'est » and « j'me suis ».",
  "voices": {
    "A": "fr-FR-DeniseNeural",
    "B": "fr-FR-YvesNeural"
  },
  "dialogue": {
    "scene": "Office. Sophie (A) asks Marc (B) why he arrived late.",
    "lines": [
      {
        "who": "A",
        "fr": "Marc, t'es arrivé à dix heures ce matin ! Qu'est-ce qui s'est passé ?",
        "en": "Marc, you got in at ten this morning! What happened?"
      },
      {
        "who": "B",
        "fr": "Oh là là, quelle matinée… J'me suis réveillé à huit heures et demie. Mon réveil a pas sonné.",
        "en": "Oh dear, what a morning… I woke up at half past eight. My alarm didn't go off."
      },
      {
        "who": "A",
        "fr": "Aïe. Et après ?",
        "en": "Ouch. And then?"
      },
      {
        "who": "B",
        "fr": "Bah, j'me suis levé, je me suis lavé en deux minutes, je me suis habillé… et j'ai couru au métro.",
        "en": "Well, I got up, washed in two minutes, got dressed… and ran to the metro."
      },
      {
        "who": "A",
        "fr": "Tu t'es pas rasé, je vois !",
        "en": "You didn't shave, I see!"
      },
      {
        "who": "B",
        "fr": "Non, pas le temps ! Et dans le métro, je me suis trompé de ligne.",
        "en": "No, no time! And in the metro I took the wrong line."
      },
      {
        "who": "A",
        "fr": "C'est pas ta journée. Moi, hier, je me suis couchée trop tard, donc ce matin je me suis pas levée facilement non plus.",
        "en": "Not your day. Me, yesterday I went to bed too late, so this morning I didn't get up easily either."
      },
      {
        "who": "B",
        "fr": "On s'est tous couchés trop tard, je crois. C'était le match hier soir.",
        "en": "We all went to bed too late, I think. The match was last night."
      }
    ]
  },
  "gist": [
    {
      "q": "Why was Marc late?",
      "options": [
        "His alarm didn't ring",
        "The metro was on strike",
        "He was ill"
      ],
      "answer": 0
    },
    {
      "q": "What did Marc NOT do this morning?",
      "options": [
        "Get dressed",
        "Shave",
        "Wash"
      ],
      "answer": 1
    },
    {
      "q": "Why did everyone go to bed late?",
      "options": [
        "A party",
        "A football match",
        "Work"
      ],
      "answer": 1
    }
  ],
  "decode": [
    {
      "who": "B",
      "fr": "J'me suis réveillé à huit heures et demie.",
      "std": "Je me suis réveillé à huit heures et demie.",
      "note": "« je me » → [ʒmə] or even [ʒm]. Listen for the [m]."
    },
    {
      "who": "B",
      "fr": "Mon réveil a pas sonné.",
      "std": "Mon réveil n'a pas sonné.",
      "note": "réveil_a: the [j] glides into [a] — « réveil-la-pas »."
    },
    {
      "who": "A",
      "fr": "Qu'est-ce qui s'est passé ?",
      "note": "One block: [kɛskisɛpase]. Learn it as a single sound."
    },
    {
      "who": "B",
      "fr": "On s'est tous couchés trop tard.",
      "note": "« tous » is pronounced [tus] here (the s is heard) because it's a pronoun."
    }
  ],
  "grammar": "<p>Pronominal verbs (<i>se lever, se coucher, se réveiller…</i>) <b>always use être</b> in the passé composé. The pronoun goes before être.</p><table class=\"conj\"><tr><td>je <b>me suis</b> levé(e)</td><td>nous <b>nous sommes</b> levé(e)s</td></tr><tr><td>tu <b>t'es</b> levé(e)</td><td>vous <b>vous êtes</b> levé(e)(s)</td></tr><tr><td>il/elle/on <b>s'est</b> levé(e)</td><td>ils/elles <b>se sont</b> levé(e)s</td></tr></table><p>Negation: <i>je <b>ne</b> me suis <b>pas</b> levé</i> → spoken <i>j'me suis pas levé</i>.</p>",
  "core": [
    {
      "en": "What happened?",
      "fr": "Qu'est-ce qui s'est passé ?",
      "build": [
        "passé",
        "s'est passé",
        "Qu'est-ce qui s'est passé ?"
      ]
    },
    {
      "en": "I woke up at half past eight.",
      "fr": "Je me suis réveillé à huit heures et demie.",
      "build": [
        "et demie",
        "à huit heures et demie",
        "Je me suis réveillé à huit heures et demie."
      ]
    },
    {
      "en": "My alarm didn't go off.",
      "fr": "Mon réveil n'a pas sonné."
    },
    {
      "en": "I got up.",
      "fr": "Je me suis levé."
    },
    {
      "en": "I got dressed quickly.",
      "fr": "Je me suis habillé vite."
    },
    {
      "en": "You didn't shave.",
      "fr": "Tu ne t'es pas rasé.",
      "note": "Spoken: tu t'es pas rasé"
    },
    {
      "en": "I took the wrong line.",
      "fr": "Je me suis trompé de ligne.",
      "note": "se tromper de = to get the wrong…"
    },
    {
      "en": "I went to bed too late.",
      "fr": "Je me suis couché trop tard.",
      "build": [
        "trop tard",
        "Je me suis couché trop tard."
      ]
    },
    {
      "en": "We all went to bed late.",
      "fr": "On s'est tous couchés tard."
    },
    {
      "en": "She didn't get up easily.",
      "fr": "Elle ne s'est pas levée facilement."
    },
    {
      "en": "Did you rest? (vous)",
      "fr": "Vous vous êtes reposé ?"
    },
    {
      "en": "We met at university.",
      "fr": "On s'est rencontrés à l'université."
    },
    {
      "en": "It's not your day.",
      "fr": "C'est pas ta journée."
    },
    {
      "en": "What a morning!",
      "fr": "Quelle matinée !"
    }
  ],
  "speak": {
    "prompt": "Raconte ta matinée d'hier, du réveil jusqu'à ton arrivée au travail ou en cours.",
    "en": "Tell about yesterday morning, from waking up to arriving at work or class.",
    "model": "Hier, je me suis réveillé à sept heures, mais je me suis pas levé tout de suite. Je me suis levé à sept heures et quart. Je me suis douché, je me suis habillé et j'ai pris mon petit-déjeuner. Je suis parti à huit heures et je suis arrivé au bureau à neuf heures moins le quart. Pour une fois, je me suis pas trompé de bus !"
  },
  "vocab": [
    {
      "fr": "se réveiller",
      "en": "to wake up"
    },
    {
      "fr": "se lever",
      "en": "to get up"
    },
    {
      "fr": "se laver",
      "en": "to wash"
    },
    {
      "fr": "se doucher",
      "en": "to shower"
    },
    {
      "fr": "se brosser les dents",
      "en": "to brush one's teeth"
    },
    {
      "fr": "se raser",
      "en": "to shave"
    },
    {
      "fr": "s'habiller",
      "en": "to get dressed"
    },
    {
      "fr": "se maquiller",
      "en": "to put on make-up"
    },
    {
      "fr": "se dépêcher",
      "en": "to hurry"
    },
    {
      "fr": "se coucher",
      "en": "to go to bed"
    },
    {
      "fr": "s'endormir",
      "en": "to fall asleep"
    },
    {
      "fr": "se reposer",
      "en": "to rest"
    },
    {
      "fr": "se tromper de",
      "en": "to get the wrong…"
    },
    {
      "fr": "se rencontrer",
      "en": "to meet (each other)"
    },
    {
      "fr": "un réveil",
      "en": "an alarm clock"
    },
    {
      "fr": "sonner",
      "en": "to ring"
    },
    {
      "fr": "la matinée",
      "en": "the morning (duration)"
    },
    {
      "fr": "en retard",
      "en": "late (for something)"
    },
    {
      "fr": "à l'heure",
      "en": "on time"
    },
    {
      "fr": "le métro",
      "en": "the metro"
    }
  ],
  "practice": [
    {
      "q": "Je ___ (se lever) à sept heures. (woman)",
      "answer": "me suis levée"
    },
    {
      "q": "Tu ___ (se coucher) tard ?",
      "answer": "t'es couché|t'es couchée"
    },
    {
      "q": "Il ___ (se raser) ce matin.",
      "answer": "s'est rasé"
    },
    {
      "q": "Nous ___ (se dépêcher).",
      "answer": "nous sommes dépêchés|nous sommes dépêchées"
    },
    {
      "q": "Elles ___ (se rencontrer) à Paris.",
      "answer": "se sont rencontrées"
    },
    {
      "q": "Vous ___ (se reposer) ? (one man, formal)",
      "answer": "vous êtes reposé"
    },
    {
      "q": "Negative: Je me suis levé. → Je ___ levé.",
      "answer": "ne me suis pas",
      "explain": "ne before the pronoun, pas after être"
    },
    {
      "q": "Je ___ (se tromper) de ligne.",
      "answer": "me suis trompé|me suis trompée"
    },
    {
      "q": "On ___ (s'endormir) devant la télé.",
      "answer": "s'est endormis|s'est endormi",
      "explain": "s'endormir → endormi"
    }
  ]
});
