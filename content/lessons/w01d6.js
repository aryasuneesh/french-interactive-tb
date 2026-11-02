FTB.content.register({
  id: 'w01d6', week: 1, day: 6, level: 'A1.1', minutes: 75,
  title: 'Villes et pays',
  subtitle: 'Weekend session: à/de + articles, countries, aller & venir — plus DELF A1 reading and the form task',
  goals: [
    'Say where you go and where you come from (aller à / venir de)',
    'Use en / au / aux / à with countries and cities',
    'Contract à + le = au, de + le = du, etc.',
    'Do two real DELF A1 task types: read a notice, fill in a form'
  ],
  sections: [
    {
      type: 'intro',
      html: `<p>Weekend session: ~75 minutes. Take a 5-minute break after the drill. The second half is <b>exam format</b> — time yourself.</p>`
    },
    {
      type: 'dialogue', skill: 'CO', title: 'Les vacances de décembre',
      scene: 'Léa and Ravi talk about their plans for the December holidays.',
      lines: [
        { who: 'Léa', fr: 'Tu vas où pour les vacances de Noël ?', en: 'Where are you going for the Christmas holidays?' },
        { who: 'Ravi', fr: 'Je vais en Inde, chez mes parents. Et toi ?', en: 'I\'m going to India, to my parents\' place. And you?' },
        { who: 'Léa', fr: 'Moi, je vais au Portugal avec des amis. On va à Lisbonne.', en: 'Me, I\'m going to Portugal with friends. We\'re going to Lisbon.' },
        { who: 'Ravi', fr: 'Génial ! Tes amis viennent d\'où ?', en: 'Great! Where are your friends from?' },
        { who: 'Léa', fr: 'Clara vient du Canada et Tom vient des États-Unis.', en: 'Clara comes from Canada and Tom comes from the United States.' },
        { who: 'Ravi', fr: 'Et après, tu rentres à Lyon ?', en: 'And afterwards, are you going back to Lyon?' },
        { who: 'Léa', fr: 'Oui, je vais à la gare le 2 janvier. Ma famille vient de Lyon.', en: 'Yes, I\'m going to the station on 2 January. My family is from Lyon.' }
      ]
    },
    {
      type: 'grammar', title: 'aller, venir et les prépositions',
      html: `<table class="conj"><tr><th></th><th>aller (to go)</th><th>venir (to come)</th></tr>
        <tr><td>je</td><td>vais</td><td>viens</td></tr><tr><td>tu</td><td>vas</td><td>viens</td></tr>
        <tr><td>il / elle / on</td><td>va</td><td>vient</td></tr><tr><td>nous</td><td>allons</td><td>venons</td></tr>
        <tr><td>vous</td><td>allez</td><td>venez</td></tr><tr><td>ils / elles</td><td>vont</td><td>viennent</td></tr></table>
        <h3>Contractions</h3>
        <table class="conj"><tr><th></th><th>à (to/at)</th><th>de (from/of)</th></tr>
        <tr><td>+ le</td><td><b>au</b> cinéma</td><td><b>du</b> cinéma</td></tr>
        <tr><td>+ la</td><td>à la gare</td><td>de la gare</td></tr>
        <tr><td>+ l'</td><td>à l'université</td><td>de l'université</td></tr>
        <tr><td>+ les</td><td><b>aux</b> toilettes</td><td><b>des</b> toilettes</td></tr></table>
        <h3>Countries and cities</h3>
        <table class="conj"><tr><th>type</th><th>to / in</th><th>from</th><th>examples</th></tr>
        <tr><td>city</td><td>à</td><td>de / d'</td><td>à Paris, de Berlin, d'Amsterdam</td></tr>
        <tr><td>feminine country (most end in -e)</td><td>en</td><td>de / d'</td><td>en France, en Inde, d'Allemagne</td></tr>
        <tr><td>masculine country</td><td>au</td><td>du</td><td>au Canada, au Japon, du Portugal</td></tr>
        <tr><td>plural country</td><td>aux</td><td>des</td><td>aux États-Unis, des Pays-Bas</td></tr>
        <tr><td>masc. starting with vowel</td><td>en</td><td>d'</td><td>en Iran, d'Iraq</td></tr></table>
        <div class="box">Exceptions to "-e = feminine": <i>le Mexique, le Cambodge, le Mozambique</i> → au Mexique.</div>`
    },
    {
      type: 'vocab', title: 'Lieux et pays',
      items: [
        { fr: 'la gare', en: 'train station' },
        { fr: 'l\'aéroport (m)', en: 'airport' },
        { fr: 'la bibliothèque', en: 'library' },
        { fr: 'le supermarché', en: 'supermarket' },
        { fr: 'la poste', en: 'post office' },
        { fr: 'la piscine', en: 'swimming pool' },
        { fr: 'le musée', en: 'museum' },
        { fr: 'en France / en Allemagne', en: 'in/to France / Germany' },
        { fr: 'au Canada / au Japon', en: 'in/to Canada / Japan' },
        { fr: 'aux États-Unis', en: 'in/to the United States' },
        { fr: 'Je viens d\'Inde.', en: 'I come from India.' },
        { fr: 'Je vais à la bibliothèque.', en: 'I\'m going to the library.' },
        { fr: 'Je vais au cinéma.', en: 'I\'m going to the cinema.' },
        { fr: 'rentrer', en: 'to go back home' },
        { fr: 'chez moi / chez mes parents', en: 'at/to my place / my parents\' place' }
      ]
    },
    {
      type: 'exercise', kind: 'fill', title: 'au, à la, à l\', aux ?',
      items: [
        { q: 'Je vais ___ piscine.', answer: 'à la' },
        { q: 'Tu vas ___ musée ?', answer: 'au' },
        { q: 'Nous allons ___ aéroport.', answer: 'à l\'' },
        { q: 'Ils vont ___ toilettes.', answer: 'aux' },
        { q: 'Elle vient ___ bibliothèque.', answer: 'de la' },
        { q: 'Je viens ___ supermarché.', answer: 'du' }
      ]
    },
    {
      type: 'exercise', kind: 'mcq', title: 'Pays : en, au, aux, à ?',
      items: [
        { q: 'J\'habite ___ Espagne.', options: ['en', 'au', 'à'], answer: 0 },
        { q: 'Il travaille ___ Japon.', options: ['en', 'au', 'aux'], answer: 1 },
        { q: 'Nous allons ___ États-Unis.', options: ['en', 'au', 'aux'], answer: 2 },
        { q: 'Elle habite ___ Rome.', options: ['en', 'au', 'à'], answer: 2 },
        { q: 'Je viens ___ Mexique.', options: ['de', 'du', 'des'], answer: 1, explain: 'le Mexique is masculine (exception).' },
        { q: 'Tu viens ___ Allemagne ?', options: ['de', 'd\'', 'du'], answer: 1 },
        { q: 'Ils vont ___ Inde.', options: ['en', 'au', 'à'], answer: 0 }
      ]
    },
    {
      type: 'exercise', kind: 'fill', title: 'aller ou venir ?',
      items: [
        { q: 'Nous ___ au cinéma ce soir. (aller)', answer: 'allons' },
        { q: 'Ils ___ de Belgique. (venir)', answer: 'viennent' },
        { q: 'Vous ___ où en vacances ? (aller)', answer: 'allez' },
        { q: 'Elles ___ à la fête ? (aller)', answer: 'vont' },
        { q: 'Tu ___ d\'où ? (venir)', answer: 'viens' }
      ]
    },
    {
      type: 'drill', title: 'Audio drill — aller et venir',
      items: [
        { en: 'Where are you going? (informal)', fr: 'Tu vas où ?' },
        { en: 'I\'m going to India.', fr: 'Je vais en Inde.' },
        { en: 'We\'re going to Portugal.', fr: 'Nous allons au Portugal.' },
        { en: 'They\'re going to the United States.', fr: 'Ils vont aux États-Unis.' },
        { en: 'I\'m going to the library.', fr: 'Je vais à la bibliothèque.' },
        { en: 'She\'s going to the cinema.', fr: 'Elle va au cinéma.' },
        { en: 'Where do you come from? (formal)', fr: 'Vous venez d\'où ?' },
        { en: 'I come from India.', fr: 'Je viens d\'Inde.' },
        { en: 'He comes from Canada.', fr: 'Il vient du Canada.' },
        { en: 'They come from Germany.', fr: 'Ils viennent d\'Allemagne.' },
        { en: 'I live in Berlin, in Germany.', fr: 'J\'habite à Berlin, en Allemagne.' },
        { en: 'I\'m going back to my parents\' place.', fr: 'Je rentre chez mes parents.' },
        { en: 'We are going to the airport.', fr: 'Nous allons à l\'aéroport.' }
      ]
    },
    {
      type: 'tip', title: 'DELF A1 — how the reading paper works',
      html: `<p><b>Compréhension des écrits</b>: 30 min, 25 points, 4–5 short documents (messages, notices, ads, timetables, instructions). Questions are multiple-choice or "write the info".</p>
      <ul><li>Read the <b>questions first</b>, then hunt for the answers — don't translate the whole text.</li>
      <li>Watch for <b>numbers, days, times, prices</b>: they're almost always asked.</li>
      <li>Unknown word? Skip it. You need the gist, not every word.</li></ul>`
    },
    {
      type: 'reading', skill: 'CE', title: 'DELF A1 — affiche (start a 6-minute timer)',
      text: `<h3>Résidence universitaire Les Tilleuls</h3>
        <p><b>Soirée internationale</b> — vendredi 14 novembre, de 19 h à 23 h, salle commune (rez-de-chaussée).</p>
        <p>Venez avec un plat de votre pays ! Musique, jeux et quiz sur la francophonie.</p>
        <p>Entrée : gratuite pour les résidents, 3 € pour les visiteurs.</p>
        <p>Inscription avant le mercredi 12 novembre à l'accueil ou par e-mail : vie.residence@tilleuls.fr</p>
        <p>Attention : pas d'alcool dans la résidence.</p>`,
      questions: [
        { q: 'What is the event?', options: ['An international evening', 'A French course', 'A residents\' meeting'], answer: 0 },
        { q: 'What should you bring?', options: ['Music', 'A dish from your country', 'Drinks'], answer: 1 },
        { q: 'How much do residents pay?', options: ['Nothing', '3 €', '14 €'], answer: 0 },
        { q: 'When must you register?', options: ['Before Friday 14', 'Before Wednesday 12', 'On the evening itself'], answer: 1 },
        { q: 'What is forbidden?', options: ['Visitors', 'Music after 23h', 'Alcohol'], answer: 2 }
      ]
    },
    {
      type: 'reading', skill: 'CE', title: 'DELF A1 — e-mail',
      text: `<p>Bonjour à tous,</p><p>Je m'appelle Nadia, je suis la nouvelle responsable du club de langues. Les rencontres français-anglais ont lieu tous les mardis à 18 h 30 au café Le Central, en face de la bibliothèque. Ce mardi, exceptionnellement, nous allons au musée des Beaux-Arts : rendez-vous à 17 h devant le musée. Le musée est gratuit pour les étudiants, n'oubliez pas votre carte !</p><p>À mardi,<br>Nadia</p>`,
      questions: [
        { q: 'Who is Nadia?', options: ['A new student', 'The new manager of the language club', 'A museum guide'], answer: 1 },
        { q: 'Where do the meetings usually take place?', options: ['At the library', 'At a café', 'At the museum'], answer: 1 },
        { q: 'What time is the meeting THIS Tuesday?', options: ['17 h', '18 h 30', '19 h'], answer: 0 },
        { q: 'What must students bring?', options: ['Money', 'Their student card', 'A book'], answer: 1 }
      ]
    },
    {
      type: 'tip', title: 'DELF A1 — writing task 1: the form',
      html: `<p><b>Production écrite</b> (30 min, 25 pts) has two tasks: <b>1)</b> fill in a form (~10 pts) — personal info, short answers; <b>2)</b> write a short message of 40–50 words. In the form, write short but <b>complete</b> answers, and spell your nationality with the right agreement. Dates are written day/month/year.</p>`
    },
    {
      type: 'write', skill: 'PE', title: 'Fiche d\'inscription — club de langues', minWords: 30,
      prompt: `<p>Fill in this registration form (write each line as "Field : answer"):</p>
        <p>Nom · Prénom · Nationalité · Date de naissance · Adresse · Profession · Langues parlées · Pourquoi voulez-vous participer au club ? (1–2 phrases) · Quels jours êtes-vous disponible ?</p>`,
      checklist: ['All 9 fields', 'Nationality agreed with you', 'Date as jj/mm/aaaa', 'The "pourquoi" answer is a full sentence with parce que'],
      model: 'Nom : Sharma\nPrénom : Ravi\nNationalité : indienne (or: indien)\nDate de naissance : 14/03/2002\nAdresse : 8 rue des Lilas, 10115 Berlin\nProfession : étudiant en informatique\nLangues parlées : anglais, hindi, un peu de français\nPourquoi : Je veux parler français parce que je vais étudier en France l\'année prochaine.\nDisponibilités : le mardi et le jeudi soir'
    },
    {
      type: 'culture', title: 'La bise',
      html: `<p>Between friends (and often between women and men who know each other), French people greet with <b>la bise</b>: light cheek kisses. The number varies by region — 2 in Paris, 3 in parts of the south, 4 in some northern areas. In professional settings: handshake. If unsure, let the French person lead.</p>`
    }
  ]
});
