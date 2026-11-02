FTB.content.register({
  id: 'w02d5', week: 2, day: 5, level: 'A1.2', minutes: 50,
  title: 'Des projets',
  subtitle: 'Futur proche, passé récent, invitations, and on',
  goals: [
    'Talk about plans with aller + infinitive',
    'Say what just happened with venir de + infinitive',
    'Invite someone, accept, refuse politely and give a reason',
    'Use on as a casual "we"'
  ],
  sections: [
    {
      type: 'dialogue', skill: 'CO', title: 'Tu es libre samedi ?',
      scene: 'Léa texts, then calls Ravi.',
      lines: [
        { who: 'Léa', fr: 'Salut ! Tu es libre samedi soir ? On va voir un film au cinéma.', en: 'Hi! Are you free on Saturday evening? We\'re going to see a film at the cinema.' },
        { who: 'Ravi', fr: 'Samedi soir… Désolé, je ne peux pas. Je vais dîner chez un collègue.', en: 'Saturday evening… Sorry, I can\'t. I\'m going to have dinner at a colleague\'s.' },
        { who: 'Léa', fr: 'Dommage ! Et dimanche après-midi ? On va faire une balade au parc.', en: 'Shame! And Sunday afternoon? We\'re going for a walk in the park.' },
        { who: 'Ravi', fr: 'Dimanche, d\'accord, avec plaisir ! À quelle heure ?', en: 'Sunday, OK, with pleasure! What time?' },
        { who: 'Léa', fr: 'Vers quinze heures, devant l\'entrée du parc. Tu vas voir, il va faire beau !', en: 'Around 3 pm, in front of the park entrance. You\'ll see, the weather is going to be nice!' },
        { who: 'Ravi', fr: 'Super. Au fait, je viens de recevoir mes notes : j\'ai seize sur vingt en français !', en: 'Great. By the way, I just got my grades: I got 16 out of 20 in French!' },
        { who: 'Léa', fr: 'Bravo ! On va fêter ça dimanche, alors !', en: 'Well done! We\'ll celebrate that on Sunday, then!' }
      ]
    },
    {
      type: 'grammar', title: 'Futur proche et passé récent',
      html: `<table class="conj"><tr><th>time</th><th>structure</th><th>example</th></tr>
        <tr><td>near future</td><td><b>aller</b> (present) + infinitive</td><td>Je <b>vais dîner</b> chez un ami. Il <b>va pleuvoir</b>.</td></tr>
        <tr><td>just happened</td><td><b>venir de</b> (present) + infinitive</td><td>Je <b>viens de recevoir</b> mes notes. Elle <b>vient d'arriver</b>.</td></tr></table>
        <p>Negation goes around the conjugated verb (aller / venir): <i>Je <b>ne</b> vais <b>pas</b> sortir ce soir.</i></p>
        <p>Pronominal verbs: pronoun stays with the infinitive and matches the subject: <i>Nous allons <b>nous</b> promener. Tu vas <b>te</b> coucher ?</i></p>
        <p>Useful time words: <i>ce soir, demain, ce week-end, la semaine prochaine, dans deux jours</i>.</p>
        <h3>on = nous (spoken French)</h3>
        <p>In everyday speech, <b>on</b> replaces <i>nous</i> — with the <b>il</b> form of the verb: <i><b>On va</b> au cinéma ?</i> = <i>Nous allons au cinéma ?</i> On can also mean "people in general": <i>En France, on mange tard.</i></p>
        <div class="box">In the DELF, both are fine. Use <i>on</i> in speaking (sounds natural) and either in writing.</div>`
    },
    {
      type: 'vocab', title: 'Inviter, accepter, refuser',
      items: [
        { fr: 'Tu es libre samedi ?', en: 'Are you free on Saturday?' },
        { fr: 'Tu veux venir ?', en: 'Do you want to come?' },
        { fr: 'On va au cinéma ?', en: 'Shall we go to the cinema?' },
        { fr: 'Ça te dit ?', en: 'Do you fancy it? / How does that sound?' },
        { fr: 'Avec plaisir !', en: 'With pleasure!' },
        { fr: 'D\'accord. / Bonne idée !', en: 'OK. / Good idea!' },
        { fr: 'Désolé(e), je ne peux pas.', en: 'Sorry, I can\'t.' },
        { fr: 'Je ne suis pas libre.', en: 'I\'m not free.' },
        { fr: 'Dommage !', en: 'Shame! / Too bad!' },
        { fr: 'Une autre fois, peut-être.', en: 'Another time, maybe.' },
        { fr: 'On se retrouve où ?', en: 'Where shall we meet?' },
        { fr: 'devant / à l\'entrée de', en: 'in front of / at the entrance of' },
        { fr: 'faire une balade', en: 'to go for a walk' },
        { fr: 'fêter', en: 'to celebrate' },
        { fr: 'demain / la semaine prochaine', en: 'tomorrow / next week' }
      ]
    },
    {
      type: 'exercise', kind: 'transform', title: 'Mets au futur proche',
      items: [
        { q: 'Je dîne chez Paul.', answer: 'Je vais dîner chez Paul.' },
        { q: 'Nous partons en vacances.', answer: 'Nous allons partir en vacances.' },
        { q: 'Il pleut.', answer: 'Il va pleuvoir.' },
        { q: 'Tu ne travailles pas.', answer: 'Tu ne vas pas travailler.' },
        { q: 'Elles se promènent.', answer: 'Elles vont se promener.' }
      ]
    },
    {
      type: 'exercise', kind: 'mcq', title: 'Futur proche ou passé récent ?',
      items: [
        { q: '"Elle vient de partir." She…', options: ['is going to leave', 'has just left'], answer: 1 },
        { q: '"Nous allons manger." We…', options: ['are going to eat', 'have just eaten'], answer: 0 },
        { q: 'I\'ve just arrived =', options: ['Je vais arriver.', 'Je viens d\'arriver.', 'Je viens à arriver.'], answer: 1 },
        { q: 'Shall we go to the park? (casual) =', options: ['On va au parc ?', 'On allons au parc ?', 'On vont au parc ?'], answer: 0, explain: 'on + il-form of the verb.' }
      ]
    },
    {
      type: 'exercise', kind: 'mcq', title: 'Accepte ou refuse ? (écoute)', skill: 'CO',
      items: [
        { audio: 'Avec plaisir, à quelle heure ?', options: ['accepts', 'refuses'], answer: 0 },
        { audio: 'Désolée, ce soir je ne suis pas libre.', options: ['accepts', 'refuses'], answer: 1 },
        { audio: 'Bonne idée ! On se retrouve devant le cinéma ?', options: ['accepts', 'refuses'], answer: 0 },
        { audio: 'Dommage, je vais voir mes parents ce week-end. Une autre fois !', options: ['accepts', 'refuses'], answer: 1 }
      ]
    },
    {
      type: 'drill', title: 'Audio drill — projets',
      items: [
        { en: 'Are you free on Saturday evening? (informal)', fr: 'Tu es libre samedi soir ?' },
        { en: 'Shall we go to the cinema?', fr: 'On va au cinéma ?' },
        { en: 'Sorry, I can\'t.', fr: 'Désolé, je ne peux pas.' },
        { en: 'I\'m going to have dinner at a friend\'s.', fr: 'Je vais dîner chez un ami.' },
        { en: 'With pleasure! What time?', fr: 'Avec plaisir ! À quelle heure ?' },
        { en: 'Where shall we meet?', fr: 'On se retrouve où ?' },
        { en: 'In front of the cinema.', fr: 'Devant le cinéma.' },
        { en: 'It\'s going to be nice weather.', fr: 'Il va faire beau.' },
        { en: 'I\'ve just received my grades.', fr: 'Je viens de recevoir mes notes.' },
        { en: 'She has just arrived.', fr: 'Elle vient d\'arriver.' },
        { en: 'We\'re not going to go out tonight.', fr: 'Nous n\'allons pas sortir ce soir.' },
        { en: 'Shame! Another time, maybe.', fr: 'Dommage ! Une autre fois, peut-être.' },
        { en: 'Do you fancy it? (informal)', fr: 'Ça te dit ?' }
      ]
    },
    {
      type: 'write', skill: 'PE', title: 'DELF A1 — message d\'invitation', minWords: 40,
      prompt: '<p>DELF A1 writing task 2 (40–50 words). <b>You are organising a picnic next Sunday for your birthday.</b> Write to a friend: invite them, say when and where, what you are going to do, and what they can bring.</p>',
      checklist: ['Greeting + closing', 'Day, time, place', 'At least 3 verbs in futur proche', 'A question (tu peux… ? / ça te dit ?)', '40–50 words'],
      model: 'Salut Tom !\nDimanche prochain, c\'est mon anniversaire ! On va faire un pique-nique au parc de la Tête d\'Or, à midi, devant l\'entrée. On va manger, jouer au foot et écouter de la musique. Tu peux apporter des boissons ? Ça te dit ? Réponds-moi vite !\nÀ dimanche,\nRavi'
    }
  ]
});
