FTB.content.register({
  id: 'w02d3', week: 2, day: 3, level: 'A1.2', minutes: 50,
  title: 'Faire les courses',
  subtitle: 'Food, partitive articles, quantities, vouloir & pouvoir',
  goals: [
    'Choose correctly between le / un / du for food',
    'Express quantities (un kilo de, beaucoup de, pas de)',
    'Conjugate vouloir and pouvoir and use them + infinitive',
    'Buy food at a market'
  ],
  sections: [
    {
      type: 'dialogue', skill: 'CO', title: 'Au marché',
      scene: 'Saturday morning at the market. Ravi buys ingredients for a dinner.',
      lines: [
        { who: 'Marchande', fr: 'Bonjour monsieur, qu\'est-ce que vous voulez ?', en: 'Hello sir, what would you like?' },
        { who: 'Ravi', fr: 'Bonjour ! Je voudrais un kilo de tomates et des oignons, s\'il vous plaît.', en: 'Hello! I\'d like a kilo of tomatoes and some onions, please.' },
        { who: 'Marchande', fr: 'Combien d\'oignons ?', en: 'How many onions?' },
        { who: 'Ravi', fr: 'Cinq, s\'il vous plaît. Vous avez des herbes fraîches ?', en: 'Five, please. Do you have fresh herbs?' },
        { who: 'Marchande', fr: 'Oui, j\'ai du basilic et de la coriandre. Et avec ceci ?', en: 'Yes, I have basil and coriander. Anything else?' },
        { who: 'Ravi', fr: 'Un bouquet de coriandre. Je peux aussi prendre du fromage ici ?', en: 'A bunch of coriander. Can I also get cheese here?' },
        { who: 'Marchande', fr: 'Non, désolée, je n\'ai pas de fromage. Le fromager est à côté.', en: 'No, sorry, I don\'t have cheese. The cheese seller is next door.' },
        { who: 'Ravi', fr: 'D\'accord. Ça fait combien ?', en: 'OK. How much is that?' },
        { who: 'Marchande', fr: 'Six euros cinquante, s\'il vous plaît.', en: 'Six fifty, please.' }
      ]
    },
    {
      type: 'grammar', title: 'Le, un ou du ? Les partitifs',
      html: `<p>French needs an article where English often has none. Three choices for food:</p>
        <table class="conj"><tr><th>meaning</th><th>article</th><th>example</th></tr>
        <tr><td>in general (likes!)</td><td>le / la / l' / les</td><td>J'aime <b>le</b> fromage.</td></tr>
        <tr><td>one whole, countable item</td><td>un / une / des</td><td>Je prends <b>une</b> pomme, <b>des</b> œufs.</td></tr>
        <tr><td>an unspecified amount of something uncountable ("some")</td><td><b>du / de la / de l'</b></td><td>Je bois <b>du</b> café, <b>de la</b> bière, <b>de l'</b>eau.</td></tr></table>
        <h3>Everything becomes <b>de</b></h3>
        <p><b>After negation</b>: <i>Je ne mange pas <b>de</b> viande. Il n'y a plus <b>d'</b>eau.</i><br>
        <b>After a quantity</b>: <i>un kilo <b>de</b> tomates, une bouteille <b>d'</b>eau, beaucoup <b>de</b> sucre, un peu <b>de</b> lait, assez <b>de</b> pain, trop <b>de</b> sel.</i></p>
        <div class="box warn">Classic mix-up: <i>J'aime <b>le</b> café</i> (general) but <i>Je bois <b>du</b> café</i> (some) and <i>Je ne bois pas <b>de</b> café</i> (negation).</div>
        <h3>vouloir / pouvoir</h3>
        <table class="conj"><tr><th></th><th>vouloir (want)</th><th>pouvoir (can)</th></tr>
        <tr><td>je</td><td>veux</td><td>peux</td></tr><tr><td>tu</td><td>veux</td><td>peux</td></tr>
        <tr><td>il / elle / on</td><td>veut</td><td>peut</td></tr><tr><td>nous</td><td>voulons</td><td>pouvons</td></tr>
        <tr><td>vous</td><td>voulez</td><td>pouvez</td></tr><tr><td>ils / elles</td><td>veulent</td><td>peuvent</td></tr></table>
        <p>+ infinitive: <i>Je veux <b>cuisiner</b>. Tu peux <b>venir</b> ?</i> Polite request: <b>je voudrais</b> (I would like) — always use it in shops.</p>`
    },
    {
      type: 'vocab', title: 'Les aliments et les quantités',
      items: [
        { fr: 'le pain', en: 'bread' },
        { fr: 'le fromage', en: 'cheese' },
        { fr: 'la viande', en: 'meat' },
        { fr: 'le poulet', en: 'chicken' },
        { fr: 'le poisson', en: 'fish' },
        { fr: 'les légumes (m)', en: 'vegetables' },
        { fr: 'les fruits (m)', en: 'fruit' },
        { fr: 'une pomme / une pomme de terre', en: 'an apple / a potato' },
        { fr: 'le riz', en: 'rice' },
        { fr: 'les œufs', en: 'eggs', note: 'un œuf [œf] but des œufs [ø]' },
        { fr: 'le lait / le beurre / le sucre', en: 'milk / butter / sugar' },
        { fr: 'l\'eau (f)', en: 'water' },
        { fr: 'un kilo de', en: 'a kilo of' },
        { fr: 'une bouteille de', en: 'a bottle of' },
        { fr: 'un paquet de', en: 'a packet of' },
        { fr: 'beaucoup de / un peu de', en: 'a lot of / a little' },
        { fr: 'Je voudrais…', en: 'I would like…' },
        { fr: 'Ça fait combien ?', en: 'How much is it (in total)?' },
        { fr: 'Et avec ceci ?', en: 'Anything else? (shopkeeper)' },
        { fr: 'C\'est tout, merci.', en: 'That\'s all, thanks.' },
        { fr: 'Je suis végétarien(ne).', en: 'I\'m vegetarian.' }
      ]
    },
    {
      type: 'exercise', kind: 'mcq', title: 'Le, un, du ou de ?',
      items: [
        { q: 'Le matin, je bois ___ café.', options: ['le', 'du', 'de'], answer: 1 },
        { q: 'J\'adore ___ chocolat.', options: ['le', 'du', 'de'], answer: 0 },
        { q: 'Je ne mange pas ___ viande.', options: ['la', 'de la', 'de'], answer: 2 },
        { q: 'Tu veux ___ eau ?', options: ['de l\'', 'du', 'l\''], answer: 0 },
        { q: 'Je voudrais un kilo ___ pommes.', options: ['des', 'de', 'les'], answer: 1 },
        { q: 'Il y a beaucoup ___ légumes.', options: ['de', 'des', 'les'], answer: 0 },
        { q: 'Je prends ___ baguette.', options: ['une', 'de la', 'du'], answer: 0, explain: 'Countable: one baguette.' },
        { q: 'Elle met ___ sucre dans son thé.', options: ['le', 'du', 'de la'], answer: 1 }
      ]
    },
    {
      type: 'exercise', kind: 'fill', title: 'vouloir et pouvoir',
      items: [
        { q: 'Est-ce que tu ___ venir dîner ? (pouvoir)', answer: 'peux' },
        { q: 'Nous ___ faire une fête. (vouloir)', answer: 'voulons' },
        { q: 'Ils ne ___ pas venir. (pouvoir)', answer: 'peuvent' },
        { q: 'Qu\'est-ce que vous ___ ? (vouloir)', answer: 'voulez' },
        { q: 'Elles ___ du thé. (vouloir)', answer: 'veulent' },
        { q: 'On ___ payer par carte ? (pouvoir)', answer: 'peut' }
      ]
    },
    {
      type: 'exercise', kind: 'transform', title: 'Négation',
      items: [
        { q: 'Je mange du poisson.', answer: 'Je ne mange pas de poisson.' },
        { q: 'Il y a de l\'eau.', answer: 'Il n\'y a pas d\'eau.' },
        { q: 'Nous achetons des œufs.', answer: 'Nous n\'achetons pas d\'œufs.' }
      ]
    },
    {
      type: 'listening', skill: 'CO', title: 'La liste de courses',
      script: [{ fr: 'Chéri, tu peux faire les courses ? Il faut du pain, deux bouteilles d\'eau, un kilo de pommes de terre et du fromage. Ah, et des œufs : une douzaine. On n\'a plus de lait non plus. Merci !' }],
      questions: [
        { q: 'How many bottles of water?', options: ['1', '2', '12'], answer: 1 },
        { q: 'A kilo of…', options: ['apples', 'potatoes', 'tomatoes'], answer: 1 },
        { q: 'How many eggs?', options: ['6', '10', '12'], answer: 2 },
        { q: 'What else is missing?', options: ['milk', 'butter', 'rice'], answer: 0 }
      ]
    },
    {
      type: 'drill', title: 'Audio drill — au marché',
      items: [
        { en: 'I would like a kilo of tomatoes, please.', fr: 'Je voudrais un kilo de tomates, s\'il vous plaît.' },
        { en: 'Do you have fresh herbs? (formal)', fr: 'Vous avez des herbes fraîches ?' },
        { en: 'How much is it?', fr: 'Ça fait combien ?' },
        { en: 'That\'s all, thank you.', fr: 'C\'est tout, merci.' },
        { en: 'I drink coffee in the morning.', fr: 'Je bois du café le matin.' },
        { en: 'I don\'t eat meat.', fr: 'Je ne mange pas de viande.' },
        { en: 'I\'m vegetarian. (male)', fr: 'Je suis végétarien.' },
        { en: 'Can I pay by card?', fr: 'Je peux payer par carte ?' },
        { en: 'Do you want some water? (informal)', fr: 'Tu veux de l\'eau ?' },
        { en: 'There is no more milk.', fr: 'Il n\'y a plus de lait.' },
        { en: 'A bottle of water.', fr: 'Une bouteille d\'eau.' },
        { en: 'We want to cook.', fr: 'Nous voulons cuisiner.' },
        { en: 'They can\'t come.', fr: 'Ils ne peuvent pas venir.' }
      ]
    },
    {
      type: 'write', skill: 'PE', title: 'Un dîner chez moi', minWords: 40,
      prompt: '<p>You are cooking for friends on Saturday. Write a message (40–50 words) to a friend: what you\'re going to cook, and ask them to buy some items (with quantities). Say what you don\'t have.</p>',
      checklist: ['Partitive du/de la/des', '3 quantities (un kilo de…)', 'Negation with de', 'Tu peux… ? request'],
      model: 'Salut Léa !\nSamedi, je fais un curry pour mes amis. J\'ai du riz et des oignons, mais je n\'ai pas de tomates. Tu peux acheter un kilo de tomates, une bouteille de jus de fruits et du pain, s\'il te plaît ? Je n\'ai pas de dessert non plus !\nMerci, à samedi !'
    }
  ]
});
