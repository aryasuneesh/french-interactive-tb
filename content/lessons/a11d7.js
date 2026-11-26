// French A1.1 Exam Prep — Book exercise types (L1–L8), spelling & phone numbers, and Examen blanc n°2.
// Exercise formats mirror the book's consignes (Associez, Complétez, Soulignez, Écrivez dans l'ordre,
// Trouvez la question, Transformez, Dictée, Écoutez et cochez). All sentences are original.
FTB.content.register({
  id: 'a11d7', week: 1, day: 7, level: 'A1.1', minutes: 70,
  title: 'A1.1 Exercices types du livre + Examen blanc n°2',
  subtitle: 'Every exercise format of Leçons 1–8, spelling and phone numbers, then a second full 4-part mock exam',
  goals: [
    'Recognise and solve every exercise format used in Leçons 1–8',
    'Spell your name and understand spelled words, phone numbers, dates and prices',
    'Pass a second full mock exam: CO, CE, PE (fiche) and PO'
  ],
  sections: [
    {
      type: 'intro',
      html: `<p><b>Exam = Tuesday 1 December.</b> The teacher's four parts: <b>compréhension orale</b>, <b>compréhension écrite</b>, <b>production écrite</b> (e.g. filling out a form) and an <b>individual oral</b> with simple questions (<i>Quelle est votre profession ? Vous avez quel âge ?</i>).</p>
      <p>Part A drills the exercise formats the book uses, lesson by lesson. Part B covers spelling and numbers, which turn up in all four parts. Part C is a second mock exam with new texts.</p>`
    },

    // ---------- PART A: book exercise formats ----------
    {
      type: 'exercise', kind: 'mcq', skill: 'CE', title: 'A1 · Leçon 1 — Soulignez la bonne question (tu ou vous ?)',
      items: [
        { q: '— Bonjour madame ! — Bonjour monsieur, ___', options: ['ça va ?', 'comment allez-vous ?'], answer: 1 },
        { q: '— Salut Léa, ___ — Oui, et toi ?', options: ['ça va ?', 'comment allez-vous ?'], answer: 0 },
        { q: '— Très bien, merci. ___ (to your teacher)', options: ['Et toi ?', 'Et vous ?'], answer: 1 },
        { q: 'Bonsoir, c\'est pour saluer…', options: ['le matin', 'le soir'], answer: 1 },
        { q: 'Entourez l\'intrus : bonjour – au revoir – madame', options: ['bonjour', 'au revoir', 'madame'], answer: 2, explain: 'madame is a person; the others are greetings.' }
      ]
    },
    {
      type: 'exercise', kind: 'fill', skill: 'PE', title: 'A2 · Leçon 2 — Complétez avec un, une ou des',
      items: [
        { q: '___ cahier', answer: 'un' },
        { q: '___ chaise', answer: 'une' },
        { q: '___ stylos', answer: 'des' },
        { q: '___ ordinateur', answer: 'un', hint: 'liaison: un_ordinateur' },
        { q: '___ étudiante', answer: 'une' },
        { q: '___ tableaux', answer: 'des', explain: 'un tableau → des tableaux (-x).' },
        { q: '___ trousse', answer: 'une' }
      ]
    },
    {
      type: 'exercise', kind: 'match', skill: 'CE', title: 'A3 · Leçon 2 — Associez la consigne et l\'action',
      items: [
        ['Soulignez', 'cahier (underlined)'],
        ['Entourez', 'livre (circled)'],
        ['Cochez', '☑'],
        ['Associez', 'un → stylo'],
        ['Complétez', '___ chaise → une chaise'],
        ['Répétez', 'table… table !']
      ]
    },
    {
      type: 'exercise', kind: 'fill', skill: 'PE', title: 'A4 · Leçon 3 — Complétez avec avoir ou s\'appeler',
      items: [
        { q: 'Je ___ Lina. J\'___ 26 ans.', answer: ['m\'appelle', 'ai'] },
        { q: 'Elle ___ Louise. Elle ___ 19 ans.', answer: ['s\'appelle', 'a'] },
        { q: 'Comment vous vous ___ ? Vous ___ quel âge ?', answer: ['appelez', 'avez'] },
        { q: 'Ils ___ quel âge ? Comment ils ___ ?', answer: ['ont', 's\'appellent'] },
        { q: 'Nous nous ___ Sandrine et Lucie. Nous ___ 28 ans.', answer: ['appelons', 'avons'] },
        { q: 'Comment tu t\'___ ? Tu ___ quel âge ?', answer: ['appelles', 'as'] }
      ]
    },
    {
      type: 'exercise', kind: 'transform', skill: 'PE', title: 'A5 · Leçon 3 — Lisez la réponse et trouvez la question',
      instructions: 'Write the question that matches the answer.',
      items: [
        { q: '— … ? — Il s\'appelle Tom.', answer: 'Comment il s\'appelle ?|Il s\'appelle comment ?' },
        { q: '— … ? (formal) — Je m\'appelle Isabelle.', answer: 'Comment vous vous appelez ?|Vous vous appelez comment ?' },
        { q: '— … ? (informal) — J\'ai 21 ans.', answer: 'Tu as quel âge ?|Quel âge as-tu ?' },
        { q: '— … ? — Elles s\'appellent Léa et Ellen.', answer: 'Comment elles s\'appellent ?|Elles s\'appellent comment ?' },
        { q: '— … ? — Il a 25 ans.', answer: 'Il a quel âge ?|Quel âge a-t-il ?' }
      ]
    },
    {
      type: 'exercise', kind: 'fill', skill: 'PE', title: 'A6 · Leçon 4 — Complétez avec être ou avoir',
      items: [
        { q: 'Vous ___ professeur de français ?', answer: 'êtes' },
        { q: 'Ils ___ des ordinateurs et des livres.', answer: 'ont' },
        { q: 'C\'___ Jeanne. Elle ___ canadienne.', answer: ['est', 'est'] },
        { q: 'Nous ___ 28 ans. Et vous ? Vous ___ quel âge ?', answer: ['avons', 'avez'] },
        { q: 'Je ___ informaticien. Et toi ? Tu ___ journaliste ?', answer: ['suis', 'es'] },
        { q: 'J\'___ 25 ans et je ___ chinoise.', answer: ['ai', 'suis'] }
      ]
    },
    {
      type: 'exercise', kind: 'transform', skill: 'PE', title: 'A7 · Leçon 4 — Masculin → féminin / pluriel',
      items: [
        { q: 'Il est vendeur. → Elle est …', answer: 'Elle est vendeuse.' },
        { q: 'Il est directeur. → Elle est …', answer: 'Elle est directrice.' },
        { q: 'Il est infirmier. → Elle est …', answer: 'Elle est infirmière.' },
        { q: 'Il est musicien et canadien. → Elle est …', answer: 'Elle est musicienne et canadienne.' },
        { q: 'Il est journaliste et belge. → Elle est …', answer: 'Elle est journaliste et belge.' },
        { q: 'Il est coréen. → Elle est …', answer: 'Elle est coréenne.' },
        { q: 'Elle est américaine. → Elles sont …', answer: 'Elles sont américaines.' },
        { q: 'Il est français. → Ils sont …', answer: 'Ils sont français.', explain: 'Already ends in -s: no extra s.' },
        { q: 'Elle est employée et sénégalaise. → Il est …', answer: 'Il est employé et sénégalais.' }
      ]
    },
    {
      type: 'exercise', kind: 'mcq', skill: 'CE', title: 'A8 · Leçon 4 — Il ou Elle ? C\'est ou Il est ?',
      items: [
        { q: '___ est française.', options: ['Il', 'Elle'], answer: 1 },
        { q: '___ est canadien.', options: ['Il', 'Elle'], answer: 0 },
        { q: '___ est belge.', options: ['Il', 'Elle', 'Il ou Elle'], answer: 2, explain: 'belge is the same in m. and f.' },
        { q: '— C\'est qui ? — ___ Nicolas.', options: ['C\'est', 'Il est'], answer: 0, explain: 'C\'est + name.' },
        { q: 'C\'est Nicolas. ___ serveur.', options: ['C\'est un', 'Il est'], answer: 1, explain: 'Il/Elle est + profession, no article.' },
        { q: 'Je suis ___ ingénieur.', options: ['un', '— (nothing)'], answer: 1 }
      ]
    },
    {
      type: 'exercise', kind: 'fill', skill: 'PE', title: 'A9 · Leçon 5 — Conjuguez au présent (verbes en -er)',
      items: [
        { q: 'Mes amis (aimer) ___ le sport.', answer: 'aiment' },
        { q: 'Vous (adorer) ___ le cinéma ?', answer: 'adorez' },
        { q: 'Nous (détester) ___ l\'équitation.', answer: 'détestons' },
        { q: 'Tu (regarder) ___ la télévision.', answer: 'regardes' },
        { q: 'Il (écouter) ___ la question.', answer: 'écoute' },
        { q: 'Elles (parler) ___ français.', answer: 'parlent' },
        { q: 'Je (travailler) ___ en groupe.', answer: 'travaille' }
      ]
    },
    {
      type: 'exercise', kind: 'transform', skill: 'PE', title: 'A10 · Leçon 5 — Répondez à la forme négative',
      items: [
        { q: 'Vous aimez les jeux vidéo ? → Non, je …', answer: 'Non, je n\'aime pas les jeux vidéo.' },
        { q: 'Vous êtes informaticiens ? → Non, nous …', answer: 'Non, nous ne sommes pas informaticiens.' },
        { q: 'Tu parles anglais ? → Non, je …', answer: 'Non, je ne parle pas anglais.' },
        { q: 'Rose aime la randonnée ? → Non, Rose …', answer: 'Non, Rose n\'aime pas la randonnée.' },
        { q: 'Il a 22 ans ? → Non, il …', answer: 'Non, il n\'a pas 22 ans.' },
        { q: 'Elles habitent à Paris ? → Non, elles …', answer: 'Non, elles n\'habitent pas à Paris.' }
      ]
    },
    {
      type: 'exercise', kind: 'order', skill: 'PE', title: 'A11 · Leçons 5, 6, 8 — Écrivez les mots dans l\'ordre',
      items: [
        { en: 'I don\'t like dance.', answer: 'Je n\'aime pas la danse.' },
        { en: 'We don\'t watch television.', answer: 'Nous ne regardons pas la télévision.' },
        { en: 'Ahmed goes to the station.', answer: 'Ahmed va à la gare.' },
        { en: 'I am going to the Aladin hotel.', answer: 'Je vais à l\'hôtel Aladin.' },
        { en: 'I would like a coffee, please.', answer: 'Je voudrais un café, s\'il vous plaît.' },
        { en: 'How much do the kiwis cost?', answer: 'Les kiwis coûtent combien ?' }
      ]
    },
    {
      type: 'exercise', kind: 'fill', skill: 'PE', title: 'A12 · Leçon 5 — Complétez avec le, la, l\' ou les',
      items: [
        { q: 'Tu aimes ___ randonnée ?', answer: 'la' },
        { q: 'J\'adore ___ promenades.', answer: 'les' },
        { q: 'Je n\'aime pas ___ équitation.', answer: 'l\'' },
        { q: 'Vous aimez ___ cinéma ?', answer: 'le' },
        { q: 'Ils détestent ___ jeux vidéo.', answer: 'les' },
        { q: '___ ingénieure n\'est pas tunisienne.', answer: 'l\'' }
      ]
    },
    {
      type: 'exercise', kind: 'fill', skill: 'PE', title: 'A13 · Leçon 6 — aller, tourner, traverser, habiter',
      items: [
        { q: 'Vous ___ (aller) à la mairie ?', answer: 'allez' },
        { q: 'Je ___ (aller) tout droit.', answer: 'vais' },
        { q: 'Nous ___ (aller) au supermarché.', answer: 'allons' },
        { q: 'Ils ___ (aller) au parc le dimanche.', answer: 'vont' },
        { q: 'Tu ___ (tourner) à gauche.', answer: 'tournes' },
        { q: 'Vous ___ (traverser) l\'avenue.', answer: 'traversez' },
        { q: 'Mathieu et Clara ___ (habiter) à Lyon.', answer: 'habitent' }
      ]
    },
    {
      type: 'exercise', kind: 'fill', skill: 'PE', title: 'A14 · Leçon 6 — Complétez avec à, au, à la ou à l\'',
      items: [
        { q: 'Il habite ___ Bruxelles.', answer: 'à' },
        { q: 'Elle travaille ___ jardin public.', answer: 'au' },
        { q: 'Ellen va ___ université.', answer: 'à l\'' },
        { q: 'Medhi aime aller ___ piscine.', answer: 'à la' },
        { q: 'Ils habitent ___ 25, rue Voltaire.', answer: 'au' },
        { q: 'Je vais ___ arrêt de bus.', answer: 'à l\'' },
        { q: 'Nous allons ___ cinéma.', answer: 'au' },
        { q: 'Axel va ___ station de métro.', answer: 'à la' }
      ]
    },
    {
      type: 'exercise', kind: 'transform', skill: 'PE', title: 'A15 · Leçon 6 — Trouvez la question (où ?)',
      items: [
        { q: '— … ? — Nous allons à la gare.', answer: 'Vous allez où ?|Où allez-vous ?' },
        { q: '— … ? — Le supermarché ? Vous allez tout droit.', answer: 'Où est le supermarché ?' },
        { q: '— … ? — Ils vont au parc.', answer: 'Ils vont où ?|Où vont-ils ?' },
        { q: '— … ? (informal) — J\'habite à Tours.', answer: 'Tu habites où ?|Où habites-tu ?' }
      ]
    },
    {
      type: 'exercise', kind: 'fill', skill: 'PE', title: 'A16 · Leçon 7 — manger et boire',
      items: [
        { q: 'Le matin, les étudiants ___ (manger) des pâtes.', answer: 'mangent' },
        { q: 'Nous ___ (manger) du riz.', answer: 'mangeons', explain: 'nous mangEons keeps the soft g.' },
        { q: 'Vous ___ (boire) du thé et nous ___ (boire) du café.', answer: ['buvez', 'buvons'] },
        { q: 'Tu ___ (boire) du jus d\'orange.', answer: 'bois' },
        { q: 'Hichem ___ (boire) du lait.', answer: 'boit' },
        { q: 'Elles ___ (boire) de l\'eau.', answer: 'boivent' }
      ]
    },
    {
      type: 'exercise', kind: 'fill', skill: 'PE', title: 'A17 · Leçon 7 — Partitif ou article défini ?',
      instructions: 'manger / boire / avoir / acheter → du, de la, de l\', des. aimer / adorer / détester → le, la, l\', les.',
      items: [
        { q: 'Je mange ___ pain et je bois ___ eau.', answer: ['du', 'de l\''] },
        { q: 'J\'adore ___ viande mais je mange ___ poisson.', answer: ['la', 'du'] },
        { q: 'Est-ce que vous avez ___ tarte ?', answer: 'de la' },
        { q: 'Il mange ___ courgettes.', answer: 'des' },
        { q: 'Je déteste ___ café.', answer: 'le' },
        { q: 'Le matin, elle boit ___ thé et elle mange ___ yaourt.', answer: ['du', 'un'], explain: 'un yaourt = one countable yoghurt.' }
      ]
    },
    {
      type: 'exercise', kind: 'transform', skill: 'PE', title: 'A18 · Leçon 7 — Trouvez la question avec est-ce que',
      items: [
        { q: 'Tu habites à Tunis ?', answer: 'Est-ce que tu habites à Tunis ?' },
        { q: 'Elles travaillent à Vancouver ?', answer: 'Est-ce qu\'elles travaillent à Vancouver ?' },
        { q: 'Vous mangez du fromage ?', answer: 'Est-ce que vous mangez du fromage ?' },
        { q: 'Il déteste la salade ?', answer: 'Est-ce qu\'il déteste la salade ?' },
        { q: '— … ? — Oui, nous sommes informaticiens.', answer: 'Est-ce que vous êtes informaticiens ?' }
      ]
    },
    {
      type: 'exercise', kind: 'transform', skill: 'PE', title: 'A19 · Leçon 8 — Conditionnel de politesse ↔ question avec avoir',
      items: [
        { q: 'Vous avez du café ? → (polite)', answer: 'Je voudrais du café, s\'il vous plaît.' },
        { q: 'Deux poulets, s\'il vous plaît. → (polite)', answer: 'Je voudrais deux poulets, s\'il vous plaît.' },
        { q: 'Tu as du jus d\'orange, s\'il te plaît ? → (polite)', answer: 'Je voudrais du jus d\'orange, s\'il te plaît.' },
        { q: 'Je voudrais du fromage, s\'il vous plaît. → (question with avoir)', answer: 'Vous avez du fromage, s\'il vous plaît ?' },
        { q: 'Je voudrais de l\'eau, s\'il te plaît. → (question with avoir)', answer: 'Tu as de l\'eau, s\'il te plaît ?' }
      ]
    },
    {
      type: 'exercise', kind: 'mcq', skill: 'CE', title: 'A20 · Leçon 8 — Combien ou comment ?',
      items: [
        { q: '— Vous payez ___ au marché ? — En espèces.', options: ['combien', 'comment'], answer: 1 },
        { q: '— Ça coûte ___ ? — Ça coûte 10 euros.', options: ['combien', 'comment'], answer: 0 },
        { q: '— Tu payes ___ ? — Par carte bancaire.', options: ['combien', 'comment'], answer: 1 },
        { q: '— Tu payes ___ ? — Je paye 31 euros par mois.', options: ['combien', 'comment'], answer: 0 },
        { q: '— Les jeux vidéo coûtent ___ ? — Ils coûtent 54 euros.', options: ['combien', 'comment'], answer: 0 }
      ]
    },
    {
      type: 'exercise', kind: 'match', skill: 'CE', title: 'A21 · Leçon 8 — Associez les questions et les réponses',
      items: [
        ['Les tomates coûtent combien ?', 'Elles coûtent trois euros le kilo.'],
        ['Vous avez du raisin ?', 'Non, mais j\'ai des bananes.'],
        ['Le stylo coûte combien ?', 'Il coûte un euro cinquante.'],
        ['Vous payez comment ?', 'Je paye en espèces.'],
        ['Ça fait combien ?', 'Ça fait trente euros, s\'il vous plaît.']
      ]
    },
    {
      type: 'exercise', kind: 'mcq', skill: 'CO', title: 'A22 · Phonétique — Écoutez et cochez',
      instructions: 'Each lesson\'s sound contrast: [y]/[u], un/une, [s]/[z], le/la/les, nasal vowels, /R/ and [l].',
      items: [
        { audio: 'vous', options: ['tu [y]', 'vous [u]'], answer: 1 },
        { audio: 'une étudiante', options: ['un', 'une'], answer: 1 },
        { audio: 'Elle est sénégalaise.', options: ['[s] only', '[s] and [z]'], answer: 1, explain: 'sénégalaise: the s between two vowels = [z].' },
        { audio: 'les professeurs', options: ['la', 'le', 'les'], answer: 2 },
        { audio: 'du poisson', options: ['[ɛ̃] pain', '[ɑ̃] viande', '[ɔ̃] poisson'], answer: 2 },
        { audio: 'trente', options: ['tante', 'trente'], answer: 1 },
        { audio: 'la classe', options: ['casse', 'classe'], answer: 1 }
      ]
    },

    // ---------- PART B: spelling & numbers ----------
    {
      type: 'grammar', title: 'B1 · L\'alphabet et épeler (Comment ça s\'écrit ?)',
      html: `<p>The teacher may ask <i>« Comment ça s'écrit ? »</i> after your name, street or city. Click to hear each letter.</p>
      <table class="conj"><tr>
        <td>A [a]</td><td>B [be]</td><td>C [se]</td><td>D [de]</td><td>E [ə]</td><td>F [ɛf]</td><td>G [ʒe]</td></tr><tr>
        <td>H [aʃ]</td><td>I [i]</td><td>J [ʒi]</td><td>K [ka]</td><td>L [ɛl]</td><td>M [ɛm]</td><td>N [ɛn]</td></tr><tr>
        <td>O [o]</td><td>P [pe]</td><td>Q [ky]</td><td>R [ɛʁ]</td><td>S [ɛs]</td><td>T [te]</td><td>U [y]</td></tr><tr>
        <td>V [ve]</td><td>W [dubləve]</td><td>X [iks]</td><td>Y [igʁɛk]</td><td>Z [zɛd]</td><td></td><td></td></tr></table>
      <div class="box"><b>Watch out:</b> <b>E</b> [ə] vs <b>I</b> [i]; <b>G</b> [ʒe] vs <b>J</b> [ʒi]; <b>U</b> [y] (lips rounded) vs <b>OU</b>.<br>
      Accents: <b>é</b> = e accent aigu · <b>è</b> = e accent grave · <b>ê</b> = e accent circonflexe · <b>ç</b> = c cédille · double letters: <b>deux L</b> (ll), <b>deux S</b> (ss).<br>
      <i>Je m'appelle Lina Wang : L-I-N-A, W-A-N-G.</i> · <i>Arobase</i> = @ · <i>point</i> = . · <i>tiret</i> = -</div>`
    },
    {
      type: 'exercise', kind: 'mcq', skill: 'CO', title: 'B2 · Écoutez : quel mot est épelé ?',
      items: [
        { audio: 'L, I, N, A', options: ['Lena', 'Lina', 'Nina'], answer: 1 },
        { audio: 'G, A, R, E', options: ['gare', 'jare', 'garé'], answer: 0 },
        { audio: 'J, U, L, E, S', options: ['Gules', 'Joules', 'Jules'], answer: 2 },
        { audio: 'P, O, S, T, E', options: ['poste', 'piste', 'pâtes'], answer: 0 },
        { audio: 'R, U, E', options: ['roue', 'rue', 'rie'], answer: 1 },
        { audio: 'C, A, F, E accent aigu', options: ['cafe', 'café', 'cafè'], answer: 1 }
      ]
    },
    {
      type: 'exercise', kind: 'dictation', skill: 'CO', title: 'B3 · Dictée de numéros de téléphone (lus par deux)',
      instructions: 'Type the digits you hear (spaces optional).',
      items: [
        { fr: 'zéro six, vingt et un, trente-quatre, cinquante-six, soixante-dix-huit', alt: '06 21 34 56 78|0621345678' },
        { fr: 'zéro six, quarante-deux, dix-sept, quatre-vingt-dix, zéro trois', alt: '06 42 17 90 03|0642179003' },
        { fr: 'six cent soixante et onze, quatre-vingt-trois, quatorze, quatre-vingt-quinze', alt: '671 83 14 95|671831495' },
        { fr: 'zéro un, soixante-cinq, trente-trois, vingt-huit, quatre-vingt-un', alt: '01 65 33 28 81|0165332881' }
      ]
    },
    {
      type: 'exercise', kind: 'dictation', skill: 'CO', title: 'B4 · Dictée de dates, âges, prix et adresses',
      instructions: 'Type what you hear. Digits are accepted.',
      items: [
        { fr: 'le vingt-quatre septembre', alt: '24 septembre|le 24 septembre|24/09' },
        { fr: 'le premier décembre', alt: '1er décembre|le 1er décembre|01/12' },
        { fr: 'Elle a dix-neuf ans.', alt: 'Elle a 19 ans.' },
        { fr: 'Ça fait seize euros trente.', alt: 'Ça fait 16,30 €|Ça fait 16,30 euros|16,30' },
        { fr: 'quarante-huit euros dix', alt: '48,10 €|48,10|48,10 euros' },
        { fr: 'J\'habite au dix-sept, rue Jules Verne.', alt: 'J\'habite au 17, rue Jules Verne.' },
        { fr: 'soixante-neuf euros', alt: '69 €|69 euros|69' }
      ]
    },
    {
      type: 'numberlab', title: 'B5 · Nombres 0–100 : convertisseur et quiz', max: 100, ranges: [[0, 31], [32, 69], [70, 100], [0, 100]],
      html: '<p>Prices, ages, phone numbers and street numbers all need 0–100. Run the listening quiz until you score 10/10.</p>'
    },

    // ---------- PART C: Examen blanc n°2 ----------
    {
      type: 'tip', title: 'Examen blanc n°2 — consignes',
      html: `<div class="box">Do Part C in one go, ~35 min, no notes. Play each recording <b>twice</b> (like the exam), answer, then check. For the PE and PO parts, time yourself.</div>`
    },
    {
      type: 'listening', skill: 'CO', title: 'C1 · Compréhension orale — Document 1 : Au cours de français',
      script: [
        { who: 'Professeure', fr: 'Bonsoir à tous ! Aujourd\'hui, nous sommes le mardi premier décembre. Comment allez-vous ?' },
        { who: 'Étudiant', fr: 'Très bien, merci. Excusez-moi, madame, je ne comprends pas. Vous pouvez répéter, s\'il vous plaît ?' },
        { who: 'Professeure', fr: 'Bien sûr. Ouvrez le livre page quarante-huit. Lisez et soulignez le verbe être.' },
        { who: 'Étudiant', fr: 'Page quarante-huit, d\'accord. Et après ?' },
        { who: 'Professeure', fr: 'Après, travaillez en groupe et complétez l\'exercice trois.' }
      ],
      questions: [
        { q: 'Quel jour sommes-nous ?', options: ['lundi 30 novembre', 'mardi 1er décembre', 'mardi 11 décembre'], answer: 1 },
        { q: 'C\'est le matin ou le soir ?', options: ['le matin', 'le soir'], answer: 1, explain: 'bonsoir' },
        { q: 'Quelle page ?', options: ['p. 38', 'p. 48', 'p. 58'], answer: 1 },
        { q: 'Qu\'est-ce qu\'on souligne ?', options: ['le verbe avoir', 'le verbe être', 'les nationalités'], answer: 1 },
        { q: 'Exercice numéro… ?', options: ['2', '3', '13'], answer: 1 }
      ]
    },
    {
      type: 'listening', skill: 'CO', title: 'C2 · Compréhension orale — Document 2 : Dans la rue',
      script: [
        { who: 'Touriste', fr: 'Pardon monsieur, où est la bibliothèque, s\'il vous plaît ?' },
        { who: 'Passant', fr: 'La bibliothèque ? Ce n\'est pas loin. Vous allez tout droit, vous traversez la place et vous tournez à gauche, rue Victor Hugo.' },
        { who: 'Touriste', fr: 'Et c\'est à quel numéro ?' },
        { who: 'Passant', fr: 'Au vingt-sept, rue Victor Hugo, à côté de la poste.' },
        { who: 'Touriste', fr: 'Merci beaucoup ! Bonne journée !' }
      ],
      questions: [
        { q: 'La personne cherche…', options: ['la piscine', 'la bibliothèque', 'la poste'], answer: 1 },
        { q: 'C\'est loin ?', options: ['oui', 'non'], answer: 1 },
        { q: 'L\'itinéraire :', options: ['tout droit → traverser la place → à gauche', 'à droite → tout droit → traverser la rue', 'traverser le boulevard → à droite'], answer: 0 },
        { q: 'L\'adresse :', options: ['17, rue Victor Hugo', '27, rue Victor Hugo', '27, avenue Victor Hugo'], answer: 1 }
      ]
    },
    {
      type: 'listening', skill: 'CO', title: 'C3 · Compréhension orale — Document 3 : À la boulangerie',
      script: [
        { who: 'Boulangère', fr: 'Bonjour monsieur, vous désirez ?' },
        { who: 'Client', fr: 'Bonjour madame. Je voudrais deux baguettes et quatre croissants, s\'il vous plaît.' },
        { who: 'Boulangère', fr: 'Voilà. Et avec ça ?' },
        { who: 'Client', fr: 'Vous avez de la tarte aux fraises ?' },
        { who: 'Boulangère', fr: 'Non, désolée, mais j\'ai de la tarte au citron. Elle coûte douze euros.' },
        { who: 'Client', fr: 'Ah non, c\'est cher ! Ça fait combien ?' },
        { who: 'Boulangère', fr: 'Ça fait six euros quarante. Vous payez comment ?' },
        { who: 'Client', fr: 'Par carte bancaire.' }
      ],
      questions: [
        { q: 'Le client achète…', options: ['1 baguette et 2 croissants', '2 baguettes et 4 croissants', '4 baguettes et 2 croissants'], answer: 1 },
        { q: 'Il y a de la tarte…', options: ['aux fraises', 'au citron', 'aux pommes'], answer: 1 },
        { q: 'Le prix total :', options: ['6,40 €', '16,40 €', '12 €'], answer: 0 },
        { q: 'Il paye…', options: ['en espèces', 'par chèque', 'par carte bancaire'], answer: 2 }
      ]
    },
    {
      type: 'reading', skill: 'CE', title: 'C4 · Compréhension écrite — Document 1 : Un message',
      text: `<div class="box"><b>De :</b> Sofia &nbsp; <b>À :</b> Malik<br><b>Objet :</b> Dîner samedi<br><br>
      Salut Malik !<br>Ça va ? Samedi soir, je fais un dîner chez moi avec Dawei et Ellen. Tu manges avec nous ? J'habite au 9, boulevard Gambetta, près de la gare. En entrée, on mange une salade de tomates ; en plat, du poulet avec du riz ; et en dessert, un gâteau au chocolat. Tu es végétarien, non ? Il y a aussi des pâtes aux légumes !<br>
      Est-ce que tu achètes du jus de pomme et de l'eau ? Merci !<br>À samedi, 20 heures !<br>Sofia</div>`,
      questions: [
        { q: 'Sofia invite Malik…', options: ['samedi midi', 'samedi soir', 'dimanche soir'], answer: 1 },
        { q: 'Où habite Sofia ?', options: ['9, boulevard Gambetta', '9, rue de la Gare', '19, boulevard Gambetta'], answer: 0 },
        { q: 'Qu\'est-ce qu\'on mange en entrée ?', options: ['du poulet', 'une salade de tomates', 'des pâtes'], answer: 1 },
        { q: 'Pourquoi il y a des pâtes aux légumes ?', options: ['Malik est végétarien.', 'Sofia déteste le poulet.', 'Ellen adore les pâtes.'], answer: 0 },
        { q: 'Malik achète…', options: ['du pain et du fromage', 'du jus de pomme et de l\'eau', 'un gâteau'], answer: 1 }
      ]
    },
    {
      type: 'reading', skill: 'CE', title: 'C5 · Compréhension écrite — Document 2 : Petites annonces',
      text: `<div class="box"><b>A.</b> Club de natation de l'université : lundi et jeudi, 18 h, piscine municipale, 2, rue Thouin. 20 € par mois. Inscription à l'accueil (paiement par chèque ou en espèces).</div>
      <div class="box"><b>B.</b> Étudiante japonaise, 23 ans, cherche un ou une partenaire pour parler français. J'aime la lecture, le cinéma et les promenades. Je n'aime pas le sport ! Tél. : 06 52 18 74 30.</div>
      <div class="box"><b>C.</b> Marché de la place de la Mairie : mercredi et samedi matin. Fruits, légumes, fromage, poisson. Pommes : 1,50 € le kilo.</div>`,
      questions: [
        { q: 'Le club de natation, c\'est quels jours ?', options: ['lundi et jeudi', 'mercredi et samedi', 'mardi et vendredi'], answer: 0 },
        { q: 'On paye le club comment ?', options: ['par carte bancaire', 'par chèque ou en espèces', 'en ligne'], answer: 1 },
        { q: 'L\'étudiante de l\'annonce B est…', options: ['chinoise, 22 ans', 'japonaise, 23 ans', 'coréenne, 33 ans'], answer: 1 },
        { q: 'Elle n\'aime pas…', options: ['la lecture', 'le cinéma', 'le sport'], answer: 2 },
        { q: 'Son numéro :', options: ['06 52 18 74 30', '06 62 18 74 13', '06 52 80 74 30'], answer: 0 },
        { q: 'Les pommes coûtent…', options: ['1,15 € le kilo', '1,50 € le kilo', '15 € le kilo'], answer: 1 }
      ]
    },
    {
      type: 'exercise', kind: 'fill', skill: 'PE', title: 'C6 · Production écrite — Fiche d\'inscription (club de natation)',
      instructions: 'Read Léa\'s situation, then fill in her form. Léa Martin, 24, French, nurse, lives at 12 avenue de la Liberté in Luxembourg, phone 06 21 34 56 78, born 3 March, speaks French and English, likes swimming and reading.',
      items: [
        { q: 'NOM : ___ · PRÉNOM : ___', answer: ['Martin', 'Léa'] },
        { q: 'Âge : ___ ans', answer: '24|vingt-quatre' },
        { q: 'Date de naissance : le ___ mars', answer: '3|trois' },
        { q: 'Nationalité : ___', answer: 'française' },
        { q: 'Profession : ___', answer: 'infirmière' },
        { q: 'Adresse : ___ , avenue de la Liberté, Luxembourg', answer: '12|douze' },
        { q: 'Langues parlées : français et ___', answer: 'anglais' },
        { q: 'Loisirs : la natation et ___ lecture', answer: 'la' }
      ]
    },
    {
      type: 'write', skill: 'PE', title: 'C7 · Production écrite — Votre fiche + message (40–60 mots)',
      minWords: 40,
      prompt: `<p>1) On paper, fill in a form <b>for yourself</b>: Nom, Prénom, Âge, Date de naissance, Nationalité, Profession, Adresse, Téléphone, Langues parlées, Loisirs.</p>
      <p>2) Then write a message to the club (40–60 words): introduce yourself, say what you like and don't like, what you eat in the morning, and ask one question with <i>est-ce que</i>.</p>`,
      checklist: ['Bonjour / formule finale (Cordialement, À bientôt)', 'Je m\'appelle… J\'ai … ans.', 'Je suis + nationalité + profession (no article)', 'J\'habite à … au …, rue …', 'J\'aime / J\'adore / Je n\'aime pas + le/la/l\'/les', 'Le matin, je mange du… et je bois du…', 'Est-ce que…?'],
      model: 'Bonjour ! Je m\'appelle Arya. J\'ai vingt-deux ans. Je suis indien et je suis étudiant à l\'université du Luxembourg. J\'habite à Esch-sur-Alzette, au 10, rue de la Gare. J\'adore la natation et la musique, mais je n\'aime pas le football. Le matin, je mange du pain et je bois du thé. Est-ce que le club est ouvert le samedi ? À bientôt !'
    },
    {
      type: 'speak', skill: 'PO', title: 'C8 · Production orale — Entretien individuel (5 minutes)',
      prep: 60,
      prompt: `<p>The teacher asks simple questions. Answer each one in a <b>full sentence</b>, using <i>vous</i>:</p>
      <ol>
        <li>Bonjour ! Comment allez-vous ?</li>
        <li>Comment vous vous appelez ? Comment ça s'écrit ?</li>
        <li>Vous avez quel âge ? Quelle est votre date de naissance ?</li>
        <li>Quelle est votre nationalité ? Vous parlez quelles langues ?</li>
        <li>Quelle est votre profession ? Vous êtes étudiant(e) ?</li>
        <li>Vous habitez où ? Quelle est votre adresse ? C'est loin de l'université ?</li>
        <li>Quel est votre numéro de téléphone ?</li>
        <li>Qu'est-ce que vous aimez ? Vous aimez le sport ? Qu'est-ce que vous détestez ?</li>
        <li>Qu'est-ce que vous mangez le matin ? Qu'est-ce que vous buvez ?</li>
        <li>Vous allez au supermarché ? Vous payez comment ?</li>
      </ol>`,
      checklist: ['Bonjour madame / Au revoir madame', 'J\'ai … ans (avoir!)', 'Je suis + profession (no un/une)', 'Spell your name letter by letter', 'Numbers in pairs for the phone', 'ne … pas around the verb', 'du / de la / de l\' / des after manger, boire', 'If lost: Vous pouvez répéter, s\'il vous plaît ?'],
      model: 'Bonjour madame ! Très bien, merci, et vous ? Je m\'appelle Arya, A-R-Y-A. J\'ai vingt-deux ans, je suis né le quinze mai. Je suis indien. Je parle anglais, hindi et un peu français. Je suis étudiant à l\'université. J\'habite à Esch-sur-Alzette, au dix, rue de la Gare ; ce n\'est pas loin. Mon numéro, c\'est le zéro six, vingt et un, trente-quatre, cinquante-six, soixante-dix-huit. J\'aime la musique et la natation, mais je déteste le basket. Le matin, je mange du pain et des fruits et je bois du thé. Oui, je vais au supermarché et je paye par carte bancaire.'
    },
    {
      type: 'drill', title: 'Pimsleur — Questions du professeur',
      items: [
        { en: 'How are you? (formal)', fr: 'Comment allez-vous ?' },
        { en: 'How do you spell that?', fr: 'Comment ça s\'écrit ?' },
        { en: 'What is your date of birth?', fr: 'Quelle est votre date de naissance ?' },
        { en: 'I was born on 15 May.', fr: 'Je suis né le quinze mai.', note: 'née (f.)' },
        { en: 'Which languages do you speak?', fr: 'Vous parlez quelles langues ?' },
        { en: 'I speak English and a little French.', fr: 'Je parle anglais et un peu français.' },
        { en: 'What is your phone number?', fr: 'Quel est votre numéro de téléphone ?' },
        { en: 'Is it far from the university?', fr: 'C\'est loin de l\'université ?' },
        { en: 'It\'s not far.', fr: 'Ce n\'est pas loin.' },
        { en: 'What do you drink in the morning?', fr: 'Qu\'est-ce que vous buvez le matin ?' },
        { en: 'I drink tea and orange juice.', fr: 'Je bois du thé et du jus d\'orange.' },
        { en: 'Can you repeat, please?', fr: 'Vous pouvez répéter, s\'il vous plaît ?' }
      ]
    }
  ]
});
