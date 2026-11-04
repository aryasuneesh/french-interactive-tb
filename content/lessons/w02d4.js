FTB.content.register({
  id: 'w02d4', week: 2, day: 4, level: 'A1.2', minutes: 45,
  title: 'Au café',
  subtitle: 'Ordering, prices, every number from 100 up, ce / cet / cette / ces',
  goals: [
    'Order food and drinks politely, ask for the bill',
    'Understand prices and big numbers',
    'Point to things with ce / cet / cette / ces'
  ],
  sections: [
    {
      type: 'dialogue', skill: 'CO', title: 'Une table pour deux',
      scene: 'Ravi and Léa sit at a café terrace. The waiter uses vous.',
      lines: [
        { who: 'Serveur', fr: 'Bonjour, vous désirez ?', en: 'Hello, what would you like?' },
        { who: 'Léa', fr: 'Pour moi, un café crème, s\'il vous plaît.', en: 'For me, a white coffee, please.' },
        { who: 'Ravi', fr: 'Et moi, je voudrais un thé à la menthe. Et ce gâteau, qu\'est-ce que c\'est ?', en: 'And I\'d like a mint tea. And this cake, what is it?' },
        { who: 'Serveur', fr: 'C\'est une tarte aux pommes maison. Elle est excellente.', en: 'It\'s a homemade apple tart. It\'s excellent.' },
        { who: 'Ravi', fr: 'Alors une part, s\'il vous plaît. Elle coûte combien ?', en: 'Then a slice, please. How much is it?' },
        { who: 'Serveur', fr: 'Quatre euros quatre-vingts.', en: 'Four euros eighty.' },
        { who: 'Léa', fr: 'Excusez-moi, on peut avoir de l\'eau aussi ?', en: 'Excuse me, can we have some water as well?' },
        { who: 'Serveur', fr: 'Bien sûr, une carafe d\'eau.', en: 'Of course, a jug of water.' },
        { who: 'Ravi', fr: 'L\'addition, s\'il vous plaît !', en: 'The bill, please!' },
        { who: 'Serveur', fr: 'Ça fait onze euros cinquante. Vous payez par carte ?', en: 'That\'s eleven fifty. Paying by card?' }
      ]
    },
    {
      type: 'vocab', title: 'Au café, au restaurant',
      items: [
        { fr: 'Vous désirez ?', en: 'What would you like? (waiter)' },
        { fr: 'Pour moi, un café, s\'il vous plaît.', en: 'For me, a coffee, please.' },
        { fr: 'un café / un café crème', en: 'an espresso / a white coffee' },
        { fr: 'un thé', en: 'a tea' },
        { fr: 'un jus d\'orange', en: 'an orange juice' },
        { fr: 'une carafe d\'eau', en: 'a jug of (free tap) water' },
        { fr: 'un croissant', en: 'a croissant' },
        { fr: 'un sandwich au jambon', en: 'a ham sandwich' },
        { fr: 'une salade', en: 'a salad' },
        { fr: 'la carte / le menu', en: 'the menu / the set menu', note: 'le menu = fixed-price set meal!' },
        { fr: 'le plat du jour', en: 'today\'s special' },
        { fr: 'l\'entrée, le plat, le dessert', en: 'starter, main course, dessert', note: 'entrée = starter, not main' },
        { fr: 'Qu\'est-ce que c\'est ?', en: 'What is it?' },
        { fr: 'L\'addition, s\'il vous plaît.', en: 'The bill, please.' },
        { fr: 'payer par carte / en espèces', en: 'to pay by card / in cash' },
        { fr: 'C\'est combien ? / Ça coûte combien ?', en: 'How much is it?' },
        { fr: 'Excusez-moi !', en: 'Excuse me! (to call the waiter)' }
      ]
    },
    {
      type: 'grammar', title: 'Les démonstratifs et les prix',
      html: `<table class="conj"><tr><th></th><th>demonstrative</th><th>example</th></tr>
        <tr><td>masc.</td><td><b>ce</b></td><td>ce gâteau</td></tr>
        <tr><td>masc. + vowel / silent h</td><td><b>cet</b></td><td>cet hôtel, cet ami</td></tr>
        <tr><td>fem.</td><td><b>cette</b></td><td>cette tarte</td></tr>
        <tr><td>plural</td><td><b>ces</b></td><td>ces croissants</td></tr></table>
        <p>cet and cette sound the same [sɛt]. To distinguish "this" vs "that": add <b>-ci / -là</b>: <i>ce gâteau-ci, ce gâteau-là</i>.</p>
        <h3>Prices</h3>
        <p>4,80 € = <i>quatre euros quatre-vingts</i> (or <i>quatre quatre-vingts</i>). French uses a <b>comma</b> for decimals and a space for thousands: 1 250,50 €.</p>`
    },
    {
      type: 'numbers', title: 'Les nombres 100–999', from: 100, to: 999, group: 100,
      html: `<p>Every number from 100 to 999, as used in France. Open each block of a hundred. Everything is <b>hundreds + the 0–99 you already know</b>: <i>cent</i> + <i>quatre-vingt-dix-neuf</i> = 199.</p>
        <ul><li><b>100</b> = <i>cent</i> — never "un cent". 101 = <i>cent un</i> (no "et"), 121 = <i>cent vingt et un</i>.</li>
        <li><b>200, 300 … 900</b> take an <b>s</b>: <i>deux cent<b>s</b>, neuf cent<b>s</b></i> — but lose it as soon as another number follows: <i>deux cent cinquante</i>.</li>
        <li>Same for <b>80</b>: <i>quatre-vingt<b>s</b></i> alone, <i>quatre-vingt-un</i>, <i>cent quatre-vingts</i>, <i>cent quatre-vingt-trois</i>.</li>
        <li>Hyphens only inside 17–99; spaces around <i>cent</i>: <i>trois cent soixante-quinze</i>.</li></ul>`
    },
    {
      type: 'numbers', title: 'Les milliers et les millions',
      list: [1000, 1001, 1010, 1100, 1200, 1500, 1789, 1999, 2000, 2026, 2027, 2100, 3000, 5000, 9999, 10000, 21000, 70000, 80000, 99000, 100000, 101000, 180000, 200000, 250000, 999999, 1000000, 1500000, 2000000, 80000000, 200000000, 1000000000],
      html: `<p>Above 1000 the system just repeats: <b>[number] mille [rest]</b>, <b>[number] million(s) [rest]</b>.</p>
        <ul><li><b>mille</b> never takes an s and never has "un" before it: <i>mille, deux mille, dix mille</i>.</li>
        <li>Before <i>mille</i>, <i>cents</i> and <i>quatre-vingts</i> lose their s: <i>deux cent mille, quatre-vingt mille</i>.</li>
        <li><b>million</b> and <b>milliard</b> (billion) are nouns: <i>un million, deux million<b>s</b>, deux cent<b>s</b> millions</i>. Followed by a noun they need <b>de</b>: <i>un million <b>d'</b>habitants</i>.</li>
        <li>Years are read like ordinary numbers: <i>2026 = deux mille vingt-six</i>, <i>1789 = mille sept cent quatre-vingt-neuf</i> (also heard: <i>dix-sept cent quatre-vingt-neuf</i>).</li>
        <li>Written: a space every three digits (<i>1 500 000</i>), comma for decimals (<i>2,5</i>).</li></ul>`
    },
    {
      type: 'numberlab', title: 'Entraîneur de nombres',
      html: `<p>Every other number, up to 999 999 999: type it and hear it. Then train your ear: the DELF listening paper constantly asks for prices, phone numbers, dates and addresses. Do 10 a day in the 70–99 zone until it's automatic.</p>`
    },
    {
      type: 'exercise', kind: 'mcq', title: 'ce, cet, cette ou ces ?',
      items: [
        { q: 'Je voudrais ___ croissant.', options: ['ce', 'cet', 'cette'], answer: 0 },
        { q: '___ hôtel est cher.', options: ['Ce', 'Cet', 'Cette'], answer: 1 },
        { q: '___ salade est excellente.', options: ['Ce', 'Cet', 'Cette'], answer: 2 },
        { q: 'Combien coûtent ___ gâteaux ?', options: ['ce', 'ces', 'cette'], answer: 1 },
        { q: '___ ami est français.', options: ['Ce', 'Cet', 'Cette'], answer: 1 },
        { q: 'Tu aimes ___ restaurant ?', options: ['ce', 'cet', 'ces'], answer: 0 }
      ]
    },
    {
      type: 'exercise', kind: 'mcq', title: 'Combien ? (écoute)', skill: 'CO',
      items: [
        { audio: 'Ça fait onze euros cinquante.', options: ['11,50 €', '15,50 €', '11,15 €'], answer: 0 },
        { audio: 'Le menu est à vingt-quatre euros quatre-vingt-dix.', options: ['24,90 €', '24,19 €', '20,90 €'], answer: 0 },
        { audio: 'Le loyer est de six cent soixante-quinze euros.', options: ['675 €', '665 €', '575 €'], answer: 0 },
        { audio: 'Le billet d\'avion coûte mille deux cents euros.', options: ['1 002 €', '1 200 €', '2 100 €'], answer: 1 },
        { audio: 'J\'habite au trois cent quatre-vingt-dix-huit, rue de la Paix.', options: ['398', '378', '298'], answer: 0 }
      ]
    },
    {
      type: 'exercise', kind: 'dictation', title: 'Dictée de prix', skill: 'CO',
      items: [
        { fr: 'trois euros cinquante', alt: '3,50 €|3,50|3.50' },
        { fr: 'deux cents', alt: '200' },
        { fr: 'mille cinq cents', alt: '1500|1 500' },
        { fr: 'quatre-vingt-dix-neuf euros', alt: '99 €|99' }
      ]
    },
    {
      type: 'exercise', kind: 'order', title: 'Commande au café',
      items: [
        { en: 'For me, a mint tea, please.', answer: 'Pour moi, un thé à la menthe, s\'il vous plaît.' },
        { en: 'How much does this cake cost?', answer: 'Combien coûte ce gâteau ?' },
        { en: 'Can we pay by card?', answer: 'On peut payer par carte ?' }
      ]
    },
    {
      type: 'drill', title: 'Audio drill — au café',
      items: [
        { en: 'What would you like? (waiter)', fr: 'Vous désirez ?' },
        { en: 'For me, a coffee, please.', fr: 'Pour moi, un café, s\'il vous plaît.' },
        { en: 'I\'d like a mint tea.', fr: 'Je voudrais un thé à la menthe.' },
        { en: 'This cake, what is it?', fr: 'Ce gâteau, qu\'est-ce que c\'est ?' },
        { en: 'How much is this tart?', fr: 'Combien coûte cette tarte ?' },
        { en: 'Can we have some water?', fr: 'On peut avoir de l\'eau ?' },
        { en: 'The bill, please.', fr: 'L\'addition, s\'il vous plaît.' },
        { en: 'Can I pay by card?', fr: 'Je peux payer par carte ?' },
        { en: 'Eleven euros fifty.', fr: 'Onze euros cinquante.' },
        { en: 'Two hundred euros.', fr: 'Deux cents euros.' },
        { en: 'One thousand five hundred.', fr: 'Mille cinq cents.' },
        { en: 'This hotel is expensive.', fr: 'Cet hôtel est cher.' },
        { en: 'What\'s today\'s special?', fr: 'Quel est le plat du jour ?' }
      ]
    },
    {
      type: 'speak', skill: 'PO', title: 'DELF A1 — dialogue simulé : au café',
      prompt: `<p>DELF A1 oral part 3 is a role-play with the examiner. Play both roles out loud, or better, ask a friend to be the waiter. <b>Situation:</b> you are at a café with a friend. Order drinks and something to eat, ask what a dish is, ask the price, ask for water, then ask for the bill and pay.</p>`,
      checklist: ['Bonjour + vous throughout', 'je voudrais / pour moi', 'One question with ce/cette', 'Asked a price and understood the answer', 'Merci, au revoir'],
      model: 'Bonjour ! Pour moi, un jus d\'orange, s\'il vous plaît, et pour mon amie, un café crème.\nQu\'est-ce que c\'est, cette salade ? … D\'accord, une salade, s\'il vous plaît.\nElle coûte combien ? … Très bien.\nExcusez-moi, on peut avoir une carafe d\'eau ?\nL\'addition, s\'il vous plaît. Je peux payer par carte ? Merci, au revoir !'
    },
    {
      type: 'culture', title: 'Au café en France',
      html: `<p>Ordering "un café" gets you an <b>espresso</b>. Tap water is free: ask for <i>une carafe d'eau</i>. Service is included in prices (<i>service compris</i>); leaving a euro or two is a kind extra, not an obligation. Prices can be higher at the terrace than at the counter (<i>au comptoir</i>).</p>`
    }
  ]
});
