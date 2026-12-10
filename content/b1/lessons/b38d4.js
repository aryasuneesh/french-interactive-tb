FTB.b1.register({
"id": "b38d4", "week": 38, "day": 4, "title": "Révision légère",
"goal": "Light review of B1.2 structures and practical exam-day French: reported speech, subjunctive, connectors, plus the phrases you'll hear at the test centre.",
"voices": {"A": "fr-FR-DeniseNeural", "B": "fr-FR-HenriNeural"},
"dialogue": {"scene": "Exam morning at the test centre (fictional). The supervisor (A) gives instructions; a candidate, Vikram (B), asks questions. Learn the language of exam day so nothing surprises you.", "lines": [
 {"who": "A", "fr": "Bonjour à tous. Veuillez présenter votre convocation et une pièce d'identité avec photo. Les téléphones doivent être éteints et rangés dans vos sacs, au fond de la salle.", "en": "Hello everyone. Please show your exam notice and photo ID. Phones must be switched off and put in your bags, at the back of the room."},
 {"who": "B", "fr": "Excusez-moi, est-ce qu'on a le droit de garder une bouteille d'eau sur la table ?", "en": "Excuse me, are we allowed to keep a bottle of water on the table?"},
 {"who": "A", "fr": "Oui, à condition qu'elle n'ait pas d'étiquette. Les dictionnaires ne sont pas autorisés. Vous écrirez au stylo bleu ou noir, pas au crayon.", "en": "Yes, provided it has no label. Dictionaries are not allowed. You'll write in blue or black pen, not pencil."},
 {"who": "A", "fr": "Nous commençons par la compréhension de l'oral. Vous entendrez chaque document deux fois. Vous aurez un temps pour lire les questions avant chaque écoute.", "en": "We start with the listening paper. You'll hear each document twice. You'll have time to read the questions before each listening."},
 {"who": "B", "fr": "Et pour l'oral, cet après-midi, je dois attendre où ?", "en": "And for the oral this afternoon, where do I wait?"},
 {"who": "A", "fr": "Votre horaire de passage est indiqué sur votre convocation. Présentez-vous un quart d'heure avant devant la salle 12. On vous donnera votre sujet, et vous aurez dix minutes de préparation.", "en": "Your slot time is on your notice. Come a quarter of an hour early outside room 12. You'll be given your topic, and you'll have ten minutes of preparation."},
 {"who": "B", "fr": "Merci. Et les résultats, on les aura quand ?", "en": "Thanks. And when will we get the results?"},
 {"who": "A", "fr": "Ça dépend des centres, en général quelques semaines plus tard. Le centre vous préviendra. Bon courage à tous !", "en": "It depends on the centre, usually a few weeks later. The centre will let you know. Good luck, everyone!"}
]},
"gist": [
 {"q": "Where must phones go?", "options": ["On the table", "Switched off in bags at the back", "Given to the supervisor"], "answer": 1},
 {"q": "Which pen colours are allowed?", "options": ["Any", "Blue or black", "Pencil only"], "answer": 1},
 {"q": "When should you arrive for the oral?", "options": ["One hour before", "A quarter of an hour before", "Exactly on time"], "answer": 1}
],
"decode": [
 {"who": "A", "fr": "Veuillez présenter votre convocation et une pièce d'identité avec photo.", "note": "convocation = official notice with date/time. Bring it printed + ID. (Check your own centre's rules.)"},
 {"who": "A", "fr": "Oui, à condition qu'elle n'ait pas d'étiquette.", "note": "Review: à condition que + subjunctive (ait)."},
 {"who": "A", "fr": "Vous entendrez chaque document deux fois.", "note": "As in DELF B1: two hearings per recording."},
 {"who": "A", "fr": "Ça dépend des centres, en général quelques semaines plus tard.", "note": "Results timing varies by centre; your centre tells you."}
],
"grammar": "<p><b>Light review — B1.2</b>:</p><table class='conj'><tr><td>reported speech</td><td>Elle a dit qu'elle viendrait · Il m'a demandé si… · Il m'a dit de…</td></tr><tr><td>subjunctive triggers</td><td>il faut que · à condition que · bien que · avant que · pour que · je doute que · il est possible que</td></tr><tr><td>NOT subjunctive</td><td>il est probable que · il me semble que · après que · je pense que</td></tr><tr><td>time</td><td>dès que / quand + futur (antérieur) · avant de + inf. · après avoir + p.p.</td></tr><tr><td>connectors</td><td>cependant · en revanche · par conséquent · d'une part… d'autre part · soit… soit</td></tr></table><p><b>Exam-day words</b>: convocation · pièce d'identité · horaire de passage · sujet · temps de préparation · surveillant · résultats.</p>",
"core": [
 {"en": "Please show your exam notice.", "fr": "Veuillez présenter votre convocation."},
 {"en": "And photo ID.", "fr": "Et une pièce d'identité avec photo."},
 {"en": "Phones must be switched off.", "fr": "Les téléphones doivent être éteints."},
 {"en": "Are we allowed to keep a bottle of water?", "fr": "Est-ce qu'on a le droit de garder une bouteille d'eau ?", "build": ["de garder une bouteille d'eau", "est-ce qu'on a le droit", "Est-ce qu'on a le droit de garder une bouteille d'eau ?"]},
 {"en": "Provided it has no label.", "fr": "À condition qu'elle n'ait pas d'étiquette."},
 {"en": "Dictionaries are not allowed.", "fr": "Les dictionnaires ne sont pas autorisés."},
 {"en": "In blue or black pen, not pencil.", "fr": "Au stylo bleu ou noir, pas au crayon."},
 {"en": "You'll hear each document twice.", "fr": "Vous entendrez chaque document deux fois."},
 {"en": "Time to read the questions.", "fr": "Un temps pour lire les questions."},
 {"en": "Where do I wait?", "fr": "Je dois attendre où ?"},
 {"en": "Your slot time is on your notice.", "fr": "Votre horaire de passage est indiqué sur votre convocation."},
 {"en": "Come a quarter of an hour early.", "fr": "Présentez-vous un quart d'heure avant."},
 {"en": "Ten minutes of preparation.", "fr": "Dix minutes de préparation."},
 {"en": "When will we get the results?", "fr": "Les résultats, on les aura quand ?"},
 {"en": "Good luck, everyone!", "fr": "Bon courage à tous !"}
],
"speak": {"prompt": "Raconte à un(e) ami(e) les consignes que tu as reçues pour l'examen, au discours rapporté : « Le surveillant a dit que… / nous a demandé de… / a précisé que… ». Puis dis trois choses que tu vas faire la veille (je vais…) et une phrase au subjonctif pour te motiver (il faut que je…).", "en": "Report the exam instructions in reported speech, then your plan for the day before.", "model": "Le surveillant nous a demandé de présenter notre convocation et une pièce d'identité. Il a dit que les téléphones devaient être éteints et rangés dans nos sacs. Il a précisé qu'on entendrait chaque document deux fois et qu'on aurait dix minutes de préparation pour l'oral. La veille, je vais préparer mes papiers, écouter un podcast facile pour me détendre, et me coucher tôt. Il faut que je reste calme et que je fasse confiance à tout ce que j'ai appris."},
"vocab": [
 {"fr": "une convocation", "en": "an exam notice"},
 {"fr": "une pièce d'identité", "en": "an ID document"},
 {"fr": "éteint / éteinte", "en": "switched off"},
 {"fr": "ranger", "en": "to put away"},
 {"fr": "au fond de la salle", "en": "at the back of the room"},
 {"fr": "avoir le droit de", "en": "to be allowed to"},
 {"fr": "une étiquette", "en": "a label"},
 {"fr": "autorisé / autorisée", "en": "allowed"},
 {"fr": "un stylo", "en": "a pen"},
 {"fr": "un crayon", "en": "a pencil"},
 {"fr": "une écoute", "en": "a hearing / listening"},
 {"fr": "l'horaire de passage", "en": "your slot time"},
 {"fr": "se présenter", "en": "to report / show up"},
 {"fr": "un quart d'heure", "en": "a quarter of an hour"},
 {"fr": "un sujet", "en": "a topic"},
 {"fr": "le surveillant / la surveillante", "en": "the invigilator"},
 {"fr": "les consignes", "en": "instructions"},
 {"fr": "la veille", "en": "the day before"},
 {"fr": "se détendre", "en": "to relax"},
 {"fr": "Bon courage !", "en": "Good luck! / Hang in there!"}
],
"practice": [
 {"q": "Veuillez présenter votre ___. (exam notice)", "answer": "convocation"},
 {"q": "Est-ce qu'on a le ___ de garder une bouteille d'eau ? (allowed)", "answer": "droit"},
 {"q": "À condition qu'elle n'___ pas d'étiquette. (avoir)", "answer": "ait"},
 {"q": "Vous écrirez au stylo, pas au ___. (pencil)", "answer": "crayon"},
 {"q": "Vous ___ chaque document deux fois. (entendre, futur)", "answer": "entendrez"},
 {"q": "Présentez-vous un ___ d'heure avant.", "answer": "quart"},
 {"q": "Il a dit que les téléphones ___ être éteints. (devoir, reported)", "answer": "devaient"},
 {"q": "Il a précisé qu'on ___ chaque document deux fois. (entendre, reported)", "answer": "entendrait"},
 {"q": "Il faut que je ___ calme. (rester)", "answer": "reste"},
 {"q": "La ___, je vais me coucher tôt. (day before)", "answer": "veille"}
]
});
