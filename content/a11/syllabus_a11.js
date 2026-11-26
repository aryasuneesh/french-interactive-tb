// Complete syllabus, concept graph (nested tooltips), 15-verb conjugator, and exam prep data
// for French A1.1 (Bonjour et bienvenue A1.1, Leçons 1–8).
(function (FTB) {
  'use strict';

  FTB.content.a11 = {
    examDate: '2026-12-01',
    title: 'French A1.1 — Bonjour et bienvenue (Leçons 1–8)',
    sprint: [
      { id: 'a11d1', dayLabel: 'Jour 1 · Jeudi 26', min: 45, chapters: 'Leçons 1 & 2', title: 'Bonjour & En cours de français', focus: 'Salutations, tu/vous, consignes, objets, un/une/des, intonation' },
      { id: 'a11d2', dayLabel: 'Jour 2 · Vendredi 27', min: 45, chapters: 'Leçons 3 & 4', title: 'Identité, Dates, Nationalités & Professions', focus: 's\'appeler, avoir (+ âge), être, jours/mois/0–31, accords m./f.' },
      { id: 'a11d3', dayLabel: 'Jour 3 · Samedi 28', min: 50, chapters: 'Leçons 5 & 6', title: 'Goûts, Loisirs & En ville', focus: '-er verbs, ne…pas, le/la/l\'/les, aller, à/au/à la/à l\', itinéraires' },
      { id: 'a11d4', dayLabel: 'Jour 4 · Dimanche 29', min: 75, chapters: 'Leçons 7 & 8', title: 'Bon appétit & Ça coûte combien ?', focus: 'manger, boire, partitifs, Est-ce que, Je voudrais, combien/comment, prix 0–100' },
      { id: 'a11d5', dayLabel: 'Jour 5 · Lundi 30 (matin)', min: 60, chapters: 'Leçons 1–8', title: 'Examen Blanc (4 Épreuves)', focus: 'Full CO, CE, PE (fiche d\'inscription + message) & PO (entretien professeur)' },
      { id: 'a11d6', dayLabel: 'Tous les jours · 15 min', min: 40, chapters: 'Leçons 1–8', title: 'Tout le vocabulaire du livre', focus: 'Every word of the Vocabulaire + Guide de communication boxes, pp. 14–99 (→ FSRS)' },
      { id: 'a11d7', dayLabel: 'Jour 6 · Lundi 30 (soir)', min: 70, chapters: 'Leçons 1–8', title: 'Exercices types + Examen blanc n°2', focus: 'Every book exercise format, alphabet/épeler, téléphone, dates & prix, 2nd full mock exam' }
    ],
    concepts: {
      'tu-vous': {
        title: 'Tu vs Vous (Register)',
        body: 'Use <b>tu</b> with friends, family, peers (<i>Salut, ça va ? Et toi ?</i>). Use <b>vous</b> with your teacher, strangers, or in formal exams (<i>Bonjour madame, comment allez-vous ? Et vous ?</i>).',
        links: ['intonation']
      },
      'intonation': {
        title: 'Intonation Questions (↗)',
        body: 'In French, any statement becomes a yes/no question by raising your pitch at the end: <i>Vous comprenez ?</i> (↗) vs <i>Je comprends.</i> (↘).',
        links: ['est-ce-que']
      },
      'articles-indefinis': {
        title: 'Indefinite Articles (un, une, des)',
        body: 'Used for non-specific things or people: <b>un</b> (masc. sg.: <i>un stylo</i>), <b>une</b> (fem. sg.: <i>une trousse</i>), <b>des</b> (plural: <i>des stylos</i>). Liaison before vowel: <i>un_étudiant</i> [n].',
        links: ['articles-definis']
      },
      'articles-definis': {
        title: 'Definite Articles (le, la, l\', les)',
        body: 'Used for specific things AND always after <i>aimer / adorer / détester</i>: <b>le</b> (m.), <b>la</b> (f.), <b>l\'</b> (vowel/h), <b>les</b> (pl.). Note: <i>le jeu → les jeux</i>.',
        links: ['articles-partitifs']
      },
      'articles-partitifs': {
        title: 'Partitive Articles (du, de la, de l\', des)',
        body: 'Used for an unspecified quantity of food/drink (<i>some</i>): <b>du</b> (m.: <i>du pain</i>), <b>de la</b> (f.: <i>de la viande</i>), <b>de l\'</b> (vowel/h: <i>de l\'eau</i>), <b>des</b> (pl.: <i>des pâtes</i>). Contrast with <i>J\'aime <u>le</u> pain</i>.',
        links: ['articles-definis']
      },
      'liaison': {
        title: 'Liaison vs Enchaînement',
        body: '<b>Liaison:</b> a normally silent final consonant is pronounced before a vowel/h (<i>un_an</i> [n], <i>ils_ont</i> [z], <i>vingt_ans</i> [t]). <b>Enchaînement:</b> an always-pronounced consonant links into the next vowel (<i>cinq ans</i>, <i>douze ans</i>).',
        links: []
      },
      'accord-feminin': {
        title: 'Masculine / Feminine / Plural',
        body: 'Professions & nationalities after <i>être</i> take <b>no article</b> (<i>Je suis ingénieur</i>). Feminine patterns: +<b>e</b> (<i>français → française</i>), <b>-ien → -ienne</b>, <b>-eur → -euse</b>, <b>-teur → -trice</b>, <b>-ier → -ière</b>, <b>-e → -e</b> (no change).',
        links: []
      },
      'negation': {
        title: 'Negation (ne … pas)',
        body: 'Wrap the conjugated verb with <b>ne … pas</b> (or <b>n\' … pas</b> before a vowel/h): <i>Je <b>ne</b> parle <b>pas</b> français. Je <b>n\'</b>aime <b>pas</b> le sport.</i>',
        links: []
      },
      'prepositions-lieu': {
        title: 'Place Prepositions (à, au, à la, à l\')',
        body: '<b>à</b> + city (<i>à Paris</i>); <b>au</b> + masc. place or street number (<i>au cinéma, au 7, avenue…</i>); <b>à la</b> + fem. place (<i>à la gare</i>); <b>à l\'</b> + vowel/h (<i>à l\'hôtel, à l\'université</i>).',
        links: ['articles-definis']
      },
      'est-ce-que': {
        title: 'Est-ce que… ? (Yes/No Questions)',
        body: 'Place <b>Est-ce que</b> (or <b>Est-ce qu\'</b> before a vowel/h) at the start of a statement: <i>Est-ce que tu bois du thé ? Est-ce qu\'il mange du poisson ?</i>',
        links: ['intonation']
      },
      'conditionnel-politesse': {
        title: 'Polite Conditional (Je voudrais)',
        body: 'In shops/restaurants, use <b>Je voudrais + noun + s\'il vous plaît</b> instead of the blunter <i>Vous avez… ?</i>',
        links: []
      }
    },
    chapters: [
      {
        n: 1, title: 'Leçon 1 : Bonjour !', pages: 'pp. 14–19', dayId: 'a11d1',
        grammar: ['Tu vs Vous (formal/informal)', 'Comment allez-vous ? vs Ça va ?', 'Et vous ? vs Et toi ?'],
        vocab: ['bonjour, bonsoir, salut, au revoir', 'monsieur, madame, merci, bien, oui, non', 'le matin, le soir'],
        phonetics: ['[y] (tu, salut) vs [u] (vous, bonjour)'],
        phrases: ['Bonjour madame, comment allez-vous ?', 'Très bien, merci. Et vous ?', 'Salut, ça va ? — Oui, et toi ?'],
        conceptIds: ['tu-vous']
      },
      {
        n: 2, title: 'Leçon 2 : En cours de français', pages: 'pp. 22–29', dayId: 'a11d1',
        grammar: ['Indefinite articles: un, une, des + plural -s', 'Rising-intonation questions (?) vs statements (.)'],
        vocab: ['Consignes: regardez, écoutez, lisez, écrivez, parlez, répétez, cochez, soulignez, entourez, complétez, associez', 'Objets: un cahier, un livre, un stylo, une trousse, un ordinateur, une table, une chaise, un tableau', 'Personnes: un/e professeur(e), un/e étudiant(e)'],
        phonetics: ['[ɛ̃] (un) vs [yn] (une) + liaison un_étudiant'],
        phrases: ['Excusez-moi, je ne comprends pas.', 'Vous pouvez répéter, s\'il vous plaît ?', 'Comment ça s\'écrit ?', 'Comment on dit « student » en français ?'],
        conceptIds: ['articles-indefinis', 'intonation', 'liaison']
      },
      {
        n: 3, title: 'Leçon 3 : Je m\'appelle Lina', pages: 'pp. 34–41', dayId: 'a11d2',
        grammar: ['Verbe s\'appeler (je m\'appelle… nous nous appelons)', 'Verbe avoir (pour l\'âge: J\'ai 25 ans, et la possession)'],
        vocab: ['Jours: lundi → dimanche', 'Mois: janvier → décembre', 'Nombres 0–31 & dates (vendredi 4 janvier)'],
        phonetics: ['Liaison ([z], [n], [t]) vs enchaînement consonantique'],
        phrases: ['Comment vous vous appelez ? — Je m\'appelle…', 'Vous avez quel âge ? — J\'ai vingt-quatre ans.', 'Quelle est votre date de naissance ?'],
        conceptIds: ['liaison']
      },
      {
        n: 4, title: 'Leçon 4 : Je suis marocain', pages: 'pp. 44–51', dayId: 'a11d2',
        grammar: ['Verbe être (je suis, tu es, il/elle est, nous sommes, vous êtes, ils/elles sont)', 'C\'est + nom vs Il/Elle est + nationalité/profession (sans article)', 'Masculin, féminin et pluriel des noms et adjectifs'],
        vocab: ['Nationalités: français/e, indien/ne, chinois/e, américain/e, marocain/e, tunisien/ne, sénégalais/e, japonais/e, canadien/ne, coréen/ne, mongol/e, belge, suisse', 'Professions: serveur/se, vendeur/se, directeur/trice, ingénieur/e, cuisinier/ère, infirmier/ère, informaticien/ne, musicien/ne, employé/e, journaliste, professeur/e'],
        phonetics: ['[s] vs [z] (s entre deux voyelles = [z]: sénégalaise, cuisinier)'],
        phrases: ['C\'est qui ? — C\'est Nicolas. Il est serveur.', 'Je suis indien et je suis étudiant.', 'Quelle est votre profession ?'],
        conceptIds: ['accord-feminin']
      },
      {
        n: 5, title: 'Leçon 5 : J\'aime le sport', pages: 'pp. 56–63', dayId: 'a11d3',
        grammar: ['Présent des verbes du 1er groupe (-er): aimer, adorer, détester', 'La négation: sujet + ne/n\' + verbe + pas', 'L\'article défini: le, la, l\', les (goûts généraux)'],
        vocab: ['Loisirs: le cinéma, le chant, le dessin, les jeux vidéo, la lecture, la musique, la peinture, les promenades, la télé', 'Sports: le badminton, le basket, la course à pied, la danse, l\'équitation, le football, la natation, la randonnée'],
        phonetics: ['[a] (la) vs [ə] (le) vs [e] (les)'],
        phrases: ['J\'adore la natation et la musique.', 'Je n\'aime pas les jeux vidéo.', 'Moi aussi !'],
        conceptIds: ['articles-definis', 'negation']
      },
      {
        n: 6, title: 'Leçon 6 : Vous allez où ?', pages: 'pp. 66–73', dayId: 'a11d3',
        grammar: ['Verbes en -er (tourner, traverser, habiter) + verbe irrégulier aller', 'Prépositions de lieu: à + ville, au + m./numéro, à la + f., à l\' + voyelle/h', 'Interrogatif où'],
        vocab: ['Lieux: arrêt de bus, bibliothèque, commissariat, gare, hôtel, mairie, parc, piscine, poste, préfecture, station de métro, supermarché, université', 'Adresses & directions: rue, avenue, boulevard, place · aller tout droit, tourner à gauche/droite, traverser'],
        phonetics: ['Le « e » non prononcé (la rue, l\'avenue, le boulevard)'],
        phrases: ['Vous allez où ? — Je vais à la bibliothèque.', 'J\'habite à Luxembourg, au 14, avenue…', 'Allez tout droit, puis tournez à gauche. Ce n\'est pas loin.'],
        conceptIds: ['prepositions-lieu']
      },
      {
        n: 7, title: 'Leçon 7 : Bon appétit !', pages: 'pp. 78–87', dayId: 'a11d4',
        grammar: ['Verbes manger (nous mangeons) et boire (bois, buvons, boivent)', 'L\'interrogation avec Est-ce que… ? / Est-ce qu\'… ?', 'Les articles partitifs: du, de la, de l\', des'],
        vocab: ['Aliments: pain, riz, pâtes, pommes de terre, œuf(s), poulet, bœuf, mouton, viande, poisson, fromage', 'Fruits & légumes: pomme, banane, orange, fraise, citron, raisin, tomate, carotte, courgette, poivron, aubergine, salade', 'Boissons & repas: eau, jus d\'orange, café, thé, lait · petit déjeuner, déjeuner, dîner · entrée, plat, dessert · J\'ai faim / J\'ai soif'],
        phonetics: ['Voyelles nasales [ɛ̃] (pain), [ɑ̃] (viande), [ɔ̃] (poisson)'],
        phrases: ['Est-ce que vous mangez du poisson ?', 'Je bois de l\'eau et du jus d\'orange.', 'J\'ai faim ! / J\'ai soif !'],
        conceptIds: ['articles-partitifs', 'est-ce-que']
      },
      {
        n: 8, title: 'Leçon 8 : Ça coûte combien ?', pages: 'pp. 88–97', dayId: 'a11d4',
        grammar: ['Conditionnel de politesse: Je voudrais + nom + s\'il vous/te plaît', 'Interrogatifs combien (prix) et comment (moyen de paiement)', 'Verbes acheter (j\'achète), coûter, payer'],
        vocab: ['Commerces: boulangerie, boucherie, poissonnerie, fromagerie, épicerie, marché, magasin, centre commercial', 'Achats & paiement: baguette, croissant, euro, centime, en espèces, par carte bancaire, par chèque, cher / pas cher', 'Nombres 32–69 (et révision 0–100)'],
        phonetics: ['/R/ (raisin, croissant, euro) vs [l] (kilo, salade, s\'il vous plaît)'],
        phrases: ['Je voudrais une baguette, s\'il vous plaît.', 'Ça coûte combien ? — Ça fait quinze euros quarante.', 'Vous payez comment ? — Par carte bancaire / en espèces.'],
        conceptIds: ['conditionnel-politesse']
      }
    ],
    verbs: [
      { id: 'etre', name: 'être (to be)', tag: 'L4 · Irrégulier', forms: ['suis', 'es', 'est', 'sommes', 'êtes', 'sont'], note: 'Used for nationality & profession (no article): Je suis étudiant.' },
      { id: 'avoir', name: 'avoir (to have)', tag: 'L3 · Irrégulier', forms: ['ai', 'as', 'a', 'avons', 'avez', 'ont'], note: 'Used for age (J\'ai 22 ans), hunger/thirst (J\'ai faim/soif), and objects.' },
      { id: 'sappeler', name: 's\'appeler (to be called)', tag: 'L3 · Pronominal', forms: ['m\'appelle', 't\'appelles', 's\'appelle', 'nous appelons', 'vous appelez', 's\'appellent'], note: 'Double l (ll) when the ending is silent; single l with nous/vous.' },
      { id: 'aller', name: 'aller (to go)', tag: 'L6 · Irrégulier', forms: ['vais', 'vas', 'va', 'allons', 'allez', 'vont'], note: 'Used with à/au/à la/à l\' + place: Je vais à la gare.' },
      { id: 'aimer', name: 'aimer (to like)', tag: 'L5 · 1er groupe (-er)', forms: ['aime', 'aimes', 'aime', 'aimons', 'aimez', 'aiment'], note: 'Followed by definite article le/la/l\'/les: J\'aime le sport.' },
      { id: 'adorer', name: 'adorer (to love)', tag: 'L5 · 1er groupe (-er)', forms: ['adore', 'adores', 'adore', 'adorons', 'adorez', 'adorent'], note: 'Same silent endings (-e, -es, -e, -ent) as aimer.' },
      { id: 'detester', name: 'détester (to hate)', tag: 'L5 · 1er groupe (-er)', forms: ['déteste', 'détestes', 'déteste', 'détestons', 'détestez', 'détestent'], note: 'Negation: Je ne déteste pas…' },
      { id: 'habiter', name: 'habiter (to live)', tag: 'L6 · 1er groupe (-er)', forms: ['habite', 'habites', 'habite', 'habitons', 'habitez', 'habitent'], note: 'Silent h → j\'habite à Luxembourg.' },
      { id: 'tourner', name: 'tourner (to turn)', tag: 'L6 · 1er groupe (-er)', forms: ['tourne', 'tournes', 'tourne', 'tournons', 'tournez', 'tournent'], note: 'Directions: Vous tournez à gauche / à droite.' },
      { id: 'traverser', name: 'traverser (to cross)', tag: 'L6 · 1er groupe (-er)', forms: ['traverse', 'traverses', 'traverse', 'traversons', 'traversez', 'traversent'], note: 'Directions: Tu traverses la place.' },
      { id: 'manger', name: 'manger (to eat)', tag: 'L7 · -ger (nous -eons)', forms: ['mange', 'manges', 'mange', 'mangeons', 'mangez', 'mangent'], note: 'Keep e before o in nous mangeons to keep the soft [ʒ] sound!' },
      { id: 'boire', name: 'boire (to drink)', tag: 'L7 · Irrégulier (3 bases)', forms: ['bois', 'bois', 'boit', 'buvons', 'buvez', 'boivent'], note: '3 stems: boi- (sg), buv- (nous/vous), boiv- (ils/elles).' },
      { id: 'acheter', name: 'acheter (to buy)', tag: 'L8 · Accent grave (è)', forms: ['achète', 'achètes', 'achète', 'achetons', 'achetez', 'achètent'], note: 'e → è when the ending is silent (j\'achète, ils achètent).' },
      { id: 'couter', name: 'coûter (to cost)', tag: 'L8 · 1er groupe (-er)', forms: ['coûte', 'coûtes', 'coûte', 'coûtons', 'coûtez', 'coûtent'], note: 'Most common: Ça coûte combien ? Elles coûtent 3 €.' },
      { id: 'payer', name: 'payer (to pay)', tag: 'L8 · 1er groupe (-er)', forms: ['paye', 'payes', 'paye', 'payons', 'payez', 'payent'], note: 'Je paye en espèces / par carte bancaire.' }
    ],
    oralQuestions: [
      { q: 'Bonjour ! Comment allez-vous ?', hint: 'Formal greeting + ask back', model: 'Bonjour madame ! Très bien, merci. Et vous ?' },
      { q: 'Comment vous vous appelez ? Comment ça s\'écrit ?', hint: 's\'appeler + spell your first name', model: 'Je m\'appelle Arya. Ça s\'écrit A-R-Y-A.' },
      { q: 'Vous avez quel âge ?', hint: 'Use avoir (never être!)', model: 'J\'ai vingt-deux ans.' },
      { q: 'Quelle est votre date de naissance ?', hint: 'le + day + month (le premier for the 1st)', model: 'Je suis né le quinze mai.' },
      { q: 'Quelle est votre nationalité ?', hint: 'être + nationality (no article)', model: 'Je suis indien.' },
      { q: 'Vous parlez quelles langues ?', hint: 'parler + language (= masculine nationality word)', model: 'Je parle anglais, hindi et un peu français.' },
      { q: 'Quelle est votre profession ?', hint: 'être + profession (no article)', model: 'Je suis étudiant.' },
      { q: 'Vous habitez où ?', hint: 'habiter à + city (+ au + number, street)', model: 'J\'habite à Esch-sur-Alzette, au dix, rue de la Gare.' },
      { q: 'Quel est votre numéro de téléphone ?', hint: 'Read the digits in pairs', model: 'C\'est le zéro six, vingt et un, trente-quatre, cinquante-six, soixante-dix-huit.' },
      { q: 'Où est la gare, s\'il vous plaît ? C\'est loin ?', hint: 'aller tout droit / tourner à gauche / traverser', model: 'Vous allez tout droit, vous traversez la place et vous tournez à droite. Ce n\'est pas loin.' },
      { q: 'Qu\'est-ce que vous aimez faire ? Et qu\'est-ce que vous n\'aimez pas ?', hint: 'aimer / adorer / ne pas aimer + le/la/l\'/les', model: 'J\'adore la musique et la natation, mais je n\'aime pas les jeux vidéo.' },
      { q: 'Qu\'est-ce que vous mangez et buvez le matin ?', hint: 'manger / boire + partitives (du, de la, de l\', des)', model: 'Le matin, je mange du pain et des fruits, et je bois du thé.' },
      { q: 'Vous avez faim ? Vous avez soif ?', hint: 'avoir faim / avoir soif (never être!)', model: 'Oui, j\'ai faim ! Mais je n\'ai pas soif.' },
      { q: 'Vous allez au supermarché ? Qu\'est-ce que vous achetez et comment vous payez ?', hint: 'aller au + acheter + payer en espèces / par carte', model: 'Oui, je vais au supermarché. J\'achète du fromage, du pain et des pommes. Je paye par carte bancaire.' }
    ]
  };
})(window.FTB);
