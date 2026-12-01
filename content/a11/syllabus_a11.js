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
      { id: 'a11d7', dayLabel: 'Jour 6 · Lundi 30 (soir)', min: 70, chapters: 'Leçons 1–8', title: 'Exercices types + Examen blanc n°2', focus: 'Every book exercise format, alphabet/épeler, téléphone, dates & prix, 2nd full mock exam' },
      { id: 'a11d8', dayLabel: 'Grammaire · 50 min', min: 50, chapters: 'Leçons 2, 5, 6, 7', title: 'Tous les articles : un, le, du… pas de', focus: 'Indéfini vs défini vs partitif, which verbs take which, au/du contractions, ne…pas de' },
      { id: 'a11d9', dayLabel: 'Grammaire · 50 min', min: 50, chapters: 'Leçons 3–8', title: 'Toutes les conjugaisons : je, tu, il, nous, vous, ils', focus: 'être, avoir, aller, faire, boire, prendre, -er verbs, acheter/préférer/payer/s’appeler, ne…pas' },
      { id: 'a11d10', dayLabel: 'Fiches du prof · 45 min', min: 45, chapters: 'Fiches complémentaires', title: 'Ville, actions, métiers, aliments : ce qui manquait', focus: 'En ville + prépositions, lire/écrire/dormir/partir/ouvrir/conduire, 17 métiers, avoir peur/sommeil/froid, aimer + infinitif' }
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
        links: ['articles-definis', 'pas-de']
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
      'pas-de': {
        title: 'Negation: pas de / pas d’',
        body: "After <b>ne … pas</b>, <b>un/une/des/du/de la/de l'</b> become <b>de / d'</b>: <i>Je ne bois pas <b>de</b> café. Je n'ai pas <b>d'</b>ordinateur.</i> Exceptions: <b>le/la/l'/les</b> stay (<i>Je n'aime pas <b>le</b> café</i>) and after <b>être</b> (<i>Ce n'est pas <b>un</b> stylo</i>).",
        links: ['articles-partitifs', 'articles-definis', 'negation']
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
    // CD track → page/activity, read off the book pages. Files: assets/audio-local/ (git-ignored).
    audio: {
      L1: [['book/020.mp3', '20 · p.14 act.1 — 5 dialogues: saluer / prendre congé, formel / informel (CO)'], ['book/021.mp3', '21 · Phonétique [y] / [u] — écoutez'], ['book/022.mp3', '22 · Phonétique [y] / [u]'], ['book/023.mp3', '23 · Phonétique [y] / [u]'], ['book/024.mp3', '24 · Phonétique [y] / [u]'], ['book/025.mp3', '25 · Phonétique [y] / [u] — répétez'], ['book/026.mp3', '26 · p.16 Vocabulaire — salutations'], ['book/027.mp3', '27 · p.17 Guide de communication'], ['book/028.mp3', '28 · p.18 Grammaire — tu ou vous ?']],
      L2: [['book/029.mp3', '29 · p.22 act.1 — En cours de français (CO)'], ['book/030.mp3', '30 · p.23 Phonétique un / une'], ['book/031.mp3', '31 · Phonétique un / une'], ['book/032.mp3', '32 · Phonétique un / une'], ['book/033.mp3', '33 · Phonétique un / une'], ['book/034.mp3', '34 · Phonétique un / une'], ['book/035.mp3', '35 · p.24 Vocabulaire — consignes, objets, personnes'], ['book/036.mp3', '36 · p.25 exercice'], ['book/037.mp3', '37 · p.25 exercice'], ['book/038.mp3', '38 · p.25 Guide de communication'], ['book/039.mp3', '39 · p.26 Grammaire — l\'article indéfini'], ['book/040.mp3', '40 · p.27–29 exercice'], ['book/041.mp3', '41 · p.27–29 exercice'], ['book/042.mp3', '42 · p.27–29 exercice'], ['book/043.mp3', '43 · p.27–29 exercice']],
      L3: [['book/045.mp3', '45 · p.34 act.1 — Je m\'appelle Lina (CO)'], ['book/046.mp3', '46 · Phonétique — liaison'], ['book/047.mp3', '47 · Phonétique — liaison'], ['book/048.mp3', '48 · Phonétique — liaison / enchaînement'], ['book/049.mp3', '49 · Phonétique — liaison'], ['book/050.mp3', '50 · p.36 Vocabulaire — jours, mois, nombres 0–31'], ['book/051.mp3', '51 · p.37 ex.3 — cochez les dates entendues (CO)'], ['book/052.mp3', '52 · p.37 ex.4 — le loto, nombres 0–31'], ['book/053.mp3', '53 · p.37 Guide de communication — nom, âge'], ['book/054.mp3', '54 · p.38 Grammaire — s\'appeler'], ['book/055.mp3', '55 · p.40 Grammaire — avoir'], ['book/056.mp3', '56 · p.41 ex.10 — avoir ou s\'appeler ? (CO)']],
      L4: [],
      L5: [['book/071.mp3', '71 · p.56 act.1 — Sophie et Khalil : quels sports ? (CO)'], ['book/072.mp3', '72 · p.57 Phonétique [a] [ə] [e]'], ['book/073.mp3', '73 · p.57 ex.1 — la / le / les ministre(s)'], ['book/074.mp3', '74 · p.57 ex.2 — quel son ?'], ['book/075.mp3', '75 · p.57 ex.3 — répétez'], ['book/076.mp3', '76 · p.57 ex.4 — J\'aime le sport…'], ['book/077.mp3', '77 · p.58 Vocabulaire — loisirs, sports, goûts'], ['book/078.mp3', '78 · p.59 Guide de communication'], ['book/079.mp3', '79 · p.60 Grammaire — verbes du 1er groupe'], ['book/080.mp3', '80 · p.61 Grammaire — la négation'], ['book/081.mp3', '81 · p.62 Grammaire — l\'article défini']],
      L6: [['book/082.mp3', '82 · p.66 act.1 — habite à Brest ? itinéraire (CO)'], ['book/083.mp3', '83 · p.67 Phonétique — « e » non prononcé'], ['book/084.mp3', '84 · p.67 ex.1 — combien de syllabes ?'], ['book/085.mp3', '85 · p.67 ex.2 — de ou d(e) ?'], ['book/086.mp3', '86 · p.67 ex.3 — répétez'], ['book/087.mp3', '87 · p.67 ex.4 — Tu tournes à gauche…'], ['book/088.mp3', '88 · p.67 ex.5 — barrez les « e »'], ['book/089.mp3', '89 · p.68 Vocabulaire — lieux, adresse, chemin'], ['book/090.mp3', '90 · p.69 Guide de communication — adresse, itinéraire'], ['book/091.mp3', '91 · p.70 Grammaire — 1er groupe + aller'], ['book/092.mp3', '92 · p.72 Grammaire — prépositions de lieu']],
      L7: [['book/094.mp3', '94 · p.78 act.1 — 3 dialogues au restaurant (CO)'], ['book/095.mp3', '95 · p.79 Phonétique — voyelles nasales'], ['book/096.mp3', '96 · p.79 ex.1 — voyelle nasale ?'], ['book/097.mp3', '97 · p.79 ex.2 — quel son ?'], ['book/098.mp3', '98 · p.79 ex.3 — Nous mangeons du poisson…'], ['book/099.mp3', '99 · p.79 ex.4 — répétez'], ['book/100.mp3', '100 · p.79 ex.5 — dictée'], ['book/101.mp3', '101 · p.80 Vocabulaire — aliments, boissons, repas'], ['book/102.mp3', '102 · p.81 ex.2 — images et dialogues (CO)'], ['book/103.mp3', '103 · p.81 Guide de communication'], ['book/104.mp3', '104 · p.82 Grammaire — manger et boire'], ['book/105.mp3', '105 · p.83 Grammaire — est-ce que'], ['book/106.mp3', '106 · fin de leçon 7']],
      L8: [['book/107.mp3', '107 · p.88 act.1 — 3 dialogues : prix et paiement (CO)'], ['book/108.mp3', '108 · p.89 Phonétique /R/ et [l]'], ['book/109.mp3', '109 · p.89 ex.1 — /R/ ou [l] ?'], ['book/110.mp3', '110 · p.89 ex.2 — quel mot ?'], ['book/111.mp3', '111 · p.89 ex.3 — répétez'], ['book/112.mp3', '112 · p.89 ex.4 — Je voudrais…'], ['book/113.mp3', '113 · p.89 ex.5 — dictée'], ['book/114.mp3', '114 · p.90 Vocabulaire — achats, commerces, 32–69'], ['book/115.mp3', '115 · p.91 ex.2 — cochez le prix (CO)'], ['book/116.mp3', '116 · p.91 Guide de communication'], ['book/117.mp3', '117 · p.92 Grammaire — conditionnel de politesse'], ['book/118.mp3', '118 · p.94 Grammaire — combien et comment']],
      extra: [['gram/012.mp3', 'Gram. Ess. ch.3 — un Français / une Française (12)'], ['gram/013.mp3', 'Gram. Ess. ch.3 (13)'], ['gram/014.mp3', 'Gram. Ess. ch.3 (14)'], ['gram/015.mp3', 'Gram. Ess. ch.3 (15)'], ['gram/016.mp3', 'Gram. Ess. ch.3 (16)'], ['gram/017.mp3', 'Gram. Ess. ch.3 (17)'], ['gram/026.mp3', 'Gram. Ess. ch.6 — le, la, l\', les (26)'], ['gram/027.mp3', 'Gram. Ess. ch.6 (27)'], ['gram/028.mp3', 'Gram. Ess. ch.6 (28)'], ['gram/029.mp3', 'Gram. Ess. ch.6 (29)'], ['gram/034.mp3', 'Gram. Ess. ch.8 — le partitif (34)'], ['gram/035.mp3', 'Gram. Ess. ch.8 (35)'], ['gram/036.mp3', 'Gram. Ess. ch.8 (36)'], ['gram/037.mp3', 'Gram. Ess. ch.8 (37)'], ['gram/075.mp3', 'Gram. Ess. ch.18 — la négation (75)'], ['gram/076.mp3', 'Gram. Ess. ch.18 (76)'], ['gram/077.mp3', 'Gram. Ess. ch.18 (77)'], ['gram/083.mp3', 'Gram. Ess. ch.20 — est-ce que (83)'], ['gram/084.mp3', 'Gram. Ess. ch.20 (84)'], ['gram/085.mp3', 'Gram. Ess. ch.20 (85)'], ['gram/093.mp3', 'Gram. Ess. ch.23 — avoir et être (93)'], ['gram/094.mp3', 'Gram. Ess. ch.23 (94)'], ['gram/095.mp3', 'Gram. Ess. ch.23 (95)'], ['voc/055.mp3', 'Voc. Ess. ch.10 — jours et moments de la journée (55)'], ['voc/056.mp3', 'Voc. Ess. ch.10 (56)'], ['voc/057.mp3', 'Voc. Ess. ch.10 (57)'], ['voc/058.mp3', 'Voc. Ess. ch.10 (58)'], ['voc/059.mp3', 'Voc. Ess. ch.10 (59)'], ['voc/060.mp3', 'Voc. Ess. ch.10 (60)'], ['voc/139.mp3', 'Voc. Ess. ch.24 — les repas (139)'], ['voc/140.mp3', 'Voc. Ess. ch.24 (140)'], ['voc/141.mp3', 'Voc. Ess. ch.24 (141)'], ['voc/142.mp3', 'Voc. Ess. ch.24 (142)'], ['voc/143.mp3', 'Voc. Ess. ch.24 (143)'], ['chanson-je-parle-francais.mp3', 'Chanson — Je parle français']]
    },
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
