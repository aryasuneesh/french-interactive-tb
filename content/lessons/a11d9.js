// French A1.1 Exam Prep — Toutes les conjugaisons du syllabus (présent).
// Scope = verbs of Bonjour et bienvenue A1.1 L1–L8 (syllabus_a11.js verbs) + faire / prendre / préférer
// which the book uses in phrases (faire du sport, je prends un café, je préfère). All sentences original.
FTB.content.register({
  id: 'a11d9', week: 1, day: 9, level: 'A1.1', minutes: 50,
  title: 'A1.1 Grammaire : toutes les conjugaisons (je, tu, il, nous, vous, ils)',
  subtitle: 'Every present-tense verb of the exam, the patterns behind them, and drills for the tricky ones',
  goals: [
    'Conjugate être, avoir, aller, faire, boire, prendre and s\'appeler without hesitating',
    'Apply the -er pattern to any regular verb (parler, habiter, travailler…)',
    'Handle the spelling-change verbs: manger, acheter, préférer, payer, s\'appeler',
    'Put ne … pas around a conjugated verb, with elision (je n\'ai pas, je ne m\'appelle pas)'
  ],
  sections: [
    {
      type: 'intro',
      html: `<p>The exam uses only the <b>présent</b>. Six persons, always in this order:</p>
      <table class="conj">
        <tr><th>Pronom</th><th>English</th><th>Note</th></tr>
        <tr><td><b>je / j'</b></td><td>I</td><td>j' before a vowel or silent h: <i>j'ai, j'aime, j'habite</i></td></tr>
        <tr><td><b>tu</b></td><td>you (one friend)</td><td>informal, family, classmates</td></tr>
        <tr><td><b>il / elle / on</b></td><td>he / she / we (spoken)</td><td><i>on</i> = <i>nous</i> in speech, but conjugated like <i>il</i>: <i>on mange</i></td></tr>
        <tr><td><b>nous</b></td><td>we</td><td>ending almost always <b>-ons</b></td></tr>
        <tr><td><b>vous</b></td><td>you (polite or plural)</td><td>ending almost always <b>-ez</b> (3 exceptions: êtes, faites, dites)</td></tr>
        <tr><td><b>ils / elles</b></td><td>they</td><td>ils = men or mixed group; elles = only women</td></tr>
      </table>
      <p>Strategy: learn <b>one model per family</b> (parler for -er), then the <b>4 big irregulars</b> (être, avoir, aller, faire), then the food verbs (boire, prendre) and the 5 spelling-change verbs.</p>`
    },
    {
      type: 'grammar', title: '1 · Les verbes en -er (1er groupe) — modèle : parler',
      html: `<p>Remove <b>-er</b>, add the endings. Same for: <i>aimer, adorer, détester, habiter, travailler, regarder, écouter, tourner, traverser, coûter, étudier, danser, chanter, jouer</i>.</p>
      <table class="conj">
        <tr><th></th><th>parler</th><th>aimer</th><th>habiter</th><th>sound</th></tr>
        <tr><td>je / j'</td><td>parl<b>e</b></td><td>j'aim<b>e</b></td><td>j'habit<b>e</b></td><td rowspan="2">all 4 sound the same: endings silent</td></tr>
        <tr><td>tu</td><td>parl<b>es</b></td><td>aim<b>es</b></td><td>habit<b>es</b></td></tr>
        <tr><td>il / elle / on</td><td>parl<b>e</b></td><td>aim<b>e</b></td><td>habit<b>e</b></td><td></td></tr>
        <tr><td>nous</td><td>parl<b>ons</b></td><td>aim<b>ons</b></td><td>habit<b>ons</b></td><td>[ɔ̃] pronounced; liaison <i>nous_aimons</i> [z]</td></tr>
        <tr><td>vous</td><td>parl<b>ez</b></td><td>aim<b>ez</b></td><td>habit<b>ez</b></td><td>[e] pronounced</td></tr>
        <tr><td>ils / elles</td><td>parl<b>ent</b></td><td>aim<b>ent</b></td><td>habit<b>ent</b></td><td><b>-ent is silent!</b> <i>ils parlent</i> = [il paʁl]</td></tr>
      </table>
      <div class="box warn"><b>Trap:</b> <i>-ent</i> never sounds [ɑ̃] on a verb. <i>Ils aiment</i> sounds like <i>il aime</i> + [z] liaison: [ilzɛm].</div>`
    },
    {
      type: 'grammar', title: '2 · Les -er qui changent un peu',
      html: `<table class="conj">
        <tr><th></th><th>manger</th><th>acheter</th><th>préférer</th><th>payer</th><th>s'appeler</th></tr>
        <tr><td>je</td><td>mange</td><td>ach<b>è</b>te</td><td>préf<b>è</b>re</td><td>pa<b>i</b>e / paye</td><td>m'appe<b>ll</b>e</td></tr>
        <tr><td>tu</td><td>manges</td><td>ach<b>è</b>tes</td><td>préf<b>è</b>res</td><td>pa<b>i</b>es / payes</td><td>t'appe<b>ll</b>es</td></tr>
        <tr><td>il / elle</td><td>mange</td><td>ach<b>è</b>te</td><td>préf<b>è</b>re</td><td>pa<b>i</b>e / paye</td><td>s'appe<b>ll</b>e</td></tr>
        <tr><td>nous</td><td>mang<b>e</b>ons</td><td>achetons</td><td>préférons</td><td>payons</td><td>nous appelons</td></tr>
        <tr><td>vous</td><td>mangez</td><td>achetez</td><td>préférez</td><td>payez</td><td>vous appelez</td></tr>
        <tr><td>ils / elles</td><td>mangent</td><td>ach<b>è</b>tent</td><td>préf<b>è</b>rent</td><td>pa<b>i</b>ent / payent</td><td>s'appe<b>ll</b>ent</td></tr>
      </table>
      <div class="box"><b>The "boot" rule:</b> acheter, préférer, payer, s'appeler change in je, tu, il, ils (the 4 forms with a silent ending) and stay normal with <b>nous / vous</b>. Draw a boot around those 4 boxes!</div>
      <div class="box"><b>manger:</b> only <i>nous mang<b>e</b>ons</i> keeps an extra e (so g stays soft [ʒ]). Same: <i>nous voyageons, nous nageons</i>.</div>
      <div class="box warn"><b>s'appeler</b> has two pronouns: <i>nous <b>nous</b> appelons, vous <b>vous</b> appelez</i>. Question: <i>Comment <b>vous vous</b> appelez ?</i></div>`
    },
    {
      type: 'grammar', title: '3 · Les 4 grands irréguliers : être, avoir, aller, faire',
      html: `<table class="conj">
        <tr><th></th><th>être (L4)</th><th>avoir (L3)</th><th>aller (L6)</th><th>faire</th></tr>
        <tr><td>je / j'</td><td>suis</td><td>j'ai</td><td>vais</td><td>fais</td></tr>
        <tr><td>tu</td><td>es</td><td>as</td><td>vas</td><td>fais</td></tr>
        <tr><td>il / elle / on</td><td>est</td><td>a</td><td>va</td><td>fait</td></tr>
        <tr><td>nous</td><td>sommes</td><td>avons</td><td>allons</td><td>faisons [fəzɔ̃]</td></tr>
        <tr><td>vous</td><td><b>êtes</b></td><td>avez</td><td>allez</td><td><b>faites</b></td></tr>
        <tr><td>ils / elles</td><td><b>sont</b></td><td><b>ont</b></td><td><b>vont</b></td><td><b>font</b></td></tr>
      </table>
      <div class="box">The ils-forms rhyme: <b>sont, ont, vont, font</b>. Learn them as one chant.</div>
      <div class="box warn"><b>ils sont</b> [ilsɔ̃] (s = [s]) ≠ <b>ils ont</b> [ilzɔ̃] (liaison = [z]). In the listening exam, the [z] sound means <b>avoir</b>.<br>
      <b>Âge = avoir:</b> <i>J'<b>ai</b> 22 ans</i> (never <s>je suis 22</s>). <b>Faim / soif = avoir:</b> <i>J'ai faim.</i><br>
      <b>Profession / nationalité = être</b>, no article: <i>Je suis étudiant.</i></div>
      <div class="box"><b>Uses:</b> aller à + place (<i>je vais au marché</i>), aller + feelings (<i>Ça va ? Comment allez-vous ?</i>); faire + du/de la + activity (<i>je fais du sport</i>), faire les courses.</div>`
    },
    {
      type: 'grammar', title: '4 · Les verbes « à table » : boire, prendre (+ je voudrais)',
      html: `<table class="conj">
        <tr><th></th><th>boire (L7)</th><th>prendre</th><th>vouloir → politesse (L8)</th></tr>
        <tr><td>je</td><td>bois</td><td>prends</td><td>je <b>voudrais</b></td></tr>
        <tr><td>tu</td><td>bois</td><td>prends</td><td>tu voudrais</td></tr>
        <tr><td>il / elle</td><td>boit</td><td>prend</td><td>il voudrait</td></tr>
        <tr><td>nous</td><td><b>buv</b>ons</td><td><b>pren</b>ons</td><td>nous voudrions</td></tr>
        <tr><td>vous</td><td><b>buv</b>ez</td><td><b>pren</b>ez</td><td>vous <b>voudriez</b></td></tr>
        <tr><td>ils / elles</td><td><b>boiv</b>ent</td><td><b>prenn</b>ent</td><td>ils voudraient</td></tr>
      </table>
      <div class="box"><b>boire = 3 stems:</b> boi- (je/tu/il), buv- (nous/vous), boiv- (ils).<br>
      <b>prendre:</b> the d appears only in the singular (prends, prend). nous/vous lose the d: <i>prenons, prenez</i>. ils doubles the n: <i>prennent</i> [pʁɛn].</div>
      <div class="box warn">For the exam you only need <b>je voudrais</b> and <b>vous voudriez</b> (polite request in a shop). Endings sound the same: voudrais / voudrait / voudraient.</div>`
    },
    {
      type: 'grammar', title: '5 · Négation et question avec un verbe conjugué',
      html: `<p><b>ne</b> goes before the conjugated verb, <b>pas</b> right after it. <b>ne → n'</b> before a vowel or h.</p>
      <ul>
        <li><i>Je <b>ne</b> parle <b>pas</b> allemand. Nous <b>ne</b> sommes <b>pas</b> belges.</i></li>
        <li><i>Je <b>n'</b>ai <b>pas</b> faim. Il <b>n'</b>habite <b>pas</b> à Paris. Elles <b>n'</b>aiment <b>pas</b> le sport.</i></li>
        <li>Pronominal: ne goes before the pronoun: <i>Je <b>ne</b> m'appelle <b>pas</b> Paul.</i></li>
      </ul>
      <p><b>Questions</b> (3 levels, all OK at A1.1):</p>
      <ul>
        <li>Intonation: <i>Vous parlez anglais ?</i></li>
        <li>Est-ce que: <i>Est-ce que vous parlez anglais ? Est-ce qu'elle habite ici ?</i></li>
        <li>Inversion (verb-hyphen-pronoun): <i>Parlez-vous anglais ? Quel âge as-tu ? Où vas-tu ?</i> With il/elle and a vowel: add <b>-t-</b>: <i>Parle-t-il anglais ? Où va-t-elle ?</i></li>
      </ul>`
    },
    {
      type: 'tip', title: '6 · Raccourcis pour l\'examen',
      html: `<ul>
        <li><b>vous → -ez</b> except <b>êtes, faites</b> (and dites). Never <s>vous faisez</s>, <s>vous êtez</s>.</li>
        <li><b>nous → -ons</b> except <b>sommes</b>.</li>
        <li><b>ils → -ent</b> except <b>sont, ont, vont, font</b>.</li>
        <li><b>je → -e</b> (-er verbs) or <b>-s</b> (bois, prends, fais, vais, suis). Only <b>j'ai</b> ends in -ai.</li>
        <li><b>il → -e</b> (-er) or <b>-t</b> (boit, fait, est) or nothing extra (a, va, prend).</li>
        <li>Answering a <i>vous</i> question → switch to <i>je</i>: <i>Vous habitez où ? — <b>J'habite</b> à Esch.</i> Answering <i>tu</i> → also <i>je</i>.</li>
      </ul>`
    },
    {
      type: 'vocab', title: 'Les conjugaisons à mémoriser (cartes)',
      items: [
        { fr: 'être : je suis, tu es, il est, nous sommes, vous êtes, ils sont', en: 'to be' },
        { fr: 'avoir : j\'ai, tu as, il a, nous avons, vous avez, ils ont', en: 'to have' },
        { fr: 'aller : je vais, tu vas, il va, nous allons, vous allez, ils vont', en: 'to go' },
        { fr: 'faire : je fais, tu fais, il fait, nous faisons, vous faites, ils font', en: 'to do / make' },
        { fr: 'boire : je bois, tu bois, il boit, nous buvons, vous buvez, ils boivent', en: 'to drink' },
        { fr: 'prendre : je prends, tu prends, il prend, nous prenons, vous prenez, ils prennent', en: 'to take / have (food)' },
        { fr: 'parler : je parle, tu parles, il parle, nous parlons, vous parlez, ils parlent', en: 'to speak (model -er)' },
        { fr: 'manger : je mange, tu manges, il mange, nous mangeons, vous mangez, ils mangent', en: 'to eat (nous mangeons)' },
        { fr: 'acheter : j\'achète, tu achètes, il achète, nous achetons, vous achetez, ils achètent', en: 'to buy (è in the boot)' },
        { fr: 'préférer : je préfère, tu préfères, il préfère, nous préférons, vous préférez, ils préfèrent', en: 'to prefer (è in the boot)' },
        { fr: 'payer : je paie, tu paies, il paie, nous payons, vous payez, ils paient', en: 'to pay (paye also OK)' },
        { fr: 's\'appeler : je m\'appelle, tu t\'appelles, il s\'appelle, nous nous appelons, vous vous appelez, ils s\'appellent', en: 'to be called (ll in the boot)' },
        { fr: 'Je voudrais un café. Vous voudriez un thé ?', en: 'I would like a coffee. Would you like a tea? (politeness)' }
      ]
    },

    // ---------- Exercises ----------
    {
      type: 'exercise', kind: 'fill', skill: 'PE', title: 'Ex. 1 · Les tableaux complets (les verbes difficiles)',
      instructions: 'Write all six forms. Accents count!',
      items: [
        { q: 'être : je ___, tu ___, il ___, nous ___, vous ___, ils ___', answer: ['suis', 'es', 'est', 'sommes', 'êtes', 'sont'] },
        { q: 'avoir : j\'___, tu ___, il ___, nous ___, vous ___, ils ___', answer: ['ai', 'as', 'a', 'avons', 'avez', 'ont'] },
        { q: 'aller : je ___, tu ___, il ___, nous ___, vous ___, ils ___', answer: ['vais', 'vas', 'va', 'allons', 'allez', 'vont'] },
        { q: 'faire : je ___, tu ___, il ___, nous ___, vous ___, ils ___', answer: ['fais', 'fais', 'fait', 'faisons', 'faites', 'font'] },
        { q: 'boire : je ___, tu ___, il ___, nous ___, vous ___, ils ___', answer: ['bois', 'bois', 'boit', 'buvons', 'buvez', 'boivent'] },
        { q: 'prendre : je ___, tu ___, il ___, nous ___, vous ___, ils ___', answer: ['prends', 'prends', 'prend', 'prenons', 'prenez', 'prennent'] },
        { q: 's\'appeler : je ___, tu ___, il ___, nous ___, vous ___, ils ___', answer: ['m\'appelle', 't\'appelles', 's\'appelle', 'nous appelons', 'vous appelez', 's\'appellent'] },
        { q: 'acheter : j\'___, tu ___, il ___, nous ___, vous ___, ils ___', answer: ['achète', 'achètes', 'achète', 'achetons', 'achetez', 'achètent'] },
        { q: 'préférer : je ___, tu ___, il ___, nous ___, vous ___, ils ___', answer: ['préfère', 'préfères', 'préfère', 'préférons', 'préférez', 'préfèrent'] },
        { q: 'manger : je ___, tu ___, il ___, nous ___, vous ___, ils ___', answer: ['mange', 'manges', 'mange', 'mangeons', 'mangez', 'mangent'] },
        { q: 'payer : je ___, tu ___, il ___, nous ___, vous ___, ils ___', answer: ['paie|paye', 'paies|payes', 'paie|paye', 'payons', 'payez', 'paient|payent'] },
        { q: 'habiter : j\'___, tu ___, il ___, nous ___, vous ___, ils ___', answer: ['habite', 'habites', 'habite', 'habitons', 'habitez', 'habitent'] }
      ]
    },
    {
      type: 'exercise', kind: 'mcq', skill: 'CE', title: 'Ex. 2 · Le piège : quelle forme est correcte ?',
      items: [
        { q: 'Vous ___ quoi le week-end ?', options: ['faisez', 'faites', 'fais'], answer: 1, explain: 'faire: vous faites (one of the 3 -ez exceptions).' },
        { q: 'Ils ___ 20 ans.', options: ['sont', 'ont', 'vont'], answer: 1, explain: 'Age uses avoir: ils ont.' },
        { q: 'Nous ___ du poisson.', options: ['mangons', 'mangeons', 'mangez'], answer: 1, explain: 'nous mangeons keeps the e.' },
        { q: 'Elles ___ du jus d\'orange.', options: ['boient', 'buvent', 'boivent'], answer: 2, explain: 'boire: ils/elles boivent (3rd stem).' },
        { q: 'Tu ___ comment ?', options: ['t\'appelles', 't\'appeles', 'tu appelles'], answer: 0, explain: 'tu t\'appelles: ll + pronoun t\'.' },
        { q: 'Vous ___ étudiants ?', options: ['êtez', 'êtes', 'sont'], answer: 1, explain: 'être: vous êtes.' },
        { q: 'J\'___ des pommes au marché.', options: ['achete', 'achète', 'achetons'], answer: 1, explain: 'acheter: j\'achète (è in the boot).' },
        { q: 'Ils ___ le bus.', options: ['prenent', 'prennent', 'prendent'], answer: 1, explain: 'prendre: ils prennent (nn).' },
        { q: 'Nous ___ au cinéma.', options: ['allons', 'vont', 'allez'], answer: 0, explain: 'aller: nous allons.' },
        { q: 'Elle ___ du sport.', options: ['fais', 'fait', 'faite'], answer: 1, explain: 'faire: il/elle fait (t).' },
        { q: 'Je ___ faim.', options: ['suis', 'ai', 'a'], answer: 1, explain: 'avoir faim: j\'ai faim.' },
        { q: 'Vous ___ le thé ou le café ?', options: ['préfèrez', 'préférez', 'préférer'], answer: 1, explain: 'nous/vous: no è: vous préférez.' },
        { q: 'Les tomates ___ 3 euros.', options: ['coûte', 'coûtent', 'coûtons'], answer: 1, explain: 'les tomates = elles → coûtent.' },
        { q: 'On ___ au restaurant ce soir ?', options: ['va', 'allons', 'vont'], answer: 0, explain: 'on is conjugated like il: on va.' }
      ]
    },
    {
      type: 'exercise', kind: 'fill', skill: 'PE', title: 'Ex. 3 · Conjuguez le verbe entre parenthèses',
      items: [
        { q: 'Je ___ étudiant et j\'___ 21 ans.', hint: 'être, avoir', answer: ['suis', 'ai'] },
        { q: 'Nous ___ à Luxembourg et nous ___ français.', hint: 'habiter, parler', answer: ['habitons', 'parlons'] },
        { q: 'Le matin, vous ___ du café ou du thé ?', hint: 'boire', answer: 'buvez' },
        { q: 'Mes amis ___ au supermarché et ils ___ des fruits.', hint: 'aller, acheter', answer: ['vont', 'achètent'] },
        { q: 'Elle ___ de la natation le samedi.', hint: 'faire', answer: 'fait' },
        { q: 'Comment vous vous ___ ? — Je m\'___ Sarah.', hint: 's\'appeler', answer: ['appelez', 'appelle'] },
        { q: 'Tu ___ par carte ou en espèces ?', hint: 'payer', answer: 'paies|payes' },
        { q: 'Les enfants ___ des pâtes et ils ___ de l\'eau.', hint: 'manger, boire', answer: ['mangent', 'boivent'] },
        { q: 'Nous ___ un taxi et nous ___ à la gare.', hint: 'prendre, aller', answer: ['prenons', 'allons'] },
        { q: 'Vous ___ médecin ? — Non, je ___ infirmière.', hint: 'être', answer: ['êtes', 'suis'] },
        { q: 'Tu ___ tout droit et tu ___ à gauche.', hint: 'aller, tourner', answer: ['vas', 'tournes'] },
        { q: 'Qu\'est-ce que vous ___ ce week-end ? — Nous ___ du vélo.', hint: 'faire', answer: ['faites', 'faisons'] },
        { q: 'Elles ___ le français, mais elles ___ l\'anglais.', hint: 'aimer, préférer', answer: ['aiment', 'préfèrent'] },
        { q: 'Ça ___ combien ? — Ça ___ douze euros.', hint: 'coûter, faire', answer: ['coûte', 'fait'] }
      ]
    },
    {
      type: 'exercise', kind: 'transform', skill: 'PE', title: 'Ex. 4 · Changez le sujet',
      instructions: 'Rewrite the sentence with the new subject. Change only the verb (and the pronoun).',
      items: [
        { q: 'Je bois du thé. → Nous …', answer: 'Nous buvons du thé.' },
        { q: 'Tu as un stylo ? → Vous …', answer: 'Vous avez un stylo ?' },
        { q: 'Il va à la gare. → Ils …', answer: 'Ils vont à la gare.' },
        { q: 'Je fais du sport. → Vous …', answer: 'Vous faites du sport.' },
        { q: 'Elle s\'appelle Marie. → Je …', answer: 'Je m\'appelle Marie.' },
        { q: 'Nous achetons du pain. → J\' …', answer: 'J\'achète du pain.' },
        { q: 'Je prends un café. → Elles …', answer: 'Elles prennent un café.' },
        { q: 'Tu es canadienne. → Vous …', answer: 'Vous êtes canadienne.|Vous êtes canadiennes.' },
        { q: 'Je mange de la salade. → Nous …', answer: 'Nous mangeons de la salade.' },
        { q: 'Vous préférez le cinéma. → Tu …', answer: 'Tu préfères le cinéma.' },
        { q: 'Nous nous appelons Lina et Tom. → Ils …', answer: 'Ils s\'appellent Lina et Tom.' },
        { q: 'Il paie en espèces. → Nous …', answer: 'Nous payons en espèces.' }
      ]
    },
    {
      type: 'exercise', kind: 'transform', skill: 'PE', title: 'Ex. 5 · À la forme négative (ne … pas / n\' … pas)',
      items: [
        { q: 'J\'ai faim.', answer: 'Je n\'ai pas faim.' },
        { q: 'Nous sommes belges.', answer: 'Nous ne sommes pas belges.' },
        { q: 'Il habite à Paris.', answer: 'Il n\'habite pas à Paris.' },
        { q: 'Je m\'appelle Paul.', answer: 'Je ne m\'appelle pas Paul.' },
        { q: 'Vous allez au cinéma.', answer: 'Vous n\'allez pas au cinéma.' },
        { q: 'Elles aiment le sport.', answer: 'Elles n\'aiment pas le sport.' },
        { q: 'Tu fais la cuisine.', answer: 'Tu ne fais pas la cuisine.' },
        { q: 'Ils boivent du café.', answer: 'Ils ne boivent pas de café.', hint: 'du → de after pas' },
        { q: 'J\'achète des tomates.', answer: 'Je n\'achète pas de tomates.' },
        { q: 'Vous êtes professeur.', answer: 'Vous n\'êtes pas professeur.' }
      ]
    },
    {
      type: 'exercise', kind: 'transform', skill: 'PO', title: 'Ex. 6 · Répondez avec « je » (comme à l\'oral)',
      instructions: 'Answer in a full sentence with the information in brackets. Vous/tu question → je answer.',
      items: [
        { q: 'Vous vous appelez comment ? (Arya)', answer: 'Je m\'appelle Arya.' },
        { q: 'Tu as quel âge ? (22)', answer: 'J\'ai 22 ans.|J\'ai vingt-deux ans.' },
        { q: 'Quelle est votre profession ? (étudiant)', answer: 'Je suis étudiant.|Je suis étudiante.' },
        { q: 'Vous habitez où ? (à Esch)', answer: 'J\'habite à Esch.' },
        { q: 'Vous parlez quelles langues ? (anglais et français)', answer: 'Je parle anglais et français.' },
        { q: 'Qu\'est-ce que tu bois le matin ? (du thé)', answer: 'Je bois du thé.|Le matin, je bois du thé.' },
        { q: 'Vous allez où ? (au marché)', answer: 'Je vais au marché.' },
        { q: 'Tu fais du sport ? (oui, de la natation)', answer: 'Oui, je fais de la natation.' },
        { q: 'Vous payez comment ? (par carte)', answer: 'Je paie par carte.|Je paye par carte.|Je paie par carte bancaire.|Je paye par carte bancaire.' },
        { q: 'Vous avez soif ? (non)', answer: 'Non, je n\'ai pas soif.' }
      ]
    },
    {
      type: 'exercise', kind: 'transform', skill: 'PE', title: 'Ex. 7 · Trouvez l\'erreur et corrigez',
      items: [
        { q: 'Je suis 20 ans.', answer: 'J\'ai 20 ans.' },
        { q: 'Vous faisez du tennis ?', answer: 'Vous faites du tennis ?' },
        { q: 'Nous mangons de la pizza.', answer: 'Nous mangeons de la pizza.' },
        { q: 'Ils sont faim.', answer: 'Ils ont faim.' },
        { q: 'Elles boient de l\'eau.', answer: 'Elles boivent de l\'eau.' },
        { q: 'Je achète du fromage.', answer: 'J\'achète du fromage.' },
        { q: 'Nous nous appellons Léa et Ana.', answer: 'Nous nous appelons Léa et Ana.' },
        { q: 'Tu vais au parc ?', answer: 'Tu vas au parc ?' },
        { q: 'Je ne aime pas le café.', answer: 'Je n\'aime pas le café.' },
        { q: 'Vous êtez français ?', answer: 'Vous êtes français ?' }
      ]
    },
    {
      type: 'exercise', kind: 'translate', skill: 'PE', title: 'Ex. 8 · Traduisez',
      items: [
        { q: 'We are students and we live in Luxembourg.', answer: 'Nous sommes étudiants et nous habitons à Luxembourg.|Nous sommes étudiantes et nous habitons à Luxembourg.|Nous sommes étudiants et nous habitons au Luxembourg.' },
        { q: 'They (m.) drink water and eat bread.', answer: 'Ils boivent de l\'eau et mangent du pain.|Ils boivent de l\'eau et ils mangent du pain.' },
        { q: 'What are you (vous) doing? — We are going to the market.', answer: 'Qu\'est-ce que vous faites ? — Nous allons au marché.' },
        { q: 'My friends are called Tom and Léo.', answer: 'Mes amis s\'appellent Tom et Léo.' },
        { q: 'I take the bus and I go to university.', answer: 'Je prends le bus et je vais à l\'université.' },
        { q: 'She prefers tea. She doesn\'t drink coffee.', answer: 'Elle préfère le thé. Elle ne boit pas de café.' },
        { q: 'Are you (vous) hungry?', answer: 'Vous avez faim ?|Avez-vous faim ?|Est-ce que vous avez faim ?' },
        { q: 'I would like two croissants, please.', answer: 'Je voudrais deux croissants, s\'il vous plaît.' }
      ]
    },
    {
      type: 'exercise', kind: 'dictation', skill: 'CO', title: 'Ex. 9 · Dictée : les sons qui se ressemblent',
      instructions: 'Listen and write the sentence. Watch for ils ont [z] vs ils sont [s], and silent -ent.',
      items: [
        { fr: 'Ils ont un chat.' },
        { fr: 'Ils sont au café.' },
        { fr: 'Elles aiment la musique.' },
        { fr: 'Vous faites la cuisine ?' },
        { fr: 'Nous buvons du jus d\'orange.' },
        { fr: 'Ils prennent le train.' },
        { fr: 'Elle s\'appelle Juliette.' },
        { fr: 'Nous mangeons à midi.' }
      ]
    },
    {
      type: 'exercise', kind: 'match', skill: 'CE', title: 'Ex. 10 · Associez le sujet et le verbe',
      items: [
        ['Nous', 'sommes'],
        ['Vous', 'faites'],
        ['Ils', 'vont'],
        ['Je', 'bois'],
        ['Tu', 'as'],
        ['Elle', 'prend']
      ]
    },
    {
      type: 'write', skill: 'PE', title: 'Ex. 11 · Production écrite : présentez-vous et un(e) ami(e) (40 mots)',
      minWords: 40,
      prompt: `<p>Write about yourself (<b>je</b>), then a friend (<b>il/elle</b>), then both of you (<b>nous</b>). Use at least 6 different verbs: être, avoir, s'appeler, habiter, aller, faire, boire, manger, aimer, parler.</p>`,
      checklist: ['Je m\'appelle… J\'ai… ans. Je suis…', 'Il/Elle s\'appelle… Il/Elle habite…', 'Nous allons… / Nous faisons… / Nous mangeons…', 'One negative: ne … pas', 'Check: nous -ons, ils -ent (except sont, ont, vont, font)'],
      model: 'Je m\'appelle Arya, j\'ai 22 ans et je suis étudiant. J\'habite à Esch et je parle anglais et français. Mon amie s\'appelle Lina. Elle est chinoise et elle fait de la danse. Le samedi, nous allons au marché, nous achetons des fruits et nous mangeons au restaurant. Nous ne buvons pas de café.'
    },
    {
      type: 'speak', skill: 'PO', title: 'Ex. 12 · Production orale : questions du professeur',
      prep: 20,
      prompt: `<ol>
        <li>Comment vous vous appelez ? Vous avez quel âge ?</li>
        <li>Qu'est-ce que vous faites dans la vie ?</li>
        <li>Vous habitez où ? Vous allez à l'université comment ?</li>
        <li>Qu'est-ce que vous faites le week-end ?</li>
        <li>Vos parents, ils habitent où ? Ils parlent français ?</li>
      </ol>`,
      checklist: ['Je m\'appelle… / J\'ai… ans', 'Je suis + profession (no article)', 'J\'habite à… / Je prends le bus', 'Je fais du / de la…', 'Ils habitent… / Ils parlent… (silent -ent)']
    },
    {
      type: 'drill', title: 'Pimsleur — Conjugaisons',
      items: [
        { en: 'I am a student.', fr: 'Je suis étudiant.' },
        { en: 'We are tired.', fr: 'Nous sommes fatigués.' },
        { en: 'They (m.) are at the café.', fr: 'Ils sont au café.' },
        { en: 'They (m.) have a car.', fr: 'Ils ont une voiture.' },
        { en: 'Are you (vous) hungry?', fr: 'Vous avez faim ?' },
        { en: 'Where are you going? (tu)', fr: 'Tu vas où ?' },
        { en: 'They (f.) are going to the station.', fr: 'Elles vont à la gare.' },
        { en: 'What are you doing? (vous)', fr: 'Qu\'est-ce que vous faites ?' },
        { en: 'We do sport.', fr: 'Nous faisons du sport.' },
        { en: 'They (m.) drink coffee.', fr: 'Ils boivent du café.' },
        { en: 'We drink water.', fr: 'Nous buvons de l\'eau.' },
        { en: 'They (m.) take the train.', fr: 'Ils prennent le train.' },
        { en: 'We eat at noon.', fr: 'Nous mangeons à midi.' },
        { en: 'I buy bread.', fr: 'J\'achète du pain.' },
        { en: 'What\'s your name? (vous)', fr: 'Comment vous vous appelez ?' },
        { en: 'They (f.) are called Léa and Ana.', fr: 'Elles s\'appellent Léa et Ana.' },
        { en: 'I am not hungry.', fr: 'Je n\'ai pas faim.' },
        { en: 'He doesn\'t live in Paris.', fr: 'Il n\'habite pas à Paris.' }
      ]
    }
  ]
});
