import type { Locale } from "../_dictionaries/config";

/** Strings of the Learn section and the pitch test. {x} are placeholders. */
export type LearnUI = {
  navLabel: string;
  home: string;
  hub: {
    metaTitle: string;
    metaDescription: string;
    eyebrow: string;
    title: string;
    intro: string;
    tools: string;
    articles: string;
  };
  toolLabel: string;
  articleLabel: string;
  updated: string;
  readingTime: string;
  toc: string;
  readNext: string;
  byline: string;
  sources: string;
  appBox: { title: string; body: string; button: string };
  testBox: { title: string; body: string; button: string };
  gameBox: { title: string; body: string; button: string };
  /** Teaser on the homepage. */
  homeTeaser: { eyebrow: string; title: string; all: string };
  /** 12 names, C to B, as the app shows them in this language. */
  noteNames: string[];
  test: {
    howTitle: string;
    how: string[];
    start: string;
    loading: string;
    progress: string;
    question: string;
    replay: string;
    skip: string;
    cancel: string;
    resultTitle: string;
    exact: string;
    near: string;
    time: string;
    chance: string;
    verdicts: Array<{ title: string; body: string }>;
    tableNote: string;
    tableAnswer: string;
    skipped: string;
    again: string;
    share: string;
    copied: string;
    shareText: string;
    ctaTitle: string;
    ctaBody: string;
    ctaButton: string;
    credit: string;
    audioError: string;
  };
};

const en: LearnUI = {
  navLabel: "Guides",
  home: "Home",
  hub: {
    metaTitle: "Perfect pitch & ear training guides — Absolute Pitch Trainer",
    metaDescription:
      "Free perfect pitch test and research-based guides on absolute pitch for adults: can you still learn it, how it differs from relative pitch, and a daily routine that works.",
    eyebrow: "Guides & tools",
    title: "Learn perfect pitch",
    intro:
      "What the research says about absolute pitch in adults, how to practise it, and a free test to see where your ears are today. Written by the team behind Absolute Pitch Trainer, with sources for every claim.",
    tools: "Free tools",
    articles: "Guides",
  },
  toolLabel: "Free tool",
  articleLabel: "Guide",
  updated: "Updated {date}",
  readingTime: "{n} min read",
  toc: "On this page",
  readNext: "Read next",
  byline: "By EmigLabs, makers of Absolute Pitch Trainer",
  sources: "Sources",
  appBox: {
    title: "Train it every day",
    body: "Absolute Pitch Trainer turns this into a few minutes a day: start with three colour-coded notes, move up through nine levels, and watch your accuracy per note. Free to start, Premium is a one-time purchase.",
    button: "Download on the App Store",
  },
  testBox: {
    title: "Where are your ears today?",
    body: "24 piano notes, no reference tone, about three minutes. Free, in your browser.",
    button: "Take the perfect pitch test",
  },
  gameBox: {
    title: "Can you hear 3 cents?",
    body: "Four figures sing the same note, one of them is out of tune. A free browser game.",
    button: "Play Who did it?",
  },
  homeTeaser: {
    eyebrow: "Guides & free test",
    title: "Learn more about perfect pitch",
    all: "All guides",
  },
  noteNames: ["C", "C♯/D♭", "D", "D♯/E♭", "E", "F", "F♯/G♭", "G", "G♯/A♭", "A", "A♯/B♭", "B"],
  test: {
    howTitle: "How it works",
    how: [
      "You hear 24 piano notes from three octaves, in random order. There is no reference tone.",
      "Tap the note you heard. You can play each note once more.",
      "You see your result at the end, not after each note, so no note can serve as a reference for the next.",
    ],
    start: "Start the test",
    loading: "Loading piano…",
    progress: "Note {n} of {total}",
    question: "Which note was that?",
    replay: "Play again",
    skip: "No idea",
    cancel: "Cancel",
    resultTitle: "Your result",
    exact: "{n} of {total} exactly right",
    near: "{n} of {total} within one semitone",
    time: "Average answer time: {s} s",
    chance: "Guessing alone gets about 2 of 24 right.",
    verdicts: [
      {
        title: "Around chance",
        body: "Your answers are close to what guessing gives. That is where almost everyone starts: without a reference tone, most people cannot name notes. The good news: research shows adults do improve with daily practice.",
      },
      {
        title: "Above chance",
        body: "You get more notes than guessing would, and many of your misses are only a semitone off. Your ears already hold some pitch memory. That is exactly what short daily training builds on.",
      },
      {
        title: "Strong pitch memory",
        body: "Most notes right and the rest close. That is well above average. With focused practice on the notes you still mix up, you can get much more reliable.",
      },
      {
        title: "That looks like absolute pitch",
        body: "Nearly every note right without a reference tone. That is rare: only a small share of people can do this. Try the test again to be sure, or go further with chords and melodies.",
      },
    ],
    tableNote: "Note",
    tableAnswer: "Your answer",
    skipped: "—",
    again: "Take the test again",
    share: "Share result",
    copied: "Copied!",
    shareText: "I named {n} of {total} notes in the Perfect Pitch Test. How many can you name?",
    ctaTitle: "Want a better score?",
    ctaBody: "Absolute Pitch Trainer starts with three colour-coded notes and takes you up through nine levels. A few minutes a day, with statistics per note.",
    ctaButton: "Download on the App Store",
    credit: "Piano: Salamander Grand Piano · Alexander Holm · CC BY 3.0",
    audioError: "Your browser could not play the sound. Please check that it is not muted and try again.",
  },
};

