// French A1.1 Exam Prep — Day 4: Leçons 7 & 8 (Bon appétit ! + Ça coûte combien ?)
FTB.content.register({
  id: 'a11d4', week: 1, day: 4, level: 'A1.1', minutes: 75,
  title: 'A1.1 Jour 4 : Bon appétit & Ça coûte combien ?',
  subtitle: 'Leçons 7–8 : manger, boire, partitifs (du/de la/de l\'/des), Est-ce que, Je voudrais, combien/comment, prix & nombres 32–100',
  goals: [
    'Conjugate manger (nous mangeons), boire, acheter (j\'achète), coûter, payer',
    'Use partitive articles (du, de la, de l\', des) for food and drinks',
    'Ask yes/no questions with Est-ce que… ? and price/payment questions with combien / comment',
    'Order politely with Je voudrais… s\'il vous plaît and understand prices (0–100 €)'
  ],
  sections: [
    {
      type: 'intro',
      html: `<p><b>Day 4 of 5 (Sat — Weekend Deep Dive):</b> Covers <b>Leçon 7 (Bon appétit !)</b> and <b>Leçon 8 (Ça coûte combien ?)</b>. Pay special attention to <b>partitive articles</b> (<i>du, de la, de l', des</i>), <b>boire</b>, <b>Je voudrais…</b>, and <b>numbers/prices up to 100</b>.</p>`
    },
    {
      type: 'dialogue', skill: 'CO', title: 'À la boulangerie et au marché',
      scene: 'A customer buys bread and pastries, then asks about fruit prices at the market.',
      lines: [
        { who: 'Boulangère', fr: 'Bonjour monsieur ! Vous désirez ?', en: 'Hello sir! What would you like?' },
        { who: 'Client', fr: 'Bonjour madame, je voudrais une baguette et deux croissants, s\'il vous plaît.', en: 'Hello madam, I would like a baguette and two croissants, please.' },
        { who: 'Boulangère', fr: 'Voilà. Ça fait trois euros vingt, s\'il vous plaît. Vous payez comment ?', en: 'Here you go. That\'s 3.20 €, please. How are you paying?' },
        { who: 'Client', fr: 'En espèces, s\'il vous plaît. Merci !', en: 'In cash, please. Thank you!' },
        { who: 'Commerçant', fr: 'Et avec ceci ? Vous voulez du raisin ou des bananes ?', en: 'And with this? Do you want some grapes or bananas?' },
        { who: 'Client', fr: 'Les bananes coûtent combien ?', en: 'How much do the bananas cost?' },
        { who: 'Commerçant', fr: 'Elles coûtent trois euros le kilo.', en: 'They cost three euros a kilo.' },
        { who: 'Client', fr: 'Alors je voudrais du raisin et trois bananes. Je paye par carte bancaire.', en: 'Then I\'d like some grapes and three bananas. I\'ll pay by bank card.' }
      ]
    },
    {
      type: 'vocab', title: 'Leçon 7 : Aliments, boissons & repas',
      items: [
        { fr: 'du pain / du riz / des pâtes / des pommes de terre', en: 'bread / rice / pasta / potatoes' },
        { fr: 'du poulet / du bœuf / du mouton / de la viande / du poisson', en: 'chicken / beef / mutton / meat / fish' },
        { fr: 'du fromage / un œuf (des œufs) / du gâteau / de la tarte / un yaourt', en: 'cheese / egg(s) / cake / tart / yogurt' },
        { fr: 'une pomme / une banane / une orange / une fraise / un citron / du raisin', en: 'apple / banana / orange / strawberry / lemon / grapes' },
        { fr: 'une tomate / une carotte / une courgette / un poivron / une aubergine / une salade', en: 'tomato / carrot / zucchini / pepper / eggplant / salad' },
        { fr: 'de l\'eau / du jus d\'orange / du café / du thé / du lait', en: 'water / orange juice / coffee / tea / milk' },
        { fr: 'le petit déjeuner / le déjeuner / le dîner', en: 'breakfast / lunch / dinner' },
        { fr: 'une entrée / un plat / un dessert', en: 'starter / main course / dessert' },
        { fr: 'J\'ai faim. / J\'ai soif.', en: 'I am hungry. / I am thirsty.' }
      ]
    },
    {
      type: 'vocab', title: 'Leçon 8 : Commerces, achats & paiement',
      items: [
        { fr: 'la boulangerie / la boucherie / la poissonnerie / la fromagerie', en: 'bakery / butcher / fishmonger / cheese shop' },
        { fr: 'l\'épicerie / le marché / le magasin / le centre commercial', en: 'grocery / market / shop / shopping mall' },
        { fr: 'Ça coûte combien ? / Ça fait combien ?', en: 'How much does it cost? / How much is the total?' },
        { fr: 'C\'est cher. / Ce n\'est pas cher.', en: 'It\'s expensive. / It\'s not expensive.' },
        { fr: 'Vous payez comment ?', en: 'How are you paying?' },
        { fr: 'en espèces / par carte bancaire / par chèque', en: 'in cash / by bank card / by cheque' },
        { fr: 'Je voudrais… s\'il vous plaît.', en: 'I would like… please. (polite conditional)' }
      ]
    },
    {
      type: 'grammar', title: 'Grammaire : Partitifs, Manger/Boire/Acheter/Payer, Est-ce que, Combien/Comment',
      html: `<table class="conj">
        <tr><th></th><th>manger</th><th>boire</th><th>acheter</th><th>payer</th></tr>
        <tr><td>je / j'</td><td>mange</td><td>bois</td><td>ach<b>è</b>te</td><td>paye</td></tr>
        <tr><td>tu</td><td>manges</td><td>bois</td><td>ach<b>è</b>tes</td><td>payes</td></tr>
        <tr><td>il / elle</td><td>mange</td><td>boit</td><td>ach<b>è</b>te</td><td>paye</td></tr>
        <tr><td>nous</td><td>mang<b>e</b>ons</td><td>buvons</td><td>achetons</td><td>payons</td></tr>
        <tr><td>vous</td><td>mangez</td><td>buvez</td><td>achetez</td><td>payez</td></tr>
        <tr><td>ils / elles</td><td>mangent</td><td>boivent</td><td>ach<b>è</b>tent</td><td>payent</td></tr>
      </table>
      <div class="box"><b>Partitive articles (unspecified quantity):</b> <b>du</b> + masc. (<i>du pain</i>), <b>de la</b> + fem. (<i>de la viande</i>), <b>de l'</b> + vowel/h (<i>de l'eau</i>), <b>des</b> + plural (<i>des pâtes</i>).<br>
      ⚠️ After <b>aimer / adorer / détester</b>, keep <b>le / la / l' / les</b>: <i>J'aime <u>le</u> fromage, je mange <u>du</u> fromage.</i></div>
      <div class="box"><b>Questions:</b> <b>Est-ce que</b> + subject + verb (<i>Est-ce que tu bois du thé ? Est-ce qu'il mange ?</i>). <b>Combien</b> = price/quantity (<i>Ça coûte combien ?</i>). <b>Comment</b> = payment method (<i>Vous payez comment ?</i>).</div>`
    },
    {
      type: 'numbers', title: 'Les nombres 32–100 (prix et âges)', from: 32, to: 100, group: 20,
      html: `<p>Review 32–69 (from Leçon 8) and 70–100: <b>70</b> = soixante-dix (60+10), <b>80</b> = quatre-vingts (4×20), <b>90</b> = quatre-vingt-dix (4×20+10), <b>100</b> = cent.</p>`
    },
    {
      type: 'exercise', kind: 'fill', title: 'Partitifs (du, de la, de l\', des) vs Définis (le, la, l\', les)', skill: 'PE',
      items: [
        { q: 'Le matin, je mange ___ pain et je bois ___ café.', answer: ['du', 'du'] },
        { q: 'Tu aimes ___ fromage ? — Oui, je mange ___ fromage tous les jours.', answer: ['le', 'du'], explain: 'aimer → le; manger → du.' },
        { q: 'Elle boit ___ eau et ___ jus d\'orange.', answer: ['de l\'', 'du'] },
        { q: 'Nous achetons ___ viande et ___ courgettes.', answer: ['de la', 'des'] },
        { q: 'Est-ce que vous avez ___ tarte aux pommes ?', answer: 'de la' }
      ]
    },
    {
      type: 'exercise', kind: 'fill', title: 'Conjuguez : manger, boire, acheter, payer, vouloir', skill: 'PE',
      items: [
        { q: 'Nous ___ (manger) au restaurant et nous ___ (boire) de l\'eau.', answer: ['mangeons', 'buvons'] },
        { q: 'Ils ___ (boire) du thé et ils ___ (manger) des fruits.', answer: ['boivent', 'mangent'] },
        { q: 'J\'___ (acheter) deux baguettes et je ___ (payer) par carte.', answer: ['achète', 'paye'] },
        { q: 'Bonjour madame, je ___ (vouloir, politesse) un kilo de tomates, s\'il vous plaît.', answer: 'voudrais' }
      ]
    },
    {
      type: 'exercise', kind: 'mcq', title: 'Combien ou Comment ? · Quel commerce ?',
      items: [
        { q: '— Vous payez ___ ? — En espèces.', options: ['combien', 'comment'], answer: 1 },
        { q: '— Les pommes coûtent ___ ? — Deux euros le kilo.', options: ['combien', 'comment'], answer: 0 },
        { q: 'Où est-ce qu\'on achète du poisson ?', options: ['à la boulangerie', 'à la boucherie', 'à la poissonnerie'], answer: 2 },
        { q: 'Où est-ce qu\'on achète une baguette et des croissants ?', options: ['à la fromagerie', 'à la boulangerie', 'à l\'épicerie'], answer: 1 }
      ]
    },
    {
      type: 'exercise', kind: 'dictation', title: 'Dictée de prix', skill: 'CO',
      items: [
        { fr: 'quinze euros quarante', alt: '15,40 €|15.40 €|15 euros 40' },
        { fr: 'dix-huit euros trente', alt: '18,30 €|18.30 €|18 euros 30' },
        { fr: 'soixante-quatre euros cinquante', alt: '64,50 €|64.50 €|64 euros 50' },
        { fr: 'quatre-vingt-douze euros', alt: '92 €|92 euros' }
      ]
    },
    {
      type: 'listening', skill: 'CO', title: 'Compréhension orale : Au restaurant universitaire',
      script: [
        { who: 'Serveur', fr: 'Bonjour ! Vous prenez une entrée et un plat ?' },
        { who: 'Étudiante', fr: 'Oui, je voudrais de la salade en entrée, et du poulet avec du riz en plat, s\'il vous plaît.' },
        { who: 'Serveur', fr: 'Vous buvez quelque chose ? De l\'eau, du jus de pomme ?' },
        { who: 'Étudiante', fr: 'De l\'eau, merci. Et un yaourt en dessert ! Ça fait combien ?' },
        { who: 'Serveur', fr: 'Ça fait six euros cinquante. Vous payez par carte ?' },
        { who: 'Étudiante', fr: 'Oui, par carte bancaire.' }
      ],
      questions: [
        { q: 'Que prend l\'étudiante en entrée ?', options: ['des carottes', 'de la salade', 'du fromage'], answer: 1 },
        { q: 'Que boit-elle ?', options: ['du jus d\'orange', 'du café', 'de l\'eau'], answer: 2 },
        { q: 'Combien coûte le repas ?', options: ['6,50 €', '16,50 €', '5,60 €'], answer: 0 }
      ]
    },
    {
      type: 'drill', title: 'Pimsleur Audio Drill — Leçons 7 & 8',
      items: [
        { en: 'I am hungry and I am thirsty.', fr: 'J\'ai faim et j\'ai soif.' },
        { en: 'Do you eat fish? (Est-ce que)', fr: 'Est-ce que vous mangez du poisson ?' },
        { en: 'I drink water and orange juice.', fr: 'Je bois de l\'eau et du jus d\'orange.' },
        { en: 'We eat pasta and cheese.', fr: 'Nous mangeons des pâtes et du fromage.' },
        { en: 'I would like a baguette, please.', fr: 'Je voudrais une baguette, s\'il vous plaît.' },
        { en: 'How much does it cost?', fr: 'Ça coûte combien ?' },
        { en: 'It is 48 euros 10.', fr: 'Ça fait quarante-huit euros dix.' },
        { en: 'How are you paying?', fr: 'Vous payez comment ?' },
        { en: 'I pay by bank card.', fr: 'Je paye par carte bancaire.' },
        { en: 'I pay in cash.', fr: 'Je paye en espèces.' }
      ]
    }
  ]
});
