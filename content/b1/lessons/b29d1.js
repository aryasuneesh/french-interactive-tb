FTB.b1.register({
"id": "b29d1", "week": 29, "day": 1, "title": "Hausse des prix",
"goal": "Understand headlines built on nouns (nominalisation: augmenter → la hausse, fermer → la fermeture) and turn them back into full sentences.",
"voices": {"A": "fr-FR-HenriNeural", "B": "fr-FR-DeniseNeural"},
"dialogue": {"scene": "A local radio morning bulletin. Presenter Luc (A) reads the headlines; reporter Anne (B) gives details. (Fictional local news.)", "lines": [
 {"who": "A", "fr": "Sept heures, les titres. Hausse des loyers dans le centre-ville. Fermeture provisoire de la piscine municipale. Et ouverture, samedi, de la nouvelle médiathèque.", "en": "Seven o'clock, the headlines. Rents rising in the city centre. Temporary closure of the municipal pool. And opening, on Saturday, of the new media library."},
 {"who": "A", "fr": "Anne, on commence par les loyers.", "en": "Anne, let's start with rents."},
 {"who": "B", "fr": "Oui. Selon l'observatoire local, les loyers ont augmenté de quatre pour cent en un an dans le centre. Cette augmentation touche surtout les petites surfaces, comme les studios, très demandés par les étudiants.", "en": "Yes. According to the local observatory, rents have risen by four percent in a year in the centre. This increase mainly affects small units such as studios, much in demand by students."},
 {"who": "A", "fr": "Et la piscine ?", "en": "And the pool?"},
 {"who": "B", "fr": "La piscine ferme lundi pour trois mois. La mairie explique cette fermeture par des travaux de rénovation du toit. Les clubs de natation seront accueillis dans la commune voisine.", "en": "The pool closes on Monday for three months. The town hall explains this closure by renovation work on the roof. The swimming clubs will be hosted in the neighbouring town."},
 {"who": "A", "fr": "Une bonne nouvelle pour finir ?", "en": "Some good news to finish?"},
 {"who": "B", "fr": "Oui : l'inauguration de la médiathèque aura lieu samedi à dix heures. L'entrée sera gratuite, et le prêt de livres aussi, pour tous les habitants.", "en": "Yes: the opening of the media library will take place on Saturday at ten. Entry will be free, and so will book lending, for all residents."},
 {"who": "A", "fr": "Merci, Anne. Prochain point info à huit heures.", "en": "Thanks, Anne. Next news update at eight."}
]},
"gist": [
 {"q": "By how much have rents risen?", "options": ["2%", "4%", "10%"], "answer": 1},
 {"q": "Why is the pool closing?", "options": ["Lack of staff", "Roof renovation", "Water pollution"], "answer": 1},
 {"q": "When does the media library open?", "options": ["Friday", "Saturday at 10", "Monday"], "answer": 1}
],
"decode": [
 {"who": "A", "fr": "Hausse des loyers dans le centre-ville.", "note": "Headline = noun, no verb. Full sentence: Les loyers augmentent dans le centre-ville."},
 {"who": "A", "fr": "Fermeture provisoire de la piscine municipale.", "note": "fermer → la fermeture. provisoire = temporary."},
 {"who": "B", "fr": "Cette augmentation touche surtout les petites surfaces…", "note": "Journalists repeat the idea as a noun to link sentences: « ont augmenté » → « cette augmentation »."},
 {"who": "B", "fr": "… l'inauguration de la médiathèque aura lieu samedi…", "note": "inaugurer → l'inauguration. avoir lieu = to take place."}
],
"grammar": "<p><b>Nominalisation</b> = verb or adjective → noun. Used in headlines and to link ideas:</p><table class='conj'><tr><td>-ation / -tion</td><td>augmenter → l'augment<b>ation</b> · inaugurer → l'inaugur<b>ation</b> · manifester → la manifest<b>ation</b></td></tr><tr><td>-ment</td><td>licencier → le licencie<b>ment</b> · lancer → le lance<b>ment</b></td></tr><tr><td>-ure</td><td>fermer → la ferm<b>eture</b> · ouvrir → l'ouvert<b>ure</b></td></tr><tr><td>-age</td><td>laver → le lav<b>age</b> · nettoyer → le nettoy<b>age</b></td></tr><tr><td>no suffix / other</td><td>hausser → la <b>hausse</b> · baisser → la <b>baisse</b> · choisir → le <b>choix</b> · élire → l'<b>élection</b> · arriver → l'<b>arrivée</b></td></tr><tr><td>adjective → noun</td><td>gratuit → la <b>gratuité</b> · rapide → la <b>rapidité</b> · pauvre → la <b>pauvreté</b></td></tr></table><p>Headline → sentence: <i>Baisse du chômage en mars</i> → <i>Le chômage a baissé en mars.</i></p>",
"core": [
 {"en": "Seven o'clock, the headlines.", "fr": "Sept heures, les titres."},
 {"en": "Rents rising in the city centre.", "fr": "Hausse des loyers dans le centre-ville."},
 {"en": "Temporary closure of the municipal pool.", "fr": "Fermeture provisoire de la piscine municipale."},
 {"en": "Let's start with rents.", "fr": "On commence par les loyers."},
 {"en": "Rents have risen by four percent in a year.", "fr": "Les loyers ont augmenté de quatre pour cent en un an.", "build": ["de quatre pour cent en un an", "les loyers ont augmenté", "Les loyers ont augmenté de quatre pour cent en un an."]},
 {"en": "This increase mainly affects small units.", "fr": "Cette augmentation touche surtout les petites surfaces."},
 {"en": "Much in demand by students.", "fr": "Très demandés par les étudiants."},
 {"en": "The pool closes on Monday for three months.", "fr": "La piscine ferme lundi pour trois mois."},
 {"en": "Renovation work on the roof.", "fr": "Des travaux de rénovation du toit."},
 {"en": "Some good news to finish?", "fr": "Une bonne nouvelle pour finir ?"},
 {"en": "The opening will take place on Saturday.", "fr": "L'inauguration aura lieu samedi."},
 {"en": "Entry will be free.", "fr": "L'entrée sera gratuite."},
 {"en": "Next news update at eight.", "fr": "Prochain point info à huit heures."},
 {"en": "Unemployment fell in March.", "fr": "Le chômage a baissé en mars."},
 {"en": "Fall in unemployment in March.", "fr": "Baisse du chômage en mars."}
],
"speak": {"prompt": "Tu es présentateur/présentatrice. Invente trois titres nominalisés sur ta ville (sans faits réels précis), lis-les, puis développe chaque titre en deux phrases complètes avec un verbe.", "en": "Present three noun-style headlines about your town, then expand each into full sentences.", "model": "Huit heures, les titres. Ouverture d'une nouvelle ligne de bus vers l'aéroport. Augmentation du prix des cafés en terrasse. Et fermeture du marché de nuit pour l'été. Première info : une nouvelle ligne de bus ouvre lundi. Elle reliera la gare à l'aéroport en quarante minutes. Ensuite, les cafés du centre augmentent leurs prix. Cette hausse s'explique par le coût de l'énergie, selon les patrons. Enfin, le marché de nuit ferme jusqu'en septembre : cette fermeture permettra de rénover la place."},
"vocab": [
 {"fr": "les titres", "en": "the headlines"},
 {"fr": "la hausse", "en": "the rise"},
 {"fr": "la baisse", "en": "the fall / drop"},
 {"fr": "l'augmentation", "en": "the increase"},
 {"fr": "la fermeture", "en": "the closure"},
 {"fr": "l'ouverture", "en": "the opening"},
 {"fr": "l'inauguration", "en": "the (official) opening"},
 {"fr": "provisoire", "en": "temporary"},
 {"fr": "municipal / municipale", "en": "municipal"},
 {"fr": "un observatoire", "en": "an observatory / monitoring body"},
 {"fr": "toucher (= concerner)", "en": "to affect"},
 {"fr": "une petite surface", "en": "a small unit (flat)"},
 {"fr": "demandé / demandée", "en": "in demand"},
 {"fr": "la rénovation", "en": "renovation"},
 {"fr": "la commune voisine", "en": "the neighbouring town"},
 {"fr": "une médiathèque", "en": "a media library"},
 {"fr": "le prêt", "en": "lending / loan"},
 {"fr": "le chômage", "en": "unemployment"},
 {"fr": "un point info", "en": "a news update"},
 {"fr": "la grève", "en": "the strike"}
],
"practice": [
 {"q": "augmenter → l'___", "answer": "augmentation"},
 {"q": "fermer → la ___", "answer": "fermeture"},
 {"q": "ouvrir → l'___", "answer": "ouverture"},
 {"q": "baisser → la ___", "answer": "baisse"},
 {"q": "arriver → l'___", "answer": "arrivée"},
 {"q": "licencier → le ___", "answer": "licenciement"},
 {"q": "gratuit → la ___", "answer": "gratuité"},
 {"q": "Headline → sentence: Baisse du chômage. → Le chômage a ___.", "answer": "baissé"},
 {"q": "Les loyers ont augmenté ___ 4 %. (by)", "answer": "de"},
 {"q": "L'inauguration aura ___ samedi. (take place)", "answer": "lieu"}
]
});
