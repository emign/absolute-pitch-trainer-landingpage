import type { Dictionary } from "./types";

const fr: Dictionary = {
  nav: {
    appStore: "App Store",
    download: "Télécharger",
  },
  hero: {
    eyebrow: "FORMATION · AUDITIVE · 2026",
    seoHeadline: "Absolute Pitch Trainer — Oreille Absolue & Formation Auditive pour iOS",
    headline: ["Écoute la note.", "Nomme-la."],
    sub: "L'app de formation auditive pour les musiciens adultes qui n'ont jamais renoncé à l'oreille absolue. Un Coach IA qui analyse tes statistiques et planifie tes prochaines étapes, neuf niveaux de difficulté, un défi quotidien et une approche scientifique que tu tiendras vraiment.",
    news: "Nouveau dans 2.0 : Coach IA et Curseur de hauteur",
    cta: "Télécharger sur l'App Store",
    secondary: "Comment ça marche",
    badge: "iPhone · iOS 17+",
    videoPlay: "Lire avec le son",
  },
  whoDidIt: {
    eyebrow: "Jeu gratuit dans le navigateur",
    title: "Who did it?",
    sub: "L'un des quatre joue faux. Tu l'entends ?",
    body: "Quatre suspects jouent la même note. Touche le coupable avant de perdre tous tes cœurs.",
    hearts: "3 cœurs",
    button: "Jouer maintenant",
    meta: "8 affaires · 3 cœurs · sans téléchargement",
    alt: "Quatre personnages en forme de note avec des trombones sur une scène de club, l'un d'eux joue faux",
    navLink: "Who did it?",
  },
  storeCard: {
    title: "Récupère l'app",
    blockedTikTok: "TikTok bloque les liens vers l'App Store.",
    blockedOther: "Ce navigateur n'a pas pu ouvrir l'App Store.",
    step1: "Ouvre l'App Store sur ton iPhone.",
    step2: "Cherche",
    copyName: "Copier le nom",
    copyLink: "Copier le lien",
    copied: "Copié",
    manual: "Maintiens le texte appuyé, puis choisis Copier.",
    close: "Fermer",
    fieldLabel: "Texte à copier",
    linkHint: "Ou copie le lien et ouvre-le dans Safari.",
    ttHold: "Maintiens appuyé ici",
    ttHoldSub: "puis « Ouvrir le lien », puis touche App Store",
    ttNudge: "Ne touche pas : maintiens appuyé, puis touche « Ouvrir le lien »",
    ttAlt: "Ou touche {k} en haut à droite, puis {b}« Ouvrir dans le navigateur »{/b}, puis App Store.",
    ttOr: "ou",
  },
  features: {
    eyebrow: "Pour de vraies oreilles",
    title: "Tout ce qu'il te faut. Rien de superflu.",
    list: [
      {
        icon: "coach",
        badge: "Nouveau dans 2.0",
        title: "Le Coach IA",
        body: "Ton coach d'entraînement auditif, directement sur ton iPhone. Le modèle de langage d'Apple, qui tourne sur l'appareil, lit tes statistiques, écrit un court bilan de ce qui ressort et te propose trois étapes qui lancent le bon mode d'un geste. Tout reste sur ton appareil : pas de compte, rien n'est envoyé. Il faut un iPhone avec Apple Intelligence ; sinon, l'app calcule le même bilan avec ses propres phrases. Premium.",
      },
      {
        icon: "slider",
        badge: "Nouveau dans 2.0",
        title: "Le Curseur de hauteur",
        body: "Fais glisser ton doigt pour jouer n'importe quelle hauteur et vois la note, les cents et les Hz en direct. Dans le Test, tu entends un son et tu le retrouves sur le curseur sans aucun affichage ; ton écart est noté en cents, sur trois niveaux. Le Jeu libre est gratuit, le Test est Premium.",
      },
      {
        icon: "transpose",
        title: "La transposition pour ton instrument",
        body: "Tu joues de la clarinette, de la trompette, du saxo ou du cor ? Choisis Si♭, La, Mi♭ ou Fa et réponds avec la note que lit ton instrument. La note écrite s'affiche en grand, le son réel en petit dessous, et tu changes d'un geste quand tu changes d'instrument. Tes statistiques restent en son réel. Premium.",
      },
      {
        icon: "levels",
        title: "Neuf niveaux de difficulté",
        body: "De trois notes colorées pour grands débutants jusqu'aux progressions d'accords et aux mélodies pour élèves assidus.",
      },
      {
        icon: "ear",
        title: "Six modes de jeu",
        body: "Entraînement — calme, sans pression. Quiz — chronométré, noté, classé. Survie — une seule vie : combien de notes d’affilée ? Notes Faibles — travaille précisément les notes que tu rates. Notes au choix — seulement celles que tu sélectionnes. Curseur de hauteur — joue n'importe quelle hauteur.",
      },
      {
        icon: "notes",
        title: "Tes notes, ton octave",
        body: "Travaille seulement les notes que tu choisis, par exemple les touches noires, et prends l'octave 3, 4, 5 ou 6 au lieu de la seule octave du milieu. Premium.",
      },
      {
        icon: "flame",
        title: "Séries en feu",
        body: "Enchaîne assez de bonnes réponses — le quiz s'enflamme. Série quotidienne et série en quiz côte à côte.",
      },
      {
        icon: "calendar",
        title: "Défi quotidien",
        body: "Un défi différent chaque jour de la semaine : touches blanches le lundi, puis touches noires, intervalles, trois octaves, accords, précision — et mélodies le dimanche. Même sans Premium, tu essaies ainsi chaque niveau une fois par semaine.",
      },
      {
        icon: "reset",
        title: "Réinitialiser l'oreille",
        body: "En option, un cluster de sons, une courte cadence ou une suite de notes passe entre les questions : tu reconnais chaque note seule, sans te fier à l'écart avec la précédente.",
      },
      {
        icon: "chart",
        title: "Stats que tu vas vraiment lire",
        body: "Courbe de précision sur 7, 30, 90 jours et une année entière. Anneaux de maîtrise pour chaque classe de hauteur — et après chaque manche, les notes manquées et ce que tu as entendu à la place.",
      },
      {
        icon: "trophy",
        title: "Classements Game Center",
        body: "Compare ton XP de carrière, ton meilleur score et ta plus longue série en Survie avec des joueurs du monde entier. Partage ta série ou ton score en image pour ta story — et défie tes amis.",
      },
      {
        icon: "tuning",
        title: "Diapason de référence",
        body: "Touche-le pour entendre une gamme de référence Do-Ré-Mi-Fa-Sol-La-Si bien nette. Synthèse sonore pure, sans formes d'onde brouillonnes.",
      },
      {
        icon: "palette",
        title: "Cinq looks",
        body: "Le thème Gig Poster (affiche de concert) et quatre palettes réglées à la main : Tube Glow, Jukebox Chrome, Reel-to-Reel, Rainbow Pride. Plus des icônes d'app alternatives.",
      },
      {
        icon: "shield",
        title: "Privé par conception",
        body: "Aucun compte, aucun tracker, aucune télémétrie. Ton historique reste sur ton iPhone — et dans ton propre iCloud, si tu l'utilises.",
      },
    ],
  },
  screens: {
    eyebrow: "Un coup d'œil à l'intérieur",
    title: "Conçue comme un instrument.",
    list: [
      { label: "ENTRAÎNE TON OREILLE", headline: "Écoute la note. / Nomme-la.", file: "01-hero" },
      { label: "MODE SURVIE", headline: "Une seule vie. / Jusqu’où iras-tu ?", file: "02-survival" },
      { label: "NOTES FAIBLES", headline: "Repère tes notes faibles. / Travaille-les.", file: "03-weaknotes" },
      { label: "SÉRIES EN FEU", headline: "Reste / dans la zone.", file: "04-onfire" },
      { label: "TES PROGRÈS", headline: "Chaque note, / chaque jour, / plus juste.", file: "05-progress" },
      { label: "GRIMPE DANS LES RANGS", headline: "Monte de niveau. / Garde tes séries.", file: "06-rank" },
    ],
  },
  science: {
    eyebrow: "La science",
    title: "Les oreilles adultes continuent d'apprendre.",
    body: "La sagesse populaire dit que l'oreille absolue est « innée ou jamais ». Ce n'est qu'une moitié de l'histoire. Les enfants peuvent développer une oreille absolue complète pendant une fenêtre critique de l'enfance — surtout avec une formation musicale précoce. Mais les oreilles adultes continuent d'apprendre aussi : un entraînement répété et concentré affine encore la reconnaissance des notes à tout âge. Nous avons bâti l'app sur la partie de la science qui fonctionne pour les cerveaux adultes.",
    pull: "Il n'est jamais trop tard pour commencer.",
  },
  cta: {
    eyebrow: "Prêt quand tu l'es",
    title: "Entraîne l'oreille dont les musiciens rêvent pendant des années.",
    body: "Gratuit au départ — Survie et Défi quotidien inclus. Premium est un achat unique, sans abonnement : il débloque les niveaux supérieurs, le Coach IA, le test du Curseur de hauteur, l'entraînement des Notes Faibles, les statistiques avancées, la transposition (Si♭, La, Mi♭, Fa), la guitare et le violon, et les icônes exclusives.",
    button: "Télécharger sur l'App Store",
  },
  faq: {
    eyebrow: "Questions fréquentes",
    title: "Réponses honnêtes sur l'entraînement de l'oreille.",
    items: [
      {
        q: "Les adultes peuvent-ils vraiment acquérir l'oreille absolue ?",
        a: "En partie — et la nuance compte. L'oreille absolue classique complète — nommer n'importe quelle note à froid — se développe le plus fiablement pendant une fenêtre critique de l'enfance. Mais les oreilles adultes continuent de progresser avec une pratique répétée et concentrée : identification plus rapide, moins d'erreurs de proximité, et de vrais progrès sur l'échelle que tu entraînes vraiment. Nous avons bâti l'app sur la partie de la science qui fonctionne pour les cerveaux adultes.",
      },
      {
        q: "Quelle est la différence entre oreille absolue et oreille parfaite ?",
        a: "C'est la même chose. « Oreille absolue » est le terme académique, « oreille parfaite » est ce que la plupart des gens tapent dans leur moteur de recherche. Les deux signifient nommer une note sans référence.",
      },
      {
        q: "En quoi est-ce différent d'une app d'oreille relative ou d'intervalles ?",
        a: "La plupart des apps de formation auditive entraînent les intervalles — la distance entre deux notes — soit l'oreille relative. Cette app entraîne l'oreille absolue depuis la base : trois notes codées par couleur au départ, puis 9 niveaux jusqu'aux progressions d'accords et mélodies. Les intervalles arrivent aux niveaux supérieurs, mais la fondation est l'identification de notes isolées.",
      },
      {
        q: "Combien de temps pour voir des résultats ?",
        a: "La plupart des gens voient leur courbe de précision bouger dans les 7 premiers jours de pratique quotidienne. C'est pour ça que l'écran Stats affiche des courbes sur 7, 30, 90 jours et un an complet — le changement est petit d'un jour à l'autre, évident d'une semaine à l'autre.",
      },
      {
        q: "Je joue de la clarinette, de la trompette ou du saxo. Puis-je m'entraîner dans le ton de mon instrument ?",
        a: "Oui. Dans Réglages → Transposition, choisis Si♭ (clarinette, trompette, saxo ténor), La (clarinette), Mi♭ (saxo alto et baryton) ou Fa (cor). L'app affiche alors la note que lit ton instrument, avec le son réel en dessous, et tu réponds avec la note écrite. Le changement rapide dans chaque séance t'aide à passer de la clarinette en La à celle en Si♭. Les statistiques et les classements restent en son réel. La transposition fait partie de Premium.",
      },
      {
        q: "Qu'est-ce que le Coach IA, et mes données restent-elles sur l'appareil ?",
        a: "Le Coach IA (Premium) analyse tes statistiques et te dit ce qui ressort : notes ratées, notes confondues, cette semaine comparée à la précédente. Il te propose trois étapes concrètes, chacune lançant le bon mode d'un geste. Tout se passe sur ton iPhone : pas de compte, pas de chat, pas d'IA dans le cloud, rien n'est envoyé. Sur un iPhone 15 Pro, iPhone 16 ou plus récent avec iOS 27 et Apple Intelligence, le modèle de langage d'Apple rédige le bilan en français, anglais, allemand ou espagnol. Sur tous les autres appareils et dans les autres langues, l'app calcule le bilan à partir de tes chiffres, avec ses propres phrases.",
      },
      {
        q: "Est-ce gratuit ?",
        a: "Oui — l'entraînement de base est gratuit pour toujours, tout comme la Survie, le Défi quotidien et le Jeu libre du Curseur de hauteur. Premium est un achat unique, sans abonnement. Il débloque les niveaux supérieurs (accords, mélodies), le Coach IA, le test du Curseur de hauteur, l'entraînement des Notes Faibles, les statistiques avancées, la transposition (Si♭, La, Mi♭, Fa), la guitare et le violon, et les icônes exclusives. Pas de compte, pas de tracker, pas de pub.",
      },
    ],
  },
  consent: {
    body: "Nous utilisons des statistiques anonymes (Vercel, Metricool) pour savoir quelles pages sont visitées. Pas de cookies, pas de suivi entre sites. Plus d'infos dans la",
    accept: "Accepter",
    decline: "Refuser",
  },
  footer: {
    tagline: "Écoute la note. Nomme-la.",
    support: "Assistance",
    privacy: "Politique de confidentialité",
    legalNotice: "Mentions légales",
    copyright: "© 2026 EmigLabs. Non affilié à Apple Inc.",
    appBy: "Une app d'EmigLabs",
    languageLabel: "Langue",
    themeLabel: "Thème",
  },
};

export default fr;