const de: LearnUI = {
  navLabel: "Ratgeber",
  home: "Start",
  hub: {
    metaTitle: "Ratgeber absolutes Gehör & Gehörtraining — Absolute Pitch Trainer",
    metaDescription:
      "Kostenloser Test für das absolute Gehör und Ratgeber auf Basis der Forschung: Kann man es als Erwachsener noch lernen, was unterscheidet es vom relativen Gehör, und wie sieht ein tägliches Training aus?",
    eyebrow: "Ratgeber & Tools",
    title: "Absolutes Gehör lernen",
    intro:
      "Was die Forschung über das absolute Gehör bei Erwachsenen sagt, wie man es übt, und ein kostenloser Test, wo deine Ohren heute stehen. Geschrieben vom Team hinter Absolute Pitch Trainer, mit Quellen für jede Aussage.",
    tools: "Kostenlose Tools",
    articles: "Ratgeber",
  },
  toolLabel: "Kostenloses Tool",
  articleLabel: "Ratgeber",
  updated: "Aktualisiert am {date}",
  readingTime: "{n} Min. Lesezeit",
  toc: "Auf dieser Seite",
  readNext: "Weiterlesen",
  byline: "Von EmigLabs, den Machern von Absolute Pitch Trainer",
  sources: "Quellen",
  appBox: {
    title: "Jeden Tag ein paar Minuten",
    body: "Absolute Pitch Trainer macht daraus wenige Minuten am Tag: Du beginnst mit drei farbigen Tönen, steigst durch neun Level auf und siehst deine Genauigkeit pro Note. Kostenlos starten, Premium ist ein Einmalkauf.",
    button: "Im App Store laden",
  },
  testBox: {
    title: "Wo stehen deine Ohren heute?",
    body: "24 Klaviertöne, kein Bezugston, rund drei Minuten. Kostenlos im Browser.",
    button: "Zum Test fürs absolute Gehör",
  },
  gameBox: {
    title: "Hörst du 3 Cent?",
    body: "Vier Figuren singen denselben Ton, eine ist verstimmt. Ein kostenloses Browserspiel.",
    button: "Who did it? spielen",
  },
  homeTeaser: {
    eyebrow: "Ratgeber & Gratis-Test",
    title: "Mehr über das absolute Gehör",
    all: "Alle Ratgeber",
  },
  noteNames: ["C", "C♯/D♭", "D", "D♯/E♭", "E", "F", "F♯/G♭", "G", "G♯/A♭", "A", "A♯/B", "H"],
  test: {
    howTitle: "So funktioniert es",
    how: [
      "Du hörst 24 Klaviertöne aus drei Oktaven in zufälliger Reihenfolge. Einen Bezugston gibt es nicht.",
      "Tippe auf die Note, die du gehört hast. Jeden Ton kannst du einmal wiederholen.",
      "Dein Ergebnis siehst du am Ende, nicht nach jedem Ton. So kann kein Ton als Bezug für den nächsten dienen.",
    ],
    start: "Test starten",
    loading: "Klavier wird geladen …",
    progress: "Ton {n} von {total}",
    question: "Welche Note war das?",
    replay: "Nochmal hören",
    skip: "Keine Ahnung",
    cancel: "Abbrechen",
    resultTitle: "Dein Ergebnis",
    exact: "{n} von {total} genau richtig",
    near: "{n} von {total} höchstens einen Halbton daneben",
    time: "Durchschnittliche Antwortzeit: {s} s",
    chance: "Durch reines Raten trifft man etwa 2 von 24.",
    verdicts: [
      {
        title: "Etwa Zufall",
        body: "Deine Antworten liegen nahe an dem, was Raten ergibt. Dort fangen fast alle an: Ohne Bezugston können die meisten Menschen keine Töne benennen. Die gute Nachricht: Studien zeigen, dass auch Erwachsene mit täglichem Üben besser werden.",
      },
      {
        title: "Besser als Zufall",
        body: "Du triffst mehr Töne, als Raten ergäbe, und viele Fehler liegen nur einen Halbton daneben. Deine Ohren haben schon ein Tonhöhengedächtnis. Genau darauf baut kurzes tägliches Training auf.",
      },
      {
        title: "Starkes Tonhöhengedächtnis",
        body: "Die meisten Töne richtig, der Rest knapp daneben. Das ist deutlich über dem Durchschnitt. Wenn du gezielt die Töne übst, die du noch verwechselst, wirst du noch viel sicherer.",
      },
      {
        title: "Das sieht nach absolutem Gehör aus",
        body: "Fast jeder Ton richtig, ohne Bezugston. Das ist selten: Nur ein kleiner Teil der Menschen kann das. Mach den Test zur Sicherheit noch einmal oder geh weiter zu Akkorden und Melodien.",
      },
    ],
    tableNote: "Ton",
    tableAnswer: "Deine Antwort",
    skipped: "—",
    again: "Test wiederholen",
    share: "Ergebnis teilen",
    copied: "Kopiert!",
    shareText: "Ich habe im Test fürs absolute Gehör {n} von {total} Tönen erkannt. Wie viele schaffst du?",
    ctaTitle: "Willst du mehr schaffen?",
    ctaBody: "Absolute Pitch Trainer beginnt mit drei farbigen Tönen und führt dich durch neun Level. Wenige Minuten am Tag, mit Statistik pro Note.",
    ctaButton: "Im App Store laden",
    credit: "Klavier: Salamander Grand Piano · Alexander Holm · CC BY 3.0",
    audioError: "Dein Browser konnte den Ton nicht abspielen. Prüfe bitte, ob er stummgeschaltet ist, und versuch es noch einmal.",
  },
};

