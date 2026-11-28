// French A1.1 Exam Prep — Les articles : indéfini, défini, partitif, contracté, et « pas de ».
// Scope = Bonjour et bienvenue A1.1 L2 (un/une/des), L5 (le/la/l'/les), L6 (au/à la/à l'), L7 (du/de la/de l'/des)
// + Grammaire essentielle A1 ch.5, 6, 8, 18 from the course folder. All example sentences are original.
FTB.content.register({
  id: 'a11d8', week: 1, day: 8, level: 'A1.1', minutes: 50,
  title: 'A1.1 Grammaire : tous les articles (un, le, du… et pas de)',
  subtitle: 'Indéfini vs défini vs partitif, which verbs take which, contracted articles, and the « pas de » rule',
  goals: [
    'Choose between un/une/des, le/la/l\'/les and du/de la/de l\'/des every time',
    'Know which verbs trigger the definite article and which trigger indefinite/partitive',
    'Turn articles into de / d\' after a negative (je ne mange pas de viande)',
    'Use au / à la / à l\' / aux and du / de la / de l\' / des after à and de'
  ],
  sections: [
    {
      type: 'intro',
      html: `<p>French nouns almost never stand alone: they need an article. At A1.1 you need <b>five families</b>. The whole trick is one question: <b>am I talking about the thing in general, about one countable thing, or about some amount of a mass?</b></p>
      <table class="conj">
        <tr><th></th><th>masc. sing.</th><th>fém. sing.</th><th>voyelle / h</th><th>pluriel</th><th>use</th></tr>
        <tr><td><b>Indéfini</b> (L2)</td><td>un</td><td>une</td><td>un / une</td><td>des</td><td>one (or several) <i>countable</i> thing(s), not identified: <i>un stylo, des pommes</i></td></tr>
        <tr><td><b>Défini</b> (L5)</td><td>le</td><td>la</td><td>l'</td><td>les</td><td>a thing <i>in general</i> or a <i>known / specific</i> thing: <i>J'aime le café. Le livre de Lina.</i></td></tr>
        <tr><td><b>Partitif</b> (L7)</td><td>du</td><td>de la</td><td>de l'</td><td>des</td><td><i>some</i>, an unmeasured part of a <i>mass</i>: <i>du pain, de l'eau</i></td></tr>
        <tr><td><b>Négation</b></td><td colspan="3">de / d' (every gender)</td><td>de / d'</td><td>replaces un/une/des and du/de la/de l' after <i>ne … pas</i>: <i>pas de pain</i></td></tr>
        <tr><td><b>Contracté</b> (L6)</td><td>au / du</td><td>à la / de la</td><td>à l' / de l'</td><td>aux / des</td><td>à + le = au, de + le = du: <i>Je vais au cinéma.</i></td></tr>
      </table>`
    },
    {
      type: 'grammar', title: '1 · L\'article indéfini : un, une, des (Leçon 2)',
      html: `<p>For something <b>countable</b> that the listener doesn't know yet: "a/an", "some (several)".</p>
      <ul><li><i>J'ai <b>un</b> stylo et <b>une</b> trousse.</i></li><li><i>Il y a <b>des</b> étudiants dans la classe.</i></li><li><i>C'est <b>un</b> livre de français.</i></li></ul>
      <div class="box"><b>Liaison:</b> un_ordinateur [n], des_étudiants [z]. <b>Plural:</b> + s (un livre → des livres), -eau → -eaux (un tableau → des tableaux).</div>
      <div class="box warn"><b>No article</b> for a profession or nationality after être: <i>Je suis <s>un</s> étudiant. Elle est <s>une</s> infirmière.</i> But <i>C'est <b>un</b> étudiant.</i> (c'est + article).</div>`
    },
    {
      type: 'grammar', title: '2 · L\'article défini : le, la, l\', les (Leçon 5)',
      html: `<p>Two uses:</p>
      <ol><li><b>General meaning</b>: the category as a whole. This is why <b>verbs of taste</b> always take le/la/l'/les: <i>J'aime <b>le</b> chocolat</i> = I like chocolate (in general).</li>
      <li><b>Specific / known</b> thing: <i><b>Le</b> professeur est suisse. <b>La</b> gare est loin. <b>Les</b> livres de Lily.</i></li></ol>
      <div class="box">Also with: <b>days = every</b> (<i><b>le</b> dimanche</i> = on Sundays), <b>prices per unit</b> (<i>trois euros <b>le</b> kilo</i>), <b>places in town</b> (<i>Où est <b>la</b> poste ?</i>), <b>languages as subjects</b> (<i><b>Le</b> français est difficile</i>).</div>
      <div class="box warn">l' before a vowel or silent h, for both genders: <i>l'eau (f.), l'hôtel (m.), l'équitation (f.)</i>.</div>`
    },
    {
      type: 'grammar', title: '3 · L\'article partitif : du, de la, de l\', des (Leçon 7)',
      html: `<p>"<b>Some</b>" of something you <b>don't count</b>: food, drink, materials, activities you <i>do</i>. In English you often say nothing ("I drink water"), but French needs the article.</p>
      <ul><li><i>Je mange <b>du</b> pain</i> (m.) · <i>de <b>la</b> viande</i> (f.) · <i>de <b>l'</b>eau</i> (vowel) · <i><b>des</b> pâtes</i> (plural mass)</i></li></ul>
      <div class="box"><b>Countable vs mass, same food:</b><br>
      <i>Je mange <b>une</b> pomme</i> (one whole apple) ↔ <i>Je mange <b>de la</b> tarte</i> (some tart, a slice)<br>
      <i>Je voudrais <b>un</b> café</i> (one cup) ↔ <i>Je bois <b>du</b> café</i> (coffee, some)<br>
      <i>J'achète <b>un</b> poulet</i> (a whole chicken) ↔ <i>Je mange <b>du</b> poulet</i> (some chicken meat)</div>
      <div class="box warn"><b>des</b> is both indefinite plural (<i>des stylos</i>, countable) and partitive plural (<i>des pâtes, des épinards</i>, mass). Same word, so no need to worry which one it is!</div>`
    },
    {
      type: 'grammar', title: '4 · Quel verbe → quel article ?',
      html: `<table class="conj">
        <tr><th>Verb group</th><th>Article</th><th>Examples</th></tr>
        <tr><td><b>Taste & opinion</b>: aimer, adorer, détester, préférer, ne pas aimer</td><td><b>le / la / l' / les</b> (défini)</td><td><i>J'adore <b>les</b> fraises. Je déteste <b>le</b> poisson. Tu aimes <b>la</b> danse ?</i></td></tr>
        <tr><td><b>Eating / drinking / buying / having / wanting</b>: manger, boire, acheter, prendre, avoir, vouloir (<i>je voudrais</i>), il y a, servir</td><td><b>du / de la / de l' / des</b> for a mass<br><b>un / une / des</b> for countable items</td><td><i>Je bois <b>de l'</b>eau. Il mange <b>du</b> riz et <b>une</b> banane. Vous avez <b>des</b> tomates ? Je voudrais <b>de la</b> salade.</i></td></tr>
        <tr><td><b>Countable objects</b>: avoir, il y a, c'est, chercher, acheter, regarder (a new thing)</td><td><b>un / une / des</b></td><td><i>J'ai <b>un</b> ordinateur. Il y a <b>une</b> piscine. C'est <b>un</b> cahier.</i></td></tr>
        <tr><td><b>Specific known thing</b>: any verb</td><td><b>le / la / l' / les</b></td><td><i>Je regarde <b>la</b> télévision. Vous traversez <b>la</b> place. J'écoute <b>le</b> professeur.</i></td></tr>
        <tr><td><b>faire</b> + sport / music / activity</td><td><b>du / de la / de l'</b></td><td><i>Je fais <b>du</b> sport, <b>de la</b> natation, <b>de l'</b>équitation.</i></td></tr>
        <tr><td><b>jouer à</b> + game / sport, <b>aller à</b> + place</td><td><b>au / à la / à l' / aux</b></td><td><i>Je joue <b>au</b> football. Je vais <b>à la</b> gare, <b>au</b> marché, <b>à l'</b>université.</i></td></tr>
        <tr><td><b>être</b> + profession / nationality</td><td><b>no article</b></td><td><i>Il est serveur. Je suis indienne.</i></td></tr>
      </table>
      <div class="box"><b>The classic exam pair:</b> <i>J'aime <b>le</b> café</i> (taste → défini) but <i>Je bois <b>du</b> café</i> (consumption → partitif). Same noun, different verb, different article.</div>`
    },
    {
      type: 'grammar', title: '5 · La négation : pas de / pas d\'',
      html: `<p>After <b>ne … pas</b>, <b>un, une, des, du, de la, de l'</b> all become <b>de</b> (or <b>d'</b> before a vowel). Logic: zero quantity, so no "a" and no "some".</p>
      <table class="conj">
        <tr><th>Affirmative</th><th>Negative</th></tr>
        <tr><td>J'ai <b>un</b> stylo.</td><td>Je n'ai pas <b>de</b> stylo.</td></tr>
        <tr><td>Il y a <b>une</b> piscine.</td><td>Il n'y a pas <b>de</b> piscine.</td></tr>
        <tr><td>Elle mange <b>des</b> pâtes.</td><td>Elle ne mange pas <b>de</b> pâtes.</td></tr>
        <tr><td>Je bois <b>du</b> café.</td><td>Je ne bois pas <b>de</b> café.</td></tr>
        <tr><td>Nous mangeons <b>de la</b> viande.</td><td>Nous ne mangeons pas <b>de</b> viande.</td></tr>
        <tr><td>Tu bois <b>de l'</b>eau.</td><td>Tu ne bois pas <b>d'</b>eau.</td></tr>
      </table>
      <div class="box warn"><b>Two exceptions — the article stays:</b><br>
      1. <b>Definite articles</b> never change: <i>J'aime <b>le</b> café → Je n'aime pas <b>le</b> café.</i><br>
      2. After <b>être</b>: <i>C'est <b>un</b> stylo → Ce n'est pas <b>un</b> stylo. Ce n'est pas <b>du</b> poisson, c'est <b>du</b> poulet.</i></div>`
    },
    {
      type: 'grammar', title: '6 · Les articles contractés : à + le, de + le',
      html: `<table class="conj">
        <tr><th></th><th>+ le</th><th>+ la</th><th>+ l'</th><th>+ les</th></tr>
        <tr><td><b>à</b></td><td><b>au</b> (au cinéma)</td><td>à la (à la gare)</td><td>à l' (à l'hôtel)</td><td><b>aux</b> (aux États-Unis)</td></tr>
        <tr><td><b>de</b></td><td><b>du</b> (près du parc)</td><td>de la (près de la poste)</td><td>de l' (loin de l'université)</td><td><b>des</b> (le prix des tomates)</td></tr>
      </table>
      <p>Only <b>le</b> and <b>les</b> merge. <b>la</b> and <b>l'</b> never do. Cities take <b>à</b> alone: <i>J'habite <b>à</b> Luxembourg.</i> Street numbers take <b>au</b>: <i>J'habite <b>au</b> 10, rue de la Gare.</i></p>
      <div class="box">Food flavours use à too: <i>une tarte <b>au</b> citron, une tarte <b>aux</b> fraises, une glace <b>à la</b> vanille.</i></div>`
    },
    {
      type: 'tip', title: '7 · Décision rapide en 3 questions',
      html: `<ol>
        <li><b>Is there ne … pas</b> (and the verb isn't être)? → <b>de / d'</b>. (Unless the article is le/la/l'/les — they stay.)</li>
        <li><b>Is it general or specific/known?</b> (after aimer/adorer/détester, or "the one we know") → <b>le / la / l' / les</b>.</li>
        <li><b>Can I count it?</b> Yes → <b>un / une / des</b>. No, it's a mass or "some" → <b>du / de la / de l' / des</b>.</li>
      </ol>
      <p>Then check gender (le/la → du/de la), vowel (l', de l', d'), and à/de contraction (au, du).</p>`
    },
    {
      type: 'vocab', title: 'Phrases modèles à retenir',
      items: [
        { fr: 'J\'aime le café, mais le matin je bois du thé.', en: 'I like coffee, but in the morning I drink tea.' },
        { fr: 'Je ne bois pas de café.', en: 'I don\'t drink coffee. (pas de)' },
        { fr: 'Je n\'aime pas le café.', en: 'I don\'t like coffee. (le stays)' },
        { fr: 'Je mange une pomme et de la tarte.', en: 'I eat an apple and some tart.' },
        { fr: 'Vous avez des tomates ? — Non, je n\'ai pas de tomates.', en: 'Do you have tomatoes? — No, I have no tomatoes.' },
        { fr: 'Je voudrais du pain et un croissant, s\'il vous plaît.', en: 'I\'d like some bread and a croissant, please.' },
        { fr: 'Ce n\'est pas du poisson, c\'est du poulet.', en: 'It isn\'t fish, it\'s chicken. (être: no pas de)' },
        { fr: 'Je fais du sport et je joue au basket.', en: 'I do sport and play basketball.' },
        { fr: 'Le dimanche, je vais au marché.', en: 'On Sundays I go to the market.' },
        { fr: 'Les tomates coûtent deux euros le kilo.', en: 'Tomatoes cost two euros a kilo.' },
        { fr: 'Elle est infirmière. C\'est une infirmière.', en: 'She\'s a nurse. (no article after il/elle est)' },
        { fr: 'Il n\'y a pas d\'eau.', en: 'There\'s no water. (d\' before vowel)' }
      ]
    },

    // ---------- Exercises ----------
    {
      type: 'exercise', kind: 'mcq', skill: 'CE', title: 'Ex. 1 · Défini, indéfini ou partitif ?',
      items: [
        { q: 'J\'adore ___ chocolat.', options: ['le', 'du', 'un'], answer: 0, explain: 'adorer = taste → défini.' },
        { q: 'Le matin, je bois ___ chocolat.', options: ['le', 'du', 'un'], answer: 1, explain: 'boire + mass → partitif.' },
        { q: 'Il y a ___ ordinateur sur la table.', options: ['l\'', 'de l\'', 'un'], answer: 2, explain: 'countable, new → indéfini.' },
        { q: '___ ordinateur de Tom est sur la table.', options: ['L\'', 'De l\'', 'Un'], answer: 0, explain: 'specific (Tom\'s) → défini.' },
        { q: 'Tu veux ___ eau ?', options: ['l\'', 'de l\'', 'une'], answer: 1 },
        { q: 'Je déteste ___ viande.', options: ['la', 'de la', 'une'], answer: 0 },
        { q: 'Elle mange ___ viande le soir.', options: ['la', 'de la', 'une'], answer: 1 },
        { q: 'J\'achète ___ baguette.', options: ['la', 'de la', 'une'], answer: 2, explain: 'one baguette, countable.' },
        { q: 'Nous mangeons ___ pâtes.', options: ['les', 'des', 'de'], answer: 1 },
        { q: 'Vous aimez ___ pâtes ?', options: ['les', 'des', 'de'], answer: 0 }
      ]
    },
    {
      type: 'exercise', kind: 'fill', skill: 'PE', title: 'Ex. 2 · Complétez avec du, de la, de l\' ou des',
      items: [
        { q: 'Je mange ___ riz.', answer: 'du' },
        { q: 'Tu bois ___ eau.', answer: 'de l\'' },
        { q: 'Il achète ___ fromage.', answer: 'du' },
        { q: 'Nous mangeons ___ salade.', answer: 'de la' },
        { q: 'Elles boivent ___ jus d\'orange.', answer: 'du' },
        { q: 'Vous avez ___ raisin ?', answer: 'du' },
        { q: 'Je voudrais ___ tarte, s\'il vous plaît.', answer: 'de la' },
        { q: 'Il mange ___ pommes de terre.', answer: 'des' },
        { q: 'On boit ___ lait au petit déjeuner.', answer: 'du' },
        { q: 'Je fais ___ équitation.', answer: 'de l\'' }
      ]
    },
    {
      type: 'exercise', kind: 'fill', skill: 'PE', title: 'Ex. 3 · Même nom, verbe différent',
      instructions: 'aimer/adorer/détester → le, la, l\', les · manger/boire/acheter/avoir → du, de la, de l\', des (or un/une)',
      items: [
        { q: 'J\'aime ___ poisson. Le vendredi, je mange ___ poisson.', answer: ['le', 'du'] },
        { q: 'Tu détestes ___ eau gazeuse ? Bois ___ eau plate !', answer: ['l\'', 'de l\''] },
        { q: 'Elle adore ___ fraises. Elle achète ___ fraises au marché.', answer: ['les', 'des'] },
        { q: 'Nous aimons ___ musique. Le soir, nous écoutons ___ musique.', answer: ['la', 'de la'] },
        { q: 'Il préfère ___ thé. Il boit ___ thé le matin.', answer: ['le', 'du'] },
        { q: 'Je n\'aime pas ___ viande, je ne mange pas ___ viande.', answer: ['la', 'de'] }
      ]
    },
    {
      type: 'exercise', kind: 'mcq', skill: 'CE', title: 'Ex. 4 · Un/une ou du/de la ? (comptable ou pas ?)',
      items: [
        { q: 'Je mange ___ banane.', options: ['une', 'de la'], answer: 0 },
        { q: 'Je mange ___ tarte aux pommes.', options: ['une', 'de la'], answer: 1, explain: 'A slice of tart = some → partitif. (Une tarte = a whole tart.)' },
        { q: 'Je voudrais ___ café, s\'il vous plaît. (one cup, in a café)', options: ['un', 'du'], answer: 0 },
        { q: 'Le matin, je bois ___ café.', options: ['un', 'du'], answer: 1 },
        { q: 'Il y a ___ œuf dans le frigo.', options: ['un', 'de l\''], answer: 0 },
        { q: 'Tu veux ___ fromage ?', options: ['un', 'du'], answer: 1 },
        { q: 'J\'achète ___ citron.', options: ['un', 'du'], answer: 0 },
        { q: 'Elle boit ___ jus de pomme.', options: ['un', 'du'], answer: 1 }
      ]
    },
    {
      type: 'exercise', kind: 'transform', skill: 'PE', title: 'Ex. 5 · Mettez à la forme négative (pas de / pas d\')',
      items: [
        { q: 'Je bois du café.', answer: 'Je ne bois pas de café.' },
        { q: 'Il mange de la viande.', answer: 'Il ne mange pas de viande.' },
        { q: 'Nous avons des tomates.', answer: 'Nous n\'avons pas de tomates.' },
        { q: 'Tu bois de l\'eau.', answer: 'Tu ne bois pas d\'eau.' },
        { q: 'J\'ai un ordinateur.', answer: 'Je n\'ai pas d\'ordinateur.' },
        { q: 'Il y a une piscine.', answer: 'Il n\'y a pas de piscine.' },
        { q: 'Elle aime le fromage.', answer: 'Elle n\'aime pas le fromage.', explain: 'Definite article stays!' },
        { q: 'C\'est un stylo.', answer: 'Ce n\'est pas un stylo.', explain: 'After être the article stays.' },
        { q: 'J\'achète des croissants.', answer: 'Je n\'achète pas de croissants.' },
        { q: 'Vous adorez les jeux vidéo.', answer: 'Vous n\'adorez pas les jeux vidéo.' }
      ]
    },
    {
      type: 'exercise', kind: 'transform', skill: 'PE', title: 'Ex. 6 · Répondez « non » à la question',
      items: [
        { q: 'Est-ce que vous avez du raisin ? → Non, …', answer: 'Non, je n\'ai pas de raisin.|Non, nous n\'avons pas de raisin.' },
        { q: 'Tu manges de la salade ? → Non, …', answer: 'Non, je ne mange pas de salade.' },
        { q: 'Tu aimes la salade ? → Non, …', answer: 'Non, je n\'aime pas la salade.' },
        { q: 'Il y a un supermarché ? → Non, …', answer: 'Non, il n\'y a pas de supermarché.' },
        { q: 'C\'est du poulet ? → Non, … (poisson)', answer: 'Non, ce n\'est pas du poulet, c\'est du poisson.' }
      ]
    },
    {
      type: 'exercise', kind: 'fill', skill: 'PE', title: 'Ex. 7 · Au, à la, à l\', aux, du, de la, de l\', des',
      items: [
        { q: 'Je vais ___ cinéma et ___ piscine.', answer: ['au', 'à la'] },
        { q: 'Elle travaille ___ hôtel Bienvenue.', answer: 'à l\'' },
        { q: 'Nous allons ___ États-Unis.', answer: 'aux' },
        { q: 'Il joue ___ football et ___ basket.', answer: ['au', 'au'] },
        { q: 'Je fais ___ natation et ___ sport.', answer: ['de la', 'du'] },
        { q: 'La poste est près ___ parc.', answer: 'du' },
        { q: 'Une tarte ___ citron, s\'il vous plaît.', answer: 'au' },
        { q: 'J\'habite ___ Luxembourg, ___ 4, rue Pasteur.', answer: ['à', 'au'] }
      ]
    },
    {
      type: 'exercise', kind: 'fill', skill: 'PE', title: 'Ex. 8 · Tout mélangé : le bon article (ou rien)',
      items: [
        { q: 'C\'est ___ ingénieur.', answer: 'un' },
        { q: '___ ingénieur est canadien.', answer: 'l\'' },
        { q: 'Les bananes coûtent trois euros ___ kilo.', answer: 'le' },
        { q: '___ samedi, je vais au marché. (every Saturday)', answer: 'le' },
        { q: 'Au petit déjeuner, je mange ___ pain et ___ œuf.', answer: ['du', 'un'] },
        { q: 'Je n\'ai pas ___ trousse.', answer: 'de' },
        { q: 'Vous avez ___ enfants ?', answer: 'des' },
        { q: 'Elle déteste ___ randonnée.', answer: 'la' },
        { q: 'Il n\'y a pas ___ université ici.', answer: 'd\'' }
      ]
    },
    {
      type: 'exercise', kind: 'transform', skill: 'PE', title: 'Ex. 9 · Trouvez l\'erreur et corrigez la phrase',
      items: [
        { q: 'J\'aime du chocolat.', answer: 'J\'aime le chocolat.' },
        { q: 'Je bois le thé le matin. (habit, some tea)', answer: 'Je bois du thé le matin.' },
        { q: 'Je ne mange pas du poisson.', answer: 'Je ne mange pas de poisson.' },
        { q: 'Il est un serveur.', answer: 'Il est serveur.|C\'est un serveur.' },
        { q: 'Je vais à le supermarché.', answer: 'Je vais au supermarché.' },
        { q: 'Tu bois de la eau ?', answer: 'Tu bois de l\'eau ?' },
        { q: 'Nous n\'avons pas des stylos.', answer: 'Nous n\'avons pas de stylos.' },
        { q: 'Je déteste de la viande.', answer: 'Je déteste la viande.' }
      ]
    },
    {
      type: 'exercise', kind: 'translate', skill: 'PE', title: 'Ex. 10 · Traduisez',
      items: [
        { q: 'I drink water.', answer: 'Je bois de l\'eau.' },
        { q: 'I like water.', answer: 'J\'aime l\'eau.' },
        { q: 'I don\'t eat meat.', answer: 'Je ne mange pas de viande.' },
        { q: 'I would like a croissant and some cheese, please.', answer: 'Je voudrais un croissant et du fromage, s\'il vous plaît.' },
        { q: 'Do you have any grapes? (formal)', answer: 'Vous avez du raisin ?|Est-ce que vous avez du raisin ?' },
        { q: 'She hates fish but she eats chicken.', answer: 'Elle déteste le poisson mais elle mange du poulet.' }
      ]
    },
    {
      type: 'listening', skill: 'CO', title: 'Ex. 11 · Compréhension orale : Le petit déjeuner de Karim',
      script: [
        { who: 'Julie', fr: 'Karim, qu\'est-ce que tu manges le matin ?' },
        { who: 'Karim', fr: 'Je mange du pain avec du fromage et une orange. Je n\'aime pas les croissants.' },
        { who: 'Julie', fr: 'Et tu bois du café ?' },
        { who: 'Karim', fr: 'Non, je ne bois pas de café. J\'adore le thé ! Je bois du thé et de l\'eau.' },
        { who: 'Julie', fr: 'Moi, je ne mange pas de pain le matin. Je mange des fruits et un yaourt.' }
      ],
      questions: [
        { q: 'Karim mange…', options: ['du pain, du fromage et une orange', 'des croissants et du fromage', 'des fruits et un yaourt'], answer: 0 },
        { q: 'Karim n\'aime pas…', options: ['le thé', 'les croissants', 'le fromage'], answer: 1 },
        { q: 'Karim boit…', options: ['du café', 'du thé et de l\'eau', 'du jus d\'orange'], answer: 1 },
        { q: 'Julie mange…', options: ['du pain', 'des fruits et un yaourt', 'du fromage'], answer: 1 }
      ]
    },
    {
      type: 'reading', skill: 'CE', title: 'Ex. 12 · Compréhension écrite : Le menu du restaurant universitaire',
      text: `<div class="box"><b>Menu du mardi — Restaurant universitaire</b><br>
      <b>Entrée :</b> salade de tomates ou soupe de légumes<br>
      <b>Plat :</b> poulet avec du riz <i>ou</i> poisson avec des pommes de terre<br>
      <b>Plat végétarien :</b> pâtes aux courgettes (pas de viande, pas de poisson)<br>
      <b>Dessert :</b> un yaourt, une pomme ou de la tarte au citron<br>
      <b>Boissons :</b> de l'eau (gratuite), du jus d'orange (1,20 €)<br>
      <i>Attention : il n'y a pas de café le mardi.</i></div>`,
      questions: [
        { q: 'Avec le poulet, il y a…', options: ['des pommes de terre', 'du riz', 'des pâtes'], answer: 1 },
        { q: 'Le plat végétarien, c\'est…', options: ['du poisson', 'des pâtes aux courgettes', 'du poulet'], answer: 1 },
        { q: 'Le mardi, on ne peut pas boire…', options: ['d\'eau', 'de jus d\'orange', 'de café'], answer: 2 },
        { q: 'Qu\'est-ce qui est gratuit ?', options: ['l\'eau', 'le jus d\'orange', 'la tarte'], answer: 0 }
      ]
    },
    {
      type: 'write', skill: 'PE', title: 'Ex. 13 · Production écrite : vos goûts et vos repas (40 mots)',
      minWords: 35,
      prompt: `<p>Write about what you like, what you eat and drink, and what you don't eat. Use <b>all four</b>: le/la/les (after aimer), du/de la/de l' (after manger/boire), un/une (one countable thing), pas de.</p>`,
      checklist: ['J\'aime / J\'adore / Je déteste + le, la, l\', les', 'Le matin, je mange du… / de la… / des…', 'Je bois de l\'eau / du thé…', 'un / une + countable (une pomme)', 'Je ne mange pas de… / Je ne bois pas de…'],
      model: 'J\'adore les fruits et le thé, mais je déteste le café. Le matin, je mange du pain, une banane et un yaourt, et je bois du thé. À midi, je mange du riz avec des légumes. Je ne mange pas de viande et je ne bois pas de café.'
    },
    {
      type: 'speak', skill: 'PO', title: 'Ex. 14 · Production orale : questions du professeur',
      prep: 30,
      prompt: `<ol>
        <li>Qu'est-ce que vous mangez le matin ? Et qu'est-ce que vous buvez ?</li>
        <li>Vous aimez le café ? Vous buvez du café ?</li>
        <li>Est-ce que vous mangez de la viande ?</li>
        <li>Qu'est-ce que vous achetez au supermarché ?</li>
        <li>Vous faites du sport ?</li>
      </ol>`,
      checklist: ['Taste question (aimer) → answer with le/la/les', 'Eat/drink/buy → du/de la/de l\'/des or un/une', 'Negative → pas de', 'faire du sport / de la natation'],
      model: 'Le matin, je mange du pain et des fruits, et je bois du thé. Non, je n\'aime pas le café, alors je ne bois pas de café. Oui, je mange de la viande : du poulet. Au supermarché, j\'achète du riz, des légumes et du lait. Oui, je fais de la natation.'
    },
    {
      type: 'drill', title: 'Pimsleur — Articles',
      items: [
        { en: 'I like cheese.', fr: 'J\'aime le fromage.' },
        { en: 'I eat cheese. (some)', fr: 'Je mange du fromage.' },
        { en: 'I don\'t eat cheese.', fr: 'Je ne mange pas de fromage.' },
        { en: 'I don\'t like cheese.', fr: 'Je n\'aime pas le fromage.' },
        { en: 'I drink water.', fr: 'Je bois de l\'eau.' },
        { en: 'I don\'t drink water.', fr: 'Je ne bois pas d\'eau.' },
        { en: 'I would like a baguette, please.', fr: 'Je voudrais une baguette, s\'il vous plaît.' },
        { en: 'Do you have any salad?', fr: 'Vous avez de la salade ?' },
        { en: 'I have no pen.', fr: 'Je n\'ai pas de stylo.' },
        { en: 'It\'s not fish, it\'s chicken.', fr: 'Ce n\'est pas du poisson, c\'est du poulet.' },
        { en: 'I do sport. I play football.', fr: 'Je fais du sport. Je joue au football.' },
        { en: 'I am going to the market.', fr: 'Je vais au marché.' }
      ]
    }
  ]
});
