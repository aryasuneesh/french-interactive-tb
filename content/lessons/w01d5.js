FTB.content.register({
  id: 'w01d5', week: 1, day: 5, level: 'A1.1', minutes: 45,
  title: 'Études et métiers',
  subtitle: 'Jobs, c\'est vs il est, articles, and pas de',
  goals: [
    'Say what you study and what people do for a living',
    'Choose between c\'est and il/elle est correctly',
    'Use un/une/des vs le/la/les, and change them to de after negation'
  ],
  sections: [
    {
      type: 'dialogue', skill: 'CO', title: 'Tu fais quoi dans la vie ?',
      scene: 'At a party, Ravi talks to Karim.',
      lines: [
        { who: 'Karim', fr: 'Tu fais quoi dans la vie ?', en: 'What do you do (for a living)?' },
        { who: 'Ravi', fr: 'Je suis étudiant en informatique. Et toi ?', en: 'I\'m a computer science student. And you?' },
        { who: 'Karim', fr: 'Je suis infirmier. Je travaille dans un hôpital, la nuit.', en: 'I\'m a nurse. I work in a hospital, at night.' },
        { who: 'Ravi', fr: 'C\'est un métier difficile !', en: 'That\'s a hard job!' },
        { who: 'Karim', fr: 'Oui, mais c\'est intéressant. Ma copine, elle, est avocate.', en: 'Yes, but it\'s interesting. My girlfriend is a lawyer.' },
        { who: 'Ravi', fr: 'Ah bon ? Elle travaille où ?', en: 'Really? Where does she work?' },
        { who: 'Karim', fr: 'Dans un cabinet en centre-ville. Elle n\'a pas de vacances en ce moment !', en: 'In a firm downtown. She has no holidays at the moment!' },
        { who: 'Ravi', fr: 'Moi, je cherche un petit boulot pour le week-end.', en: 'I\'m looking for a part-time job for the weekend.' }
      ]
    },
    {
      type: 'vocab', title: 'Métiers et études',
      items: [
        { fr: 'Tu fais quoi dans la vie ?', en: 'What do you do (for a living)?' },
        { fr: 'Je suis étudiant(e) en informatique.', en: 'I\'m a computer science student.' },
        { fr: 'un ingénieur / une ingénieure', en: 'engineer' },
        { fr: 'un médecin', en: 'doctor', note: 'Also used for women; une médecin is increasingly common.' },
        { fr: 'un infirmier / une infirmière', en: 'nurse' },
        { fr: 'un avocat / une avocate', en: 'lawyer (also: avocado!)' },
        { fr: 'un professeur / une professeure', en: 'teacher / professor', note: 'casual: un/une prof' },
        { fr: 'un serveur / une serveuse', en: 'waiter / waitress' },
        { fr: 'un vendeur / une vendeuse', en: 'shop assistant' },
        { fr: 'un acteur / une actrice', en: 'actor / actress' },
        { fr: 'un / une journaliste', en: 'journalist' },
        { fr: 'un / une informaticien(ne)', en: 'IT specialist' },
        { fr: 'travailler dans un bureau', en: 'to work in an office' },
        { fr: 'chercher un travail', en: 'to look for a job' },
        { fr: 'un petit boulot', en: 'a side job / part-time job' },
        { fr: 'au chômage', en: 'unemployed' }
      ]
    },
    {
      type: 'grammar', title: 'Les articles et c\'est / il est',
      html: `<table class="conj"><tr><th></th><th>indefinite (a / some)</th><th>definite (the / in general)</th></tr>
        <tr><td>masc.</td><td>un livre</td><td>le livre · l'hôpital</td></tr>
        <tr><td>fem.</td><td>une école</td><td>la ville · l'école</td></tr>
        <tr><td>plural</td><td>des amis</td><td>les amis</td></tr></table>
        <h3>Profession: no article after être</h3>
        <p><i>Il est médecin. Je suis étudiant.</i> (no <s>un</s>) — but with <b>c'est</b>, the article comes back: <i>C'est <b>un</b> médecin.</i></p>
        <table class="conj">
        <tr><td><b>C'est</b> / ce sont</td><td>+ article/possessive + noun, + name, + pronoun</td><td>C'est un avocat. C'est ma sœur. C'est Léa. C'est moi.</td></tr>
        <tr><td><b>Il/Elle est</b> / ils sont</td><td>+ adjective, + profession without article, + nationality</td><td>Il est avocat. Elle est sympa. Ils sont belges.</td></tr>
        <tr><td><b>C'est</b> + adjective</td><td>comment on a situation/thing in general</td><td>C'est difficile ! C'est intéressant.</td></tr></table>
        <h3>Negation changes un / une / des → de</h3>
        <p><i>J'ai <b>un</b> frère → Je n'ai pas <b>de</b> frère. Il y a <b>des</b> cours → Il n'y a pas <b>de</b> cours. Elle a <b>une</b> voiture → Elle n'a pas <b>de</b> voiture.</i> Before a vowel: <b>d'</b> (pas d'enfants).</p>
        <div class="box warn">Le/la/les do <b>not</b> change: <i>J'aime <b>le</b> café → Je n'aime pas <b>le</b> café.</i> And after <b>être</b>, nothing changes: <i>Ce n'est pas <b>un</b> problème.</i></div>`
    },
    {
      type: 'exercise', kind: 'mcq', title: 'C\'est ou il/elle est ?',
      items: [
        { q: '___ ma professeure de français.', options: ['C\'est', 'Elle est'], answer: 0 },
        { q: '___ très sympa.', options: ['C\'est', 'Elle est'], answer: 1, explain: 'Talking about her: elle est + adjective.' },
        { q: 'Karim ? ___ infirmier.', options: ['C\'est', 'Il est'], answer: 1 },
        { q: '___ un infirmier très sérieux.', options: ['C\'est', 'Il est'], answer: 0 },
        { q: 'Le français ? ___ difficile mais super !', options: ['C\'est', 'Il est'], answer: 0 },
        { q: 'Qui est-ce ? — ___ Paul.', options: ['C\'est', 'Il est'], answer: 0 }
      ]
    },
    {
      type: 'exercise', kind: 'transform', title: 'Négation avec de',
      items: [
        { q: 'J\'ai un ordinateur.', answer: 'Je n\'ai pas d\'ordinateur.' },
        { q: 'Elle a des enfants.', answer: 'Elle n\'a pas d\'enfants.' },
        { q: 'Nous avons une voiture.', answer: 'Nous n\'avons pas de voiture.' },
        { q: 'Il aime le café.', answer: 'Il n\'aime pas le café.', explain: 'Definite article stays.' },
        { q: 'C\'est un problème.', answer: 'Ce n\'est pas un problème.', explain: 'After être the article stays.' }
      ]
    },
    {
      type: 'exercise', kind: 'match', title: 'Associe : lieu de travail',
      items: [['un infirmier', 'un hôpital'], ['un serveur', 'un restaurant'], ['un professeur', 'une école'], ['une vendeuse', 'un magasin'], ['un avocat', 'un tribunal'], ['un acteur', 'un théâtre']]
    },
    {
      type: 'exercise', kind: 'mcq', title: 'Écoute : quel métier ?', skill: 'CO',
      items: [
        { audio: 'Je travaille dans un restaurant. Je sers les clients.', options: ['serveur', 'médecin', 'avocat'], answer: 0 },
        { audio: 'Elle travaille à l\'hôpital. Elle n\'est pas médecin.', options: ['infirmière', 'avocate', 'vendeuse'], answer: 0 },
        { audio: 'Il est au chômage. Il cherche un travail.', options: ['He has a new job', 'He is unemployed', 'He is a student'], answer: 1 }
      ]
    },
    {
      type: 'drill', title: 'Audio drill — le travail',
      items: [
        { en: 'What do you do for a living? (informal)', fr: 'Tu fais quoi dans la vie ?' },
        { en: 'I\'m a computer science student. (male)', fr: 'Je suis étudiant en informatique.' },
        { en: 'He is a nurse.', fr: 'Il est infirmier.' },
        { en: 'She is a lawyer.', fr: 'Elle est avocate.' },
        { en: 'It\'s a difficult job.', fr: 'C\'est un métier difficile.' },
        { en: 'It\'s interesting.', fr: 'C\'est intéressant.' },
        { en: 'Where does she work?', fr: 'Elle travaille où ?' },
        { en: 'I work in an office.', fr: 'Je travaille dans un bureau.' },
        { en: 'I\'m looking for a part-time job.', fr: 'Je cherche un petit boulot.' },
        { en: 'I don\'t have a car.', fr: 'Je n\'ai pas de voiture.' },
        { en: 'She doesn\'t have children.', fr: 'Elle n\'a pas d\'enfants.' },
        { en: 'It\'s not a problem.', fr: 'Ce n\'est pas un problème.' },
        { en: 'Who is it? — It\'s my teacher.', fr: 'Qui est-ce ? — C\'est mon professeur.' }
      ]
    },
    {
      type: 'speak', skill: 'PO', title: 'Présente trois personnes',
      prompt: '<p>Present three people you know (a family member, a friend, a teacher): <b>who</b> they are (c\'est…), their <b>job</b> (il/elle est…), and one <b>adjective</b>. Then say one thing they <b>don\'t</b> have.</p>',
      checklist: ['c\'est + noun for identity', 'il/elle est + job with no article', 'Agreed adjectives', 'pas de/d\' at least once'],
      model: 'C\'est mon père. Il est ingénieur. Il est très sérieux, mais il n\'a pas de temps libre.\nC\'est Léa, mon amie. Elle est étudiante et elle est très drôle.\nC\'est ma professeure de français. Elle est belge. Elle n\'a pas de voiture : elle adore le vélo.'
    }
  ]
});
