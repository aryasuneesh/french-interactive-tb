FTB.b1.register({
"id": "b22d5", "week": 22, "day": 5, "title": "Mon point de vue",
"goal": "Deliver a structured 2-minute opinion (DELF B1 oral part 3): intro, 2–3 arguments with cause/consequence, conclusion.",
"voices": {"A": "fr-FR-DeniseNeural", "B": "fr-FR-RemyMultilingualNeural"},
"dialogue": {"scene": "DELF B1 practice. An examiner (A) gives candidate Vikram (B) a topic: « Faut-il interdire les voitures dans le centre-ville ? »", "lines": [
 {"who": "A", "fr": "Voici votre sujet : « Faut-il interdire les voitures dans le centre-ville ? » Vous avez dix minutes de préparation. … Bien, je vous écoute.", "en": "Here's your topic: 'Should cars be banned from city centres?' You have ten minutes to prepare. … Good, I'm listening."},
 {"who": "B", "fr": "Merci. Aujourd'hui, de nombreuses villes, comme Paris ou Oslo, limitent la circulation des voitures. Je vais expliquer pourquoi je suis plutôt favorable à cette idée, avec quelques nuances.", "en": "Thank you. Today, many cities, like Paris or Oslo, restrict car traffic. I'm going to explain why I'm rather in favour of this idea, with some nuances."},
 {"who": "B", "fr": "D'abord, les voitures polluent. Grâce à l'interdiction, l'air serait plus propre, si bien que les habitants seraient en meilleure santé. À Oslo, par exemple, la ville a supprimé presque toutes les places de parking du centre, et la circulation a beaucoup baissé.", "en": "First, cars pollute. Thanks to a ban, the air would be cleaner, so that residents would be healthier. In Oslo, for example, the city removed almost all parking spaces in the centre, and traffic fell sharply."},
 {"who": "B", "fr": "De plus, un centre sans voitures est plus agréable. Les gens marchent, ils s'arrêtent dans les commerces, c'est pourquoi les petits magasins en profitent.", "en": "Moreover, a car-free centre is more pleasant. People walk, they stop in shops, which is why small shops benefit."},
 {"who": "B", "fr": "Cependant, il faut penser aux personnes âgées et handicapées, car elles ont besoin de leur voiture. Par conséquent, l'interdiction devrait avoir des exceptions, et les transports publics devraient être renforcés.", "en": "However, we must think of elderly and disabled people, as they need their cars. Consequently, the ban should have exceptions, and public transport should be strengthened."},
 {"who": "B", "fr": "En conclusion, je pense qu'il faut interdire les voitures dans le centre, mais progressivement et avec des alternatives.", "en": "In conclusion, I think cars should be banned from the centre, but gradually and with alternatives."},
 {"who": "A", "fr": "Merci. Une question : vous-même, vous avez une voiture ?", "en": "Thank you. A question: do you have a car yourself?"},
 {"who": "B", "fr": "Non, puisque j'habite près de mon travail, je n'en ai pas besoin. Je fais tout à vélo.", "en": "No, since I live near my work, I don't need one. I do everything by bike."}
]},
"gist": [
 {"q": "What is Vikram's position?", "options": ["Against the ban", "Rather in favour, with nuances", "No opinion"], "answer": 1},
 {"q": "What example does he give?", "options": ["Paris closed all roads", "Oslo removed parking in the centre", "London banned taxis"], "answer": 1},
 {"q": "Which nuance does he add?", "options": ["Exceptions for elderly and disabled people", "Only at weekends", "Only for trucks"], "answer": 0}
],
"decode": [
 {"who": "B", "fr": "Je vais expliquer pourquoi je suis plutôt favorable à cette idée.", "note": "Announce your plan in the intro. plutôt favorable = rather in favour (nuanced)."},
 {"who": "B", "fr": "… si bien que les habitants seraient en meilleure santé.", "note": "Consequence + conditional (hypothetical result)."},
 {"who": "B", "fr": "Cependant, il faut penser aux personnes âgées…", "note": "cependant = however. Formal « mais » — great for the counter-argument."},
 {"who": "B", "fr": "… mais progressivement et avec des alternatives.", "note": "Nuanced conclusion = higher DELF score than an extreme position."}
],
"grammar": "<p><b>DELF B1 oral, part 3 — the monologue (≈ 3 min)</b>:</p><table class='conj'><tr><td>intro</td><td>Context (Aujourd'hui, de nombreuses villes…) + your position + plan (Je vais expliquer pourquoi…)</td></tr><tr><td>argument 1</td><td>D'abord, … + cause / consequence + example (Par exemple, à Oslo…)</td></tr><tr><td>argument 2</td><td>De plus, … + example</td></tr><tr><td>nuance</td><td>Cependant / Pourtant / Il est vrai que…, mais…</td></tr><tr><td>conclusion</td><td>En conclusion, je pense que… + a balanced proposal</td></tr></table><p>Then the examiner asks questions: answer with a reason (puisque, parce que…).</p><p><b>Week 22 recap</b>: cause (parce que, car, comme, puisque, grâce à, à cause de), consequence (donc, c'est pourquoi, par conséquent, si bien que), structure (d'abord, de plus, enfin).</p>",
"core": [
 {"en": "Should cars be banned from the city centre?", "fr": "Faut-il interdire les voitures dans le centre-ville ?"},
 {"en": "I'm listening.", "fr": "Je vous écoute."},
 {"en": "Many cities restrict car traffic.", "fr": "De nombreuses villes limitent la circulation des voitures."},
 {"en": "I'm rather in favour of this idea.", "fr": "Je suis plutôt favorable à cette idée."},
 {"en": "With some nuances.", "fr": "Avec quelques nuances."},
 {"en": "First, cars pollute.", "fr": "D'abord, les voitures polluent."},
 {"en": "The air would be cleaner.", "fr": "L'air serait plus propre."},
 {"en": "So that residents would be healthier.", "fr": "Si bien que les habitants seraient en meilleure santé.", "build": ["seraient en meilleure santé", "si bien que les habitants", "Si bien que les habitants seraient en meilleure santé."]},
 {"en": "A car-free centre is more pleasant.", "fr": "Un centre sans voitures est plus agréable."},
 {"en": "Which is why small shops benefit.", "fr": "C'est pourquoi les petits magasins en profitent."},
 {"en": "However, we must think of elderly people.", "fr": "Cependant, il faut penser aux personnes âgées."},
 {"en": "The ban should have exceptions.", "fr": "L'interdiction devrait avoir des exceptions."},
 {"en": "Public transport should be strengthened.", "fr": "Les transports publics devraient être renforcés."},
 {"en": "Gradually and with alternatives.", "fr": "Progressivement et avec des alternatives.", "build": ["et avec des alternatives", "progressivement", "Progressivement et avec des alternatives."]},
 {"en": "Since I live near my work, I don't need one.", "fr": "Puisque j'habite près de mon travail, je n'en ai pas besoin."}
],
"speak": {"prompt": "Sujet DELF : « Les réseaux sociaux font-ils plus de mal que de bien ? » Prépare 5 minutes, puis parle 2–3 minutes : intro + plan, deux arguments avec exemples, une nuance, conclusion.", "en": "DELF topic: « Do social media do more harm than good? » Prepare 5 min, speak 2–3 min.", "model": "Aujourd'hui, presque tout le monde utilise les réseaux sociaux, surtout les jeunes. Je vais expliquer pourquoi, à mon avis, ils font plus de mal que de bien, avec quelques nuances. D'abord, ils créent une dépendance : en moyenne, les ados passent trois heures par jour sur leur téléphone, si bien qu'ils dorment moins. De plus, on compare sa vie à des images parfaites, c'est pourquoi beaucoup de jeunes manquent de confiance. Cependant, il est vrai que les réseaux permettent de garder le contact avec la famille à l'étranger : moi, par exemple, je parle à mes cousins au Canada grâce à eux. En conclusion, je pense qu'il ne faut pas les interdire, mais apprendre aux jeunes à les utiliser avec modération."},
"vocab": [
 {"fr": "un sujet", "en": "a topic"},
 {"fr": "la préparation", "en": "preparation"},
 {"fr": "de nombreux / nombreuses", "en": "many"},
 {"fr": "limiter", "en": "to restrict"},
 {"fr": "favorable à", "en": "in favour of"},
 {"fr": "défavorable à", "en": "against"},
 {"fr": "une nuance", "en": "a nuance"},
 {"fr": "polluer", "en": "to pollute"},
 {"fr": "en meilleure santé", "en": "healthier"},
 {"fr": "agréable", "en": "pleasant"},
 {"fr": "les commerces", "en": "shops"},
 {"fr": "profiter de", "en": "to benefit from"},
 {"fr": "cependant", "en": "however"},
 {"fr": "une personne âgée", "en": "an elderly person"},
 {"fr": "handicapé / handicapée", "en": "disabled"},
 {"fr": "une exception", "en": "an exception"},
 {"fr": "renforcer", "en": "to strengthen"},
 {"fr": "progressivement", "en": "gradually"},
 {"fr": "une alternative", "en": "an alternative"},
 {"fr": "avec modération", "en": "in moderation"}
],
"practice": [
 {"q": "Je suis plutôt ___ à cette idée. (in favour)", "answer": "favorable"},
 {"q": "Grâce à l'interdiction, l'air ___ plus propre. (être, cond.)", "answer": "serait"},
 {"q": "___, il faut penser aux personnes âgées. (however, formal)", "answer": "Cependant"},
 {"q": "Les transports devraient être ___. (strengthened)", "answer": "renforcés"},
 {"q": "Les petits magasins en ___. (benefit)", "answer": "profitent"},
 {"q": "De ___ villes limitent les voitures. (many)", "answer": "nombreuses"},
 {"q": "Puisque j'habite près, je n'en ___ pas besoin.", "answer": "ai"},
 {"q": "En ___, je pense que… (to conclude)", "answer": "conclusion"},
 {"q": "La circulation a beaucoup ___. (fall, PC)", "answer": "baissé"},
 {"q": "Je vais expliquer ___ je suis favorable. (why)", "answer": "pourquoi"}
]
});
