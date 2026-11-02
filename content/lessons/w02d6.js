FTB.content.register({
  id: 'w02d6', week: 2, day: 6, level: 'A1.2', minutes: 80,
  title: 'Chez moi',
  subtitle: 'Weekend session: il y a, prepositions of place, the imperative, directions — plus DELF A1 listening and role-play',
  goals: [
    'Describe your flat or room',
    'Locate things with sur, sous, devant, derrière, à côté de, en face de…',
    'Give and understand directions using the imperative',
    'Do a full DELF A1 listening section and a role-play'
  ],
  sections: [
    {
      type: 'dialogue', skill: 'CO', title: 'La visite',
      scene: 'Léa visits Ravi\'s new student flat.',
      lines: [
        { who: 'Ravi', fr: 'Entre ! Voilà mon appartement. Il est petit mais lumineux.', en: 'Come in! Here\'s my flat. It\'s small but bright.' },
        { who: 'Léa', fr: 'Il est super ! Il y a combien de pièces ?', en: 'It\'s great! How many rooms are there?' },
        { who: 'Ravi', fr: 'Deux : la chambre et le salon. La cuisine est à côté de la salle de bains.', en: 'Two: the bedroom and the living room. The kitchen is next to the bathroom.' },
        { who: 'Léa', fr: 'Et ton bureau ? Tu travailles où ?', en: 'And your desk? Where do you work?' },
        { who: 'Ravi', fr: 'Dans la chambre, devant la fenêtre. Mon ordinateur est sur le bureau.', en: 'In the bedroom, in front of the window. My computer is on the desk.' },
        { who: 'Léa', fr: 'Il n\'y a pas de canapé ?', en: 'There\'s no sofa?' },
        { who: 'Ravi', fr: 'Pas encore ! Assieds-toi sur cette chaise. Tu veux un thé ?', en: 'Not yet! Sit on this chair. Would you like a tea?' },
        { who: 'Léa', fr: 'Oui, merci. Et pour aller à la boulangerie, c\'est loin ?', en: 'Yes, thanks. And to get to the bakery, is it far?' },
        { who: 'Ravi', fr: 'Non, c\'est tout près. Sors de l\'immeuble, tourne à gauche et va tout droit. Elle est en face de la pharmacie.', en: 'No, it\'s very close. Leave the building, turn left and go straight on. It\'s opposite the pharmacy.' }
      ]
    },
    {
      type: 'vocab', title: 'Le logement et la ville',
      items: [
        { fr: 'un appartement / une maison', en: 'a flat / a house' },
        { fr: 'une pièce', en: 'a room (general)' },
        { fr: 'la chambre', en: 'bedroom' },
        { fr: 'le salon', en: 'living room' },
        { fr: 'la cuisine', en: 'kitchen (also: cooking)' },
        { fr: 'la salle de bains', en: 'bathroom' },
        { fr: 'le lit / la table / la chaise', en: 'bed / table / chair' },
        { fr: 'le canapé / l\'armoire (f)', en: 'sofa / wardrobe' },
        { fr: 'la fenêtre / la porte', en: 'window / door' },
        { fr: 'Il y a…', en: 'There is / there are…' },
        { fr: 'sur / sous', en: 'on / under' },
        { fr: 'devant / derrière', en: 'in front of / behind' },
        { fr: 'à côté de', en: 'next to' },
        { fr: 'en face de', en: 'opposite' },
        { fr: 'entre … et …', en: 'between … and …' },
        { fr: 'tourner à gauche / à droite', en: 'to turn left / right' },
        { fr: 'aller tout droit', en: 'to go straight on' },
        { fr: 'C\'est loin ? — Non, c\'est tout près.', en: 'Is it far? — No, it\'s very close.' },
        { fr: 'la boulangerie / la pharmacie', en: 'bakery / pharmacy' }
      ]
    },
    {
      type: 'grammar', title: 'Il y a, les prépositions et l\'impératif',
      html: `<p><b>Il y a</b> + noun = there is/are (never changes): <i>Il y a un lit. Il y a deux chaises.</i> Negative: <i>Il <b>n'</b>y a <b>pas de</b> canapé.</i> Question: <i>Est-ce qu'il y a… ? Il y a combien de… ?</i></p>
        <div class="box"><b>de</b> in compound prepositions contracts: <i>à côté <b>du</b> salon, en face <b>de la</b> pharmacie, près <b>de l'</b>école, à côté <b>des</b> toilettes.</i></div>
        <h3>L'impératif (instructions, directions, invitations)</h3>
        <p>Take the present of <b>tu, nous, vous</b> and drop the pronoun. -er verbs lose the <b>s</b> in the tu form.</p>
        <table class="conj"><tr><th></th><th>tourner</th><th>prendre</th><th>aller</th></tr>
        <tr><td>(tu)</td><td>tourne</td><td>prends</td><td><b>va</b></td></tr>
        <tr><td>(nous) let's…</td><td>tournons</td><td>prenons</td><td>allons</td></tr>
        <tr><td>(vous)</td><td>tournez</td><td>prenez</td><td>allez</td></tr></table>
        <p>Irregular: <b>être</b> → sois, soyons, soyez · <b>avoir</b> → aie, ayons, ayez. Negative: <i><b>Ne</b> tourne <b>pas</b> à droite !</i></p>
        <p>Pronominal verbs: pronoun <b>after</b> with a hyphen, te → <b>toi</b>: <i>Assieds-<b>toi</b>. Asseyez-<b>vous</b>. Lève-<b>toi</b> !</i></p>`
    },
    {
      type: 'exercise', kind: 'mcq', title: 'Où est le chat ?',
      items: [
        { q: 'The cat is ON the bed. Le chat est ___ le lit.', options: ['sous', 'sur', 'devant'], answer: 1 },
        { q: 'The cat is UNDER the table.', options: ['sous la table', 'sur la table', 'derrière la table'], answer: 0 },
        { q: 'The cat is NEXT TO the sofa.', options: ['à côté de canapé', 'à côté du canapé', 'à côté le canapé'], answer: 1 },
        { q: 'The bakery is OPPOSITE the station.', options: ['en face de la gare', 'en face du gare', 'devant de la gare'], answer: 0 },
        { q: 'There\'s no wardrobe.', options: ['Il n\'y a pas d\'armoire.', 'Il n\'y a pas une armoire.', 'Il y a pas armoire.'], answer: 0 }
      ]
    },
    {
      type: 'exercise', kind: 'transform', title: 'Mets à l\'impératif',
      instructions: 'Turn into an instruction to the same person.',
      items: [
        { q: 'Tu tournes à gauche.', answer: 'Tourne à gauche.' },
        { q: 'Vous prenez la deuxième rue.', answer: 'Prenez la deuxième rue.' },
        { q: 'Tu vas tout droit.', answer: 'Va tout droit.' },
        { q: 'Nous partons maintenant.', answer: 'Partons maintenant.' },
        { q: 'Tu ne traverses pas ici.', answer: 'Ne traverse pas ici.' },
        { q: 'Tu t\'assieds.', answer: 'Assieds-toi.' }
      ]
    },
    {
      type: 'drill', title: 'Audio drill — chez moi, en ville',
      items: [
        { en: 'Here is my flat.', fr: 'Voilà mon appartement.' },
        { en: 'How many rooms are there?', fr: 'Il y a combien de pièces ?' },
        { en: 'There is no sofa.', fr: 'Il n\'y a pas de canapé.' },
        { en: 'The kitchen is next to the bathroom.', fr: 'La cuisine est à côté de la salle de bains.' },
        { en: 'My computer is on the desk.', fr: 'Mon ordinateur est sur le bureau.' },
        { en: 'Sit down. (informal)', fr: 'Assieds-toi.' },
        { en: 'Sit down. (formal)', fr: 'Asseyez-vous.' },
        { en: 'Is it far?', fr: 'C\'est loin ?' },
        { en: 'No, it\'s very close.', fr: 'Non, c\'est tout près.' },
        { en: 'Turn left. (informal)', fr: 'Tourne à gauche.' },
        { en: 'Go straight on. (formal)', fr: 'Allez tout droit.' },
        { en: 'It\'s opposite the pharmacy.', fr: 'C\'est en face de la pharmacie.' },
        { en: 'Take the second street on the right. (formal)', fr: 'Prenez la deuxième rue à droite.' },
        { en: 'Excuse me, where is the station, please?', fr: 'Excusez-moi, où est la gare, s\'il vous plaît ?' }
      ]
    },
    {
      type: 'tip', title: 'DELF A1 — how the listening paper works',
      html: `<p><b>Compréhension de l'oral</b>: ~20 min, 25 points. 4 exercises of short recordings (announcements, voicemails, dialogues, instructions), each played <b>twice</b>. You get time to read the questions before each recording.</p>
      <ul><li>Before listening: read questions, <b>predict</b> the kind of answer (a time? a place? a price?).</li>
      <li>First listening: answer what you can. Second: check and fill gaps.</li>
      <li>Never leave a multiple-choice blank — no penalty for guessing.</li></ul>
      <p>Below: 3 recordings. Play each <b>max twice</b> and don't open the transcript until you've answered.</p>`
    },
    {
      type: 'listening', skill: 'CO', title: 'Document 1 — annonce dans un magasin',
      script: [{ fr: 'Chers clients, notre magasin va fermer dans quinze minutes, à vingt heures. Merci de vous diriger vers les caisses. Demain, dimanche, le magasin est ouvert de neuf heures à midi. Bonne soirée !' }],
      questions: [
        { q: 'When does the shop close today?', options: ['19:45', '20:00', '21:00'], answer: 1 },
        { q: 'What are customers asked to do?', options: ['Go to the checkouts', 'Leave their bags', 'Come back tomorrow'], answer: 0 },
        { q: 'Opening hours tomorrow?', options: ['9:00–12:00', '9:00–20:00', 'Closed'], answer: 0 }
      ]
    },
    {
      type: 'listening', skill: 'CO', title: 'Document 2 — message vocal',
      script: [{ fr: 'Bonjour, c\'est Madame Leroy, la propriétaire. Je passe chez vous mardi à dix heures pour réparer la fenêtre de la cuisine. Si vous n\'êtes pas là, laissez la clé chez la voisine, au deuxième étage. Merci !' }],
      questions: [
        { q: 'Who is calling?', options: ['A neighbour', 'The landlady', 'A plumber'], answer: 1 },
        { q: 'What will she repair?', options: ['The kitchen window', 'The bathroom door', 'The bedroom light'], answer: 0 },
        { q: 'When?', options: ['Monday 10:00', 'Tuesday 10:00', 'Tuesday 12:00'], answer: 1 },
        { q: 'If you\'re not there, leave the key…', options: ['under the door', 'with the neighbour on the 2nd floor', 'in the letterbox'], answer: 1 }
      ]
    },
    {
      type: 'listening', skill: 'CO', title: 'Document 3 — dans la rue',
      script: [
        { who: 'Homme', fr: 'Pardon madame, la poste, s\'il vous plaît ?' },
        { who: 'Femme', fr: 'Alors, continuez tout droit, puis prenez la première rue à droite. La poste est entre la banque et le café, en face du parc.' },
        { who: 'Homme', fr: 'C\'est loin ?' },
        { who: 'Femme', fr: 'Non, cinq minutes à pied.' }
      ],
      questions: [
        { q: 'What is the man looking for?', options: ['The bank', 'The post office', 'The park'], answer: 1 },
        { q: 'Directions:', options: ['straight on, then 1st right', '1st left, then straight on', 'straight on, then 2nd right'], answer: 0 },
        { q: 'It is between…', options: ['the bank and the café', 'the park and the bank', 'the café and the park'], answer: 0 },
        { q: 'How far?', options: ['5 min on foot', '15 min on foot', '5 min by bus'], answer: 0 }
      ]
    },
    {
      type: 'speak', skill: 'PO', title: 'DELF A1 — dialogue simulé : chercher une chambre',
      prep: 120,
      prompt: `<p><b>Situation:</b> You call about a room for rent in a student residence. The examiner is the manager. Ask about: the size and furniture of the room, what there is in the building (kitchen? laundry?), the price, the distance to the university, and when you can visit. Then react (accept a visit time).</p>
      <p>Prepare 2 min (keywords only), then play it out loud, both roles if you\'re alone.</p>`,
      checklist: ['Greeting + vous', '5 questions, using est-ce qu\'il y a / combien / quand / c\'est loin', 'Understood/used a price and a time', 'Accepted a visit + thanked'],
      model: 'Bonjour madame, je vous appelle pour la chambre. Elle est grande ? Est-ce qu\'il y a un bureau et une armoire ?\nEst-ce qu\'il y a une cuisine dans l\'immeuble ?\nLa chambre coûte combien par mois ?\nC\'est loin de l\'université ?\nQuand est-ce que je peux visiter ? … Jeudi à dix-sept heures ? D\'accord, parfait. Merci beaucoup, au revoir !'
    }
  ]
});