const fr: LearnUI = {
  navLabel: "Guides",
  home: "Accueil",
  hub: {
    metaTitle: "Guides oreille absolue et entraînement de l’oreille — Absolute Pitch Trainer",
    metaDescription:
      "Test d’oreille absolue gratuit et guides fondés sur la recherche : peut-on encore l’apprendre adulte, en quoi elle diffère de l’oreille relative, et une routine quotidienne qui marche.",
    eyebrow: "Guides et outils",
    title: "Apprendre l’oreille absolue",
    intro:
      "Ce que dit la recherche sur l’oreille absolue chez l’adulte, comment la travailler, et un test gratuit pour savoir où en sont tes oreilles aujourd’hui. Écrit par l’équipe d’Absolute Pitch Trainer, avec des sources pour chaque affirmation.",
    tools: "Outils gratuits",
    articles: "Guides",
  },
  toolLabel: "Outil gratuit",
  articleLabel: "Guide",
  updated: "Mis à jour le {date}",
  readingTime: "{n}\u00a0min de lecture",
  toc: "Sur cette page",
  readNext: "À lire ensuite",
  byline: "Par EmigLabs, créateurs d’Absolute Pitch Trainer",
  sources: "Sources",
  appBox: {
    title: "Quelques minutes par jour",
    body: "Absolute Pitch Trainer en fait quelques minutes par jour : tu commences avec trois notes en couleur, tu montes à travers neuf niveaux et tu vois ta précision note par note. Gratuit pour commencer, Premium est un achat unique.",
    button: "Télécharger dans l’App Store",
  },
  testBox: {
    title: "Où en sont tes oreilles aujourd’hui\u00a0?",
    body: "24 notes de piano, aucune note de référence, environ trois minutes. Gratuit, dans ton navigateur.",
    button: "Faire le test d’oreille absolue",
  },
  gameBox: {
    title: "Entends-tu 3 cents\u00a0?",
    body: "Quatre personnages chantent la même note, l’un d’eux chante faux. Un jeu gratuit dans le navigateur.",
    button: "Jouer à Who did it?",
  },
  homeTeaser: {
    eyebrow: "Guides et test gratuit",
    title: "En savoir plus sur l’oreille absolue",
    all: "Tous les guides",
  },
  noteNames: ["Do", "Do♯/Ré♭", "Ré", "Ré♯/Mi♭", "Mi", "Fa", "Fa♯/Sol♭", "Sol", "Sol♯/La♭", "La", "La♯/Si♭", "Si"],
  test: {
    howTitle: "Comment ça marche",
    how: [
      "Tu entends 24 notes de piano sur trois octaves, dans un ordre aléatoire. Il n’y a aucune note de référence.",
      "Touche la note que tu as entendue. Tu peux réécouter chaque note une fois.",
      "Tu vois ton résultat à la fin, pas après chaque note : aucune note ne peut donc servir de référence pour la suivante.",
    ],
    start: "Commencer le test",
    loading: "Chargement du piano…",
    progress: "Note {n} sur {total}",
    question: "Quelle note était-ce\u00a0?",
    replay: "Réécouter",
    skip: "Aucune idée",
    cancel: "Annuler",
    resultTitle: "Ton résultat",
    exact: "{n} sur {total} exactes",
    near: "{n} sur {total} à un demi-ton près",
    time: "Temps de réponse moyen\u00a0: {s}\u00a0s",
    chance: "Au hasard, on en trouve environ 2 sur 24.",
    verdicts: [
      {
        title: "Proche du hasard",
        body: "Tes réponses sont proches de ce que donne le hasard. C’est là que presque tout le monde commence : sans note de référence, la plupart des gens ne savent pas nommer les notes. La bonne nouvelle : la recherche montre que les adultes progressent avec un entraînement quotidien.",
      },
      {
        title: "Mieux que le hasard",
        body: "Tu trouves plus de notes que le hasard, et beaucoup de tes erreurs ne sont qu’à un demi-ton. Tes oreilles ont déjà une mémoire des hauteurs. C’est exactement sur cela que s’appuie un court entraînement quotidien.",
      },
      {
        title: "Une solide mémoire des hauteurs",
        body: "La plupart des notes justes et les autres tout près. C’est bien au-dessus de la moyenne. En travaillant les notes que tu confonds encore, tu peux devenir beaucoup plus fiable.",
      },
      {
        title: "Ça ressemble à l’oreille absolue",
        body: "Presque toutes les notes justes, sans note de référence. C’est rare : seule une petite partie des gens en est capable. Refais le test pour en être sûr, ou va plus loin avec les accords et les mélodies.",
      },
    ],
    tableNote: "Note",
    tableAnswer: "Ta réponse",
    skipped: "—",
    again: "Refaire le test",
    share: "Partager le résultat",
    copied: "Copié\u00a0!",
    shareText: "J’ai reconnu {n} notes sur {total} au test d’oreille absolue. Et toi\u00a0?",
    ctaTitle: "Tu veux faire mieux\u00a0?",
    ctaBody: "Absolute Pitch Trainer commence avec trois notes en couleur et te fait monter à travers neuf niveaux. Quelques minutes par jour, avec des statistiques par note.",
    ctaButton: "Télécharger dans l’App Store",
    credit: "Piano\u00a0: Salamander Grand Piano · Alexander Holm · CC BY 3.0",
    audioError: "Ton navigateur n’a pas pu jouer le son. Vérifie qu’il n’est pas en sourdine et réessaie.",
  },
};

