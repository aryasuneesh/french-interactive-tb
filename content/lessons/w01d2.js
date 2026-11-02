FTB.content.register({
  id: 'w01d2', week: 1, day: 2, level: 'A1.1', minutes: 45,
  title: 'J\'aime, je n\'aime pas',
  subtitle: 'Regular -er verbs, likes and dislikes, negation',
  goals: [
    'Conjugate any regular -er verb in the present',
    'Say what you like, love, prefer and hate — with the right article',
    'Make any sentence negative with ne … pas',
    'Pronounce the liaison in nous_aimons, ils_aiment'
  ],
  sections: [
    {
      type: 'dialogue', skill: 'CO', title: 'Qu\'est-ce que tu aimes faire ?',
      scene: 'Léa and Ravi are planning what to do together on the weekend.',
      lines: [
        { who: 'Léa', fr: 'Qu\'est-ce que tu aimes faire le week-end ?', en: 'What do you like doing at the weekend?' },
        { who: 'Ravi', fr: 'J\'adore le cinéma et j\'aime bien cuisiner.', en: 'I love cinema and I quite like cooking.' },
        { who: 'Léa', fr: 'Moi aussi ! Tu aimes les films français ?', en: 'Me too! Do you like French films?' },
        { who: 'Ravi', fr: 'Oui, mais je préfère les comédies.', en: 'Yes, but I prefer comedies.' },
        { who: 'Léa', fr: 'Et le sport ? Tu joues au foot ?', en: 'And sport? Do you play football?' },
        { who: 'Ravi', fr: 'Non, je ne joue pas au foot. Je déteste courir !', en: 'No, I don\'t play football. I hate running!' },
        { who: 'Léa', fr: 'Ha ha ! Nous aimons danser, mes amis et moi. Tu danses ?', en: 'Ha ha! We like dancing, my friends and I. Do you dance?' },
        { who: 'Ravi', fr: 'Je ne danse pas très bien… mais j\'écoute beaucoup de musique.', en: 'I don\'t dance very well… but I listen to a lot of music.' }
      ]
    },
    {
      type: 'vocab', title: 'Goûts et loisirs',
      items: [
        { fr: 'aimer', en: 'to like / to love (people)' },
        { fr: 'aimer bien', en: 'to quite like', note: 'aimer bien is weaker than aimer for things!' },
        { fr: 'adorer', en: 'to love, adore' },
        { fr: 'préférer', en: 'to prefer', note: 'je préfère, nous préférons' },
        { fr: 'détester', en: 'to hate' },
        { fr: 'écouter de la musique', en: 'to listen to music' },
        { fr: 'regarder des séries', en: 'to watch series' },
        { fr: 'cuisiner', en: 'to cook' },
        { fr: 'danser', en: 'to dance' },
        { fr: 'voyager', en: 'to travel', note: 'nous voyageons (keep the e)' },
        { fr: 'jouer au foot', en: 'to play football' },
        { fr: 'jouer de la guitare', en: 'to play the guitar', note: 'jouer à + sport, jouer de + instrument' },
        { fr: 'travailler', en: 'to work' },
        { fr: 'étudier', en: 'to study' },
        { fr: 'le cinéma', en: 'the cinema / films' },
        { fr: 'la lecture', en: 'reading' },
        { fr: 'Qu\'est-ce que tu aimes faire ?', en: 'What do you like doing?' },
        { fr: 'Moi aussi. / Moi non plus.', en: 'Me too. / Me neither.' }
      ]
    },
    {
      type: 'grammar', title: 'Les verbes en -er au présent',
      html: `<p>Remove <b>-er</b> → add the endings. Four forms sound <b>identical</b> (je, tu, il, ils): you only hear a difference with nous and vous.</p>
        <table class="conj"><tr><th></th><th>parler</th><th>aimer (vowel!)</th><th>ending</th></tr>
        <tr><td>je / j'</td><td>parle</td><td>aime</td><td>-e (silent)</td></tr>
        <tr><td>tu</td><td>parles</td><td>aimes</td><td>-es (silent)</td></tr>
        <tr><td>il / elle / on</td><td>parle</td><td>aime</td><td>-e (silent)</td></tr>
        <tr><td>nous</td><td>parlons</td><td>aimons</td><td>-ons [ɔ̃]</td></tr>
        <tr><td>vous</td><td>parlez</td><td>aimez</td><td>-ez [e]</td></tr>
        <tr><td>ils / elles</td><td>parlent</td><td>aiment</td><td>-ent (silent!)</td></tr></table>
        <div class="box warn"><b>-ent is silent</b> on verbs: <i>ils parlent</i> = [il paʁl]. The #1 pronunciation mistake of English speakers.</div>
        <h3>Liking + definite article</h3>
        <p>After <b>aimer, adorer, préférer, détester</b> use <b>le / la / l' / les</b> — you talk about the thing in general: <i>J'aime <b>le</b> café. Je déteste <b>les</b> chats.</i> Never <s>j'aime café</s>. With a verb: <i>j'aime <b>danser</b></i> (infinitive).</p>
        <h3>Negation: ne … pas</h3>
        <p><b>ne</b> before the verb, <b>pas</b> after: <i>Je <b>ne</b> parle <b>pas</b> espagnol.</i> Before a vowel: <b>n'</b> — <i>Je <b>n'</b>aime <b>pas</b> le thé.</i></p>
        <div class="box">In speech, French people often drop <i>ne</i>: « J'aime pas ça. » Understand it, but <b>write and speak</b> with <i>ne</i> in the DELF.</div>`
    },
    {
      type: 'sounds', title: 'Prononciation : la liaison avec nous, vous, ils, elles',
      html: `<p>Before a vowel, the silent s of <i>nous, vous, ils, elles</i> becomes a <b>[z]</b> linked to the verb: <i>nous‿aimons</i> [nuzɛmɔ̃], <i>ils‿aiment</i> [ilzɛm]. Without liaison, <i>ils aiment</i> sounds like <i>il aime</i> — that's how listeners hear the plural.</p>`,
      items: [
        { fr: 'Nous aimons danser.', build: ['danser', 'aimons danser', 'nous aimons danser'] },
        { fr: 'Ils écoutent de la musique.', build: ['musique', 'de la musique', 'écoutent de la musique', 'Ils écoutent de la musique.'] },
        { fr: 'Elles adorent voyager.', build: ['voyager', 'adorent voyager', 'Elles adorent voyager.'] },
        { fr: 'Il aime le café. / Ils aiment le café.', note: 'singular vs plural: only the [z] differs' }
      ]
    },
    {
      type: 'exercise', kind: 'fill', title: 'Conjugue',
      items: [
        { q: 'Nous ___ français. (parler)', answer: 'parlons' },
        { q: 'Tu ___ la musique classique ? (aimer)', answer: 'aimes' },
        { q: 'Ils ___ beaucoup. (voyager)', answer: 'voyagent' },
        { q: 'Vous ___ à l\'université ? (étudier)', answer: 'étudiez' },
        { q: 'Je ___ les séries policières. (regarder)', answer: 'regarde' },
        { q: 'Elle ___ le lundi. (travailler)', answer: 'travaille' },
        { q: 'Nous ___ le thé. (préférer)', answer: 'préférons' },
        { q: 'Mes parents ___ cuisiner. (adorer)', answer: 'adorent' }
      ]
    },
    {
      type: 'exercise', kind: 'transform', title: 'Mets à la forme négative',
      items: [
        { q: 'Je parle allemand.', answer: 'Je ne parle pas allemand.' },
        { q: 'Elle aime le sport.', answer: 'Elle n\'aime pas le sport.' },
        { q: 'Nous habitons à Paris.', answer: 'Nous n\'habitons pas à Paris.' },
        { q: 'Tu es étudiant.', answer: 'Tu n\'es pas étudiant.' },
        { q: 'Ils écoutent la radio.', answer: 'Ils n\'écoutent pas la radio.' }
      ]
    },
    {
      type: 'exercise', kind: 'mcq', title: 'Quel article ?',
      items: [
        { q: 'J\'adore ___ chocolat.', options: ['le', 'la', 'les', 'du'], answer: 0 },
        { q: 'Elle déteste ___ chats.', options: ['le', 'la', 'les', 'des'], answer: 2 },
        { q: 'Tu aimes ___ musique ?', options: ['le', 'la', 'l\'', 'de'], answer: 1 },
        { q: 'Nous préférons ___ eau.', options: ['le', 'la', 'l\'', 'les'], answer: 2 },
        { q: 'Je joue ___ tennis.', options: ['de', 'au', 'du', 'le'], answer: 1, explain: 'jouer à + le = au (sport).' },
        { q: 'Il joue ___ piano.', options: ['au', 'du', 'de', 'le'], answer: 1, explain: 'jouer de + le = du (instrument).' }
      ]
    },
    {
      type: 'exercise', kind: 'mcq', title: 'Singulier ou pluriel ? (écoute)', skill: 'CO',
      instructions: 'Listen. One person or several?',
      items: [
        { audio: 'Ils aiment le cinéma.', options: ['one person', 'several people'], answer: 1 },
        { audio: 'Elle écoute la radio.', options: ['one person', 'several people'], answer: 0 },
        { audio: 'Elles adorent danser.', options: ['one person', 'several people'], answer: 1 },
        { audio: 'Il regarde la télé.', options: ['one person', 'several people'], answer: 0, explain: 'Consonant after il: no liaison possible — use context!' }
      ]
    },
    {
      type: 'drill', title: 'Audio drill — goûts',
      items: [
        { en: 'I love cinema.', fr: 'J\'adore le cinéma.' },
        { en: 'I quite like cooking.', fr: 'J\'aime bien cuisiner.' },
        { en: 'Do you like French films?', fr: 'Tu aimes les films français ?' },
        { en: 'I prefer comedies.', fr: 'Je préfère les comédies.' },
        { en: 'I don\'t play football.', fr: 'Je ne joue pas au foot.' },
        { en: 'I hate running.', fr: 'Je déteste courir.' },
        { en: 'We like dancing.', fr: 'Nous aimons danser.' },
        { en: 'They listen to a lot of music.', fr: 'Ils écoutent beaucoup de musique.' },
        { en: 'She doesn\'t like tea.', fr: 'Elle n\'aime pas le thé.' },
        { en: 'What do you like doing?', fr: 'Qu\'est-ce que tu aimes faire ?' },
        { en: 'Me too.', fr: 'Moi aussi.' },
        { en: 'Me neither.', fr: 'Moi non plus.' },
        { en: 'He plays the guitar.', fr: 'Il joue de la guitare.' },
        { en: 'You work on Saturdays? (formal)', fr: 'Vous travaillez le samedi ?' }
      ]
    },
    {
      type: 'write', skill: 'PE', title: 'Mon profil d\'échange linguistique', minWords: 40,
      prompt: '<p>Write your profile for a language-exchange website (40–50 words): who you are, what you like and don\'t like, what you do at the weekend.</p>',
      checklist: ['Name, age, nationality', 'At least 3 likes with le/la/les', 'At least 2 negative sentences', 'One verb with nous or ils/elles'],
      model: 'Bonjour ! Je m\'appelle Ravi, j\'ai vingt-quatre ans et je suis indien. J\'étudie l\'informatique. J\'adore le cinéma et j\'aime bien cuisiner. Je n\'aime pas le sport et je ne danse pas bien ! Le week-end, mes amis et moi, nous regardons des séries. Je cherche un partenaire pour parler français.'
    }
  ]
});
