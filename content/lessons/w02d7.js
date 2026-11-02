FTB.content.register({
  id: 'w02d7', week: 2, day: 7, level: 'A1.1', minutes: 75,
  title: 'Bilan semaine 2 — A1.1 validé ?',
  subtitle: 'Cumulative checkpoint for weeks 1–2. Pass mark: 75%.',
  goals: ['Prove A1.1 is solid before the passé composé starts on Monday', 'Identify which lessons to redo', 'Write and speak under light time pressure'],
  plan: ['Reviews first', 'Grammar (20)', 'Listening', 'Reading', 'Writing 15 min', 'Speaking 3 min'],
  sections: [
    {
      type: 'intro',
      html: `<p>This is your <b>A1.1 gate</b>. Do it in one sitting, no notes. Every question shows the lesson it comes from: anything wrong → redo that lesson's drill tomorrow morning before week 3.</p>
      <p><b>&lt; 75%</b> overall: spend Monday on a repair day (redo the weak lessons) and start week 3 on Tuesday. One day lost now is cheaper than building A1.2 on gaps.</p>`
    },
    {
      type: 'exercise', kind: 'mcq', title: 'Grammaire — 20 questions',
      items: [
        { q: 'Vous ___ quel âge ?', options: ['êtes', 'avez', 'faites'], answer: 1, explain: 'w1d1' },
        { q: 'Ils ___ (parler) chinois.', options: ['parlent', 'parlons', 'parles'], answer: 0, explain: 'w1d2' },
        { q: 'Je n\'aime pas ___ poisson.', options: ['de', 'du', 'le'], answer: 2, explain: 'w1d2 / w2d3' },
        { q: '___ est votre adresse ?', options: ['Quel', 'Quelle', 'Qu\'est-ce que'], answer: 1, explain: 'w1d3' },
        { q: '91 =', options: ['quatre-vingt-onze', 'soixante et onze', 'quatre-vingts-un'], answer: 0, explain: 'w1d3' },
        { q: 'Marie et ___ mari.', options: ['sa', 'son', 'leur'], answer: 1, explain: 'w1d4' },
        { q: 'Mes sœurs sont ___.', options: ['sportifs', 'sportives', 'sportive'], answer: 1, explain: 'w1d4' },
        { q: '___ un professeur très sympa.', options: ['Il est', 'C\'est', 'Elle est'], answer: 1, explain: 'w1d5' },
        { q: 'Tu vas ___ États-Unis ?', options: ['en', 'au', 'aux'], answer: 2, explain: 'w1d6' },
        { q: 'Elle vient ___ université.', options: ['de l\'', 'du', 'de la'], answer: 0, explain: 'w1d6' },
        { q: 'Nous ___ à sept heures.', options: ['nous levons', 'se levons', 'levons-nous'], answer: 0, explain: 'w2d1' },
        { q: '8:45 =', options: ['huit heures quarante-cinq / neuf heures moins le quart', 'huit heures et quart', 'neuf heures et quart'], answer: 0, explain: 'w2d1' },
        { q: 'Vous ___ quoi ce soir ?', options: ['faisez', 'faites', 'font'], answer: 1, explain: 'w2d2' },
        { q: 'Je travaille ___ lundi. (every Monday)', options: ['—', 'le', 'au'], answer: 1, explain: 'w2d2' },
        { q: 'Je bois ___ eau.', options: ['de l\'', 'du', 'des'], answer: 0, explain: 'w2d3' },
        { q: 'Ils ne ___ pas venir.', options: ['peut', 'peuvent', 'pouvent'], answer: 1, explain: 'w2d3' },
        { q: '___ hôtel', options: ['ce', 'cet', 'cette'], answer: 1, explain: 'w2d4' },
        { q: '200 € =', options: ['deux cent euros', 'deux cents euros', 'deux-cents euros'], answer: 1, explain: 'w2d4' },
        { q: 'She has just left =', options: ['Elle va partir.', 'Elle vient de partir.', 'Elle part.'], answer: 1, explain: 'w2d5' },
        { q: 'Sit down (tu) =', options: ['Assieds-toi.', 'Toi assieds.', 'Assieds-te.'], answer: 0, explain: 'w2d6' }
      ]
    },
    {
      type: 'exercise', kind: 'translate', title: 'Production écrite guidée',
      items: [
        { q: 'We\'re going to have dinner at my parents\' place on Saturday.', answer: 'Nous allons dîner chez mes parents samedi.|On va dîner chez mes parents samedi.|Samedi, nous allons dîner chez mes parents.|Samedi, on va dîner chez mes parents.' },
        { q: 'I don\'t eat meat but I eat fish.', answer: 'Je ne mange pas de viande mais je mange du poisson.' },
        { q: 'What time do you go to bed? (formal, inversion)', answer: 'À quelle heure vous couchez-vous ?' },
        { q: 'There is no bakery near my flat.', answer: 'Il n\'y a pas de boulangerie près de mon appartement.' },
        { q: 'It\'s cold and it\'s going to snow.', answer: 'Il fait froid et il va neiger.' }
      ]
    },
    {
      type: 'listening', skill: 'CO', title: 'Compréhension orale — dialogue',
      script: [
        { who: 'Femme', fr: 'Allô Karim ? C\'est Sophie. Tu es libre jeudi soir ?' },
        { who: 'Homme', fr: 'Jeudi ? Non, désolé, je travaille jusqu\'à vingt et une heures. Pourquoi ?' },
        { who: 'Femme', fr: 'On va au restaurant pour l\'anniversaire de Marion. Et vendredi, tu peux ?' },
        { who: 'Homme', fr: 'Vendredi, oui ! À quelle heure ?' },
        { who: 'Femme', fr: 'Vingt heures, au restaurant libanais, en face de la gare. C\'est trente euros par personne.' },
        { who: 'Homme', fr: 'Parfait. J\'apporte un cadeau ?' },
        { who: 'Femme', fr: 'Non, on fait un cadeau ensemble. Tu donnes dix euros, d\'accord ?' }
      ],
      questions: [
        { q: 'Why can\'t Karim come on Thursday?', options: ['He is ill', 'He works until 21:00', 'He is travelling'], answer: 1 },
        { q: 'What is the occasion?', options: ['Marion\'s birthday', 'Sophie\'s new job', 'A wedding'], answer: 0 },
        { q: 'Day and time:', options: ['Friday 20:00', 'Thursday 20:00', 'Friday 21:00'], answer: 0 },
        { q: 'Where is the restaurant?', options: ['Next to the station', 'Opposite the station', 'Behind the station'], answer: 1 },
        { q: 'How much for the gift?', options: ['10 €', '30 €', '20 €'], answer: 0 }
      ]
    },
    {
      type: 'reading', skill: 'CE', title: 'Compréhension écrite — annonce de logement',
      text: `<p><b>À LOUER — Studio meublé, centre-ville</b></p>
      <p>Studio de 22 m² au 3<sup>e</sup> étage avec ascenseur. Une pièce principale avec lit, bureau et armoire, petite cuisine équipée, salle de bains avec douche. Pas de balcon. Proche de l'université (10 minutes à pied) et des commerces : boulangerie et supermarché en face de l'immeuble.</p>
      <p>Loyer : 540 € par mois, charges comprises. Disponible le 1<sup>er</sup> décembre. Pas d'animaux.</p>
      <p>Visites le samedi matin. Contact : M. Durand, 06 12 45 78 90.</p>`,
      questions: [
        { q: 'The studio is on the…', options: ['2nd floor', '3rd floor', 'ground floor'], answer: 1 },
        { q: 'What does it NOT have?', options: ['A desk', 'A shower', 'A balcony'], answer: 2 },
        { q: 'The university is…', options: ['10 min on foot', '10 min by bus', 'opposite'], answer: 0 },
        { q: 'Rent:', options: ['540 € + charges', '540 € including charges', '450 € including charges'], answer: 1 },
        { q: 'When can you visit?', options: ['Saturday morning', 'Every evening', '1 December'], answer: 0 },
        { q: 'Which is true?', options: ['Pets are welcome', 'Pets are not allowed', 'It is unfurnished'], answer: 1 }
      ]
    },
    {
      type: 'write', skill: 'PE', title: 'Production écrite — 15 minutes chrono', minWords: 50,
      prompt: '<p>Set a 15-minute timer. <b>A French friend is coming to visit you next weekend.</b> Write an e-mail (50–60 words): describe your flat in 2–3 sentences, explain how to get from the station to your place, and propose two activities for the weekend (futur proche).</p>',
      checklist: ['Greeting + closing', 'il y a + 2 prepositions of place', 'Directions with the imperative', '2 activities in futur proche', '50+ words in ≤ 15 min'],
      model: 'Salut Léa !\nMon appartement est petit mais très lumineux : il y a une chambre, un salon et une cuisine. Tu vas dormir sur le canapé, à côté de la fenêtre !\nDe la gare, prends le bus 12, descends à « Université », puis tourne à droite. J\'habite en face de la boulangerie.\nSamedi, on va visiter le musée et dimanche, on va faire une balade au parc.\nÀ samedi !'
    },
    {
      type: 'speak', skill: 'PO', title: 'Production orale — 3 parties',
      prep: 120,
      prompt: `<p>Record all three, ~3 minutes total.</p>
      <p><b>1. Entretien</b> (1 min): present yourself — name, age, nationality, studies, family, daily routine.</p>
      <p><b>2. Échange</b>: ask 4 questions to a new classmate with these words: <i>habiter · week-end · sport · anniversaire</i>.</p>
      <p><b>3. Dialogue simulé</b>: you are at the bakery. Buy bread and two croissants, ask the price, pay.</p>`,
      checklist: ['Part 1 ≥ 6 sentences without notes', 'Part 2: 4 correct questions', 'Part 3: je voudrais + combien + merci/au revoir', 'No English words'],
      model: '1. Je m\'appelle Ravi, j\'ai vingt-quatre ans, je suis indien. J\'étudie l\'informatique. J\'ai deux sœurs. Je me lève à six heures et je me couche vers vingt-deux heures trente.\n2. Où est-ce que tu habites ? Qu\'est-ce que tu fais le week-end ? Est-ce que tu fais du sport ? C\'est quand ton anniversaire ?\n3. Bonjour ! Je voudrais une baguette et deux croissants, s\'il vous plaît. Ça fait combien ? Voilà. Merci, au revoir !'
    }
  ]
});
