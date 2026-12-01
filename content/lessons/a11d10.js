// French A1.1 Exam Prep — Gaps found by auditing the extra worksheets in the course folder
// (not the book lessons): Aliments et boissons, En ville, Les actions, Les métiers (Le français avec des jeux),
// Gram. Ess. ch.20/23, Je parle ch.39 Goûts, Gram. ado être/avoir, MiniZ villes, chanson. All sentences original.
FTB.content.register({
  id: 'a11d10', week: 1, day: 10, level: 'A1.1', minutes: 45,
  title: 'A1.1 Fiches du prof : ce qui manquait (ville, actions, métiers, aliments)',
  subtitle: 'Words and points from the teacher\'s worksheets that are not in the book lessons',
  goals: [
    'Name places in town and say where things are (devant, derrière, en face de, à côté de…)',
    'Use the action verbs: lire, écrire, dormir, partir, ouvrir, fermer, conduire, s\'habiller…',
    'Name 17 jobs and where people work',
    'Use avoir faim / soif / froid / chaud / peur / sommeil and aimer / détester + infinitive'
  ],
  sections: [
    {
      type: 'intro',
      html: `<p>I checked every file in your course folder. The 8 book lessons were already covered. These come from the <b>extra worksheets</b> your teacher handed out. They are A1.1 level and they can come up in the reading or oral parts of the exam.</p>
      <ul>
        <li><b>En ville</b>: 20 places + prepositions of place</li>
        <li><b>Les actions</b>: 20 everyday verbs (some irregular)</li>
        <li><b>Les métiers</b>: 17 jobs</li>
        <li><b>Aliments et boissons</b>: food words not in Leçon 7</li>
        <li><b>avoir</b> expressions, descriptions, goûts + infinitive, intonation of questions</li>
      </ul>`
    },
    {
      type: 'grammar', title: '1 · En ville : les lieux et les prépositions',
      html: `<table class="conj">
        <tr><th>Preposition</th><th>+ article</th><th>Example</th></tr>
        <tr><td>devant (in front of), derrière (behind), sur (on), sous (under)</td><td>le / la / les</td><td><i>devant le cinéma, derrière le stade, sur le trottoir</i></td></tr>
        <tr><td>en face de (opposite), à côté de (next to), près de (near), loin de (far from), à gauche de, à droite de, au milieu de (in the middle of)</td><td><b>du / de la / de l' / des</b></td><td><i>en face <b>de la</b> poste, à côté <b>du</b> magasin, près <b>de l'</b>aéroport, au milieu <b>de la</b> place</i></td></tr>
        <tr><td>chez</td><td>person / profession</td><td><i>chez Laurent, chez le boulanger</i></td></tr>
      </table>
      <div class="box warn">de + le = <b>du</b>: <i>à côté <s>de le</s> <b>du</b> parc</i>. Same contraction as in Leçon 6.</div>`
    },
    {
      type: 'vocab', title: 'En ville (fiche p. 64)',
      items: [
        { fr: 'le feu', en: 'traffic light' }, { fr: 'la route', en: 'road' }, { fr: 'la place', en: 'square' },
        { fr: 'le passage clouté', en: 'pedestrian crossing' }, { fr: 'le trottoir', en: 'pavement / sidewalk' },
        { fr: 'le parc', en: 'park' }, { fr: 'la gare', en: 'train station' }, { fr: 'le café', en: 'café' },
        { fr: 'le magasin', en: 'shop' }, { fr: 'le supermarché', en: 'supermarket' }, { fr: 'le cinéma', en: 'cinema' },
        { fr: 'la banque', en: 'bank' }, { fr: 'le bureau de poste (la poste)', en: 'post office' }, { fr: 'l\'école (f.)', en: 'school' },
        { fr: 'l\'hôtel (m.)', en: 'hotel' }, { fr: 'l\'hôpital (m.)', en: 'hospital' }, { fr: 'l\'aéroport (m.)', en: 'airport' },
        { fr: 'le stade', en: 'stadium' }, { fr: 'le restaurant', en: 'restaurant' }, { fr: 'le parking', en: 'car park' },
        { fr: 'le carrefour', en: 'crossroads' }, { fr: 'la rue', en: 'street' },
        { fr: 'devant / derrière', en: 'in front of / behind' }, { fr: 'en face de', en: 'opposite' },
        { fr: 'à côté de', en: 'next to' }, { fr: 'près de / loin de', en: 'near / far from' },
        { fr: 'au milieu de', en: 'in the middle of' }, { fr: 'sur / sous', en: 'on / under' }
      ]
    },
    {
      type: 'grammar', title: '2 · Les actions : 20 verbes de tous les jours',
      html: `<p><b>Regular -er</b> (like parler): écouter, travailler, étudier, habiter, regarder, parler, marcher, acheter (è), arriver, fermer, manger, s'habiller (je m'habille).</p>
      <p><b>New irregulars</b>: you only need the present.</p>
      <table class="conj">
        <tr><th></th><th>lire</th><th>écrire</th><th>dormir</th><th>partir</th><th>ouvrir</th><th>conduire</th></tr>
        <tr><td>je</td><td>lis</td><td>écris</td><td>dors</td><td>pars</td><td>ouvre</td><td>conduis</td></tr>
        <tr><td>tu</td><td>lis</td><td>écris</td><td>dors</td><td>pars</td><td>ouvres</td><td>conduis</td></tr>
        <tr><td>il / elle</td><td>lit</td><td>écrit</td><td>dort</td><td>part</td><td>ouvre</td><td>conduit</td></tr>
        <tr><td>nous</td><td>lisons</td><td>écrivons</td><td>dormons</td><td>partons</td><td>ouvrons</td><td>conduisons</td></tr>
        <tr><td>vous</td><td>lisez</td><td>écrivez</td><td>dormez</td><td>partez</td><td>ouvrez</td><td>conduisez</td></tr>
        <tr><td>ils / elles</td><td>lisent</td><td>écrivent</td><td>dorment</td><td>partent</td><td>ouvrent</td><td>conduisent</td></tr>
      </table>
      <div class="box"><b>Pattern:</b> singular -s, -s, -t; the plural adds a consonant (lis<b>ons</b>, écri<b>v</b>ons, dor<b>m</b>ons, condui<b>s</b>ons). <b>ouvrir</b> takes -er endings (j'ouvre, tu ouvres).</div>
      <div class="box">Telling your day: <i><b>D'abord</b> je m'habille, <b>après</b> je pars au bureau.</i></div>`
    },
    {
      type: 'vocab', title: 'Les actions (fiche p. 82)',
      items: [
        { fr: 'lire le journal', en: 'to read the newspaper' }, { fr: 'écrire une lettre', en: 'to write a letter' },
        { fr: 'dormir', en: 'to sleep' }, { fr: 'partir', en: 'to leave' }, { fr: 'arriver', en: 'to arrive' },
        { fr: 'ouvrir la fenêtre', en: 'to open the window' }, { fr: 'fermer la porte', en: 'to close the door' },
        { fr: 'conduire la voiture', en: 'to drive the car' }, { fr: 's\'habiller', en: 'to get dressed' },
        { fr: 'marcher', en: 'to walk' }, { fr: 'étudier', en: 'to study' }, { fr: 'écouter de la musique', en: 'to listen to music' },
        { fr: 'regarder la télé', en: 'to watch TV' }, { fr: 'travailler', en: 'to work' },
        { fr: 'D\'abord je m\'habille, après je pars.', en: 'First I get dressed, then I leave.' }
      ]
    },
    {
      type: 'vocab', title: 'Les métiers (fiche p. 58)',
      items: [
        { fr: 'le professeur', en: 'teacher' }, { fr: 'l\'employé / l\'employée', en: 'office worker' },
        { fr: 'l\'ouvrier / l\'ouvrière', en: 'factory worker' }, { fr: 'l\'ingénieur(e)', en: 'engineer' },
        { fr: 'le paysan / l\'agriculteur', en: 'farmer' }, { fr: 'le garçon (le serveur) / la serveuse', en: 'waiter / waitress' },
        { fr: 'le vendeur / la vendeuse', en: 'shop assistant' }, { fr: 'le médecin', en: 'doctor' },
        { fr: 'le mécanicien / la mécanicienne', en: 'mechanic' }, { fr: 'le policier / la policière', en: 'police officer' },
        { fr: 'l\'infirmier / l\'infirmière', en: 'nurse' }, { fr: 'l\'électricien / l\'électricienne', en: 'electrician' },
        { fr: 'le maçon', en: 'builder / bricklayer' }, { fr: 'le chef (cuisinier) / la cuisinière', en: 'chef / cook' },
        { fr: 'le / la journaliste', en: 'journalist' }, { fr: 'l\'avocat / l\'avocate', en: 'lawyer' },
        { fr: 'l\'acteur / l\'actrice', en: 'actor / actress' },
        { fr: 'Il travaille à l\'intérieur / à l\'extérieur.', en: 'He works inside / outside.' }
      ]
    },
    {
      type: 'vocab', title: 'Aliments et boissons (fiche p. 28) : les mots en plus',
      items: [
        { fr: 'le vin', en: 'wine' }, { fr: 'le lait', en: 'milk' }, { fr: 'le saucisson', en: 'dry sausage' },
        { fr: 'le potage', en: 'soup' }, { fr: 'la glace', en: 'ice cream' }, { fr: 'le beurre', en: 'butter' },
        { fr: 'les œufs (un œuf)', en: 'eggs (an egg)' }, { fr: 'les légumes', en: 'vegetables' }, { fr: 'les fruits', en: 'fruit' },
        { fr: 'la farine', en: 'flour' }, { fr: 'le sel / le poivre', en: 'salt / pepper' }, { fr: 'la crème fraîche', en: 'cream' },
        { fr: 'Le matin Jean boit du café au lait.', en: 'In the morning Jean drinks white coffee.' },
        { fr: 'Il mange du pain avec du beurre.', en: 'He eats bread with butter.' }
      ]
    },
    {
      type: 'grammar', title: '3 · avoir + nom, être + adjectif (fiche Gram. ado + ch. 23)',
      html: `<table class="conj">
        <tr><th>avoir … (English: to be …)</th><th>être … </th></tr>
        <tr><td><i>J'ai <b>faim</b> / <b>soif</b></i> (hungry / thirsty)<br><i>J'ai <b>froid</b> / <b>chaud</b></i> (cold / hot)<br><i>J'ai <b>peur</b></i> (scared)<br><i>J'ai <b>sommeil</b></i> (sleepy)<br><i>J'ai <b>de la chance</b></i> (lucky)<br><i>J'ai <b>mal à</b> la tête</i> (headache)<br><i>J'ai 22 <b>ans</b></i> (age)</td>
        <td><i>Je suis <b>fatigué(e)</b></i> (tired)<br><i>Il est <b>grand</b> / <b>petit</b></i><br><i>Elle est <b>blonde</b> / <b>brune</b></i><br><i>Il est <b>marié</b> / <b>célibataire</b></i><br><i>Il est <b>gentil</b></i><br><i>Ils sont <b>contents</b></i><br><i>Nous sommes <b>en vacances</b></i></td></tr>
      </table>
      <div class="box warn">English "I am hungry / cold / 20" uses avoir in French. Only <b>fatigué</b> uses être.</div>`
    },
    {
      type: 'grammar', title: '4 · Goûts + infinitif, préférer (Je parle ch. 39)',
      html: `<ul>
        <li>aimer / adorer / détester / préférer + <b>noun</b> takes le / la / les: <i>J'adore <b>le</b> théâtre.</i></li>
        <li>… + <b>infinitive</b> (a second verb, not conjugated): <i>J'aime <b>faire</b> du sport. Je déteste <b>aller</b> au supermarché. Je n'aime pas <b>travailler</b> le soir.</i></li>
        <li>Degrees: <i>j'adore</i> ♥♥♥ &gt; <i>j'aime beaucoup</i> &gt; <i>j'aime</i> &gt; <i>je n'aime pas</i> &gt; <i>je déteste</i>.</li>
        <li><i>Tu préfères les chats <b>ou</b> les chiens ? — J'aime les deux, mais je préfère les chiens.</i></li>
      </ul>
      <div class="box"><b>Intonation (ch. 20):</b> the same words are a question or an answer depending on the voice. <i>Ça va ?</i> goes up ↗. <i>Ça va.</i> goes down ↘. Listen for it in the listening part.</div>
      <div class="box">Survival phrases (song "Je parle français"): <i>Répétez, s'il vous plaît. Parlez plus lentement. Je ne comprends pas. Je parle français, mais très peu.</i></div>`
    },

    // ---------- Exercises ----------
    {
      type: 'exercise', kind: 'mcq', skill: 'CE', title: 'Ex. 1 · L\'endroit où… (En ville)',
      items: [
        { q: 'L\'endroit où on prend le train.', options: ['la gare', 'le stade', 'le parking'], answer: 0 },
        { q: 'L\'endroit où on gare sa voiture.', options: ['la route', 'le parking', 'la banque'], answer: 1 },
        { q: 'L\'endroit où on envoie un colis.', options: ['la poste', 'l\'hôtel', 'l\'école'], answer: 0 },
        { q: 'L\'endroit où on va si on est très malade.', options: ['la pharmacie', 'l\'hôpital', 'le café'], answer: 1 },
        { q: 'L\'endroit où marchent les piétons.', options: ['le trottoir', 'la route', 'le feu'], answer: 0 },
        { q: 'L\'endroit où on voit un match de foot.', options: ['le cinéma', 'le stade', 'le parc'], answer: 1 },
        { q: 'On s\'arrête quand il est rouge.', options: ['le passage clouté', 'le feu', 'le carrefour'], answer: 1 },
        { q: 'L\'endroit où on prend l\'avion.', options: ['l\'aéroport', 'la gare', 'l\'hôtel'], answer: 0 },
        { q: 'L\'endroit où on dort en vacances.', options: ['le restaurant', 'l\'hôtel', 'la banque'], answer: 1 },
        { q: 'L\'endroit où on place de l\'argent.', options: ['la banque', 'le magasin', 'la poste'], answer: 0 }
      ]
    },
    {
      type: 'exercise', kind: 'fill', skill: 'PE', title: 'Ex. 2 · Où est la maison ? (prépositions)',
      instructions: 'Complete with the right form: le / la, or du / de la / de l\' after en face de, à côté de, près de, loin de, au milieu de.',
      items: [
        { q: 'La maison est devant ___ cinéma.', answer: 'le' },
        { q: 'La maison est derrière ___ parking.', answer: 'le' },
        { q: 'La maison est en face ___ poste.', answer: 'de la' },
        { q: 'La maison est à côté ___ café.', answer: 'du' },
        { q: 'La maison est à droite ___ supermarché.', answer: 'du' },
        { q: 'La maison est à gauche ___ banque.', answer: 'de la' },
        { q: 'L\'hôtel est près ___ aéroport.', answer: 'de l\'' },
        { q: 'Il y a un monument au milieu ___ place.', answer: 'de la' },
        { q: 'La gare est loin ___ école.', answer: 'de l\'' },
        { q: 'Je dîne ___ Laurent ce soir.', answer: 'chez' }
      ]
    },
    {
      type: 'exercise', kind: 'match', skill: 'CE', title: 'Ex. 3 · Le verbe et le nom (Les actions)',
      items: [
        ['lire', 'le journal'], ['écrire', 'une lettre'], ['conduire', 'la voiture'], ['ouvrir', 'la fenêtre'],
        ['écouter', 'la musique'], ['regarder', 'la télé'], ['boire', 'un café'], ['manger', 'un sandwich']
      ]
    },
    {
      type: 'exercise', kind: 'fill', skill: 'PE', title: 'Ex. 4 · Conjuguez les verbes d\'action',
      items: [
        { q: 'Le matin, je ___ le journal.', hint: 'lire', answer: 'lis' },
        { q: 'Nous ___ une lettre à notre professeur.', hint: 'écrire', answer: 'écrivons' },
        { q: 'Les enfants ___ à 21 heures.', hint: 'dormir', answer: 'dorment' },
        { q: 'Le train ___ à 9 h 30.', hint: 'partir', answer: 'part' },
        { q: 'Le magasin ___ à 8 h et il ___ à 19 h 30.', hint: 'ouvrir, fermer', answer: ['ouvre', 'ferme'] },
        { q: 'Vous ___ une voiture ?', hint: 'conduire', answer: 'conduisez' },
        { q: 'À 7 h 30, Charles s\'___.', hint: 's\'habiller', answer: 'habille' },
        { q: 'Pierre ___ à l\'aéroport à 8 h 30.', hint: 'arriver', answer: 'arrive' },
        { q: 'Tu ___ ou tu prends le bus ?', hint: 'marcher', answer: 'marches' },
        { q: 'Elles ___ les langues étrangères.', hint: 'étudier', answer: 'étudient' },
        { q: 'Ils ___ à quelle heure ? — Nous ___ à midi.', hint: 'partir', answer: ['partent', 'partons'] },
        { q: 'Qu\'est-ce que tu ___ ? — J\'___ un e-mail.', hint: 'écrire', answer: ['écris', 'écris'] }
      ]
    },
    {
      type: 'exercise', kind: 'mcq', skill: 'CE', title: 'Ex. 5 · Quel est leur métier ?',
      items: [
        { q: 'Il construit des maisons.', options: ['le maçon', 'l\'avocat', 'le policier'], answer: 0 },
        { q: 'Il joue un rôle au théâtre.', options: ['le journaliste', 'l\'acteur', 'le vendeur'], answer: 1 },
        { q: 'On l\'appelle quand la voiture est en panne.', options: ['le mécanicien', 'l\'électricien', 'le médecin'], answer: 0 },
        { q: 'Il travaille dans un magasin.', options: ['l\'ouvrier', 'le vendeur', 'le paysan'], answer: 1 },
        { q: 'Elle écrit des articles pour un journal.', options: ['la journaliste', 'l\'infirmière', 'l\'employée'], answer: 0 },
        { q: 'Il sert les boissons dans un café.', options: ['le chef', 'le garçon', 'le professeur'], answer: 1 },
        { q: 'Elle travaille à l\'hôpital, mais elle n\'est pas médecin.', options: ['l\'infirmière', 'l\'avocate', 'la vendeuse'], answer: 0 },
        { q: 'Il travaille à l\'extérieur, dans les champs.', options: ['le paysan', 'l\'ingénieur', 'l\'employé'], answer: 0 },
        { q: 'Il travaille au tribunal.', options: ['l\'acteur', 'l\'avocat', 'le maçon'], answer: 1 },
        { q: 'Il prépare les plats au restaurant.', options: ['le chef', 'le serveur', 'le policier'], answer: 0 }
      ]
    },
    {
      type: 'exercise', kind: 'fill', skill: 'PE', title: 'Ex. 6 · Avoir ou être ?',
      items: [
        { q: 'Il est minuit, j\'___ sommeil.', answer: 'ai' },
        { q: 'Tu ___ froid ? Prends un pull.', answer: 'as' },
        { q: 'Nous ___ fatigués.', answer: 'sommes' },
        { q: 'Ils ___ 25 ans.', answer: 'ont' },
        { q: 'Elle ___ peur des araignées.', answer: 'a' },
        { q: 'Vous ___ célibataire ?', answer: 'êtes' },
        { q: 'Mes enfants ___ blonds.', answer: 'sont' },
        { q: 'Tu habites près de la plage ? Tu ___ de la chance !', answer: 'as' },
        { q: 'J\'___ mal à la tête.', answer: 'ai' },
        { q: 'On ___ au cinéma.', answer: 'est' }
      ]
    },
    {
      type: 'exercise', kind: 'transform', skill: 'PE', title: 'Ex. 7 · Répondez comme dans l\'exemple (goûts)',
      instructions: 'Ex.: Tu aimes les araignées ? (détester) → Non, je n\'aime pas les araignées, je déteste les araignées.',
      items: [
        { q: 'Tu aimes le cinéma ? (beaucoup)', answer: 'Oui, j\'aime beaucoup le cinéma.' },
        { q: 'Est-ce que tu aimes le football ? (détester)', answer: 'Non, je n\'aime pas le football, je déteste le football.|Non, je déteste le football.' },
        { q: 'Vous aimez les films italiens ? (adorer)', answer: 'Oui, j\'adore les films italiens.' },
        { q: 'Vous préférez le théâtre ou l\'opéra ? (le théâtre)', answer: 'Je préfère le théâtre.' },
        { q: 'Tu aimes voyager en avion ? (détester)', answer: 'Non, je n\'aime pas voyager en avion, je déteste voyager en avion.|Non, je déteste voyager en avion.' },
        { q: 'Vous aimez faire du sport ? (adorer)', answer: 'Oui, j\'adore faire du sport.' }
      ]
    },
    {
      type: 'exercise', kind: 'mcq', skill: 'CO', title: 'Ex. 8 · Question ou réponse ? (lisez avec la bonne voix)',
      instructions: 'Read each aloud. Which one is a question (voice goes up)?',
      items: [
        { q: 'Which is the question?', options: ['Ça va.', 'Ça va ?'], answer: 1 },
        { q: 'Est-ce que… changes before a vowel to:', options: ['est-ce que il', 'est-ce qu\'il'], answer: 1 },
        { q: '"Tu bois du café ?" means:', options: ['You drink coffee.', 'Do you drink coffee?'], answer: 1, explain: 'Same words, rising voice = question.' },
        { q: 'With est-ce que, the word order is:', options: ['Est-ce que vous êtes français ?', 'Est-ce que êtes-vous français ?'], answer: 0 }
      ]
    },
    {
      type: 'exercise', kind: 'translate', skill: 'PE', title: 'Ex. 9 · Traduisez',
      items: [
        { q: 'The bank is opposite the post office.', answer: 'La banque est en face de la poste.|La banque est en face du bureau de poste.' },
        { q: 'The hotel is next to the station.', answer: 'L\'hôtel est à côté de la gare.' },
        { q: 'I am cold and I am tired.', answer: 'J\'ai froid et je suis fatigué.|J\'ai froid et je suis fatiguée.' },
        { q: 'She is a lawyer.', answer: 'Elle est avocate.' },
        { q: 'I like reading the newspaper.', answer: 'J\'aime lire le journal.' },
        { q: 'Please speak more slowly.', answer: 'Parlez plus lentement, s\'il vous plaît.' },
        { q: 'First I get dressed, then I leave.', answer: 'D\'abord je m\'habille, après je pars.|D\'abord, je m\'habille, après, je pars.' }
      ]
    },
    {
      type: 'speak', skill: 'PO', title: 'Ex. 10 · Production orale',
      prep: 30,
      prompt: `<ol>
        <li>Qu'est-ce qu'il y a dans votre ville ? Où est la gare ?</li>
        <li>Comment se passe votre journée ? (D'abord… après…)</li>
        <li>Qu'est-ce que vous aimez faire le week-end ? Qu'est-ce que vous détestez faire ?</li>
        <li>Quel est le métier de votre père / de votre mère ?</li>
      </ol>`,
      checklist: ['Il y a un/une… à côté de / en face de…', 'D\'abord je m\'habille, après je pars…', 'J\'aime + infinitive', 'Il est / Elle est + métier (no article)']
    },
    {
      type: 'drill', title: 'Pimsleur — Fiches du prof',
      items: [
        { en: 'Where is the post office?', fr: 'Où est la poste ?' },
        { en: 'It\'s opposite the bank.', fr: 'C\'est en face de la banque.' },
        { en: 'It\'s next to the café.', fr: 'C\'est à côté du café.' },
        { en: 'The hospital is far from here.', fr: 'L\'hôpital est loin d\'ici.' },
        { en: 'I read the newspaper.', fr: 'Je lis le journal.' },
        { en: 'We write a letter.', fr: 'Nous écrivons une lettre.' },
        { en: 'They (m.) sleep.', fr: 'Ils dorment.' },
        { en: 'The train leaves at nine.', fr: 'Le train part à neuf heures.' },
        { en: 'I\'m scared.', fr: 'J\'ai peur.' },
        { en: 'I\'m sleepy.', fr: 'J\'ai sommeil.' },
        { en: 'He is a mechanic.', fr: 'Il est mécanicien.' },
        { en: 'I love doing sport.', fr: 'J\'adore faire du sport.' },
        { en: 'I don\'t understand. Repeat, please.', fr: 'Je ne comprends pas. Répétez, s\'il vous plaît.' }
      ]
    }
  ]
});
