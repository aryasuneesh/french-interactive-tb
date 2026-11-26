// French A1.1 Exam Prep — Day 5: Examen Blanc (4 Épreuves : CO, CE, PE, PO)
FTB.content.register({
  id: 'a11d5', week: 1, day: 5, level: 'A1.1', minutes: 60,
  title: 'A1.1 Jour 5 : Examen Blanc (4 Épreuves)',
  subtitle: 'Simulation complète pour mardi : Compréhension Orale, Compréhension Écrite, Production Écrite (formulaire) & Production Orale',
  goals: [
    'Complete realistic Listening (CO) and Reading (CE) tasks from Lessons 1–8',
    'Fill out an official French registration form (Fiche d\'inscription) without errors',
    'Answer all typical Tuesday oral exam questions fluently and politely (vous)'
  ],
  sections: [
    {
      type: 'intro',
      html: `<p><b>Day 5 (Mon 30 — Exam Simulation):</b> Your Tuesday test has <b>4 parts</b>: Listening (CO), Reading (CE), Written Production (PE — e.g. filling out a form), and Individual Oral with the teacher (PO). Work through all 4 parts below, then run the <b>Mixed Oral Drill</b>.</p>`
    },
    {
      type: 'listening', skill: 'CO', title: 'Épreuve 1A — Compréhension Orale : Rencontre & Identité',
      script: [
        { who: 'Accueil', fr: 'Bonjour monsieur ! Comment vous vous appelez ?' },
        { who: 'Candidat', fr: 'Bonjour madame. Je m\'appelle Mehdi Benali.' },
        { who: 'Accueil', fr: 'Vous avez quel âge et quelle est votre nationalité ?' },
        { who: 'Candidat', fr: 'J\'ai vingt-huit ans et je suis marocain.' },
        { who: 'Accueil', fr: 'Quelle est votre profession ? Et vous habitez où ?' },
        { who: 'Candidat', fr: 'Je suis ingénieur. J\'habite à Luxembourg, au 14, avenue de la Liberté.' }
      ],
      questions: [
        { q: 'Quel âge a Mehdi ?', options: ['24 ans', '28 ans', '38 ans'], answer: 1 },
        { q: 'Quelle est sa nationalité ?', options: ['tunisien', 'français', 'marocain'], answer: 2 },
        { q: 'Quelle est sa profession ?', options: ['informaticien', 'ingénieur', 'professeur'], answer: 1 },
        { q: 'Quelle est son adresse ?', options: ['14, avenue de la Liberté', '4, rue de la Liberté', '14, place de la Gare'], answer: 0 }
      ]
    },
    {
      type: 'listening', skill: 'CO', title: 'Épreuve 1B — Compréhension Orale : Au marché',
      script: [
        { who: 'Cliente', fr: 'Bonjour ! Je voudrais du fromage et des tomates, s\'il vous plaît.' },
        { who: 'Commerçant', fr: 'Oui madame. Les tomates coûtent deux euros cinquante le kilo.' },
        { who: 'Cliente', fr: 'Très bien, je prends deux kilos de tomates et un morceau de fromage. Ça fait combien ?' },
        { who: 'Commerçant', fr: 'Alors, cinq euros pour les tomates et six euros vingt pour le fromage : ça fait onze euros vingt.' },
        { who: 'Cliente', fr: 'Je paye en espèces. Merci, au revoir !' }
      ],
      questions: [
        { q: 'Combien coûtent les tomates le kilo ?', options: ['2,00 €', '2,50 €', '5,00 €'], answer: 1 },
        { q: 'Quel est le prix total ?', options: ['11,20 €', '12,20 €', '10,20 €'], answer: 0 },
        { q: 'Comment paye la cliente ?', options: ['par carte bancaire', 'par chèque', 'en espèces'], answer: 2 }
      ]
    },
    {
      type: 'reading', skill: 'CE', title: 'Épreuve 2 — Compréhension Écrite : Annonce & Message',
      text: `<div class="box"><b>Club International de l'Université — Samedi matin</b><br>
      Venez au café de l'université (8, rue Pasteur, près de la gare) samedi à 10h00 !<br>
      Au programme : présentation, jeux, musique et petit déjeuner (café, thé, jus d'orange, croissants et fruits).<br>
      Participation : 5 € (en espèces uniquement).<br>
      <i>Contact : Claire Moreau — Directrice du club.</i></div>`,
      questions: [
        { q: 'Où est le café de l\'université ?', options: ['8, avenue Pasteur, loin de la gare', '8, rue Pasteur, près de la gare', '5, rue de la Gare'], answer: 1 },
        { q: 'Quand a lieu l\'événement ?', options: ['samedi matin à 10h', 'dimanche soir', 'vendredi à 10h'], answer: 0 },
        { q: 'Qu\'est-ce qu\'on mange et boit ?', options: ['du poulet et du riz', 'du café, du thé, du jus, des croissants et des fruits', 'du poisson et de la salade'], answer: 1 },
        { q: 'Comment est-ce qu\'on paye ?', options: ['par carte bancaire', 'en espèces', 'par chèque'], answer: 1 }
      ]
    },
    {
      type: 'exercise', kind: 'fill', title: 'Épreuve 3A — Production Écrite : Compléter une fiche d\'inscription', skill: 'PE',
      instructions: 'Fill in the missing French labels/answers in this registration form.',
      items: [
        { q: 'Nom : Suneesh · Prénom : Arya · Âge : J\'___ 22 ans.', answer: 'ai' },
        { q: 'Date de naissance : Le 15 ___ (May).', answer: 'mai' },
        { q: 'Nationalité : Je suis ___ (Indian, m. or f.: indien|indienne).', answer: 'indien|indienne' },
        { q: 'Profession : Je suis ___ (student: étudiant|étudiante).', answer: 'étudiant|étudiante' },
        { q: 'Adresse : J\'habite ___ Luxembourg, ___ 10, rue de la Gare.', answer: ['à', 'au'] },
        { q: 'Goûts : J\'aime ___ musique et je n\'aime ___ le football.', answer: ['la', 'pas'] }
      ]
    },
    {
      type: 'write', skill: 'PE', title: 'Épreuve 3B — Production Écrite : Message de présentation (40–50 mots)',
      minWords: 35,
      prompt: `<p>Write a short message to your French host family / classmate introducing yourself: name, age, nationality, profession/studies, city, 2 likes, 1 dislike, and what you eat/drink for breakfast.</p>`,
      checklist: ['Je m\'appelle…', 'J\'ai … ans', 'Je suis … (nationality & profession)', 'J\'habite à…', 'J\'aime… / Je n\'aime pas…', 'Le matin, je mange… et je bois…'],
      model: 'Bonjour ! Je m\'appelle Arya. J\'ai vingt-deux ans. Je suis indien et je suis étudiant. J\'habite à Luxembourg. J\'aime la musique, la lecture et la natation, mais je déteste le basket. Le matin, je mange du pain et des fruits, et je bois du thé. À bientôt !'
    },
    {
      type: 'speak', skill: 'PO', title: 'Épreuve 4 — Production Orale : Entretien avec le professeur',
      prep: 30,
      prompt: `<p>Simulate the individual oral with your teacher! Answer these 8 classic questions out loud in full sentences (remember <b>vous</b>):</p>
      <ol>
        <li>Bonjour ! Comment allez-vous ?</li>
        <li>Comment vous vous appelez ? Comment ça s'écrit ?</li>
        <li>Vous avez quel âge ?</li>
        <li>Quelle est votre nationalité ?</li>
        <li>Quelle est votre profession ?</li>
        <li>Vous habitez où ?</li>
        <li>Qu'est-ce que vous aimez faire (loisirs / sport) ?</li>
        <li>Qu'est-ce que vous mangez et buvez le matin ?</li>
      </ol>`,
      checklist: ['Bonjour madame / monsieur, très bien merci. Et vous ?', 'Je m\'appelle…', 'J\'ai … ans.', 'Je suis … (no article!)', 'J\'habite à…', 'J\'aime le/la/l\'/les…', 'Le matin, je mange du/de la/des… et je bois du/de la/de l\'…'],
      model: 'Bonjour madame, très bien merci, et vous ? Je m\'appelle Arya. J\'ai vingt-deux ans. Je suis indien et je suis étudiant. J\'habite à Luxembourg. J\'aime la musique et la natation, mais je n\'aime pas les jeux vidéo. Le matin, je mange du pain avec du fromage et je bois du café.'
    },
    {
      type: 'drill', title: 'Pimsleur Rapid-Fire Oral Exam Drill (Leçons 1–8)',
      items: [
        { en: 'Hello madam, how are you?', fr: 'Bonjour madame, comment allez-vous ?' },
        { en: 'My name is… and I am 22 years old.', fr: 'Je m\'appelle Arya et j\'ai vingt-deux ans.' },
        { en: 'What is your profession?', fr: 'Quelle est votre profession ?' },
        { en: 'I am a student. / I am an engineer.', fr: 'Je suis étudiant. Je suis ingénieur.' },
        { en: 'Where do you live?', fr: 'Vous habitez où ?' },
        { en: 'I live in Luxembourg.', fr: 'J\'habite à Luxembourg.' },
        { en: 'I love music, but I don\'t like football.', fr: 'J\'adore la musique, mais je n\'aime pas le football.' },
        { en: 'Where is the train station, please?', fr: 'Où est la gare, s\'il vous plaît ?' },
        { en: 'Go straight ahead and turn left.', fr: 'Allez tout droit et tournez à gauche.' },
        { en: 'I would like a coffee and a croissant, please.', fr: 'Je voudrais un café et un croissant, s\'il vous plaît.' },
        { en: 'How much does it cost? — I pay by card.', fr: 'Ça coûte combien ? — Je paye par carte bancaire.' },
        { en: 'Can you repeat, please? I don\'t understand.', fr: 'Vous pouvez répéter, s\'il vous plaît ? Je ne comprends pas.' }
      ]
    }
  ]
});
