FTB.content.register({
  id: 'w02d1', week: 2, day: 1, level: 'A1.1', minutes: 50,
  title: 'Une journée typique',
  subtitle: 'Telling the time, daily routine, pronominal verbs',
  goals: [
    'Ask and tell the time (formal 24h and everyday 12h)',
    'Describe your daily routine in order',
    'Conjugate pronominal verbs: se lever, se coucher, s\'habiller…'
  ],
  sections: [
    {
      type: 'dialogue', skill: 'CO', title: 'Tu te lèves à quelle heure ?',
      scene: 'Ravi and Léa compare their routines. Léa is not a morning person.',
      lines: [
        { who: 'Ravi', fr: 'Tu te lèves à quelle heure le matin ?', en: 'What time do you get up in the morning?' },
        { who: 'Léa', fr: 'Pendant la semaine, je me lève à sept heures et demie. C\'est dur !', en: 'During the week, I get up at half past seven. It\'s hard!' },
        { who: 'Ravi', fr: 'Moi, je me réveille à six heures. Je me douche, je m\'habille et je prends mon petit-déjeuner.', en: 'I wake up at six. I shower, get dressed and have breakfast.' },
        { who: 'Léa', fr: 'Six heures ?! Et tu te couches à quelle heure ?', en: 'Six o\'clock?! And what time do you go to bed?' },
        { who: 'Ravi', fr: 'Vers vingt-deux heures trente. Et toi ?', en: 'Around 10:30 pm. And you?' },
        { who: 'Léa', fr: 'Oh, tard ! Vers minuit. Le soir, je me repose, je regarde une série…', en: 'Oh, late! Around midnight. In the evening, I relax, I watch a series…' },
        { who: 'Ravi', fr: 'Il est quelle heure maintenant ?', en: 'What time is it now?' },
        { who: 'Léa', fr: 'Il est dix heures moins le quart. Vite, le cours commence à dix heures !', en: 'It\'s quarter to ten. Quick, class starts at ten!' }
      ]
    },
    {
      type: 'grammar', title: 'L\'heure',
      html: `<p><b>Quelle heure est-il ? / Il est quelle heure ?</b> → <b>Il est</b> … <b>heure(s)</b>.</p>
        <table class="conj"><tr><th></th><th>everyday (12h)</th><th>official (24h: timetables, DELF audio!)</th></tr>
        <tr><td>8:00</td><td>huit heures</td><td>huit heures</td></tr>
        <tr><td>8:15</td><td>huit heures <b>et quart</b></td><td>huit heures quinze</td></tr>
        <tr><td>8:30</td><td>huit heures <b>et demie</b></td><td>huit heures trente</td></tr>
        <tr><td>8:45</td><td>neuf heures <b>moins le quart</b></td><td>huit heures quarante-cinq</td></tr>
        <tr><td>8:50</td><td>neuf heures <b>moins dix</b></td><td>huit heures cinquante</td></tr>
        <tr><td>12:00 / 0:00</td><td><b>midi / minuit</b></td><td>douze heures / zéro heure</td></tr>
        <tr><td>20:10</td><td>huit heures dix (du soir)</td><td>vingt heures dix</td></tr></table>
        <p><b>à</b> + time: <i>Le cours commence <b>à</b> dix heures.</i> · <b>vers</b> = around · <b>de … à …</b> = from … to … · written: <i>10 h, 10 h 30</i>.</p>`
    },
    {
      type: 'grammar', title: 'Les verbes pronominaux',
      html: `<p>Many routine verbs have a reflexive pronoun that matches the subject: <i>je <b>me</b> lève</i> = I get (myself) up.</p>
        <table class="conj"><tr><th></th><th>se lever</th><th>s'habiller</th></tr>
        <tr><td>je</td><td>me lève</td><td>m'habille</td></tr><tr><td>tu</td><td>te lèves</td><td>t'habilles</td></tr>
        <tr><td>il / elle / on</td><td>se lève</td><td>s'habille</td></tr><tr><td>nous</td><td>nous levons</td><td>nous habillons</td></tr>
        <tr><td>vous</td><td>vous levez</td><td>vous habillez</td></tr><tr><td>ils / elles</td><td>se lèvent</td><td>s'habillent</td></tr></table>
        <div class="box"><b>se lever</b>: è when the ending is silent (je me l<b>è</b>ve), e with nous/vous (nous nous l<b>e</b>vons). Same pattern: <i>se promener</i>.</div>
        <div class="box"><b>Negation</b> wraps the pronoun + verb: <i>Je <b>ne</b> me lève <b>pas</b> tôt.</i> · <b>Infinitive</b> after another verb: the pronoun matches the subject: <i>Je vais <b>me</b> coucher. Tu dois <b>te</b> reposer.</i></div>`
    },
    {
      type: 'vocab', title: 'La routine',
      items: [
        { fr: 'se réveiller', en: 'to wake up' },
        { fr: 'se lever', en: 'to get up' },
        { fr: 'se doucher', en: 'to shower' },
        { fr: 'se brosser les dents', en: 'to brush one\'s teeth' },
        { fr: 's\'habiller', en: 'to get dressed' },
        { fr: 'prendre le petit-déjeuner', en: 'to have breakfast' },
        { fr: 'déjeuner / dîner', en: 'to have lunch / dinner' },
        { fr: 'se reposer', en: 'to rest, relax' },
        { fr: 'se coucher', en: 'to go to bed' },
        { fr: 'le matin / l\'après-midi / le soir', en: 'morning / afternoon / evening' },
        { fr: 'tôt / tard', en: 'early / late' },
        { fr: 'Il est quelle heure ?', en: 'What time is it?' },
        { fr: 'À quelle heure… ?', en: 'At what time…?' },
        { fr: 'et demie / et quart / moins le quart', en: 'half past / quarter past / quarter to' },
        { fr: 'd\'abord, ensuite, puis, enfin', en: 'first, next, then, finally' },
        { fr: 'tous les jours', en: 'every day' }
      ]
    },
    {
      type: 'exercise', kind: 'mcq', title: 'Quelle heure est-il ? (écoute)', skill: 'CO',
      items: [
        { audio: 'Il est sept heures et demie.', options: ['7:15', '7:30', '6:30'], answer: 1 },
        { audio: 'Il est dix heures moins le quart.', options: ['10:15', '9:45', '10:45'], answer: 1 },
        { audio: 'Le train part à dix-huit heures vingt.', options: ['8:20', '18:20', '18:02'], answer: 1 },
        { audio: 'Rendez-vous à midi et quart.', options: ['12:15', '11:45', '00:15'], answer: 0 },
        { audio: 'Le magasin ferme à dix-neuf heures quarante-cinq.', options: ['19:45', '9:45', '18:45'], answer: 0 }
      ]
    },
    {
      type: 'exercise', kind: 'fill', title: 'Pronominaux',
      items: [
        { q: 'Je ___ à sept heures. (se lever)', answer: 'me lève' },
        { q: 'Tu ___ le matin ou le soir ? (se doucher)', answer: 'te douches' },
        { q: 'Nous ___ tard le week-end. (se coucher)', answer: 'nous couchons' },
        { q: 'Elle ___ vite. (s\'habiller)', answer: 's\'habille' },
        { q: 'Vous ___ à quelle heure ? (se réveiller)', answer: 'vous réveillez' },
        { q: 'Ils ___ le dimanche. (se reposer)', answer: 'se reposent' }
      ]
    },
    {
      type: 'exercise', kind: 'transform', title: 'Négation',
      items: [
        { q: 'Je me lève tôt.', answer: 'Je ne me lève pas tôt.' },
        { q: 'Il se couche à minuit.', answer: 'Il ne se couche pas à minuit.' },
        { q: 'Nous nous reposons.', answer: 'Nous ne nous reposons pas.' }
      ]
    },
    {
      type: 'exercise', kind: 'order', title: 'Ordre des mots',
      items: [
        { en: 'I don\'t get up early.', answer: 'Je ne me lève pas tôt.' },
        { en: 'What time do you go to bed? (informal)', answer: 'Tu te couches à quelle heure ?' },
        { en: 'First, I take a shower.', answer: 'D\'abord, je me douche.' }
      ]
    },
    {
      type: 'drill', title: 'Audio drill — routine et heure',
      items: [
        { en: 'What time is it?', fr: 'Il est quelle heure ?' },
        { en: 'It\'s half past seven.', fr: 'Il est sept heures et demie.' },
        { en: 'It\'s quarter to ten.', fr: 'Il est dix heures moins le quart.' },
        { en: 'It\'s noon.', fr: 'Il est midi.' },
        { en: 'What time do you get up? (informal)', fr: 'Tu te lèves à quelle heure ?' },
        { en: 'I get up at six.', fr: 'Je me lève à six heures.' },
        { en: 'I shower and I get dressed.', fr: 'Je me douche et je m\'habille.' },
        { en: 'I have breakfast.', fr: 'Je prends mon petit-déjeuner.' },
        { en: 'We go to bed around midnight.', fr: 'Nous nous couchons vers minuit.' },
        { en: 'She doesn\'t get up early.', fr: 'Elle ne se lève pas tôt.' },
        { en: 'In the evening, I relax.', fr: 'Le soir, je me repose.' },
        { en: 'The class starts at ten.', fr: 'Le cours commence à dix heures.' },
        { en: 'I\'m going to bed.', fr: 'Je vais me coucher.' }
      ]
    },
    {
      type: 'write', skill: 'PE', title: 'Ma journée', minWords: 50,
      prompt: '<p>Describe a typical weekday from morning to night (50–60 words). Use times and sequencing words.</p>',
      checklist: ['At least 5 times (à 7 h…, vers…)', 'At least 4 pronominal verbs', 'd\'abord / ensuite / puis / enfin', 'One negative pronominal (je ne me … pas)'],
      model: 'Le matin, je me réveille à six heures et demie. D\'abord, je me douche, puis je m\'habille. Je prends mon petit-déjeuner à sept heures. Ensuite, je vais à l\'université : mes cours commencent à huit heures et quart. Je déjeune à midi avec mes amis. Le soir, je me repose. Enfin, je me couche vers vingt-trois heures. Je ne me couche pas tard !'
    }
  ]
});
