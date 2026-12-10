FTB.b1.register({
  "id": "b01d1",
  "week": 1,
  "day": 1,
  "title": "Qu'est-ce que tu as fait ?",
  "goal": "Ask and answer what someone did yesterday with the passé composé + avoir, and hear the dropped e in fast speech.",
  "voices": {
    "A": "fr-FR-DeniseNeural",
    "B": "fr-FR-HenriNeural"
  },
  "dialogue": {
    "scene": "Monday morning, two colleagues, Léa (A) and Hugo (B), at the coffee machine.",
    "lines": [
      {
        "who": "A",
        "fr": "Salut Hugo ! Alors, t'as fait quoi ce week-end ?",
        "en": "Hi Hugo! So, what did you do this weekend?"
      },
      {
        "who": "B",
        "fr": "Bah, samedi, j'ai travaillé le matin. Et l'après-midi, j'ai regardé un film.",
        "en": "Well, on Saturday I worked in the morning. And in the afternoon I watched a film."
      },
      {
        "who": "A",
        "fr": "Ah ouais ? T'as vu quoi ?",
        "en": "Oh yeah? What did you see?"
      },
      {
        "who": "B",
        "fr": "Un vieux film de Truffaut. J'ai bien aimé, mais j'ai pas tout compris.",
        "en": "An old Truffaut film. I liked it, but I didn't understand everything."
      },
      {
        "who": "A",
        "fr": "Et dimanche ?",
        "en": "And Sunday?"
      },
      {
        "who": "B",
        "fr": "Dimanche, j'ai fait le ménage, j'ai pris un café avec ma sœur… rien de spécial. Et toi ?",
        "en": "Sunday I did the cleaning, had a coffee with my sister… nothing special. And you?"
      },
      {
        "who": "A",
        "fr": "Moi, j'ai couru dix kilomètres samedi matin. Et le soir, on a mangé chez des amis.",
        "en": "Me, I ran ten kilometres on Saturday morning. And in the evening we ate at some friends' place."
      },
      {
        "who": "B",
        "fr": "Dix kilomètres ? T'as eu le courage ?",
        "en": "Ten kilometres? You found the courage?"
      },
      {
        "who": "A",
        "fr": "Ouais, mais dimanche, j'ai rien fait. J'ai dormi jusqu'à midi !",
        "en": "Yeah, but on Sunday I did nothing. I slept until noon!"
      }
    ]
  },
  "gist": [
    {
      "q": "What did Hugo do on Saturday afternoon?",
      "options": [
        "He worked",
        "He watched a film",
        "He ran"
      ],
      "answer": 1
    },
    {
      "q": "What did Léa do on Sunday?",
      "options": [
        "She ate at friends'",
        "She cleaned",
        "Almost nothing — she slept late"
      ],
      "answer": 2
    },
    {
      "q": "Did Hugo understand the film?",
      "options": [
        "Completely",
        "Not everything",
        "Not at all"
      ],
      "answer": 1
    }
  ],
  "decode": [
    {
      "who": "A",
      "fr": "T'as fait quoi ce week-end ?",
      "std": "Qu'est-ce que tu as fait ce week-end ?",
      "note": "t'as = tu as. Spoken French often puts the question word at the end: « t'as fait quoi ? »"
    },
    {
      "who": "B",
      "fr": "J'ai pas tout compris.",
      "std": "Je n'ai pas tout compris.",
      "note": "The ne disappears in speech. You only hear « pas »."
    },
    {
      "who": "B",
      "fr": "J'ai pris un café avec ma sœur.",
      "note": "« j'ai pris » sounds like one word: [ʒepʁi]."
    },
    {
      "who": "A",
      "fr": "J'ai rien fait.",
      "std": "Je n'ai rien fait.",
      "note": "No ne again: « j'ai rien fait » [ʒeʁjɛ̃fɛ]."
    }
  ],
  "grammar": "<p><b>Passé composé = avoir (present) + past participle.</b> It's the tense for finished actions: <i>j'ai travaillé, tu as regardé, on a mangé</i>.</p><table class=\"conj\"><tr><td>-er → <b>-é</b></td><td>travailler → travaillé</td></tr><tr><td>-ir → <b>-i</b></td><td>dormir → dormi, finir → fini</td></tr><tr><td>irregular</td><td>faire → <b>fait</b>, prendre → <b>pris</b>, voir → <b>vu</b>, avoir → <b>eu</b>, courir → <b>couru</b>, comprendre → <b>compris</b></td></tr></table><p>Negation wraps <b>avoir</b>: <i>je <b>n'</b>ai <b>pas</b> compris</i>. In speech: <i>j'ai pas compris</i>.</p>",
  "core": [
    {
      "en": "What did you do this weekend? (casual)",
      "fr": "T'as fait quoi ce week-end ?",
      "build": [
        "ce week-end",
        "t'as fait quoi",
        "T'as fait quoi ce week-end ?"
      ]
    },
    {
      "en": "What did you do yesterday? (neutral)",
      "fr": "Qu'est-ce que tu as fait hier ?",
      "build": [
        "hier",
        "tu as fait hier",
        "Qu'est-ce que tu as fait hier ?"
      ]
    },
    {
      "en": "I worked in the morning.",
      "fr": "J'ai travaillé le matin."
    },
    {
      "en": "I watched a film.",
      "fr": "J'ai regardé un film."
    },
    {
      "en": "What did you see?",
      "fr": "Qu'est-ce que tu as vu ?"
    },
    {
      "en": "I liked it a lot.",
      "fr": "J'ai bien aimé."
    },
    {
      "en": "I didn't understand everything.",
      "fr": "Je n'ai pas tout compris.",
      "build": [
        "tout compris",
        "je n'ai pas tout compris",
        "Je n'ai pas tout compris."
      ],
      "note": "Spoken: j'ai pas tout compris"
    },
    {
      "en": "I did the cleaning.",
      "fr": "J'ai fait le ménage."
    },
    {
      "en": "I had a coffee with my sister.",
      "fr": "J'ai pris un café avec ma sœur.",
      "build": [
        "avec ma sœur",
        "un café avec ma sœur",
        "J'ai pris un café avec ma sœur."
      ]
    },
    {
      "en": "We ate at some friends' place.",
      "fr": "On a mangé chez des amis."
    },
    {
      "en": "I slept until noon.",
      "fr": "J'ai dormi jusqu'à midi.",
      "build": [
        "jusqu'à midi",
        "J'ai dormi jusqu'à midi."
      ]
    },
    {
      "en": "I did nothing.",
      "fr": "Je n'ai rien fait.",
      "note": "Spoken: j'ai rien fait"
    },
    {
      "en": "Nothing special.",
      "fr": "Rien de spécial."
    },
    {
      "en": "Did you have a good weekend?",
      "fr": "Tu as passé un bon week-end ?"
    },
    {
      "en": "Yes, I had a very good weekend.",
      "fr": "Oui, j'ai passé un très bon week-end."
    }
  ],
  "speak": {
    "prompt": "Qu'est-ce que tu as fait ce week-end ? Raconte en 6 phrases minimum.",
    "en": "What did you do this weekend? At least 6 sentences, all with the passé composé.",
    "model": "Samedi matin, j'ai dormi jusqu'à dix heures. Après, j'ai pris un café et j'ai fait le ménage. L'après-midi, j'ai travaillé un peu sur mon projet. Le soir, j'ai regardé une série avec mon coloc. Dimanche, j'ai mangé chez mes parents. Et le soir, j'ai rien fait, j'ai lu un livre."
  },
  "vocab": [
    {
      "fr": "le week-end",
      "en": "the weekend"
    },
    {
      "fr": "le ménage",
      "en": "housework, cleaning",
      "note": "faire le ménage"
    },
    {
      "fr": "la vaisselle",
      "en": "the dishes",
      "note": "faire la vaisselle"
    },
    {
      "fr": "les courses",
      "en": "the (grocery) shopping",
      "note": "faire les courses"
    },
    {
      "fr": "une série",
      "en": "a TV series"
    },
    {
      "fr": "un film",
      "en": "a film"
    },
    {
      "fr": "un concert",
      "en": "a concert"
    },
    {
      "fr": "se promener",
      "en": "to go for a walk"
    },
    {
      "fr": "courir",
      "en": "to run",
      "note": "pp: couru"
    },
    {
      "fr": "dormir",
      "en": "to sleep",
      "note": "pp: dormi"
    },
    {
      "fr": "lire",
      "en": "to read",
      "note": "pp: lu"
    },
    {
      "fr": "boire",
      "en": "to drink",
      "note": "pp: bu"
    },
    {
      "fr": "voir",
      "en": "to see",
      "note": "pp: vu"
    },
    {
      "fr": "prendre",
      "en": "to take",
      "note": "pp: pris"
    },
    {
      "fr": "hier",
      "en": "yesterday"
    },
    {
      "fr": "avant-hier",
      "en": "the day before yesterday"
    },
    {
      "fr": "le week-end dernier",
      "en": "last weekend"
    },
    {
      "fr": "la semaine dernière",
      "en": "last week"
    },
    {
      "fr": "rien de spécial",
      "en": "nothing special"
    },
    {
      "fr": "le matin / l'après-midi / le soir",
      "en": "in the morning / afternoon / evening"
    }
  ],
  "practice": [
    {
      "q": "Hier, j'___ (travailler) toute la journée.",
      "answer": "ai travaillé"
    },
    {
      "q": "Tu ___ (voir) le film ?",
      "answer": "as vu",
      "explain": "voir → vu"
    },
    {
      "q": "Nous ___ (faire) les courses samedi.",
      "answer": "avons fait",
      "explain": "faire → fait"
    },
    {
      "q": "Ils ___ (prendre) le train.",
      "answer": "ont pris",
      "explain": "prendre → pris"
    },
    {
      "q": "J'___ (lire) un bon livre.",
      "answer": "ai lu",
      "explain": "lire → lu"
    },
    {
      "q": "Elle ___ (boire) un café.",
      "answer": "a bu",
      "explain": "boire → bu"
    },
    {
      "q": "Vous ___ (dormir) jusqu'à midi ?",
      "answer": "avez dormi"
    },
    {
      "q": "Negative: J'ai compris. → Je ___ compris.",
      "answer": "n'ai pas",
      "explain": "ne + avoir + pas + participle"
    },
    {
      "q": "Negative: On a mangé. → On ___ mangé.",
      "answer": "n'a pas"
    },
    {
      "q": "Il ___ (avoir) un problème.",
      "answer": "a eu",
      "explain": "avoir → eu"
    }
  ]
});
