// French A1.1 Exam Prep — Day 1: Leçons 1 & 2 (Bonjour ! + En cours de français)
FTB.content.register({
  id: 'a11d1', week: 1, day: 1, level: 'A1.1', minutes: 45,
  title: 'A1.1 Jour 1 : Bonjour & En cours de français',
  subtitle: 'Leçons 1–2 : Salutations, tu/vous, consignes, objets de la classe, un/une/des, intonation',
  goals: [
    'Greet and take leave in formal (vous) and informal (tu) registers',
    'Understand all 12 classroom instructions (les consignes) and 8 classroom objects',
    'Choose un, une, or des correctly and form regular plurals (+ -s)',
    'Ask yes/no questions with rising intonation and ask how to spell/say words'
  ],
  sections: [
    {
      type: 'intro',
      html: `<p><b>Day 1 of 5 (Wed):</b> Covers <b>Leçon 1 (Bonjour !)</b> and <b>Leçon 2 (En cours de français)</b> from <i>Bonjour et bienvenue A1.1</i>. Every item here is fair game for Monday's 4-part exam (CO, CE, PE, PO).</p>
      <p><b>Method:</b> Listen first, repeat every French phrase out loud, complete the varied exercises, then finish with the <b>Pimsleur audio drill</b> and <b>FSRS review</b>.</p>`
    },
    {
      type: 'dialogue', skill: 'CO', title: 'Deux situations : formel et informel',
      scene: 'Morning at the university: first a student greets the teacher, then two classmates greet each other.',
      lines: [
        { who: 'Étudiant', fr: 'Bonjour madame, comment allez-vous ?', en: 'Hello madam, how are you?' },
        { who: 'Professeure', fr: 'Bonjour ! Très bien, merci. Et vous ?', en: 'Hello! Very well, thank you. And you?' },
        { who: 'Étudiant', fr: 'Bien, merci. Excusez-moi, vous pouvez répéter, s\'il vous plaît ?', en: 'Well, thank you. Excuse me, can you repeat, please?' },
        { who: 'Professeure', fr: 'Oui, bien sûr. Prenez un cahier et un stylo !', en: 'Yes, of course. Take a notebook and a pen!' },
        { who: 'Lina', fr: 'Salut Tom, ça va ?', en: 'Hi Tom, how are you?' },
        { who: 'Tom', fr: 'Oui, ça va bien. Et toi ?', en: 'Yes, I\'m doing well. And you?' },
        { who: 'Lina', fr: 'Ça va ! Tu as une gomme et un livre ?', en: 'I\'m good! Do you have an eraser and a book?' },
        { who: 'Tom', fr: 'Oui, voilà. À bientôt, au revoir !', en: 'Yes, here you go. See you soon, goodbye!' }
      ]
    },
    {
      type: 'vocab', title: 'Leçon 1 : Salutations & politesse',
      items: [
        { fr: 'Bonjour monsieur / madame', en: 'Hello sir / madam (daytime, formal)' },
        { fr: 'Bonsoir', en: 'Good evening' },
        { fr: 'Salut !', en: 'Hi! / Bye! (informal)' },
        { fr: 'Au revoir', en: 'Goodbye' },
        { fr: 'Comment allez-vous ?', en: 'How are you? (formal)' },
        { fr: 'Ça va ? — Oui, ça va bien.', en: 'How are you? — Yes, I\'m well. (informal)' },
        { fr: 'Et vous ? / Et toi ?', en: 'And you? (formal / informal)' },
        { fr: 'Merci beaucoup', en: 'Thank you very much' },
        { fr: 'le matin / le soir', en: 'the morning / the evening' },
        { fr: 'oui / non', en: 'yes / no' }
      ]
    },
    {
      type: 'vocab', title: 'Leçon 2 : En cours de français (consignes & objets)',
      items: [
        { fr: 'regardez / écoutez / lisez / écrivez', en: 'look / listen / read / write (vous)' },
        { fr: 'parlez / répétez / travaillez en groupe', en: 'speak / repeat / work in groups' },
        { fr: 'cochez / soulignez / entourez / complétez / associez', en: 'tick / underline / circle / complete / match' },
        { fr: 'un cahier / un livre / un stylo / un tableau', en: 'a notebook / a book / a pen / a board (masc.)' },
        { fr: 'un ordinateur', en: 'a computer (masc.)' },
        { fr: 'une trousse / une table / une chaise', en: 'a pencil case / a table / a chair (fem.)' },
        { fr: 'un étudiant / une étudiante', en: 'a male student / a female student' },
        { fr: 'un professeur / une professeure', en: 'a male teacher / a female teacher' },
        { fr: 'Je ne comprends pas.', en: 'I don\'t understand.' },
        { fr: 'Vous pouvez répéter, s\'il vous plaît ?', en: 'Can you repeat, please?' },
        { fr: 'Comment ça s\'écrit ?', en: 'How is that spelled?' },
        { fr: 'Comment on dit « student » en français ?', en: 'How do you say "student" in French?' }
      ]
    },
    {
      type: 'grammar', title: 'Grammaire : Tu ou Vous ? · Un / Une / Des · Intonation',
      html: `<div class="box"><b>Tu vs Vous:</b> Use <b>tu</b> (<i>Salut, ça va ? Et toi ?</i>) with friends, family, children. Use <b>vous</b> (<i>Bonjour madame, comment allez-vous ? Et vous ?</i>) with your teacher, strangers, or in formal situations (like your Monday oral exam!).</div>
      <table class="conj">
        <tr><th></th><th>Singulier</th><th>Pluriel</th></tr>
        <tr><td><b>Masculin</b></td><td><b>un</b> stylo, <b>un</b> étudiant</td><td><b>des</b> stylos, <b>des</b> étudiants</td></tr>
        <tr><td><b>Féminin</b></td><td><b>une</b> trousse, <b>une</b> étudiante</td><td><b>des</b> trousses, <b>des</b> étudiantes</td></tr>
      </table>
      <div class="box"><b>Liaison with un:</b> <i>un cahier</i> [ɛ̃] (no n), but <i>un_étudiant</i> [ɛ̃netydjɑ̃] (pronounce the n before a vowel/h). In <i>une</i>, the n is always pronounced [yn].</div>
      <div class="box"><b>Yes/No Questions:</b> Raise your voice at the end (↗): <i>Vous comprenez ?</i> vs statement (↘): <i>Je comprends.</i></div>`
    },
    {
      type: 'sounds', title: 'Phonétique : [y] vs [u] (tu / vous) & [ɛ̃] vs [yn] (un / une)',
      html: `<p><b>[y]</b> (<i>tu, salut, rue</i>): tongue forward, lips tightly rounded. <b>[u]</b> (<i>vous, bonjour, tout</i>): tongue back, lips rounded.</p>`,
      items: [
        { fr: 'Salut, tu vas bien ?', note: '[y] in salut, tu', build: ['bien ?', 'tu vas bien ?', 'Salut, tu vas bien ?'] },
        { fr: 'Bonjour madame, comment allez-vous ?', note: '[u] in bonjour, vous', build: ['vous ?', 'allez-vous ?', 'comment allez-vous ?', 'Bonjour madame, comment allez-vous ?'] },
        { fr: 'un étudiant et une étudiante', note: 'liaison [n] in un_étudiant', build: ['une étudiante', 'et une étudiante', 'un étudiant et une étudiante'] }
      ]
    },
    {
      type: 'exercise', kind: 'match', title: 'Associez les consignes de la classe',
      items: [
        ['Écoutez', 'Listen'],
        ['Soulignez', 'Underline'],
        ['Entourez', 'Circle'],
        ['Cochez', 'Tick / Check'],
        ['Complétez', 'Fill in / Complete'],
        ['Associez', 'Match']
      ]
    },
    {
      type: 'exercise', kind: 'fill', title: 'Complétez avec un, une ou des', skill: 'PE',
      instructions: 'Write un, une, or des.',
      items: [
        { q: 'Prenez ___ stylo et ___ cahier.', answer: ['un', 'un'] },
        { q: 'Dans la classe, il y a ___ table et ___ chaise.', answer: ['une', 'une'] },
        { q: 'Voici ___ livres et ___ trousses.', answer: ['des', 'des'] },
        { q: 'C\'est ___ ordinateur.', answer: 'un', explain: 'ordinateur is masculine.' },
        { q: 'Dans le groupe, il y a ___ étudiant et ___ étudiante.', answer: ['un', 'une'] },
        { q: 'Regardez ___ tableau.', answer: 'un' }
      ]
    },
    {
      type: 'exercise', kind: 'mcq', title: 'Formel (vous) ou informel (tu) ?',
      items: [
        { q: 'To your French teacher on Monday morning:', options: ['Salut, ça va ?', 'Bonjour madame, comment allez-vous ?', 'Au revoir, et toi ?'], answer: 1 },
        { q: 'Your friend says: « Ça va ? » You answer: « Oui, ___ »', options: ['et vous ?', 'et toi ?', 'comment allez-vous ?'], answer: 1 },
        { q: 'Listen: do you hear [y] (tu) or [u] (vous)?', audio: 'Vous comprenez ?', options: ['[y] — tu', '[u] — vous'], answer: 1 },
        { q: 'Listen: question (?) or statement (.)?', audio: 'Vous avez un stylo ?', options: ['Question (?)', 'Affirmation (.)'], answer: 0 }
      ]
    },
    {
      type: 'exercise', kind: 'order', title: 'Remettez les mots dans l\'ordre', skill: 'PE',
      items: [
        { en: 'Can you repeat, please?', answer: 'Vous pouvez répéter s\'il vous plaît ?' },
        { en: 'How do you say "book" in French?', answer: 'Comment on dit book en français ?' },
        { en: 'I do not understand.', answer: 'Je ne comprends pas.' }
      ]
    },
    {
      type: 'listening', skill: 'CO', title: 'Compréhension orale : En classe',
      script: [
        { who: 'Professeure', fr: 'Bonjour à tous ! Prenez un livre et un cahier.' },
        { who: 'Étudiant', fr: 'Excusez-moi madame, je ne comprends pas. Vous pouvez répéter, s\'il vous plaît ?' },
        { who: 'Professeure', fr: 'Oui. Lisez le texte page seize et soulignez les salutations.' },
        { who: 'Étudiant', fr: 'Merci madame !' }
      ],
      questions: [
        { q: 'La professeure parle à :', options: ['un ami', 'la classe (relation formelle)', 'un enfant'], answer: 1 },
        { q: 'Quels objets les étudiants doivent prendre ?', options: ['un stylo et une trousse', 'un livre et un cahier', 'un ordinateur et une chaise'], answer: 1 },
        { q: 'Que doivent-ils faire ?', options: ['écouter et cocher', 'lire et souligner', 'écrire et entourer'], answer: 1 }
      ]
    },
    {
      type: 'reading', skill: 'CE', title: 'Compréhension écrite : SMS du soir',
      text: `<p><b>Message de Samira (20h15) :</b><br>« Bonsoir Lucas ! Ça va ? Tu as le livre de français ? Comment s'écrit "bonjour" ? Merci ! »</p>`,
      questions: [
        { q: 'À quel moment Samira écrit ?', options: ['le matin', 'le soir'], answer: 1 },
        { q: 'La relation entre Samira et Lucas est :', options: ['formelle', 'informelle'], answer: 1 },
        { q: 'Que demande Samira ?', options: ['un stylo', 'un livre et l\'orthographe d\'un mot', 'l\'heure du cours'], answer: 1 }
      ]
    },
    {
      type: 'speak', skill: 'PO', title: 'Oral : Saluer votre professeure',
      prep: 20,
      prompt: `<p>Imagine you enter the exam room on Monday. Greet your teacher formally, say you are fine, ask how she is, and ask her to repeat a question.</p>`,
      checklist: ['Bonjour madame', 'Comment allez-vous ?', 'Très bien, merci. Et vous ?', 'Excusez-moi, vous pouvez répéter, s\'il vous plaît ?'],
      model: 'Bonjour madame ! Très bien, merci. Et vous ? Excusez-moi, je ne comprends pas. Vous pouvez répéter, s\'il vous plaît ?'
    },
    {
      type: 'drill', title: 'Pimsleur Audio Drill — Leçons 1 & 2',
      items: [
        { en: 'Hello madam, how are you?', fr: 'Bonjour madame, comment allez-vous ?' },
        { en: 'Very well, thank you. And you? (formal)', fr: 'Très bien, merci. Et vous ?' },
        { en: 'Hi, how\'s it going?', fr: 'Salut, ça va ?' },
        { en: 'Yes, I\'m fine. And you? (informal)', fr: 'Oui, ça va. Et toi ?' },
        { en: 'Excuse me, I don\'t understand.', fr: 'Excusez-moi, je ne comprends pas.' },
        { en: 'Can you repeat, please?', fr: 'Vous pouvez répéter, s\'il vous plaît ?' },
        { en: 'How is that spelled?', fr: 'Comment ça s\'écrit ?' },
        { en: 'a notebook and a pen', fr: 'un cahier et un stylo' },
        { en: 'a pencil case and a chair', fr: 'une trousse et une chaise' },
        { en: 'Good evening, goodbye!', fr: 'Bonsoir, au revoir !' }
      ]
    }
  ]
});
