FTB.content.register({
  id: 'w02d2', week: 2, day: 2, level: 'A1.1', minutes: 45,
  title: 'Le calendrier et la météo',
  subtitle: 'Days, months, dates, seasons, weather — with faire and prendre',
  goals: [
    'Say and write dates, including your birthday',
    'Talk about the weather and seasons',
    'Conjugate faire and prendre (two verbs you\'ll use every day)'
  ],
  sections: [
    {
      type: 'dialogue', skill: 'CO', title: 'Quel temps fait-il ?',
      scene: 'Ravi calls his friend Maya, who lives in Nice.',
      lines: [
        { who: 'Ravi', fr: 'Allô Maya ? Quel temps fait-il à Nice ?', en: 'Hello Maya? What\'s the weather like in Nice?' },
        { who: 'Maya', fr: 'Il fait beau et il fait doux : dix-huit degrés ! Et chez toi ?', en: 'It\'s nice and mild: eighteen degrees! And at your place?' },
        { who: 'Ravi', fr: 'Ici, il pleut et il fait froid. En novembre, c\'est toujours gris.', en: 'Here, it\'s raining and cold. In November, it\'s always grey.' },
        { who: 'Maya', fr: 'Au fait, c\'est quand ton anniversaire ?', en: 'By the way, when is your birthday?' },
        { who: 'Ravi', fr: 'C\'est le quatorze mars. Et toi ?', en: 'It\'s the fourteenth of March. And you?' },
        { who: 'Maya', fr: 'Le premier décembre ! Tu viens ? On fait une fête le samedi six.', en: 'The first of December! Are you coming? We\'re having a party on Saturday the sixth.' },
        { who: 'Ravi', fr: 'Avec plaisir ! Je prends le train le vendredi soir.', en: 'With pleasure! I\'ll take the train on Friday evening.' }
      ]
    },
    {
      type: 'vocab', title: 'Calendrier et météo',
      items: [
        { fr: 'lundi, mardi, mercredi, jeudi, vendredi, samedi, dimanche', en: 'Monday … Sunday', note: 'lowercase, masculine' },
        { fr: 'janvier, février, mars, avril, mai, juin', en: 'January … June' },
        { fr: 'juillet, août, septembre, octobre, novembre, décembre', en: 'July … December', note: 'août = [u] or [ut]' },
        { fr: 'le printemps / l\'été / l\'automne / l\'hiver', en: 'spring / summer / autumn / winter', note: 'au printemps, but en été / en automne / en hiver' },
        { fr: 'C\'est quand ton anniversaire ?', en: 'When is your birthday?' },
        { fr: 'le premier mai', en: 'the first of May', note: 'premier for 1st only; then le deux, le trois…' },
        { fr: 'Quel temps fait-il ?', en: 'What\'s the weather like?' },
        { fr: 'Il fait beau / mauvais.', en: 'The weather is nice / bad.' },
        { fr: 'Il fait chaud / froid / doux.', en: 'It\'s hot / cold / mild.' },
        { fr: 'Il pleut.', en: 'It\'s raining.' },
        { fr: 'Il neige.', en: 'It\'s snowing.' },
        { fr: 'Il y a du soleil / du vent / des nuages.', en: 'It\'s sunny / windy / cloudy.' },
        { fr: 'Il fait dix degrés.', en: 'It\'s ten degrees.' },
        { fr: 'le samedi', en: 'on Saturdays (every Saturday)', note: 'samedi (no article) = this Saturday' }
      ]
    },
    {
      type: 'grammar', title: 'faire, prendre et les dates',
      html: `<table class="conj"><tr><th></th><th>faire (to do / make)</th><th>prendre (to take)</th></tr>
        <tr><td>je</td><td>fais</td><td>prends</td></tr><tr><td>tu</td><td>fais</td><td>prends</td></tr>
        <tr><td>il / elle / on</td><td>fait</td><td>prend</td></tr><tr><td>nous</td><td>faisons <small>[fəzɔ̃]</small></td><td>prenons</td></tr>
        <tr><td>vous</td><td><b>faites</b></td><td>prenez</td></tr><tr><td>ils / elles</td><td><b>font</b></td><td>prennent</td></tr></table>
        <p>Same pattern as prendre: <b>apprendre</b> (to learn), <b>comprendre</b> (to understand).</p>
        <p><b>faire</b> covers: weather (<i>il fait beau</i>), activities (<i>faire du sport, faire les courses, faire la cuisine</i>), and "what do you do?" (<i>qu'est-ce que tu fais ?</i>).</p>
        <h3>Dates</h3>
        <p><b>le</b> + number + month: <i>le 14 mars, le premier décembre</i>. Full: <i>lundi 3 novembre 2026</i> (no comma, no "of"). Years: <i>deux mille vingt-six</i>. Birthday: <i>Je suis né(e) le 14 mars.</i></p>
        <div class="box warn"><b>le lundi</b> = every Monday; <b>lundi</b> = this (coming) Monday. <i>Je travaille le lundi</i> vs <i>Je travaille lundi.</i></div>`
    },
    {
      type: 'exercise', kind: 'fill', title: 'faire ou prendre',
      items: [
        { q: 'Qu\'est-ce que vous ___ ce week-end ? (faire)', answer: 'faites' },
        { q: 'Ils ___ le bus tous les jours. (prendre)', answer: 'prennent' },
        { q: 'Nous ___ du sport le mercredi. (faire)', answer: 'faisons' },
        { q: 'Elles ___ la cuisine ensemble. (faire)', answer: 'font' },
        { q: 'Tu ___ un café ? (prendre)', answer: 'prends' },
        { q: 'J\'___ le français à l\'université. (apprendre)', answer: 'apprends' },
        { q: 'Vous ___ ? (comprendre)', answer: 'comprenez' }
      ]
    },
    {
      type: 'exercise', kind: 'mcq', title: 'La météo (écoute)', skill: 'CO',
      items: [
        { audio: 'Aujourd\'hui à Lille, il pleut et il fait huit degrés.', options: ['rain, 8°', 'sun, 18°', 'snow, 8°'], answer: 0 },
        { audio: 'À Marseille, il fait beau et chaud : vingt-six degrés.', options: ['26°, sunny', '16°, windy', '6°, cloudy'], answer: 0 },
        { audio: 'Dans les Alpes, il neige et il y a du vent.', options: ['snow and wind', 'rain and wind', 'sun and clouds'], answer: 0 },
        { audio: 'Mon anniversaire, c\'est le premier juillet.', options: ['1 June', '1 July', '1 January'], answer: 1 }
      ]
    },
    {
      type: 'exercise', kind: 'translate', title: 'Traduis',
      items: [
        { q: 'It\'s cold and it\'s raining.', answer: 'Il fait froid et il pleut.' },
        { q: 'My birthday is on the 2nd of May.', answer: 'Mon anniversaire, c\'est le deux mai.|Mon anniversaire est le deux mai.|Mon anniversaire, c\'est le 2 mai.|Mon anniversaire est le 2 mai.' },
        { q: 'I play sport on Saturdays.', answer: 'Je fais du sport le samedi.' },
        { q: 'In winter it snows.', answer: 'En hiver, il neige.|En hiver il neige.' }
      ]
    },
    {
      type: 'sounds', title: 'Prononciation : les voyelles nasales',
      html: `<p>Three nasal vowels to master: <b>[ɑ̃]</b> <i>an, en</i> (vent, temps, quand) · <b>[ɔ̃]</b> <i>on</i> (font, bonjour) · <b>[ɛ̃]</b> <i>in, ain, un</i> (vingt, demain, lundi). Don't pronounce an [n] after them.</p>`,
      items: [
        { fr: 'Il y a du vent.', note: '[ɑ̃]' },
        { fr: 'Ils font du sport.', note: '[ɔ̃]' },
        { fr: 'Le vingt et un juin.', note: '[ɛ̃] … [ɥɛ̃]' },
        { fr: 'Quel temps fait-il au printemps ?', build: ['printemps', 'au printemps', 'fait-il au printemps', 'Quel temps fait-il au printemps ?'] }
      ]
    },
    {
      type: 'drill', title: 'Audio drill — dates et météo',
      items: [
        { en: 'What\'s the weather like?', fr: 'Quel temps fait-il ?' },
        { en: 'It\'s nice and mild.', fr: 'Il fait beau et il fait doux.' },
        { en: 'It\'s raining and it\'s cold.', fr: 'Il pleut et il fait froid.' },
        { en: 'It\'s windy.', fr: 'Il y a du vent.' },
        { en: 'When is your birthday? (informal)', fr: 'C\'est quand ton anniversaire ?' },
        { en: 'It\'s the fourteenth of March.', fr: 'C\'est le quatorze mars.' },
        { en: 'The first of December.', fr: 'Le premier décembre.' },
        { en: 'What are you doing this weekend? (formal)', fr: 'Qu\'est-ce que vous faites ce week-end ?' },
        { en: 'We\'re having a party on Saturday.', fr: 'On fait une fête samedi.' },
        { en: 'I take the train on Friday evening.', fr: 'Je prends le train vendredi soir.' },
        { en: 'In summer, it\'s hot.', fr: 'En été, il fait chaud.' },
        { en: 'They don\'t understand.', fr: 'Ils ne comprennent pas.' },
        { en: 'I work on Mondays.', fr: 'Je travaille le lundi.' }
      ]
    },
    {
      type: 'speak', skill: 'PO', title: 'Ta saison préférée',
      prompt: '<p>Talk for 1 minute: your favourite season and why, the weather in your home city in each season, and what you do then (faire + activities).</p>',
      checklist: ['au printemps / en été / en automne / en hiver', '3 weather expressions', 'faire du / de la + activity', 'parce que'],
      model: 'Ma saison préférée, c\'est l\'automne, parce qu\'il fait doux. À Pune, en été, il fait très chaud : quarante degrés ! En hiver, il fait beau. Pendant la mousson, il pleut beaucoup. En automne, je fais du vélo et je prends beaucoup de photos.'
    }
  ]
});
