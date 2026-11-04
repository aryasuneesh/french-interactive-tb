FTB.content.register({
  id: 'w01d3', week: 1, day: 3, level: 'A1.1', minutes: 45,
  title: 'Poser des questions',
  subtitle: 'Three ways to ask, question words, numbers 70–100',
  goals: [
    'Ask yes/no questions in casual, neutral and formal French',
    'Use où, quand, comment, combien, pourquoi, qui, que/quoi, quel',
    'Count from 70 to 100 (the famous French maths)',
    'Ask the DELF-oral-style questions to an examiner'
  ],
  sections: [
    {
      type: 'dialogue', skill: 'CO', title: 'À l\'accueil du club de sport',
      scene: 'Ravi signs up at the university sports club. The receptionist uses vous.',
      lines: [
        { who: 'Accueil', fr: 'Bonjour ! Vous voulez vous inscrire ?', en: 'Hello! You want to sign up?' },
        { who: 'Ravi', fr: 'Oui. Est-ce qu\'il y a des cours de yoga ?', en: 'Yes. Are there yoga classes?' },
        { who: 'Accueil', fr: 'Oui, le mardi et le jeudi. Quel est votre nom ?', en: 'Yes, on Tuesdays and Thursdays. What is your surname?' },
        { who: 'Ravi', fr: 'Sharma. S-H-A-R-M-A.', en: 'Sharma. S-H-A-R-M-A.' },
        { who: 'Accueil', fr: 'Et quel est votre numéro de téléphone ?', en: 'And what is your phone number?' },
        { who: 'Ravi', fr: 'C\'est le zéro six, soixante-quinze, quatre-vingt-deux, quatre-vingt-dix-neuf, quatorze.', en: 'It\'s 06 75 82 99 14.' },
        { who: 'Ravi', fr: 'Combien coûte l\'inscription ?', en: 'How much does registration cost?' },
        { who: 'Accueil', fr: 'Quatre-vingts euros pour l\'année.', en: 'Eighty euros for the year.' },
        { who: 'Ravi', fr: 'D\'accord. Et où est la salle de yoga ?', en: 'OK. And where is the yoga room?' },
        { who: 'Accueil', fr: 'Au premier étage. Pourquoi ? Vous commencez aujourd\'hui ?', en: 'On the first floor. Why? Are you starting today?' }
      ]
    },
    {
      type: 'grammar', title: 'Trois registres pour une question oui/non',
      html: `<table class="conj"><tr><th>Register</th><th>Form</th><th>Example</th></tr>
        <tr><td>Casual (speech)</td><td>statement + rising voice ↗</td><td>Tu parles anglais ?</td></tr>
        <tr><td>Neutral (always safe)</td><td><b>Est-ce que</b> + statement</td><td>Est-ce que tu parles anglais ?</td></tr>
        <tr><td>Formal / written</td><td>verb–subject <b>inversion</b> with hyphen</td><td>Parlez-vous anglais ?</td></tr></table>
        <div class="box">Inversion with il/elle + vowel-ending verb: add <b>-t-</b> for sound: <i>Parle-t-il français ? A-t-elle un frère ?</i></div>
        <h3>Question words</h3>
        <table class="conj">
        <tr><td><b>où</b></td><td>where</td><td>Où habites-tu ? / Tu habites où ?</td></tr>
        <tr><td><b>quand</b></td><td>when</td><td>Quand est-ce que tu travailles ?</td></tr>
        <tr><td><b>comment</b></td><td>how</td><td>Comment allez-vous ?</td></tr>
        <tr><td><b>combien</b></td><td>how much / many</td><td>Combien ça coûte ? Combien de frères as-tu ?</td></tr>
        <tr><td><b>pourquoi</b> → <b>parce que</b></td><td>why → because</td><td>Pourquoi tu étudies le français ? Parce que…</td></tr>
        <tr><td><b>qui</b></td><td>who</td><td>Qui est-ce ?</td></tr>
        <tr><td><b>qu'est-ce que / quoi</b></td><td>what</td><td>Qu'est-ce que tu fais ? / Tu fais quoi ? (casual)</td></tr>
        <tr><td><b>quel / quelle / quels / quelles</b></td><td>which / what (+ noun)</td><td>Quel âge as-tu ? Quelle est ta nationalité ?</td></tr></table>
        <div class="box warn"><b>quel</b> agrees with the noun: <i>quel</i> numéro (m), <i>quelle</i> langue (f), <i>quels</i> films (m pl), <i>quelles</i> séries (f pl) — all pronounced [kɛl].</div>`
    },
    {
      type: 'numbers', title: 'Les nombres 70–100', from: 70, to: 100,
      html: `<p>Every number from 70 to 100, as used in France. From 60 to 99, French counts in <b>twenties</b>:</p>
        <ul><li><b>70–79 = 60 + 10…19:</b> soixante-dix, <b>soixante et onze</b>, soixante-douze … soixante-dix-neuf</li>
        <li><b>80 = 4 × 20:</b> <b>quatre-vingts</b> (with s, only when nothing follows)</li>
        <li><b>81–89 = 4 × 20 + 1…9:</b> quatre-vingt-un (no "et", no s) … quatre-vingt-neuf</li>
        <li><b>90–99 = 4 × 20 + 10…19:</b> quatre-vingt-dix, quatre-vingt-onze … quatre-vingt-dix-neuf</li>
        <li><b>100:</b> cent</li></ul>`,
      after: `<div class="box">French phone numbers are read in <b>pairs</b>: 06 75 82 99 14 = zéro six, soixante-quinze, quatre-vingt-deux, quatre-vingt-dix-neuf, quatorze. The DELF listening section loves phone numbers and prices.</div>`
    },
    {
      type: 'vocab', title: 'Questions utiles',
      items: [
        { fr: 'Est-ce que tu parles anglais ?', en: 'Do you speak English?' },
        { fr: 'Parlez-vous anglais ?', en: 'Do you speak English? (formal)' },
        { fr: 'Où est-ce que vous habitez ?', en: 'Where do you live?' },
        { fr: 'Quand est-ce que tu travailles ?', en: 'When do you work?' },
        { fr: 'Comment ça s\'écrit ?', en: 'How do you spell that?' },
        { fr: 'Combien ça coûte ?', en: 'How much does it cost?' },
        { fr: 'Pourquoi ? — Parce que…', en: 'Why? — Because…' },
        { fr: 'Qu\'est-ce que tu fais ?', en: 'What are you doing? / What do you do?' },
        { fr: 'Quel est ton numéro de téléphone ?', en: 'What\'s your phone number?' },
        { fr: 'Quelle est ton adresse e-mail ?', en: 'What\'s your email address?' },
        { fr: 'Qui est-ce ?', en: 'Who is it?' },
        { fr: 'Vous pouvez répéter, s\'il vous plaît ?', en: 'Can you repeat, please?' },
        { fr: 'Je ne comprends pas.', en: 'I don\'t understand.' },
        { fr: 'soixante-dix', en: '70' },
        { fr: 'quatre-vingts', en: '80' },
        { fr: 'quatre-vingt-dix', en: '90' }
      ]
    },
    {
      type: 'exercise', kind: 'mcq', title: 'Quel mot interrogatif ?',
      items: [
        { q: '___ habitez-vous ? — À Berlin.', options: ['Où', 'Quand', 'Comment'], answer: 0 },
        { q: '___ tu t\'appelles ? — Léa.', options: ['Quel', 'Comment', 'Qui'], answer: 1 },
        { q: '___ est ta nationalité ?', options: ['Quel', 'Quelle', 'Quels'], answer: 1, explain: 'nationalité is feminine.' },
        { q: '___ de langues parles-tu ?', options: ['Combien', 'Quel', 'Comment'], answer: 0 },
        { q: '___ tu apprends le français ? — Parce que j\'aime voyager.', options: ['Pourquoi', 'Où', 'Quand'], answer: 0 },
        { q: '___ films aimes-tu ?', options: ['Quel', 'Quels', 'Quelles'], answer: 1 },
        { q: '___ tu fais le week-end ?', options: ['Qu\'est-ce que', 'Est-ce que', 'Quoi'], answer: 0 }
      ]
    },
    {
      type: 'exercise', kind: 'transform', title: 'Change de registre',
      instructions: 'Rewrite with est-ce que.',
      items: [
        { q: 'Tu aimes le thé ?', answer: 'Est-ce que tu aimes le thé ?' },
        { q: 'Vous habitez où ?', answer: 'Où est-ce que vous habitez ?' },
        { q: 'Elle travaille quand ?', answer: 'Quand est-ce qu\'elle travaille ?', explain: 'que + elle → qu\'elle.' }
      ]
    },
    {
      type: 'exercise', kind: 'transform', title: 'Inversion (formal)',
      instructions: 'Rewrite with inversion.',
      items: [
        { q: 'Vous parlez espagnol ?', answer: 'Parlez-vous espagnol ?' },
        { q: 'Tu es étudiant ?', answer: 'Es-tu étudiant ?' },
        { q: 'Il aime le cinéma ?', answer: 'Aime-t-il le cinéma ?' }
      ]
    },
    {
      type: 'exercise', kind: 'dictation', title: 'Dictée : nombres et numéros', skill: 'CO',
      items: [
        { fr: 'soixante-quinze', alt: '75' }, { fr: 'quatre-vingts', alt: '80' }, { fr: 'quatre-vingt-trois', alt: '83' },
        { fr: 'quatre-vingt-onze', alt: '91' }, { fr: 'soixante et onze', alt: '71' }, { fr: 'quatre-vingt-dix-sept', alt: '97' }
      ]
    },
    {
      type: 'listening', skill: 'CO', title: 'DELF A1 — message téléphonique',
      script: [{ fr: 'Bonjour, c\'est Thomas du club de sport. Le cours de yoga commence mardi à dix-huit heures. L\'inscription coûte quatre-vingt-cinq euros. Rappelez-moi au zéro six, soixante-dix-huit, quatre-vingt-douze, trente, onze. Merci, au revoir !' }],
      questions: [
        { q: 'Who is calling?', options: ['A sports club', 'A university', 'A doctor'], answer: 0 },
        { q: 'When does the class start?', options: ['Monday', 'Tuesday', 'Thursday'], answer: 1 },
        { q: 'How much is registration?', options: ['75 €', '85 €', '95 €'], answer: 1 },
        { q: 'Phone number?', options: ['06 78 92 30 11', '06 68 82 30 11', '06 78 72 13 11'], answer: 0 }
      ]
    },
    {
      type: 'drill', title: 'Audio drill — questions',
      items: [
        { en: 'Do you speak English? (est-ce que, informal)', fr: 'Est-ce que tu parles anglais ?' },
        { en: 'Do you speak English? (formal, inversion)', fr: 'Parlez-vous anglais ?' },
        { en: 'Where do you live? (formal)', fr: 'Où est-ce que vous habitez ?' },
        { en: 'How do you spell that?', fr: 'Comment ça s\'écrit ?' },
        { en: 'How much does it cost?', fr: 'Combien ça coûte ?' },
        { en: 'Why are you learning French?', fr: 'Pourquoi tu apprends le français ?' },
        { en: 'Because I like travelling.', fr: 'Parce que j\'aime voyager.' },
        { en: 'What do you do at the weekend?', fr: 'Qu\'est-ce que tu fais le week-end ?' },
        { en: 'What\'s your phone number? (informal)', fr: 'Quel est ton numéro de téléphone ?' },
        { en: 'Can you repeat, please?', fr: 'Vous pouvez répéter, s\'il vous plaît ?' },
        { en: 'I don\'t understand.', fr: 'Je ne comprends pas.' },
        { en: 'Seventy-five euros.', fr: 'Soixante-quinze euros.' },
        { en: 'Ninety-nine.', fr: 'Quatre-vingt-dix-neuf.' },
        { en: 'Who is it?', fr: 'Qui est-ce ?' }
      ]
    },
    {
      type: 'speak', skill: 'PO', title: 'DELF A1 — échange d\'informations',
      prompt: `<p>DELF A1 oral part 2: you draw cards with words and must <b>ask the examiner a question</b> using each word. Ask one full question for each card, out loud, using <i>vous</i>:</p>
        <p><b>Profession ? · Sport ? · Habiter ? · Langues ? · Week-end ? · Âge ?</b></p>`,
      checklist: ['Used vous throughout', 'At least two est-ce que questions', 'At least one inversion', 'At least one quel/quelle'],
      model: 'Quelle est votre profession ?\nEst-ce que vous aimez le sport ?\nOù habitez-vous ?\nQuelles langues parlez-vous ?\nQu\'est-ce que vous faites le week-end ?\nQuel âge avez-vous ?'
    }
  ]
});
