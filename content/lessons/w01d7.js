FTB.content.register({
  id: 'w01d7', week: 1, day: 7, level: 'A1.1', minutes: 60,
  title: 'Bilan semaine 1',
  subtitle: 'Mixed review and a 4-skill mini-test — be honest with yourself',
  goals: ['Check that week 1 is automatic', 'Find your weak points before week 2', 'Practise all four DELF skills once'],
  plan: ['Reviews first', 'Grammar test', 'Listening', 'Reading', 'Writing', 'Speaking'],
  sections: [
    {
      type: 'intro',
      html: `<p>Do your SRS reviews <b>before</b> this. Then take the test without looking at earlier lessons. Score target: <b>80%</b>. Below that, redo that lesson's exercises tomorrow before week 2.</p>
      <p>Also: <b>export a backup</b> (Settings) — make it a Sunday habit.</p>`
    },
    {
      type: 'exercise', kind: 'mcq', title: 'Grammaire — 12 questions',
      items: [
        { q: 'Ils ___ vingt ans.', options: ['sont', 'ont', 'font'], answer: 1, explain: 'w1d1: age = avoir' },
        { q: 'Elle est ___.', options: ['indien', 'indienne', 'indiene'], answer: 1, explain: 'w1d1' },
        { q: 'Nous ___ le cinéma.', options: ['aimons', 'aimez', 'aiment'], answer: 0, explain: 'w1d2' },
        { q: 'Je déteste ___ thé.', options: ['de', 'le', 'du'], answer: 1, explain: 'w1d2: likes + definite article' },
        { q: '___ films aimes-tu ?', options: ['Quel', 'Quelle', 'Quels'], answer: 2, explain: 'w1d3' },
        { q: '___ vous parlez anglais ?', options: ['Est-ce que', 'Qu\'est-ce que', 'Quoi'], answer: 0, explain: 'w1d3' },
        { q: 'Voici ___ amie Sophie.', options: ['ma', 'mon', 'mes'], answer: 1, explain: 'w1d4: vowel → mon' },
        { q: 'Paul et ___ sœur.', options: ['son', 'sa', 'leur'], answer: 1, explain: 'w1d4' },
        { q: '___ avocate.', options: ['C\'est', 'Elle est', 'Elle est une'], answer: 1, explain: 'w1d5: profession, no article' },
        { q: 'Je n\'ai pas ___ voiture.', options: ['une', 'la', 'de'], answer: 2, explain: 'w1d5' },
        { q: 'Je vais ___ Canada.', options: ['en', 'au', 'à'], answer: 1, explain: 'w1d6' },
        { q: 'Ils ___ de Lyon.', options: ['viennent', 'venent', 'vont'], answer: 0, explain: 'w1d6' }
      ]
    },
    {
      type: 'exercise', kind: 'translate', title: 'Production — traduis',
      items: [
        { q: 'My sister is 19 and she is very funny.', answer: 'Ma sœur a dix-neuf ans et elle est très drôle.' },
        { q: 'We don\'t speak Spanish.', answer: 'Nous ne parlons pas espagnol.' },
        { q: 'Where do you live? (formal, inversion)', answer: 'Où habitez-vous ?' },
        { q: 'I\'m going to the station.', answer: 'Je vais à la gare.' },
        { q: 'He is a nurse. He works in a hospital.', answer: 'Il est infirmier. Il travaille dans un hôpital.' }
      ]
    },
    {
      type: 'listening', skill: 'CO', title: 'Compréhension orale — message',
      script: [{ fr: 'Salut, c\'est Julie ! Je suis à Paris ce week-end avec mon frère. Il est étudiant ici, en médecine. Tu veux venir dîner avec nous samedi ? On va dans un restaurant italien, près de la gare. Mon numéro, c\'est le zéro six, quarante-cinq, quatre-vingt-huit, soixante-dix, douze. Bisous !' }],
      questions: [
        { q: 'Julie is in Paris with…', options: ['her sister', 'her brother', 'her parents'], answer: 1 },
        { q: 'What does he study?', options: ['Law', 'Medicine', 'Computer science'], answer: 1 },
        { q: 'What kind of restaurant?', options: ['French', 'Indian', 'Italian'], answer: 2 },
        { q: 'Where is it?', options: ['Near the station', 'Near the university', 'Near the museum'], answer: 0 },
        { q: 'Phone number?', options: ['06 45 88 70 12', '06 45 98 60 12', '06 55 88 70 02'], answer: 0 }
      ]
    },
    {
      type: 'exercise', kind: 'dictation', title: 'Dictée', skill: 'CO',
      items: [
        { fr: 'Mes parents habitent en Inde.' },
        { fr: 'Elle n\'aime pas le sport.' },
        { fr: 'Comment vous vous appelez ?' },
        { fr: 'Ils viennent du Japon.' }
      ]
    },
    {
      type: 'reading', skill: 'CE', title: 'Compréhension écrite — petite annonce',
      text: `<p><b>Cherche partenaire d'échange linguistique</b></p><p>Bonjour ! Je m'appelle Hugo, j'ai 28 ans, je suis français et je travaille comme ingénieur à Toulouse. Je parle un peu anglais mais je veux mieux parler. Je propose des conversations en français contre des conversations en anglais, deux fois par semaine, le lundi et le jeudi soir. J'adore le cinéma, la cuisine et la randonnée. Je ne fume pas. Contactez-moi : hugo.t@mail.fr</p>`,
      questions: [
        { q: 'Hugo is…', options: ['a student', 'an engineer', 'a teacher'], answer: 1 },
        { q: 'He wants to improve his…', options: ['French', 'English', 'Spanish'], answer: 1 },
        { q: 'How often?', options: ['Once a week', 'Twice a week', 'Every day'], answer: 1 },
        { q: 'Which is NOT one of his hobbies?', options: ['cinema', 'cooking', 'football'], answer: 2 }
      ]
    },
    {
      type: 'write', skill: 'PE', title: 'Production écrite — réponds à Hugo', minWords: 40,
      prompt: '<p>Answer Hugo\'s ad (40–50 words). Introduce yourself, say what you like and don\'t like, propose a day, and ask him two questions.</p>',
      checklist: ['Greeting + closing (Bonjour Hugo / À bientôt)', 'Name, age, nationality, studies', '1 like + 1 dislike', '2 questions (one with est-ce que)'],
      model: 'Bonjour Hugo,\nJe m\'appelle Ravi, j\'ai vingt-quatre ans et je suis indien. Je suis étudiant en informatique à Berlin. J\'adore le cinéma, mais je n\'aime pas la randonnée ! Est-ce que tu es libre le jeudi soir ? Quels films est-ce que tu aimes ?\nÀ bientôt,\nRavi'
    },
    {
      type: 'speak', skill: 'PO', title: 'Production orale — 2 minutes sans notes',
      prep: 120,
      prompt: '<p>DELF A1 style monologue. Prepare 2 minutes (no writing full sentences — keywords only), then speak 1.5–2 minutes: <b>yourself, your family, your studies/work, your hobbies, where you\'re going for the holidays.</b></p>',
      checklist: ['Spoke for at least 90 seconds', 'Used être, avoir, aller and at least 3 -er verbs', 'Possessives', 'One negative sentence', 'One country with en/au/aux'],
      model: 'Je m\'appelle Ravi, j\'ai vingt-quatre ans et je suis indien. J\'habite à Berlin pour mes études : je suis étudiant en informatique. Ma famille habite en Inde. J\'ai deux sœurs ; elles sont très sympas. Je n\'ai pas de frère. J\'aime le cinéma et la cuisine, mais je n\'aime pas courir. Pour les vacances, je vais en Inde chez mes parents.'
    }
  ]
});
