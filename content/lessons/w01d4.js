FTB.content.register({
  id: 'w01d4', week: 1, day: 4, level: 'A1.1', minutes: 50,
  title: 'La famille',
  subtitle: 'Possessive adjectives, adjective agreement, describing people',
  goals: [
    'Present your family members',
    'Use mon/ma/mes, ton/ta/tes, son/sa/ses, notre/nos, votre/vos, leur/leurs',
    'Describe someone physically and their personality with correct agreement'
  ],
  sections: [
    {
      type: 'dialogue', skill: 'CO', title: 'Une photo de famille',
      scene: 'Léa shows Ravi a family photo on her phone.',
      lines: [
        { who: 'Léa', fr: 'Regarde, c\'est ma famille. Là, ce sont mes parents.', en: 'Look, this is my family. There, those are my parents.' },
        { who: 'Ravi', fr: 'Ta mère est très jeune ! Elle a quel âge ?', en: 'Your mum is very young! How old is she?' },
        { who: 'Léa', fr: 'Cinquante ans. Elle est petite et brune, comme moi.', en: 'Fifty. She\'s short with dark hair, like me.' },
        { who: 'Ravi', fr: 'Et le grand homme blond, c\'est ton frère ?', en: 'And the tall blond man, is that your brother?' },
        { who: 'Léa', fr: 'Oui, c\'est Hugo. Il est sympa mais un peu timide. Et voici sa femme, Inès.', en: 'Yes, that\'s Hugo. He\'s nice but a bit shy. And here\'s his wife, Inès.' },
        { who: 'Ravi', fr: 'Ils ont des enfants ?', en: 'Do they have children?' },
        { who: 'Léa', fr: 'Oui, une fille. Leur fille s\'appelle Jade. Elle est adorable !', en: 'Yes, a daughter. Their daughter is called Jade. She\'s adorable!' },
        { who: 'Ravi', fr: 'Moi, je n\'ai pas de frère, mais j\'ai deux sœurs.', en: 'I don\'t have a brother, but I have two sisters.' }
      ]
    },
    {
      type: 'vocab', title: 'La famille',
      items: [
        { fr: 'les parents', en: 'parents (also: relatives)' },
        { fr: 'le père / la mère', en: 'father / mother' },
        { fr: 'le frère / la sœur', en: 'brother / sister' },
        { fr: 'le fils / la fille', en: 'son / daughter', note: 'fils = [fis]; la fille also = girl' },
        { fr: 'le mari / la femme', en: 'husband / wife', note: 'la femme also = woman' },
        { fr: 'le grand-père / la grand-mère', en: 'grandfather / grandmother' },
        { fr: 'l\'oncle / la tante', en: 'uncle / aunt' },
        { fr: 'le cousin / la cousine', en: 'cousin (m / f)' },
        { fr: 'les enfants', en: 'children' },
        { fr: 'Je suis fils unique / fille unique.', en: 'I\'m an only child.' },
        { fr: 'marié(e) / célibataire', en: 'married / single' }
      ]
    },
    {
      type: 'vocab', title: 'Décrire quelqu\'un',
      items: [
        { fr: 'grand / grande', en: 'tall' },
        { fr: 'petit / petite', en: 'short, small' },
        { fr: 'brun / brune', en: 'dark-haired' },
        { fr: 'blond / blonde', en: 'blond' },
        { fr: 'Il a les yeux bleus.', en: 'He has blue eyes.', note: 'avoir les yeux / les cheveux + colour' },
        { fr: 'Elle a les cheveux longs.', en: 'She has long hair.' },
        { fr: 'sympa', en: 'nice, friendly (invariable)' },
        { fr: 'gentil / gentille', en: 'kind' },
        { fr: 'drôle', en: 'funny' },
        { fr: 'timide', en: 'shy' },
        { fr: 'sérieux / sérieuse', en: 'serious, reliable' },
        { fr: 'sportif / sportive', en: 'sporty' },
        { fr: 'beau / belle', en: 'beautiful, handsome' }
      ]
    },
    {
      type: 'grammar', title: 'Les adjectifs possessifs',
      html: `<p>The possessive agrees with the <b>thing owned</b>, not the owner. <i>Son frère</i> = his OR her brother.</p>
        <table class="conj"><tr><th>owner</th><th>masc. sing.</th><th>fem. sing.</th><th>plural</th></tr>
        <tr><td>je</td><td>mon</td><td>ma</td><td>mes</td></tr>
        <tr><td>tu</td><td>ton</td><td>ta</td><td>tes</td></tr>
        <tr><td>il / elle</td><td>son</td><td>sa</td><td>ses</td></tr>
        <tr><td>nous</td><td colspan="2">notre</td><td>nos</td></tr>
        <tr><td>vous</td><td colspan="2">votre</td><td>vos</td></tr>
        <tr><td>ils / elles</td><td colspan="2">leur</td><td>leurs</td></tr></table>
        <div class="box warn">Feminine noun starting with a vowel → <b>mon / ton / son</b> for sound: <i><b>mon</b> amie, <b>son</b> adresse, <b>ton</b> école</i>. Never <s>ma amie</s>.</div>
        <h3>Adjective agreement</h3>
        <p>General rule: feminine <b>+e</b>, plural <b>+s</b>: <i>grand, grande, grands, grandes</i>. Patterns: <b>-eux → -euse</b> (sérieux → sérieuse), <b>-if → -ive</b> (sportif → sportive), <b>-il → -ille</b> (gentil → gentille), <b>-on → -onne</b> (bon → bonne). Ending in -e: no change (timide, sympa, drôle). Irregular: <i>beau → belle</i>.</p>
        <p>Most adjectives go <b>after</b> the noun: <i>un homme <b>sympa</b></i>. Exceptions (grand, petit, beau, jeune…) come in week 5.</p>
        <div class="box"><b>c'est vs il/elle est</b> (more tomorrow): <i>C'est mon frère. <b>Il est</b> grand.</i> → c'est + person/noun; il est + adjective.</div>`
    },
    {
      type: 'exercise', kind: 'mcq', title: 'Mon, ma ou mes ?',
      items: [
        { q: 'C\'est ___ sœur.', options: ['mon', 'ma', 'mes'], answer: 1 },
        { q: 'Ce sont ___ parents.', options: ['mon', 'ma', 'mes'], answer: 2 },
        { q: 'Voici ___ amie Clara.', options: ['mon', 'ma', 'mes'], answer: 0, explain: 'amie starts with a vowel → mon.' },
        { q: 'Léa et ___ frère (her brother).', options: ['son', 'sa', 'leur'], answer: 0 },
        { q: 'Hugo et ___ femme (his wife).', options: ['son', 'sa', 'ses'], answer: 1, explain: 'Agrees with femme (f), not with Hugo.' },
        { q: 'Hugo et Inès adorent ___ fille.', options: ['sa', 'leur', 'leurs'], answer: 1 },
        { q: 'Vous avez ___ passeports ?', options: ['votre', 'vos', 'leurs'], answer: 1 },
        { q: 'Nous aimons ___ université.', options: ['notre', 'nos', 'ma'], answer: 0 }
      ]
    },
    {
      type: 'exercise', kind: 'fill', title: 'Accorde l\'adjectif',
      items: [
        { q: 'Ma mère est ___. (petit)', answer: 'petite' },
        { q: 'Mes cousines sont ___. (sportif)', answer: 'sportives' },
        { q: 'Sa sœur est très ___. (sérieux)', answer: 'sérieuse' },
        { q: 'Leurs enfants sont ___. (gentil)', answer: 'gentils' },
        { q: 'Ta grand-mère est ___ ! (beau)', answer: 'belle' },
        { q: 'Mes amies sont ___. (sympa)', answer: 'sympas', explain: 'sympa takes -s in the plural but no -e.' }
      ]
    },
    {
      type: 'exercise', kind: 'translate', title: 'Traduis',
      items: [
        { q: 'My brother is tall and dark-haired.', answer: 'Mon frère est grand et brun.' },
        { q: 'Her father has blue eyes.', answer: 'Son père a les yeux bleus.' },
        { q: 'I don\'t have a sister.', answer: 'Je n\'ai pas de sœur.', explain: 'Negation: un/une/des → de.' },
        { q: 'Their children are funny.', answer: 'Leurs enfants sont drôles.' }
      ]
    },
    {
      type: 'reading', skill: 'CE', title: 'DELF A1 — un message',
      text: `<p><b>De :</b> Camille<br><b>À :</b> Ravi</p><p>Salut Ravi !<br>Samedi, c'est l'anniversaire de ma grand-mère : elle a quatre-vingt-dix ans ! Toute la famille est là : mes parents, mon oncle Marc et sa femme, et mes cousins. Tu veux venir ? Ma grand-mère est très drôle et elle adore les étudiants étrangers. La fête commence à midi chez mes parents, 12 rue Victor Hugo.<br>Bises,<br>Camille</p>`,
      questions: [
        { q: 'What is happening on Saturday?', options: ['A wedding', 'A birthday', 'A dinner for students'], answer: 1 },
        { q: 'How old is the grandmother?', options: ['80', '70', '90'], answer: 2 },
        { q: 'Who is Marc?', options: ['Camille\'s father', 'Camille\'s uncle', 'Camille\'s cousin'], answer: 1 },
        { q: 'Where is the party?', options: ['At the grandmother\'s', 'At Camille\'s parents\'', 'At a restaurant'], answer: 1 },
        { q: 'The grandmother is described as…', options: ['funny', 'shy', 'serious'], answer: 0 }
      ]
    },
    {
      type: 'drill', title: 'Audio drill — la famille',
      items: [
        { en: 'This is my family.', fr: 'C\'est ma famille.' },
        { en: 'Those are my parents.', fr: 'Ce sont mes parents.' },
        { en: 'How old is your mother? (informal)', fr: 'Ta mère a quel âge ?' },
        { en: 'He is nice but a bit shy.', fr: 'Il est sympa mais un peu timide.' },
        { en: 'Here is his wife.', fr: 'Voici sa femme.' },
        { en: 'Their daughter is called Jade.', fr: 'Leur fille s\'appelle Jade.' },
        { en: 'I don\'t have a brother.', fr: 'Je n\'ai pas de frère.' },
        { en: 'I have two sisters.', fr: 'J\'ai deux sœurs.' },
        { en: 'She has long hair.', fr: 'Elle a les cheveux longs.' },
        { en: 'He has blue eyes.', fr: 'Il a les yeux bleus.' },
        { en: 'My friend (female) is very kind.', fr: 'Mon amie est très gentille.' },
        { en: 'I\'m an only child. (male)', fr: 'Je suis fils unique.' },
        { en: 'Do they have children?', fr: 'Ils ont des enfants ?' },
        { en: 'My cousins are sporty. (female)', fr: 'Mes cousines sont sportives.' }
      ]
    },
    {
      type: 'write', skill: 'PE', title: 'Ma famille', minWords: 50,
      prompt: '<p>Describe your family to your French exchange partner (50–60 words): who they are, age, where they live, what they look like, their personality.</p>',
      checklist: ['At least 4 family members', 'Possessives mon/ma/mes + son/sa/ses or leur', 'At least 4 agreed adjectives', 'One negative sentence (pas de …)'],
      model: 'Ma famille habite à Pune, en Inde. Mon père s\'appelle Raj, il a cinquante-cinq ans. Il est grand et très sérieux. Ma mère est petite et brune ; elle est drôle et gentille. J\'ai deux sœurs : Priya et Asha. Leurs amis disent qu\'elles sont sportives ! Je n\'ai pas de frère. Mes grands-parents habitent avec nous.'
    }
  ]
});
