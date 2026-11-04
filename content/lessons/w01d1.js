FTB.content.register({
  id: 'w01d1', week: 1, day: 1, level: 'A1.1', minutes: 45,
  title: 'Identité : on reprend tout',
  subtitle: 'Introduce yourself properly — être, avoir, s\'appeler, nationalities, numbers 0–69',
  goals: [
    'Introduce yourself: name, age, nationality, city, languages',
    'Conjugate être, avoir and s\'appeler without hesitating',
    'Make nationality adjectives agree (français / française)',
    'Understand and say numbers 0–69'
  ],
  sections: [
    {
      type: 'intro',
      html: `<p>You're halfway through A1.1, so this week is a <b>fast, rigorous reboot</b>: everything you've seen in class, made automatic. Daily rhythm: <b>1)</b> reviews, <b>2)</b> this lesson, <b>3)</b> the audio drill, spoken out loud.</p>
      <p>Rule for the whole course: <b>say every French sentence out loud</b>. The DELF has a speaking exam, and reading silently doesn't train it.</p>`
    },
    {
      type: 'dialogue', skill: 'CO', title: 'Au café de l\'université',
      scene: 'First day of a language exchange. Ravi meets Léa, a French student.',
      lines: [
        { who: 'Léa', fr: 'Salut ! Je m\'appelle Léa. Et toi, comment tu t\'appelles ?', en: 'Hi! My name is Léa. And you, what\'s your name?' },
        { who: 'Ravi', fr: 'Bonjour Léa, je m\'appelle Ravi. Enchanté.', en: 'Hello Léa, my name is Ravi. Nice to meet you.' },
        { who: 'Léa', fr: 'Enchantée ! Tu es d\'où ?', en: 'Nice to meet you! Where are you from?' },
        { who: 'Ravi', fr: 'Je suis indien. J\'habite ici pour mes études.', en: 'I\'m Indian. I live here for my studies.' },
        { who: 'Léa', fr: 'Ah, super ! Tu as quel âge ?', en: 'Oh, great! How old are you?' },
        { who: 'Ravi', fr: 'J\'ai vingt-quatre ans. Et toi ?', en: 'I\'m twenty-four. And you?' },
        { who: 'Léa', fr: 'Moi, j\'ai vingt et un ans. Je suis française, de Lyon.', en: 'Me, I\'m twenty-one. I\'m French, from Lyon.' },
        { who: 'Ravi', fr: 'Tu parles anglais ?', en: 'Do you speak English?' },
        { who: 'Léa', fr: 'Oui, un peu. Et toi, tu parles quelles langues ?', en: 'Yes, a little. And you, which languages do you speak?' },
        { who: 'Ravi', fr: 'Je parle anglais, hindi et un peu français !', en: 'I speak English, Hindi and a little French!' }
      ]
    },
    {
      type: 'vocab', title: 'Se présenter',
      items: [
        { fr: 'Je m\'appelle…', en: 'My name is…' },
        { fr: 'Comment tu t\'appelles ?', en: 'What\'s your name? (informal)' },
        { fr: 'Comment vous vous appelez ?', en: 'What\'s your name? (formal / plural)' },
        { fr: 'Enchanté / Enchantée', en: 'Nice to meet you', note: 'Add -e if you are a woman.' },
        { fr: 'Tu es d\'où ?', en: 'Where are you from? (informal)' },
        { fr: 'Je suis de Mumbai.', en: 'I\'m from Mumbai.' },
        { fr: 'J\'habite à Berlin.', en: 'I live in Berlin.', note: 'à + city' },
        { fr: 'Tu as quel âge ?', en: 'How old are you?' },
        { fr: 'J\'ai vingt-quatre ans.', en: 'I\'m 24 (years old).', note: 'French uses avoir for age: never « je suis 24 ».' },
        { fr: 'Je parle un peu français.', en: 'I speak a little French.' },
        { fr: 'indien / indienne', en: 'Indian (m / f)' },
        { fr: 'français / française', en: 'French (m / f)' },
        { fr: 'allemand / allemande', en: 'German (m / f)' },
        { fr: 'anglais / anglaise', en: 'English (m / f)' },
        { fr: 'américain / américaine', en: 'American (m / f)' },
        { fr: 'espagnol / espagnole', en: 'Spanish (m / f)' },
        { fr: 'italien / italienne', en: 'Italian (m / f)' },
        { fr: 'chinois / chinoise', en: 'Chinese (m / f)' },
        { fr: 'suisse', en: 'Swiss (same m / f)' },
        { fr: 'belge', en: 'Belgian (same m / f)' }
      ]
    },
    {
      type: 'grammar', title: 'Les trois verbes de l\'identité',
      html: `<table class="conj"><tr><th></th><th>être (to be)</th><th>avoir (to have)</th><th>s'appeler</th></tr>
        <tr><td>je / j'</td><td>suis</td><td>ai</td><td>m'appelle</td></tr>
        <tr><td>tu</td><td>es</td><td>as</td><td>t'appelles</td></tr>
        <tr><td>il / elle / on</td><td>est</td><td>a</td><td>s'appelle</td></tr>
        <tr><td>nous</td><td>sommes</td><td>avons</td><td>nous appelons</td></tr>
        <tr><td>vous</td><td>êtes</td><td>avez</td><td>vous appelez</td></tr>
        <tr><td>ils / elles</td><td>sont</td><td>ont</td><td>s'appellent</td></tr></table>
        <div class="box"><b>Elision:</b> je → <b>j'</b> before a vowel or silent h: <i>j'ai, j'habite</i>. Same for me → m', te → t', se → s'.</div>
        <div class="box"><b>s'appeler:</b> double <b>ll</b> when the ending is silent (je m'appe<b>ll</b>e, ils s'appe<b>ll</b>ent), single <b>l</b> with nous/vous (appe<b>l</b>ons, appe<b>l</b>ez). You hear the difference: [apɛl] vs [aplɔ̃].</div>
        <h3>Nationality agreement</h3>
        <p>Most nationalities: add <b>-e</b> for feminine → the final consonant becomes <b>audible</b>: <i>françai<u>s</u></i> [fʁɑ̃sɛ] → <i>françai<u>se</u></i> [fʁɑ̃sɛz].<br>
        -ien → <b>-ienne</b> (indien → indienne). Ending already in -e → no change (suisse, belge, russe).</p>
        <div class="box warn">No capital letter for nationality adjectives: <i>je suis <b>f</b>rançais</i>. Capital only for a noun: <i>un <b>F</b>rançais</i>. Languages: lowercase too: <i>je parle <b>a</b>nglais</i>.</div>`
    },
    {
      type: 'numbers', title: 'Les nombres 0–69', from: 0, to: 69,
      html: `<p>Every number from 0 to 69, as used in France. Learn 0–16 by heart (they're irregular); from 17 on, everything is built from patterns.</p>
        <p><b>Patterns:</b> 17–19 = <i>dix-sept, dix-huit, dix-neuf</i> (10+7…). 21, 31, 41, 51, 61 use <b>et un</b> with no hyphens (<i>vingt et un</i>); all the others use a hyphen (<i>vingt-deux, trente-cinq, soixante-neuf</i>).</p>`,
      after: `<div class="box"><b>Sound traps:</b> <i>six, huit, dix</i> — final consonant pronounced when the number stands alone ([sis], [ɥit], [dis]), silent before a consonant (<i>six livres</i> [si]), [z] before a vowel (<i>six ans</i> [sizɑ̃]). <i>vingt</i> = [vɛ̃], but in 22–29 the t is pronounced: <i>vingt-deux</i> = [vɛ̃tdø]. <i>cinq</i> = [sɛ̃k]; <i>sept</i> = [sɛt] (the p is silent).</div>`
    },
    {
      type: 'sounds', title: 'Prononciation : les consonnes finales muettes',
      html: `<p>Final consonants are usually <b>silent</b>: <i>françai<s>s</s>, il es<s>t</s>, tu e<s>s</s></i>. Memory aid: the consonants of <b>CaReFuL</b> (c, r, f, l) are often pronounced (<i>avec, bonjour, neuf, il</i>) — but not -er verbs (<i>parler</i>).</p>`,
      items: [
        { fr: 'Je suis français.', note: 'no s, no s', build: ['français', 'suis français', 'Je suis français.'] },
        { fr: 'Elle est française.', note: '[z] at the end', build: ['française', 'est française', 'Elle est française.'] },
        { fr: 'J\'ai vingt-quatre ans.', build: ['ans', 'quatre ans', 'vingt-quatre ans', 'J\'ai vingt-quatre ans.'] },
        { fr: 'Comment vous vous appelez ?', build: ['appelez', 'vous appelez', 'vous vous appelez', 'Comment vous vous appelez ?'] }
      ]
    },
    {
      type: 'exercise', kind: 'fill', title: 'être, avoir ou s\'appeler ?', skill: 'PE',
      instructions: 'Type the correct form.',
      items: [
        { q: 'Je ___ étudiant.', answer: 'suis' },
        { q: 'Tu ___ quel âge ?', answer: 'as' },
        { q: 'Elle ___ Léa.', answer: 's\'appelle', hint: 's\'appeler' },
        { q: 'Nous ___ indiens.', answer: 'sommes' },
        { q: 'Vous ___ français ?', answer: 'êtes' },
        { q: 'Ils ___ vingt ans.', answer: 'ont', explain: 'Age = avoir.' },
        { q: 'Comment vous vous ___ ?', answer: 'appelez' },
        { q: 'J\'___ un frère.', answer: 'ai' },
        { q: 'Mes amis ___ allemands.', answer: 'sont' },
        { q: 'Ils s\'___ Paul et Marc.', answer: 'appellent', explain: 'Silent ending → double l.' }
      ]
    },
    {
      type: 'exercise', kind: 'mcq', title: 'Masculin ou féminin ?',
      items: [
        { q: 'Léa est ___.', options: ['français', 'française'], answer: 1 },
        { q: 'Ravi (a man) est ___.', options: ['indien', 'indienne'], answer: 0 },
        { q: 'Maria est ___.', options: ['italien', 'italienne'], answer: 1 },
        { q: 'Sophie est ___.', options: ['suisse', 'suissee'], answer: 0, explain: 'Already ends in -e.' },
        { q: 'Listen: is the person a man or a woman?', audio: 'Je suis allemande.', options: ['a man', 'a woman'], answer: 1, explain: 'You hear the [d]: allemande.' },
        { q: 'Listen: man or woman?', audio: 'Je suis anglais.', options: ['a man', 'a woman'], answer: 0, explain: 'No [z] sound → masculine.' }
      ]
    },
    {
      type: 'exercise', kind: 'dictation', title: 'Dictée de nombres', skill: 'CO',
      instructions: 'Listen and write the number in digits or words.',
      items: [
        { fr: 'dix-sept', alt: '17' }, { fr: 'vingt et un', alt: '21' }, { fr: 'trente-six', alt: '36' },
        { fr: 'quarante-huit', alt: '48' }, { fr: 'cinquante-cinq', alt: '55' }, { fr: 'soixante-neuf', alt: '69' }
      ]
    },
    {
      type: 'exercise', kind: 'order', title: 'Remets dans l\'ordre',
      items: [
        { en: 'I\'m 24 years old.', answer: 'J\'ai vingt-quatre ans.' },
        { en: 'She lives in Lyon.', answer: 'Elle habite à Lyon.' },
        { en: 'What\'s your name? (formal)', answer: 'Comment vous vous appelez ?' },
        { en: 'I speak a little French.', answer: 'Je parle un peu français.' }
      ]
    },
    {
      type: 'drill', title: 'Audio drill — se présenter',
      items: [
        { en: 'My name is Ravi.', fr: 'Je m\'appelle Ravi.' },
        { en: 'What\'s your name? (informal)', fr: 'Comment tu t\'appelles ?' },
        { en: 'What\'s your name? (formal)', fr: 'Comment vous vous appelez ?' },
        { en: 'I am Indian.', fr: 'Je suis indien.' },
        { en: 'She is French.', fr: 'Elle est française.' },
        { en: 'Where are you from? (informal)', fr: 'Tu es d\'où ?' },
        { en: 'I live in Berlin.', fr: 'J\'habite à Berlin.' },
        { en: 'How old are you? (informal)', fr: 'Tu as quel âge ?' },
        { en: 'I\'m twenty-four.', fr: 'J\'ai vingt-quatre ans.' },
        { en: 'He is twenty-one.', fr: 'Il a vingt et un ans.' },
        { en: 'I speak English and a little French.', fr: 'Je parle anglais et un peu français.' },
        { en: 'We are students.', fr: 'Nous sommes étudiants.' },
        { en: 'Are you German? (formal)', fr: 'Vous êtes allemand ?' },
        { en: 'They are Italian. (women)', fr: 'Elles sont italiennes.' }
      ]
    },
    {
      type: 'speak', skill: 'PO', title: 'DELF A1 — entretien dirigé',
      prompt: `<p>In the DELF A1 oral, part 1, the examiner asks about you. Record a 1-minute answer to all of these, without notes:</p>
        <p><i>Comment vous vous appelez ? Vous avez quel âge ? Vous êtes de quelle nationalité ? Vous habitez où ? Vous parlez quelles langues ?</i></p>`,
      checklist: ['Name, age (avoir!), nationality, city, languages', 'Correct agreement of your nationality', 'At least 6 sentences', 'Spoke without reading'],
      model: 'Je m\'appelle Ravi. J\'ai vingt-quatre ans. Je suis indien. J\'habite à Berlin pour mes études. Je parle anglais, hindi et un peu français. J\'apprends le français à l\'université.'
    },
    {
      type: 'culture', title: 'Tu ou vous ?',
      html: `<p><b>Tu</b>: friends, family, children, other students your age, most people under ~30 in casual settings. <b>Vous</b>: strangers, shop staff, professors, administration, anyone older in a formal setting — and always for several people.</p>
      <p>When unsure, start with <i>vous</i>. The French person will often say « on peut se tutoyer ? » (can we use tu?).</p>`
    }
  ]
});
