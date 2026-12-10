FTB.b1.register({
"id": "b02d1", "week": 2, "day": 1, "title": "Je le prends",
"goal": "Shop for clothes and replace things with le / la / l' / les — and catch prices said at full speed.",
"voices": {"A": "fr-FR-DeniseNeural", "B": "fr-FR-YvesNeural"},
"dialogue": {"scene": "A clothes shop. The shop assistant (A) and a customer, Karim (B).", "lines": [
 {"who": "A", "fr": "Bonjour ! Je peux vous aider ?", "en": "Hello! Can I help you?"},
 {"who": "B", "fr": "Oui, je cherche une veste. Celle-là, en vitrine, vous l'avez en bleu ?", "en": "Yes, I'm looking for a jacket. That one in the window, do you have it in blue?"},
 {"who": "A", "fr": "Oui, je l'ai en bleu et en noir. Vous faites quelle taille ?", "en": "Yes, I have it in blue and in black. What size are you?"},
 {"who": "B", "fr": "Du quarante-deux, je crois.", "en": "A 42, I think."},
 {"who": "A", "fr": "Tenez. Les cabines sont au fond, à droite.", "en": "Here you are. The fitting rooms are at the back, on the right."},
 {"who": "B", "fr": "Hmm, elle est un peu petite. Vous l'avez en quarante-quatre ?", "en": "Hmm, it's a bit small. Do you have it in a 44?"},
 {"who": "A", "fr": "Attendez, je regarde… Ah, y'a plus de quarante-quatre en bleu. En noir, oui.", "en": "Wait, I'll look… Ah, there are no more 44s in blue. In black, yes."},
 {"who": "B", "fr": "Bon, je la prends en noir. Et ces chaussures, je peux les essayer ?", "en": "OK, I'll take it in black. And these shoes, can I try them on?"},
 {"who": "A", "fr": "Bien sûr. Vous faites quelle pointure ?", "en": "Of course. What shoe size are you?"},
 {"who": "B", "fr": "Quarante-trois. … Parfait, je les prends aussi. Je peux payer par carte ?", "en": "43. … Perfect, I'll take them too. Can I pay by card?"},
 {"who": "A", "fr": "Oui. Ça fait cent vingt-neuf euros, s'il vous plaît.", "en": "Yes. That's 129 euros, please."}
]},
"gist": [
 {"q": "What does Karim buy?", "options": ["A jacket and shoes", "Only a jacket", "Only shoes"], "answer": 0},
 {"q": "Which colour jacket does he take?", "options": ["Blue", "Black", "Grey"], "answer": 1},
 {"q": "Why not blue?", "options": ["Too expensive", "No 44 left in blue", "He doesn't like it"], "answer": 1}
]
,
"decode": [
 {"who": "B", "fr": "Vous l'avez en bleu ?", "note": "l'avez = la + avez. The pronoun is one tiny sound [l] glued to the verb: [vulave]."},
 {"who": "A", "fr": "Y'a plus de quarante-quatre en bleu.", "std": "Il n'y a plus de quarante-quatre en bleu.", "note": "il n'y a → y'a [ja]. The ne disappears; « plus » is your only negative clue."},
 {"who": "B", "fr": "Je peux les essayer ?", "note": "Liaison: les_essayer [lezeseje]. If you hear a [z] before a vowel, think « les »."},
 {"who": "A", "fr": "Ça fait cent vingt-neuf euros.", "note": "In vingt-et-un to vingt-neuf the t of vingt IS pronounced: [vɛ̃tnœf]. The whole price is one breath."}
],
"grammar": "<p><b>Direct object pronouns</b> replace a thing or person that follows the verb with no preposition (<i>je prends <u>la veste</u></i> → <i>je <b>la</b> prends</i>).</p><table class='conj'><tr><td>le</td><td>masculine: le pull → je <b>le</b> prends</td></tr><tr><td>la</td><td>feminine: la veste → je <b>la</b> prends</td></tr><tr><td>l'</td><td>before a vowel: je <b>l'</b>essaie, vous <b>l'</b>avez ?</td></tr><tr><td>les</td><td>plural: les chaussures → je <b>les</b> prends</td></tr></table><p><b>Where it goes:</b> before the conjugated verb (<i>je le prends</i>); with an infinitive, before the infinitive (<i>je peux <b>les</b> essayer</i>); with a negative, inside ne…pas (<i>je ne <b>le</b> prends pas</i>).</p><p><b>Passé composé:</b> before avoir, and the participle agrees with the pronoun: <i>la veste → je l'ai achet<b>ée</b></i>, <i>les chaussures → je les ai pris<b>es</b></i>. You only hear it when the participle ends in a consonant: <i>prise, mise, faite</i>.</p>",
"core": [
 {"en": "I'm looking for a jacket.", "fr": "Je cherche une veste."},
 {"en": "Do you have it in blue?", "fr": "Vous l'avez en bleu ?", "build": ["en bleu", "vous l'avez", "Vous l'avez en bleu ?"]},
 {"en": "What size are you?", "fr": "Vous faites quelle taille ?"},
 {"en": "It's a bit small.", "fr": "Elle est un peu petite."},
 {"en": "I'll take it. (the jacket)", "fr": "Je la prends."},
 {"en": "Can I try them on?", "fr": "Je peux les essayer ?", "build": ["les essayer", "je peux", "Je peux les essayer ?"]},
 {"en": "I'll take them too.", "fr": "Je les prends aussi."},
 {"en": "I'm not taking it. (the jumper)", "fr": "Je ne le prends pas."},
 {"en": "Where are the fitting rooms?", "fr": "Où sont les cabines ?"},
 {"en": "There are no more 44s.", "fr": "Il n'y a plus de quarante-quatre."},
 {"en": "Can I pay by card?", "fr": "Je peux payer par carte ?", "build": ["par carte", "je peux payer", "Je peux payer par carte ?"]},
 {"en": "That's 129 euros.", "fr": "Ça fait cent vingt-neuf euros."},
 {"en": "I bought it yesterday. (the jacket)", "fr": "Je l'ai achetée hier.", "note": "achetée agrees with l' = la veste (silent)"},
 {"en": "I did it. (the washing-up)", "fr": "Je l'ai faite.", "note": "faite: you HEAR the agreement"},
 {"en": "What shoe size?", "fr": "Quelle pointure ?"}
],
"speak": {"prompt": "Tu es dans un magasin. Demande un vêtement, ta taille, essaie-le et décide si tu le prends.", "en": "You're in a shop. Ask for an item, your size, try it on and decide if you take it.", "model": "Bonjour, je cherche un pull. Vous l'avez en vert ? Je fais du M. Je peux l'essayer ? … Hmm, il est un peu grand. Vous l'avez en S ? Ah, parfait, je le prends. Et ce pantalon, je peux l'essayer aussi ? Non, finalement je le prends pas. Je peux payer par carte ?"},
"vocab": [
 {"fr": "une veste", "en": "a jacket"},
 {"fr": "un pull", "en": "a jumper / sweater"},
 {"fr": "un pantalon", "en": "trousers"},
 {"fr": "une chemise", "en": "a shirt"},
 {"fr": "une robe", "en": "a dress"},
 {"fr": "des chaussures", "en": "shoes"},
 {"fr": "la taille", "en": "the (clothes) size"},
 {"fr": "la pointure", "en": "the shoe size"},
 {"fr": "la cabine d'essayage", "en": "the fitting room"},
 {"fr": "essayer", "en": "to try (on)"},
 {"fr": "la vitrine", "en": "the shop window"},
 {"fr": "le vendeur / la vendeuse", "en": "the shop assistant"},
 {"fr": "payer par carte", "en": "to pay by card"},
 {"fr": "payer en espèces", "en": "to pay in cash"},
 {"fr": "c'est combien ?", "en": "how much is it?"},
 {"fr": "trop petit / trop grand", "en": "too small / too big"},
 {"fr": "ça me va", "en": "it fits / suits me"},
 {"fr": "la caisse", "en": "the till / checkout"},
 {"fr": "le ticket de caisse", "en": "the receipt"},
 {"fr": "en solde", "en": "on sale"}
],
"practice": [
 {"q": "Tu prends la veste ? — Oui, je ___ prends.", "answer": "la"},
 {"q": "Tu aimes ces chaussures ? — Oui, je ___ aime.", "answer": "les"},
 {"q": "Vous avez le pull en rouge ? — Oui, je ___ ai en rouge.", "answer": "l'", "explain": "le → l' before a vowel"},
 {"q": "Tu peux essayer le pantalon ? — Oui, je peux ___ essayer.", "answer": "l'", "explain": "pronoun goes before the infinitive"},
 {"q": "Tu prends le pull ? — Non, je ne ___ prends pas.", "answer": "le"},
 {"q": "Il veut voir les chemises. → Il veut ___ voir.", "answer": "les"},
 {"q": "Tu as acheté la robe ? — Oui, je l'ai ___. (acheter)", "answer": "achetée", "explain": "agrees with l' = la robe"},
 {"q": "Tu as pris les chaussures ? — Oui, je les ai ___. (prendre)", "answer": "prises", "explain": "les = les chaussures (f. pl.)"},
 {"q": "Je cherche une veste. Vous ___ avez en noir ?", "answer": "l'"},
 {"q": "Spoken → standard: Y'a plus de 44. → Il n'___ a plus de 44.", "answer": "y"}
]
});