const es: LearnUI = {
  navLabel: "Guías",
  home: "Inicio",
  hub: {
    metaTitle: "Guías de oído absoluto y entrenamiento auditivo — Absolute Pitch Trainer",
    metaDescription:
      "Test de oído absoluto gratis y guías basadas en la investigación: ¿se puede aprender de adulto?, en qué se diferencia del oído relativo y una rutina diaria que funciona.",
    eyebrow: "Guías y herramientas",
    title: "Aprende oído absoluto",
    intro:
      "Lo que dice la investigación sobre el oído absoluto en adultos, cómo practicarlo y un test gratis para ver dónde están hoy tus oídos. Escrito por el equipo de Absolute Pitch Trainer, con fuentes para cada afirmación.",
    tools: "Herramientas gratis",
    articles: "Guías",
  },
  toolLabel: "Herramienta gratis",
  articleLabel: "Guía",
  updated: "Actualizado el {date}",
  readingTime: "{n} min de lectura",
  toc: "En esta página",
  readNext: "Sigue leyendo",
  byline: "Por EmigLabs, creadores de Absolute Pitch Trainer",
  sources: "Fuentes",
  appBox: {
    title: "Unos minutos al día",
    body: "Absolute Pitch Trainer lo convierte en unos minutos al día: empiezas con tres notas de colores, subes por nueve niveles y ves tu precisión nota por nota. Gratis para empezar, Premium es una compra única.",
    button: "Descargar en el App Store",
  },
  testBox: {
    title: "¿Dónde están hoy tus oídos?",
    body: "24 notas de piano, sin nota de referencia, unos tres minutos. Gratis, en tu navegador.",
    button: "Hacer el test de oído absoluto",
  },
  gameBox: {
    title: "¿Oyes 3 cents?",
    body: "Cuatro figuras cantan la misma nota y una desafina. Un juego gratis en el navegador.",
    button: "Jugar a Who did it?",
  },
  homeTeaser: {
    eyebrow: "Guías y test gratis",
    title: "Aprende más sobre el oído absoluto",
    all: "Todas las guías",
  },
  noteNames: ["Do", "Do♯/Re♭", "Re", "Re♯/Mi♭", "Mi", "Fa", "Fa♯/Sol♭", "Sol", "Sol♯/La♭", "La", "La♯/Si♭", "Si"],
  test: {
    howTitle: "Cómo funciona",
    how: [
      "Oyes 24 notas de piano de tres octavas en orden aleatorio. No hay nota de referencia.",
      "Toca la nota que oíste. Puedes repetir cada nota una vez.",
      "Ves tu resultado al final, no después de cada nota, para que ninguna nota sirva de referencia para la siguiente.",
    ],
    start: "Empezar el test",
    loading: "Cargando el piano…",
    progress: "Nota {n} de {total}",
    question: "¿Qué nota era?",
    replay: "Volver a oír",
    skip: "Ni idea",
    cancel: "Cancelar",
    resultTitle: "Tu resultado",
    exact: "{n} de {total} exactas",
    near: "{n} de {total} a un semitono o menos",
    time: "Tiempo medio de respuesta: {s} s",
    chance: "Adivinando se aciertan unas 2 de 24.",
    verdicts: [
      {
        title: "Cerca del azar",
        body: "Tus respuestas están cerca de lo que da adivinar. Ahí empieza casi todo el mundo: sin nota de referencia, la mayoría no sabe nombrar notas. La buena noticia: la investigación muestra que los adultos mejoran con práctica diaria.",
      },
      {
        title: "Por encima del azar",
        body: "Aciertas más notas que adivinando, y muchos fallos están a solo un semitono. Tus oídos ya tienen memoria de las alturas. Justo sobre eso se apoya un entrenamiento breve y diario.",
      },
      {
        title: "Buena memoria de las alturas",
        body: "La mayoría de las notas bien y el resto muy cerca. Eso está muy por encima de la media. Si practicas las notas que aún confundes, puedes ser mucho más fiable.",
      },
      {
        title: "Esto parece oído absoluto",
        body: "Casi todas las notas bien, sin nota de referencia. Es poco común: solo una pequeña parte de la gente lo consigue. Repite el test para asegurarte o ve más allá con acordes y melodías.",
      },
    ],
    tableNote: "Nota",
    tableAnswer: "Tu respuesta",
    skipped: "—",
    again: "Repetir el test",
    share: "Compartir resultado",
    copied: "¡Copiado!",
    shareText: "He reconocido {n} de {total} notas en el test de oído absoluto. ¿Cuántas reconoces tú?",
    ctaTitle: "¿Quieres mejorar tu resultado?",
    ctaBody: "Absolute Pitch Trainer empieza con tres notas de colores y te lleva por nueve niveles. Unos minutos al día, con estadísticas por nota.",
    ctaButton: "Descargar en el App Store",
    credit: "Piano: Salamander Grand Piano · Alexander Holm · CC BY 3.0",
    audioError: "Tu navegador no pudo reproducir el sonido. Comprueba que no esté silenciado y vuelve a intentarlo.",
  },
};

