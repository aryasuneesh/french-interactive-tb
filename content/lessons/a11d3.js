// French A1.1 Exam Prep — Day 3: Leçons 5 & 6 (J'aime le sport + Vous allez où ?)
FTB.content.register({
  id: 'a11d3', week: 1, day: 3, level: 'A1.1', minutes: 50,
  title: 'A1.1 Jour 3 : Goûts, Loisirs & En ville',
  subtitle: 'Leçons 5–6 : verbes en -er, ne…pas, le/la/l\'/les, aller, prépositions de lieu (à/au/à la/à l\'), itinéraires',
  goals: [
    'Talk about likes and dislikes (aimer, adorer, détester + le/la/l\'/les)',
    'Conjugate regular -er verbs and form negative sentences with ne…pas / n\'…pas',
    'Conjugate irregular aller and use à, au, à la, à l\' for cities and places',
    'Ask for and give simple street directions (tout droit, à gauche, à droite, traverser)'
  ],
  sections: [
    {
      type: 'intro',
      html: `<p><b>Day 3 of 5 (Fri):</b> Covers <b>Leçon 5 (J'aime le sport)</b> and <b>Leçon 6 (Vous allez où ?)</b>. Focus on <b>-er verb endings</b>, <b>negation</b>, <b>definite articles</b>, <b>aller</b>, and <b>place prepositions</b>.</p>`
    },
    {
      type: 'dialogue', skill: 'CO', title: 'Loisirs et itinéraire en ville',
      scene: 'Two friends talk about sports and how to get to the swimming pool.',
      lines: [
        { who: 'Khalil', fr: 'Salut Sophie ! Tu aimes le sport ?', en: 'Hi Sophie! Do you like sports?' },
        { who: 'Sophie', fr: 'Oui, j\'adore la natation et la randonnée ! Mais je n\'aime pas le basket.', en: 'Yes, I love swimming and hiking! But I don\'t like basketball.' },
        { who: 'Khalil', fr: 'Moi, j\'aime le football. Tu vas où maintenant ?', en: 'Me, I like football. Where are you going now?' },
        { who: 'Sophie', fr: 'Je vais à la piscine. C\'est au 16, rue Thouin.', en: 'I\'m going to the swimming pool. It\'s at 16 Rue Thouin.' },
        { who: 'Khalil', fr: 'C\'est loin ?', en: 'Is it far?' },
        { who: 'Sophie', fr: 'Non, ce n\'est pas loin : tu vas tout droit, tu traverses la place, puis tu tournes à gauche !', en: 'No, it\'s not far: you go straight, cross the square, then turn left!' }
      ]
    },
    {
      type: 'vocab', title: 'Leçon 5 : Loisirs, sports & goûts',
      items: [
        { fr: 'le cinéma / le chant / le dessin / les jeux vidéo', en: 'cinema / singing / drawing / video games' },
        { fr: 'la lecture / la musique / la peinture / les promenades / la télé', en: 'reading / music / painting / walks / TV' },
        { fr: 'le football / le basket / le badminton', en: 'football / basketball / badminton' },
        { fr: 'la natation / la randonnée / la course à pied / la danse / l\'équitation', en: 'swimming / hiking / running / dancing / horse riding' },
        { fr: 'aimer / adorer / détester', en: 'to like / to love / to hate' },
        { fr: 'Moi aussi !', en: 'Me too!' }
      ]
    },
    {
      type: 'vocab', title: 'Leçon 6 : Lieux dans la ville & itinéraires',
      items: [
        { fr: 'la gare / la poste / la mairie / la préfecture', en: 'train station / post office / town hall / prefecture' },
        { fr: 'la bibliothèque / la piscine / la station de métro', en: 'library / swimming pool / metro station' },
        { fr: 'le parc / le jardin public / le supermarché / le commissariat de police', en: 'park / public garden / supermarket / police station' },
        { fr: 'l\'hôtel (m.) / l\'arrêt de bus (m.) / l\'université (f.)', en: 'hotel / bus stop / university' },
        { fr: 'la rue / l\'avenue (f.) / le boulevard / la place', en: 'street / avenue / boulevard / square' },
        { fr: 'aller tout droit / tourner à gauche / tourner à droite / traverser', en: 'go straight / turn left / turn right / cross' },
        { fr: 'C\'est loin. / Ce n\'est pas loin.', en: 'It\'s far. / It\'s not far.' }
      ]
    },
    {
      type: 'grammar', title: 'Grammaire : Verbes en -er, Négation, Aller & Prépositions',
      html: `<table class="conj">
        <tr><th></th><th>aimer (-er)</th><th>aller (irrégulier)</th><th>Négation</th></tr>
        <tr><td>je / j'</td><td>aim<b>e</b></td><td><b>vais</b></td><td>Je <b>n'</b>aime <b>pas</b> le sport.</td></tr>
        <tr><td>tu</td><td>aim<b>es</b></td><td><b>vas</b></td><td>Tu <b>ne</b> parles <b>pas</b> français.</td></tr>
        <tr><td>il / elle</td><td>aim<b>e</b></td><td><b>va</b></td><td>Il <b>n'</b>habite <b>pas</b> à Brest.</td></tr>
        <tr><td>nous</td><td>aim<b>ons</b></td><td><b>allons</b></td><td>Nous <b>ne</b> sommes <b>pas</b> anglais.</td></tr>
        <tr><td>vous</td><td>aim<b>ez</b></td><td><b>allez</b></td><td>Vous <b>n'</b>avez <b>pas</b> de stylo.</td></tr>
        <tr><td>ils / elles</td><td>aim<b>ent</b></td><td><b>vont</b></td><td>Ils <b>ne</b> vont <b>pas</b> au cinéma.</td></tr>
      </table>
      <div class="box"><b>Definite articles (le, la, l', les):</b> Always used after <i>aimer, adorer, détester</i> for general likes! <i>le</i> (m.), <i>la</i> (f.), <i>l'</i> (vowel/h), <i>les</i> (plural — note <i>le jeu → les jeux</i>).</div>
      <div class="box"><b>Place prepositions:</b> <b>à</b> + city (<i>à Paris</i>); <b>au</b> + masc. place or street number (<i>au cinéma, au 5, rue Molière</i>); <b>à la</b> + fem. place (<i>à la gare</i>); <b>à l'</b> + vowel/h (<i>à l'hôtel, à l'université</i>).</div>`
    },
    {
      type: 'exercise', kind: 'fill', title: 'Articles définis (le, la, l\', les) & Prépositions (à, au, à la, à l\')', skill: 'PE',
      items: [
        { q: 'J\'adore ___ natation et ___ équitation.', answer: ['la', 'l\''] },
        { q: 'Théo déteste ___ jeux vidéo et ___ sport.', answer: ['les', 'le'] },
        { q: 'Elle habite ___ Bruxelles et va ___ université.', answer: ['à', 'à l\''] },
        { q: 'Nous allons ___ supermarché et ___ poste.', answer: ['au', 'à la'] },
        { q: 'La mairie est ___ 15, avenue Victor Hugo.', answer: 'au', explain: 'au + street number.' },
        { q: 'Ils vont ___ parc ou ___ cinéma ?', answer: ['au', 'au'] }
      ]
    },
    {
      type: 'exercise', kind: 'transform', title: 'Mettez à la forme négative (ne…pas / n\'…pas)', skill: 'PE',
      items: [
        { q: 'Je parle français.', answer: 'Je ne parle pas français.' },
        { q: 'J\'aime le basket.', answer: 'Je n\'aime pas le basket.' },
        { q: 'Nous sommes informaticiens.', answer: 'Nous ne sommes pas informaticiens.' },
        { q: 'Ils vont au cinéma.', answer: 'Ils ne vont pas au cinéma.' },
        { q: 'Elle habite à Genève.', answer: 'Elle n\'habite pas à Genève.' }
      ]
    },
    {
      type: 'exercise', kind: 'order', title: 'Remettez les mots dans l\'ordre', skill: 'PE',
      items: [
        { en: 'Laura does not like cinema.', answer: 'Laura n\'aime pas le cinéma.' },
        { en: 'You cross the square and you turn left.', answer: 'Vous traversez la place et vous tournez à gauche.' },
        { en: 'Where are they going?', answer: 'Ils vont où ?' }
      ]
    },
    {
      type: 'listening', skill: 'CO', title: 'Compréhension orale : Où est l\'hôtel Abalys ?',
      script: [
        { who: 'Touriste', fr: 'Excusez-moi madame, où est l\'hôtel Abalys ?' },
        { who: 'Passante', fr: 'Ce n\'est pas loin ! Vous allez tout droit, vous traversez le boulevard Gambetta.' },
        { who: 'Passante', fr: 'À droite, il y a la gare et le supermarché. Après la poste, vous tournez à gauche : c\'est au 7, avenue Clemenceau.' },
        { who: 'Touriste', fr: 'Merci beaucoup madame !' }
      ],
      questions: [
        { q: 'L\'hôtel Abalys est :', options: ['très loin', 'près d\'ici (pas loin)'], answer: 1 },
        { q: 'Que faut-il traverser ?', options: ['la place', 'le boulevard Gambetta', 'la rue Molière'], answer: 1 },
        { q: 'Quelle est l\'adresse de l\'hôtel ?', options: ['7, avenue Clemenceau', '5, rue Gambetta', '17, place de la Poste'], answer: 0 }
      ]
    },
    {
      type: 'reading', skill: 'CE', title: 'Compréhension écrite : Profil de Yamina',
      text: `<p>Bonjour ! Je m'appelle Yamina, j'habite à Lyon, au 12, rue Molière. J'aime beaucoup la musique, le chant, la danse et les promenades au parc. Le samedi, je vais à la bibliothèque. Je n'aime pas la lecture de romans policiers, mais j'adore le dessin et la peinture. Je déteste les jeux vidéo.</p>`,
      questions: [
        { q: 'Où habite Yamina ?', options: ['à Paris', 'à Lyon', 'à Brest'], answer: 1 },
        { q: 'Où va-t-elle le samedi ?', options: ['au cinéma', 'à la piscine', 'à la bibliothèque'], answer: 2 },
        { q: 'Qu\'est-ce qu\'elle déteste ?', options: ['la peinture', 'les jeux vidéo', 'le chant'], answer: 1 }
      ]
    },
    {
      type: 'write', skill: 'PE', title: 'Production écrite : Vos goûts et votre adresse',
      minWords: 30,
      prompt: `<p>Write a short profile (35–50 words) saying where you live, what hobbies/sports you like and dislike, and where you go on weekends.</p>`,
      checklist: ['J\'habite à… (city + street)', 'J\'aime / J\'adore + le/la/l\'/les…', 'Je n\'aime pas / Je déteste…', 'Le samedi, je vais au / à la…'],
      model: 'Bonjour ! Je m\'appelle Arya et j\'habite à Esch-sur-Alzette. J\'adore la musique, le cinéma et le football. J\'aime aussi les promenades au parc, mais je déteste les jeux vidéo. Le samedi, je vais à la bibliothèque.'
    },
    {
      type: 'drill', title: 'Pimsleur Audio Drill — Leçons 5 & 6',
      items: [
        { en: 'I love swimming and music.', fr: 'J\'adore la natation et la musique.' },
        { en: 'I don\'t like video games.', fr: 'Je n\'aime pas les jeux vidéo.' },
        { en: 'Where are you going? (formal)', fr: 'Vous allez où ?' },
        { en: 'I am going to the library.', fr: 'Je vais à la bibliothèque.' },
        { en: 'We are going to the supermarket.', fr: 'Nous allons au supermarché.' },
        { en: 'They are going to the university.', fr: 'Ils vont à l\'université.' },
        { en: 'Go straight ahead.', fr: 'Allez tout droit.' },
        { en: 'Turn left, then turn right.', fr: 'Tournez à gauche, puis tournez à droite.' },
        { en: 'Cross the square.', fr: 'Traversez la place.' },
        { en: 'It is not far.', fr: 'Ce n\'est pas loin.' }
      ]
    }
  ]
});
