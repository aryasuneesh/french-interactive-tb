// The fixed 15-week syllabus: mid-A1.1 (2 Nov 2026) -> end of A2 / DELF A2-ready (14 Feb 2027).
// Research basis and textbook mapping: docs/SYLLABUS.md
// Day types: 'lesson' (30–60 min), 'long' (weekend, 60–90 min incl. DELF task), 'review' (weekly consolidation + mini-test), 'mock' (exam simulation)
FTB.content.syllabus = {
  title: 'Français Actif — A1.1 → A2.2',
  phases: [
    { level: 'A1.1', weeks: [1, 2], label: 'Finish & consolidate A1.1', goal: 'Close every gap in A1.1 so A1.2 rests on solid ground.' },
    { level: 'A1.2', weeks: [3, 4, 5, 6], label: 'A1.2 + DELF A1 checkpoint', goal: 'Talk about the past, travel, shop, health. Pass a DELF A1 mock in week 6.' },
    { level: 'A2.1', weeks: [7, 8, 9, 10], label: 'A2.1', goal: 'Imparfait vs passé composé, object pronouns, futur. A2.1 checkpoint = safe to enrol in A2.2.' },
    { level: 'A2.2', weeks: [11, 12, 13, 14, 15], label: 'A2.2 + DELF A2', goal: 'Relatives, conditionnel, subjonctif (intro), opinions. Two full DELF A2 mocks.' }
  ],
  weeks: [
    {
      n: 1, level: 'A1.1', theme: 'Moi, toi, les autres', en: 'Me, you, other people (consolidation)',
      canDo: ['Introduce yourself and others in detail', 'Ask and answer personal questions in 3 registers', 'Describe family and people', 'Say what you like and dislike', 'Fill in a form (DELF A1 PE1)'],
      grammar: ['être, avoir, s\'appeler (present)', 'Regular -er verbs + ne…pas', 'Questions: intonation / est-ce que / inversion; où, quand, comment, combien, pourquoi, qu\'est-ce que', 'Possessive adjectives', 'Adjective agreement (gender/number)', 'Definite / indefinite articles; c\'est vs il/elle est', 'à / de + article (au, du…); prepositions + countries; aller, venir'],
      vocab: ['Nationalities & countries', 'Numbers 0–100', 'Leisure activities', 'Family', 'Physical & character description', 'Jobs & studies', 'Places in town'],
      phonetics: ['Silent final consonants', 'Liaison with nous/vous/ils/elles', 'Rising intonation for questions', '[y] vs [u] (tu / tout)'],
      culture: ['Tu or vous?', 'La bise and greetings'],
      delf: ['A1 CE: read a short message', 'A1 PE1: fill in a form', 'A1 PO1: entretien dirigé (answer questions about yourself)'],
      days: [
        { title: 'Identité : on reprend tout', focus: 'être / avoir / s\'appeler, nationalities, numbers 0–69', type: 'lesson' },
        { title: 'J\'aime, je n\'aime pas', focus: '-er verbs, aimer + definite article, negation', type: 'lesson' },
        { title: 'Poser des questions', focus: '3 question registers, question words, numbers 70–100', type: 'lesson' },
        { title: 'La famille', focus: 'Possessives, adjective agreement, describing people', type: 'lesson' },
        { title: 'Études et métiers', focus: 'Jobs m/f, c\'est vs il est, articles, pas de', type: 'lesson' },
        { title: 'Villes et pays', focus: 'à/de + articles, countries, aller / venir — DELF A1 reading + form', type: 'long' },
        { title: 'Bilan semaine 1', focus: 'Mixed review + 4-skill mini-test', type: 'review' }
      ]
    },
    {
      n: 2, level: 'A1.1', theme: 'Mon quotidien', en: 'My daily life',
      canDo: ['Tell the time and describe your daily routine', 'Talk about dates, weather and seasons', 'Buy food and order in a café', 'Make plans; invite, accept and refuse', 'Describe your home and give directions'],
      grammar: ['Pronominal verbs (se lever…)', 'faire, prendre, vouloir, pouvoir', 'Partitive articles du / de la / des; de after negation and quantities', 'Demonstratives ce / cet / cette / ces', 'Futur proche (aller + inf.) and passé récent (venir de)', 'il y a; prepositions of place', 'Imperative (tu / nous / vous)'],
      vocab: ['Time & routine', 'Days, months, dates, seasons, weather', 'Food & drinks, quantities', 'Café & shop phrases, prices', 'Rooms & furniture', 'Directions'],
      phonetics: ['Nasal vowels [ɑ̃] [ɔ̃] [ɛ̃]', '[ø] vs [œ] (deux / heure)', 'Enchaînement'],
      culture: ['French meal times', 'Shopping at the marché'],
      delf: ['A1 CO: short announcements and messages', 'A1 PO3: dialogue simulé (buying something)', 'A1 PE2: short message (40–50 words)'],
      days: [
        { title: 'Une journée typique', focus: 'Telling time, pronominal verbs', type: 'lesson' },
        { title: 'Le calendrier et la météo', focus: 'Dates, seasons, il fait…, faire & prendre', type: 'lesson' },
        { title: 'Faire les courses', focus: 'Partitives, quantities, vouloir / pouvoir', type: 'lesson' },
        { title: 'Au café', focus: 'Ordering, prices, big numbers, ce/cet/cette/ces', type: 'lesson' },
        { title: 'Des projets', focus: 'Futur proche, venir de, inviting / accepting / refusing', type: 'lesson' },
        { title: 'Chez moi', focus: 'il y a, prepositions of place, imperative, directions — DELF A1 listening + role-play', type: 'long' },
        { title: 'Bilan semaine 2 — A1.1 validé ?', focus: 'Cumulative review + A1.1 checkpoint test', type: 'review' }
      ]
    },
    {
      n: 3, level: 'A1.2', theme: 'Raconter le week-end', en: 'Telling what you did',
      canDo: ['Say what you did yesterday / last weekend', 'Ask others about their past activities', 'Sequence events in a short story'],
      grammar: ['Passé composé with avoir (regular -er, -ir, -re)', 'Irregular past participles (fait, pris, vu, bu, eu, été, dû, pu, voulu, lu, écrit, dit, mis, ouvert)', 'Negation and questions in the passé composé', 'Time markers: hier, avant-hier, dernier/dernière, il y a + durée', 'Sequencing: d\'abord, ensuite, puis, après, enfin'],
      vocab: ['Weekend activities', 'Sports: faire du / jouer à', 'Outings: cinéma, concert, expo'],
      phonetics: ['[e] / [ɛ] / [ə]: je parle / j\'ai parlé / je parlais (preview)'],
      culture: ['Le week-end des Français', 'Les sorties culturelles'],
      delf: ['A1 PE2: message about your weekend', 'A1 CO: voicemail messages'],
      days: [
        { title: 'Hier, j\'ai…', focus: 'Passé composé with avoir: -er verbs', type: 'lesson' },
        { title: 'Participes irréguliers', focus: 'fait, pris, vu, bu, eu, été, lu, écrit…', type: 'lesson' },
        { title: 'Tu as fait quoi ?', focus: 'Negation & questions in the PC; time markers', type: 'lesson' },
        { title: 'Sport et loisirs', focus: 'faire du / jouer à, frequency adverbs', type: 'lesson' },
        { title: 'D\'abord, ensuite, enfin', focus: 'Sequencing a story', type: 'lesson' },
        { title: 'Mon week-end (DELF A1)', focus: 'Write a 50-word message + voicemail listening', type: 'long' },
        { title: 'Bilan semaine 3', focus: 'Review + mini-test', type: 'review' }
      ]
    },
    {
      n: 4, level: 'A1.2', theme: 'En voyage', en: 'Travelling',
      canDo: ['Tell a travel story', 'Buy a ticket, book a room', 'Ask for and follow directions'],
      grammar: ['Passé composé with être (aller, venir, partir, arriver, rester, naître, mourir, monter, descendre, tomber, entrer, sortir, retourner, devenir, revenir) + agreement', 'Pronominal verbs in the PC', 'Imperative incl. negative and pronominal (lève-toi / ne te lève pas)', 'Ordinal numbers', 'Prepositions of transport (en / à)'],
      vocab: ['Transport', 'Station & airport', 'Hotel', 'Directions & city'],
      phonetics: ['[ʒ] vs [ʃ]', 'Linking in je suis allé(e)'],
      culture: ['SNCF, TGV, metro', 'Holidays in France'],
      delf: ['A1 CE: timetables and signs', 'A1 PO3: buying a ticket'],
      days: [
        { title: 'Je suis parti(e)', focus: 'PC with être, agreement', type: 'lesson' },
        { title: 'Je me suis levé(e) tôt', focus: 'Pronominals in the PC', type: 'lesson' },
        { title: 'Prendre le train', focus: 'Tickets, timetables, ordinal numbers', type: 'lesson' },
        { title: 'À l\'hôtel', focus: 'Booking, complaints (simple), il y a / il n\'y a pas de', type: 'lesson' },
        { title: 'Tournez à gauche', focus: 'Full imperative, directions', type: 'lesson' },
        { title: 'Récit de voyage (DELF A1)', focus: 'Travel story writing + station role-play', type: 'long' },
        { title: 'Bilan semaine 4', focus: 'Review + mini-test', type: 'review' }
      ]
    },
    {
      n: 5, level: 'A1.2', theme: 'Shopping et santé', en: 'Shopping and health',
      canDo: ['Buy clothes, describe and compare items', 'Explain a health problem to a doctor/pharmacist', 'Express obligation'],
      grammar: ['Direct object pronouns le / la / l\' / les (present, imperative, futur proche)', 'Adjective placement (beau, nouveau, vieux, grand, petit, bon…)', 'Comparatives plus / moins / aussi … que; meilleur', 'devoir, il faut + infinitive', 'avoir mal à + body part'],
      vocab: ['Clothes, colours, sizes, materials', 'Body', 'Symptoms & pharmacy'],
      phonetics: ['[ʁ]', 'Masculine/feminine adjectives by ear (petit / petite)'],
      culture: ['Les soldes', 'La pharmacie, la carte Vitale'],
      delf: ['A1 CO: in a shop', 'A1 PO3: buying clothes'],
      days: [
        { title: 'Je le prends !', focus: 'COD pronouns', type: 'lesson' },
        { title: 'Une belle veste', focus: 'Clothes, colours, adjective placement', type: 'lesson' },
        { title: 'Plus cher, moins cher', focus: 'Comparatives', type: 'lesson' },
        { title: 'J\'ai mal à la tête', focus: 'Body, symptoms, avoir mal à', type: 'lesson' },
        { title: 'Il faut se reposer', focus: 'devoir, il faut, advice', type: 'lesson' },
        { title: 'En boutique (DELF A1)', focus: 'Shop role-play + listening', type: 'long' },
        { title: 'Bilan semaine 5', focus: 'Review + mini-test', type: 'review' }
      ]
    },
    {
      n: 6, level: 'A1.2', theme: 'Bilan A1', en: 'A1 consolidation + DELF A1 mock',
      canDo: ['Handle every DELF A1 task type under time pressure'],
      grammar: ['Stressed pronouns (moi, toi, lui…)', 'ne … jamais / rien / personne / plus', 'très / trop / assez / beaucoup', 'savoir vs connaître', 'on = nous'],
      vocab: ['Recycling all A1 fields', 'High-frequency verbs list'],
      phonetics: ['Review of all A1 sound contrasts'],
      culture: ['Francophonie'],
      delf: ['Full DELF A1 mock: CO 20 min, CE 30 min, PE 30 min, PO 5–7 min'],
      days: [
        { title: 'Moi aussi, moi non plus', focus: 'Stressed pronouns', type: 'lesson' },
        { title: 'Je ne fais jamais rien', focus: 'Negations', type: 'lesson' },
        { title: 'Savoir ou connaître ?', focus: 'savoir / connaître, très/trop/assez', type: 'lesson' },
        { title: 'Clinique des erreurs', focus: 'Your top mistakes from the log', type: 'lesson' },
        { title: 'Préparation DELF A1', focus: 'Strategies per section', type: 'lesson' },
        { title: 'DELF A1 blanc', focus: 'Full timed mock exam', type: 'mock' },
        { title: 'Correction + rattrapage', focus: 'Mock correction, gap filling', type: 'review' }
      ]
    },
    {
      n: 7, level: 'A2.1', theme: 'Je me souviens', en: 'Memories',
      canDo: ['Describe how things used to be', 'Talk about childhood habits', 'Compare past and present'],
      grammar: ['Imparfait: formation (nous-stem + -ais…), être', 'Uses: description, habit, background', 'il y avait / c\'était', 'avant vs maintenant; ne … plus'],
      vocab: ['Childhood, school', 'Personality', 'Technology then/now'],
      phonetics: ['[ɛ] in -ais/-ait/-aient', 'je parlais vs j\'ai parlé'],
      culture: ['L\'école en France', 'Les années 80/90'],
      delf: ['A2 PE1: describe a past experience (60+ words)', 'A2 PO2: monologue suivi on a memory'],
      days: [
        { title: 'Quand j\'étais petit(e)', focus: 'Imparfait formation', type: 'lesson' },
        { title: 'Avant, maintenant', focus: 'Habits then vs now; ne…plus', type: 'lesson' },
        { title: 'C\'était comment ?', focus: 'Description in the past: c\'était, il y avait', type: 'lesson' },
        { title: 'Souvenirs d\'école', focus: 'School vocab, reading a memoir extract', type: 'lesson' },
        { title: 'Les objets d\'avant', focus: 'Technology then/now, comparatives review', type: 'lesson' },
        { title: 'Monologue : un souvenir (DELF A2)', focus: 'Prepared monologue + PE1', type: 'long' },
        { title: 'Bilan semaine 7', focus: 'Review + mini-test', type: 'review' }
      ]
    },
    {
      n: 8, level: 'A2.1', theme: 'Il était une fois', en: 'Telling stories (holiday week: lighter weekdays, bigger weekend)',
      canDo: ['Tell a story with background and events', 'Report an incident', 'Understand a short news item'],
      grammar: ['Passé composé vs imparfait', 'Connectors: soudain, tout à coup, pendant que, quand, alors, finalement', 'Past participle agreement with être (review)'],
      vocab: ['Events, accidents, faits divers', 'Feelings', 'Holidays & celebrations'],
      phonetics: ['Rhythm and grouping in storytelling'],
      culture: ['Noël et le Réveillon en France', 'Contes'],
      delf: ['A2 CE: faits divers', 'A2 PE1: tell an event'],
      days: [
        { title: 'Il faisait beau quand…', focus: 'PC vs imparfait: the core rule', type: 'lesson' },
        { title: 'Soudain…', focus: 'Narrative connectors', type: 'lesson' },
        { title: 'Faits divers', focus: 'Reading news items', type: 'lesson' },
        { title: 'Réveillon', focus: 'Celebrations vocabulary (light day)', type: 'lesson' },
        { title: 'Une histoire vraie', focus: 'Telling a personal anecdote', type: 'lesson' },
        { title: 'Atelier récit (DELF A2)', focus: 'Write and record a story', type: 'long' },
        { title: 'Bilan semaine 8', focus: 'Review + mini-test', type: 'review' }
      ]
    },
    {
      n: 9, level: 'A2.1', theme: 'Relations et communication', en: 'Relationships & communication',
      canDo: ['Write informal messages: invite, thank, apologise, congratulate', 'Talk about relationships', 'Avoid repetition with pronouns'],
      grammar: ['Indirect object pronouns lui / leur; verbs + à (parler à, téléphoner à, demander à, écrire à, donner à)', 'COD vs COI', 'y (place) and en (quantity / de + noun)', 'Pronoun position: present, PC, infinitive, imperative', 'Agreement of past participle with avoir + preceding COD (recognition)'],
      vocab: ['Relationships, friendship', 'Communication & phone', 'Emails & letters formulas'],
      phonetics: ['Liaison with pronouns: je les ai vus, il en a'],
      culture: ['Texting in French (abbreviations)', 'Formal vs informal email'],
      delf: ['A2 PE2: invitation / thanks / apology message', 'A2 PO3: interaction (arranging to meet)'],
      days: [
        { title: 'Je lui téléphone', focus: 'COI lui / leur', type: 'lesson' },
        { title: 'Le, la, lui ou leur ?', focus: 'COD vs COI', type: 'lesson' },
        { title: 'J\'y vais, j\'en veux', focus: 'y and en', type: 'lesson' },
        { title: 'Je les ai vus', focus: 'Pronouns in the PC & with infinitives', type: 'lesson' },
        { title: 'Écrire un message', focus: 'Invite / thank / apologise formulas', type: 'lesson' },
        { title: 'Organiser une sortie (DELF A2)', focus: 'PE2 + PO3 role-play', type: 'long' },
        { title: 'Bilan semaine 9', focus: 'Review + mini-test', type: 'review' }
      ]
    },
    {
      n: 10, level: 'A2.1', theme: 'Projets et avenir', en: 'Plans and the future',
      canDo: ['Talk about future plans, studies and work', 'Make predictions and conditions', 'Talk about durations'],
      grammar: ['Futur simple (regular + irregular stems: ser-, aur-, ir-, fer-, pourr-, voudr-, viendr-, verr-, devr-, saur-, faudr-)', 'si + présent → futur', 'Time: dans, pendant, depuis, il y a, en'],
      vocab: ['Studies & university', 'Work, CV, job interview', 'Environment & weather forecast'],
      phonetics: ['Futur vs conditionnel preview: je parlerai / je parlerais'],
      culture: ['Le système universitaire', 'Les petits boulots'],
      delf: ['A2 CO: radio announcements', 'A2.1 checkpoint test = enrolment safety net'],
      days: [
        { title: 'Demain, je serai…', focus: 'Futur simple formation', type: 'lesson' },
        { title: 'Si j\'ai le temps…', focus: 'si + présent → futur', type: 'lesson' },
        { title: 'Depuis, pendant, il y a', focus: 'Expressions of time', type: 'lesson' },
        { title: 'Études et travail', focus: 'University, jobs, CV', type: 'lesson' },
        { title: 'L\'entretien', focus: 'Job interview role-play', type: 'lesson' },
        { title: 'Mes projets (DELF A2)', focus: 'Monologue + listening', type: 'long' },
        { title: 'Checkpoint A2.1', focus: 'Cumulative A2.1 test — if ≥70%, you are ready for A2.2', type: 'review' }
      ]
    },
    {
      n: 11, level: 'A2.2', theme: 'Chez soi, en ville', en: 'Housing and the city',
      canDo: ['Understand and write housing ads', 'Describe a place precisely', 'Compare cities and flats'],
      grammar: ['Relative pronouns qui / que / où', 'Superlatives: le plus / le moins / le meilleur / le mieux', 'meilleur vs mieux'],
      vocab: ['Housing search, colocation, rent', 'City services', 'Neighbourhood life'],
      phonetics: ['qui / que / qu\'il distinction by ear'],
      culture: ['Logement étudiant, CAF', 'Paris vs province'],
      delf: ['A2 CE: petites annonces', 'A2 PO3: visiting a flat'],
      days: [
        { title: 'Un appartement qui…', focus: 'qui / que', type: 'lesson' },
        { title: 'La ville où…', focus: 'où + review relatives', type: 'lesson' },
        { title: 'Le plus beau quartier', focus: 'Superlatives', type: 'lesson' },
        { title: 'Petites annonces', focus: 'Reading ads, abbreviations', type: 'lesson' },
        { title: 'En colocation', focus: 'House rules, devoir/il faut review', type: 'lesson' },
        { title: 'Visite d\'appartement (DELF A2)', focus: 'Interaction + reading', type: 'long' },
        { title: 'Bilan semaine 11', focus: 'Review + mini-test', type: 'review' }
      ]
    },
    {
      n: 12, level: 'A2.2', theme: 'Consommer, voyager', en: 'Consumers and travellers',
      canDo: ['Make polite requests', 'Give advice and express wishes', 'Make a reservation or a complaint by email'],
      grammar: ['Conditionnel présent: politeness (je voudrais, pourriez-vous), wishes (j\'aimerais), advice (tu devrais)', 'Hypothesis si + imparfait → conditionnel (intro)', 'Formal register'],
      vocab: ['Booking, refunds, complaints', 'Tourism', 'Money'],
      phonetics: ['-rai vs -rais'],
      culture: ['Service client à la française'],
      delf: ['A2 PE2: formal-ish request email', 'A2 PO3: complaint at hotel/shop'],
      days: [
        { title: 'Je voudrais…', focus: 'Conditionnel: formation & politeness', type: 'lesson' },
        { title: 'Tu devrais…', focus: 'Advice and wishes', type: 'lesson' },
        { title: 'Si j\'avais le temps…', focus: 'Hypothesis intro', type: 'lesson' },
        { title: 'Réserver', focus: 'Booking language', type: 'lesson' },
        { title: 'Se plaindre', focus: 'Complaints, formal email', type: 'lesson' },
        { title: 'Réclamation (DELF A2)', focus: 'PE2 + PO3', type: 'long' },
        { title: 'Bilan semaine 12', focus: 'Review + mini-test', type: 'review' }
      ]
    },
    {
      n: 13, level: 'A2.2', theme: 'Opinions et société', en: 'Opinions and society',
      canDo: ['Give and justify a simple opinion', 'Express necessity and wishes about others', 'Explain causes and consequences'],
      grammar: ['Opinion: je pense que, je trouve que, à mon avis, pour moi', 'Cause / consequence: parce que, car, comme, grâce à, à cause de, donc, alors, c\'est pourquoi', 'Subjonctif présent after il faut que / je veux que / il est important que (regular + être, avoir, faire, aller, pouvoir, savoir, vouloir)'],
      vocab: ['Environment', 'Media & social networks', 'Everyday citizenship'],
      phonetics: ['Subjunctive forms by ear (qu\'il fasse, qu\'il aille)'],
      culture: ['Le tri, les débats à la française'],
      delf: ['A2 CE: opinion texts', 'A2 PO2: monologue with an opinion'],
      days: [
        { title: 'À mon avis', focus: 'Opinion markers', type: 'lesson' },
        { title: 'Parce que, donc', focus: 'Cause & consequence', type: 'lesson' },
        { title: 'Il faut que tu…', focus: 'Subjonctif formation', type: 'lesson' },
        { title: 'Je veux que…', focus: 'Subjonctif after volonté', type: 'lesson' },
        { title: 'Écologie au quotidien', focus: 'Environment texts', type: 'lesson' },
        { title: 'Donner son avis (DELF A2)', focus: 'Monologue + reading', type: 'long' },
        { title: 'Bilan semaine 13', focus: 'Review + mini-test', type: 'review' }
      ]
    },
    {
      n: 14, level: 'A2.2', theme: 'Travail et bien-être', en: 'Work and well-being',
      canDo: ['Report what someone says', 'Point out and compare things without repeating nouns', 'Describe manner'],
      grammar: ['Demonstrative pronouns celui / celle / ceux / celles (-ci, -là, qui, de)', 'Adverbs in -ment', 'Reported speech in the present (il dit que, il demande si / ce que)', 'y / en consolidation'],
      vocab: ['Work life, health habits, sport'],
      phonetics: ['Adverbs -amment / -emment [amɑ̃]'],
      culture: ['35 heures, congés payés'],
      delf: ['Full DELF A2 mock #1 (Saturday)'],
      days: [
        { title: 'Celui-ci ou celui-là ?', focus: 'Demonstrative pronouns', type: 'lesson' },
        { title: 'Lentement, rapidement', focus: 'Adverbs in -ment', type: 'lesson' },
        { title: 'Il dit que…', focus: 'Reported speech (present)', type: 'lesson' },
        { title: 'Au travail', focus: 'Work vocab, y/en review', type: 'lesson' },
        { title: 'Stratégies DELF A2', focus: 'Section-by-section strategy', type: 'lesson' },
        { title: 'DELF A2 blanc n°1', focus: 'Full timed mock exam', type: 'mock' },
        { title: 'Correction', focus: 'Mock correction + targeted drills', type: 'review' }
      ]
    },
    {
      n: 15, level: 'A2.2', theme: 'Prêt pour A2.2', en: 'Exam week and enrolment',
      canDo: ['Pass DELF A2 (≥ 50/100, ≥ 5/25 per section)', 'Hold a 6–8 min oral exam'],
      grammar: ['Error clinic: your 10 most frequent errors', 'Tense review: présent, PC, imparfait, futur, conditionnel'],
      vocab: ['Gap-filling from SRS leeches'],
      phonetics: ['Oral exam fluency'],
      culture: [],
      delf: ['DELF A2 mock #2', '3 oral exam simulations'],
      days: [
        { title: 'Clinique des erreurs', focus: 'Top-10 errors', type: 'lesson' },
        { title: 'Simulation orale 1', focus: 'Entretien + monologue + interaction', type: 'lesson' },
        { title: 'Les temps du passé', focus: 'Tense marathon', type: 'lesson' },
        { title: 'Simulation orale 2', focus: 'Timed oral', type: 'lesson' },
        { title: 'Écrits express', focus: 'Two PE tasks in 45 min', type: 'lesson' },
        { title: 'DELF A2 blanc n°2', focus: 'Full timed mock exam', type: 'mock' },
        { title: 'Test de placement', focus: 'Final placement self-test before enrolment on 15 Feb', type: 'review' }
      ]
    }
  ]
};