const ja: LearnUI = {
  navLabel: "ガイド",
  home: "ホーム",
  hub: {
    metaTitle: "絶対音感と耳のトレーニングのガイド — Absolute Pitch Trainer",
    metaDescription:
      "無料の絶対音感テストと、研究にもとづくガイド。大人になってからでも身につくのか、相対音感とどう違うのか、続けられる毎日の練習方法を解説します。",
    eyebrow: "ガイドとツール",
    title: "絶対音感を学ぶ",
    intro:
      "大人の絶対音感について研究でわかっていること、その練習方法、そして今の自分の耳を確かめられる無料テスト。Absolute Pitch Trainer の開発チームが、すべての主張に出典をつけて書いています。",
    tools: "無料ツール",
    articles: "ガイド",
  },
  toolLabel: "無料ツール",
  articleLabel: "ガイド",
  updated: "更新日：{date}",
  readingTime: "約 {n} 分で読めます",
  toc: "このページの内容",
  readNext: "次に読む",
  byline: "EmigLabs（Absolute Pitch Trainer 開発元）",
  sources: "出典",
  appBox: {
    title: "毎日数分のトレーニング",
    body: "Absolute Pitch Trainer なら毎日数分で続けられます。色分けされた3つの音から始めて9つのレベルを進み、音ごとの正答率も確認できます。無料で始められ、プレミアムは買い切りです。",
    button: "App Store でダウンロード",
  },
  testBox: {
    title: "今のあなたの耳は？",
    body: "ピアノの音が24回、基準音なし、約3分。ブラウザで無料で受けられます。",
    button: "絶対音感テストを受ける",
  },
  gameBox: {
    title: "3セントの違いが聞こえる？",
    body: "4人が同じ音を歌い、1人だけ音程がずれています。無料のブラウザゲームです。",
    button: "Who did it? で遊ぶ",
  },
  homeTeaser: {
    eyebrow: "ガイドと無料テスト",
    title: "絶対音感についてもっと知る",
    all: "すべてのガイド",
  },
  noteNames: ["ド", "ド♯/レ♭", "レ", "レ♯/ミ♭", "ミ", "ファ", "ファ♯/ソ♭", "ソ", "ソ♯/ラ♭", "ラ", "ラ♯/シ♭", "シ"],
  test: {
    howTitle: "テストの流れ",
    how: [
      "3オクターブの中からピアノの音が24回、ランダムな順番で鳴ります。基準音はありません。",
      "聞こえた音をタップしてください。各音は1回だけもう一度聞けます。",
      "結果は最後にまとめて表示されます。1音ごとに答えを見せないので、前の音が次の音の手がかりになりません。",
    ],
    start: "テストを始める",
    loading: "ピアノを読み込み中…",
    progress: "{n} / {total} 音目",
    question: "今の音は？",
    replay: "もう一度聞く",
    skip: "わからない",
    cancel: "やめる",
    resultTitle: "あなたの結果",
    exact: "{total} 問中 {n} 問 正解",
    near: "{total} 問中 {n} 問が半音以内",
    time: "平均回答時間：{s} 秒",
    chance: "当てずっぽうでも24問中およそ2問は当たります。",
    verdicts: [
      {
        title: "偶然と同じくらい",
        body: "当てずっぽうに近い結果です。ほとんどの人がここから始めます。基準音がなければ、多くの人は音名を言えません。うれしいことに、大人でも毎日の練習で上達することが研究で示されています。",
      },
      {
        title: "偶然よりも上",
        body: "当てずっぽうより多く正解していて、間違いの多くは半音違いです。あなたの耳にはすでに音の高さの記憶があります。短い毎日のトレーニングは、まさにそこを伸ばします。",
      },
      {
        title: "音の高さの記憶が強い",
        body: "ほとんどの音が正解で、残りもあと少し。平均を大きく上回っています。まだ間違えやすい音を重点的に練習すれば、もっと確実になります。",
      },
      {
        title: "絶対音感がありそうです",
        body: "基準音なしでほぼすべての音が正解。これはまれです。できる人はごく一部しかいません。念のためもう一度テストするか、和音やメロディーにも挑戦してみてください。",
      },
    ],
    tableNote: "音",
    tableAnswer: "あなたの答え",
    skipped: "—",
    again: "もう一度テストする",
    share: "結果をシェア",
    copied: "コピーしました！",
    shareText: "絶対音感テストで {total} 音中 {n} 音を当てました。あなたは何音わかる？",
    ctaTitle: "もっと高得点を目指すなら",
    ctaBody: "Absolute Pitch Trainer は色分けされた3つの音から始まり、9つのレベルへ進んでいきます。毎日数分、音ごとの統計つきで練習できます。",
    ctaButton: "App Store でダウンロード",
    credit: "ピアノ音源：Salamander Grand Piano · Alexander Holm · CC BY 3.0",
    audioError: "ブラウザで音を再生できませんでした。消音になっていないか確認して、もう一度お試しください。",
  },
};

