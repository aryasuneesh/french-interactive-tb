// French A1.1 Exam Prep — Day 2: Leçons 3 & 4 (Je m'appelle Lina + Je suis marocain)
FTB.content.register({
  id: 'a11d2', week: 1, day: 2, level: 'A1.1', minutes: 45,
  title: 'A1.1 Jour 2 : Identité, Dates, Nationalités & Professions',
  subtitle: 'Leçons 3–4 : s\'appeler, avoir (+ âge), être, jours, mois, nombres 0–31, masculin/féminin',
  goals: [
    'Ask and give names (s\'appeler) and ages (avoir + ans)',
    'Say days of the week, months, numbers 0–31, and full dates',
    'Conjugate être and use c\'est + name vs il/elle est + nationality/profession',
    'Form masculine, feminine, and plural of nationalities and professions'
  ],
  sections: [
    {
      type: 'intro',
      html: `<p><b>Day 2 of 5 (Thu):</b> Covers <b>Leçon 3 (Je m'appelle Lina)</b> and <b>Leçon 4 (Je suis marocain)</b>. These two chapters are the heart of your <b>Monday oral exam</b> ("What is your profession?" / "How old are you?") and <b>form-filling writing task</b>!</p>`
    },
    {
      type: 'dialogue', skill: 'CO', title: 'Entretien d\'inscription',
      scene: 'At the university welcome desk, a coordinator asks a new student for her details.',
      lines: [
        { who: 'Secrétaire', fr: 'Bonjour ! Comment vous vous appelez ?', en: 'Hello! What is your name?' },
        { who: 'Lina', fr: 'Je m\'appelle Lina Wang.', en: 'My name is Lina Wang.' },
        { who: 'Secrétaire', fr: 'Vous avez quel âge ?', en: 'How old are you?' },
        { who: 'Lina', fr: 'J\'ai vingt-quatre ans.', en: 'I am 24 years old.' },
        { who: 'Secrétaire', fr: 'Quelle est votre date de naissance ?', en: 'What is your date of birth?' },
        { who: 'Lina', fr: 'Le quatorze octobre.', en: 'October 14th.' },
        { who: 'Secrétaire', fr: 'Vous êtes chinoise ?', en: 'Are you Chinese?' },
        { who: 'Lina', fr: 'Oui, je suis chinoise et je suis étudiante. Et lui, c\'est qui ?', en: 'Yes, I am Chinese and I am a student. And him, who is that?' },
        { who: 'Secrétaire', fr: 'C\'est Nicolas. Il est français et il est informaticien.', en: 'That\'s Nicolas. He is French and he is an IT specialist.' }
      ]
    },
    {
      type: 'vocab', title: 'Leçon 3 : Jours, mois, âge',
      items: [
        { fr: 'lundi, mardi, mercredi, jeudi, vendredi, samedi, dimanche', en: 'Monday to Sunday (lowercase in French!)' },
        { fr: 'janvier, février, mars, avril, mai, juin', en: 'January to June' },
        { fr: 'juillet, août, septembre, octobre, novembre, décembre', en: 'July to December' },
        { fr: 'Comment vous vous appelez ? / Comment tu t\'appelles ?', en: 'What is your name? (formal / informal)' },
        { fr: 'Vous avez quel âge ? / Tu as quel âge ?', en: 'How old are you?' },
        { fr: 'J\'ai vingt-cinq ans.', en: 'I am 25 years old.', note: 'Always use avoir for age!' }
      ]
    },
    {
      type: 'vocab', title: 'Leçon 4 : Nationalités & Professions (m. / f.)',
      items: [
        { fr: 'français / française', en: 'French' },
        { fr: 'indien / indienne', en: 'Indian' },
        { fr: 'chinois / chinoise', en: 'Chinese' },
        { fr: 'américain / américaine', en: 'American' },
        { fr: 'marocain / marocaine', en: 'Moroccan' },
        { fr: 'tunisien / tunisienne', en: 'Tunisian' },
        { fr: 'belge / suisse', en: 'Belgian / Swiss (same m. & f.)' },
        { fr: 'étudiant / étudiante', en: 'student' },
        { fr: 'professeur / professeure', en: 'teacher' },
        { fr: 'informaticien / informaticienne', en: 'IT specialist' },
        { fr: 'ingénieur / ingénieure', en: 'engineer' },
        { fr: 'serveur / serveuse · vendeur / vendeuse', en: 'waiter/waitress · salesperson' },
        { fr: 'directeur / directrice', en: 'director' },
        { fr: 'cuisinier / cuisinière · infirmier / infirmière', en: 'chef · nurse' },
        { fr: 'musicien / musicienne · employé / employée', en: 'musician · employee' },
        { fr: 'journaliste / médecin', en: 'journalist / doctor' }
      ]
    },
    {
      type: 'grammar', title: 'Grammaire : s\'appeler, avoir, être & accords',
      html: `<table class="conj">
        <tr><th></th><th>s'appeler</th><th>avoir</th><th>être</th></tr>
        <tr><td>je / j'</td><td>m'appelle</td><td>ai</td><td>suis</td></tr>
        <tr><td>tu</td><td>t'appelles</td><td>as</td><td>es</td></tr>
        <tr><td>il / elle</td><td>s'appelle</td><td>a</td><td>est</td></tr>
        <tr><td>nous</td><td>nous appelons</td><td>avons</td><td>sommes</td></tr>
        <tr><td>vous</td><td>vous appelez</td><td>avez</td><td>êtes</td></tr>
        <tr><td>ils / elles</td><td>s'appellent</td><td>ont</td><td>sont</td></tr>
      </table>
      <div class="box"><b>Profession & Nationality (NO article after être!):</b> Say <i>Je suis ingénieur</i>, <i>Elle est française</i> (never <i>je suis un ingénieur</i>). Use <b>c'est</b> before a name: <i>C'est qui ? C'est Nicolas. Il est serveur.</i></div>
      <div class="box"><b>Feminine patterns:</b> +<b>e</b> (français → française), <b>-ien → -ienne</b> (indien → indienne), <b>-eur → -euse</b> (serveur → serveuse), <b>-teur → -trice</b> (directeur → directrice), <b>-ier → -ière</b> (cuisinier → cuisinière), already <b>-e</b> → no change (suisse, belge, journaliste). Plural: +<b>s</b> (unless already ends in -s: <i>ils sont français</i>).</div>`
    },
    {
      type: 'numbers', title: 'Les nombres 0–31 (pour l\'âge et les dates)', from: 0, to: 31,
      html: `<p>Click any number to hear it. Remember: <b>21 = vingt et un</b>, <b>31 = trente et un</b>, all others use a hyphen (<i>vingt-deux</i>).</p>`
    },
    {
      type: 'exercise', kind: 'fill', title: 'Être, avoir ou s\'appeler ?', skill: 'PE',
      items: [
        { q: 'Je ___ Lina Wang et j\'___ 26 ans.', answer: ['m\'appelle', 'ai'] },
        { q: 'Il ___ marocain. Il ___ ingénieur.', answer: ['est', 'est'] },
        { q: 'Vous ___ quel âge ? — Nous ___ 22 ans.', answer: ['avez', 'avons'] },
        { q: 'Comment ils ___ ? — Ils ___ Tom et Kamel.', answer: ['s\'appellent', 's\'appellent'] },
        { q: 'C\'___ Paul. Il ___ un ordinateur.', answer: ['est', 'a'] },
        { q: 'Tu ___ étudiante ? — Oui, je ___ étudiante.', answer: ['es', 'suis'] }
      ]
    },
    {
      type: 'exercise', kind: 'transform', title: 'Mettez au féminin ou au pluriel', skill: 'PE',
      instructions: 'Write the complete transformed sentence.',
      items: [
        { q: 'Il est serveur. → Elle…', answer: 'Elle est serveuse.' },
        { q: 'Il est informaticien. → Elle…', answer: 'Elle est informaticienne.' },
        { q: 'Il est directeur. → Elle…', answer: 'Elle est directrice.' },
        { q: 'Il est cuisinier. → Elle…', answer: 'Elle est cuisinière.' },
        { q: 'Elle est indienne. → Elles…', answer: 'Elles sont indiennes.' },
        { q: 'Il est français. → Ils…', answer: 'Ils sont français.', explain: 'français already ends in -s!' }
      ]
    },
    {
      type: 'exercise', kind: 'dictation', title: 'Dictée de dates et d\'âges', skill: 'CO',
      items: [
        { fr: 'le quatorze août', alt: '14/08|14 août' },
        { fr: 'le dix-huit février', alt: '18/02|18 février' },
        { fr: 'J\'ai vingt-neuf ans.', alt: 'J\'ai 29 ans.' },
        { fr: 'Il a trente et un ans.', alt: 'Il a 31 ans.' }
      ]
    },
    {
      type: 'reading', skill: 'CE', title: 'Compréhension écrite : Deux profils',
      text: `<p><b>Profil 1 :</b> Bonjour, je m'appelle Laure. J'ai 24 ans. Je suis française et je suis directrice de banque.<br>
      <b>Profil 2 :</b> Salut ! Je m'appelle Yu-jin, j'ai 25 ans. Je suis coréenne et je suis vendeuse.</p>`,
      questions: [
        { q: 'Quel âge a Laure ?', options: ['24 ans', '25 ans', '26 ans'], answer: 0 },
        { q: 'Quelle est la profession de Yu-jin ?', options: ['directrice', 'vendeuse', 'infirmière'], answer: 1 },
        { q: 'Quelle est la nationalité de Laure ?', options: ['coréenne', 'française', 'belge'], answer: 1 }
      ]
    },
    {
      type: 'speak', skill: 'PO', title: 'Oral : Présentez-vous au professeur',
      prep: 30,
      prompt: `<p>Answer the teacher's questions out loud: <i>Comment vous vous appelez ? Vous avez quel âge ? Quelle est votre nationalité ? Quelle est votre profession ?</i></p>`,
      checklist: ['Je m\'appelle…', 'J\'ai … ans.', 'Je suis … (nationality, no article).', 'Je suis … (profession, no article).'],
      model: 'Bonjour madame ! Je m\'appelle Arya. J\'ai vingt-deux ans. Je suis indien et je suis étudiant à l\'université.'
    },
    {
      type: 'drill', title: 'Pimsleur Audio Drill — Leçons 3 & 4',
      items: [
        { en: 'What is your name? (formal)', fr: 'Comment vous vous appelez ?' },
        { en: 'My name is…', fr: 'Je m\'appelle…' },
        { en: 'How old are you? (formal)', fr: 'Vous avez quel âge ?' },
        { en: 'I am 24 years old.', fr: 'J\'ai vingt-quatre ans.' },
        { en: 'What is your profession?', fr: 'Quelle est votre profession ?' },
        { en: 'I am an IT specialist. (m.)', fr: 'Je suis informaticien.' },
        { en: 'She is a waitress and she is French.', fr: 'Elle est serveuse et elle est française.' },
        { en: 'Who is that? — That\'s Nicolas.', fr: 'C\'est qui ? — C\'est Nicolas.' },
        { en: 'They are students. (f.)', fr: 'Elles sont étudiantes.' },
        { en: 'Monday, January 4th', fr: 'lundi quatre janvier' }
      ]
    }
  ]
});