const zh: LearnUI = {
  navLabel: "指南",
  home: "首页",
  hub: {
    metaTitle: "绝对音感与听力训练指南 — Absolute Pitch Trainer",
    metaDescription:
      "免费的绝对音感测试，以及基于研究的指南：成年人还能学会绝对音感吗？它和相对音感有什么区别？以及一套能坚持下去的每日练习方法。",
    eyebrow: "指南与工具",
    title: "学习绝对音感",
    intro:
      "关于成年人绝对音感的研究结论、练习方法，以及一个免费测试，看看你的耳朵现在处于什么水平。由 Absolute Pitch Trainer 团队撰写，每个观点都附有来源。",
    tools: "免费工具",
    articles: "指南",
  },
  toolLabel: "免费工具",
  articleLabel: "指南",
  updated: "更新于 {date}",
  readingTime: "阅读约 {n} 分钟",
  toc: "本页内容",
  readNext: "继续阅读",
  byline: "EmigLabs（Absolute Pitch Trainer 开发者）",
  sources: "参考来源",
  appBox: {
    title: "每天练几分钟",
    body: "用 Absolute Pitch Trainer，每天几分钟就够了：从三个彩色标记的音开始，逐步完成九个等级，并能看到每个音的准确率。免费开始，高级版为一次性购买。",
    button: "在 App Store 下载",
  },
  testBox: {
    title: "你的耳朵现在怎么样？",
    body: "24 个钢琴音，没有参考音，大约三分钟。免费，在浏览器中即可完成。",
    button: "参加绝对音感测试",
  },
  gameBox: {
    title: "你能听出 3 音分吗？",
    body: "四个角色唱同一个音，其中一个跑调了。一款免费的浏览器游戏。",
    button: "玩 Who did it?",
  },
  homeTeaser: {
    eyebrow: "指南与免费测试",
    title: "进一步了解绝对音感",
    all: "全部指南",
  },
  noteNames: ["C", "C♯/D♭", "D", "D♯/E♭", "E", "F", "F♯/G♭", "G", "G♯/A♭", "A", "A♯/B♭", "B"],
  test: {
    howTitle: "测试方法",
    how: [
      "你会听到来自三个八度的 24 个钢琴音，顺序随机，没有参考音。",
      "点按你听到的音。每个音可以再听一次。",
      "结果在最后统一显示，而不是每个音之后显示，这样前一个音就无法成为下一个音的参照。",
    ],
    start: "开始测试",
    loading: "正在加载钢琴音色…",
    progress: "第 {n} 个音，共 {total} 个",
    question: "刚才是哪个音？",
    replay: "再听一次",
    skip: "不知道",
    cancel: "取消",
    resultTitle: "你的结果",
    exact: "{total} 个中答对 {n} 个",
    near: "{total} 个中有 {n} 个误差在半音以内",
    time: "平均作答时间：{s} 秒",
    chance: "纯靠猜大约能答对 24 个中的 2 个。",
    verdicts: [
      {
        title: "接近随机水平",
        body: "你的结果接近随机猜测。几乎所有人都从这里开始：没有参考音，大多数人无法说出音名。好消息是，研究表明成年人通过每天练习也能进步。",
      },
      {
        title: "高于随机水平",
        body: "你答对的比猜测更多，而且很多错误只差一个半音。你的耳朵已经有一定的音高记忆，而每天简短的训练正是在此基础上提升。",
      },
      {
        title: "音高记忆很强",
        body: "大多数音都答对了，其余也很接近。这远高于平均水平。针对你仍然容易混淆的音进行练习，你会更加稳定。",
      },
      {
        title: "看起来你有绝对音感",
        body: "在没有参考音的情况下几乎全部答对。这很少见，只有一小部分人能做到。可以再测一次确认，或者进一步挑战和弦与旋律。",
      },
    ],
    tableNote: "音",
    tableAnswer: "你的回答",
    skipped: "—",
    again: "再测一次",
    share: "分享结果",
    copied: "已复制！",
    shareText: "我在绝对音感测试中认出了 {total} 个音中的 {n} 个。你能认出几个？",
    ctaTitle: "想要更高的分数？",
    ctaBody: "Absolute Pitch Trainer 从三个彩色标记的音开始，带你逐步完成九个等级。每天几分钟，并提供每个音的统计数据。",
    ctaButton: "在 App Store 下载",
    credit: "钢琴音色：Salamander Grand Piano · Alexander Holm · CC BY 3.0",
    audioError: "你的浏览器无法播放声音。请确认没有静音，然后重试。",
  },
};

export const LEARN_UI: Record<Locale, LearnUI> = { en, de, fr, es, ja, "zh-Hans": zh };

export const fill = (s: string, vars: Record<string, string | number>) =>
  s.replace(/\{(\w+)\}/g, (_, k) => String(vars[k] ?? `{${k}}`));

export function formatDate(locale: Locale, iso: string): string {
  return new Intl.DateTimeFormat(locale === "zh-Hans" ? "zh-CN" : locale, {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(new Date(`${iso}T12:00:00Z`));
}
