import type { Dictionary } from "./types";

const en: Dictionary = {
  nav: {
    appStore: "App Store",
    download: "Download",
  },
  hero: {
    eyebrow: "EAR · TRAINING · 2026",
    seoHeadline: "Absolute Pitch Trainer — Perfect Pitch & Ear Training for iOS",
    headline: ["Hear the note.", "Name the note."],
    sub: "The ear-training app for adult musicians who never gave up on perfect pitch. An AI Coach that reads your statistics and plans your next steps, nine difficulty levels, a daily challenge, and a science-backed approach you can actually keep.",
    news: "New in 2.0: AI Coach & Pitch Slider",
    cta: "Download on the App Store",
    secondary: "How it works",
    badge: "iPhone · iOS 17+",
    videoPlay: "Play with sound",
  },
  whoDidIt: {
    eyebrow: "Free browser game",
    title: "Who did it?",
    sub: "One of the four is out of tune. Can you hear it?",
    body: "Four suspects play the same note. Tap the culprit before your hearts run out.",
    hearts: "3 hearts",
    button: "Play now",
    meta: "8 cases · 3 hearts · no download",
    alt: "Four note figures with trombones on a club stage, one of them out of tune",
    navLink: "Who did it?",
  },
  storeCard: {
    title: "Get the app",
    blockedTikTok: "TikTok blocks App Store links.",
    blockedOther: "This browser could not open the App Store.",
    step1: "Open the App Store on your iPhone.",
    step2: "Search for",
    copyName: "Copy name",
    copyLink: "Copy link",
    copied: "Copied",
    manual: "Press and hold the text, then tap Copy.",
    close: "Close",
    fieldLabel: "Text to copy",
    linkHint: "Or copy the link and open it in Safari.",
    ttHold: "Press and hold here",
    ttHoldSub: "then “Open link”, then tap App Store there",
    ttNudge: "Don’t tap: press and hold, then tap “Open link”",
    ttAlt: "Or tap {k} at the top right, then {b}“Open in browser”{/b}, then App Store.",
    ttOr: "or",
  },
  features: {
    eyebrow: "Built for real ears",
    title: "Everything you need. Nothing you don't.",
    list: [
      {
        icon: "coach",
        badge: "New in 2.0",
        title: "AI Coach",
        body: "Your own ear-training coach, right on your iPhone. Apple's on-device language model reads your statistics, writes a short summary of what stands out and sets three next steps that start the right mode with one tap. Everything stays on your device: no account, nothing uploaded. It needs an iPhone with Apple Intelligence; on other devices the app builds the same report from its own sentences. Premium.",
      },
      {
        icon: "slider",
        badge: "New in 2.0",
        title: "Pitch Slider",
        body: "Slide your finger to play any pitch and watch the note, cents and Hz change live. In the Test you hear a tone, then find it on the slider with no read-out and get scored in cents, across three levels. Free Play is free; the Test is Premium.",
      },
      {
        icon: "transpose",
        title: "Transposition for your instrument",
        body: "Play clarinet, trumpet, sax or horn? Set B♭, A, E♭ or F and answer with the note your instrument reads. You see the written note big and the concert pitch small underneath, and switch with one tap when you change instruments. Your stats stay in concert pitch. Premium.",
      },
      {
        icon: "levels",
        title: "Nine levels of difficulty",
        body: "From three coloured notes for absolute beginners to full chord progressions and melodies for serious students.",
      },
      {
        icon: "ear",
        title: "Six game modes",
        body: "Practice keeps the pressure off. Quiz puts your accuracy on the clock and on the scoreboard. Survival gives you one life — how many notes in a row can you name? Weak Notes drills exactly the notes you keep missing. Custom Notes uses only the notes you pick, and the Pitch Slider plays any pitch you slide to.",
      },
      {
        icon: "notes",
        title: "Your notes, your octave",
        body: "Train only the notes you pick, the black keys for example, and choose octave 3, 4, 5 or 6 instead of only the middle one. Premium.",
      },
      {
        icon: "flame",
        title: "On Fire streaks",
        body: "Chain enough correct answers in a row and the quiz ignites — a daily-play streak plus a per-quiz streak running side by side.",
      },
      {
        icon: "calendar",
        title: "Daily Challenge",
        body: "A different challenge for every day of the week: white keys on Monday, then black keys, intervals, three octaves, chords, precision — and melodies on Sunday. So even without Premium, you get to try every level once a week.",
      },
      {
        icon: "reset",
        title: "Ear Reset",
        body: "Optionally, a tone cluster, a short cadence or a run of notes plays between questions, so you name each note on its own instead of judging the step from the last one.",
      },
      {
        icon: "chart",
        title: "Stats you'll actually read",
        body: "Accuracy curves across 7, 30, 90 days, and a full year. Per-note mastery rings for every pitch class — and after each round, which notes you missed and what you heard instead.",
      },
      {
        icon: "trophy",
        title: "Game Center leaderboards",
        body: "Compare career XP, best quiz score and your longest Survival run with players around the world. Then share your streak or score as a story-ready image and dare your friends to beat it.",
      },
      {
        icon: "tuning",
        title: "Reference tuning fork",
        body: "Tap for a clean C-D-E-F-G-A-B reference scale. Pure pitch synthesis, no muddy waveforms.",
      },
      {
        icon: "palette",
        title: "Five looks",
        body: "The Gig Poster concert-poster look plus four hand-tuned palettes: Tube Glow, Jukebox Chrome, Reel-to-Reel, Rainbow Pride. Plus alternate app icons.",
      },
      {
        icon: "shield",
        title: "Private by design",
        body: "No accounts, no trackers, no telemetry. Your practice history stays on your iPhone — and in your own iCloud, if you use it.",
      },
    ],
  },
  screens: {
    eyebrow: "A look inside",
    title: "Designed like an instrument.",
    list: [
      { label: "TRAIN YOUR EAR", headline: "Hear the note. / Name the note.", file: "01-hero" },
      { label: "SURVIVAL MODE", headline: "One life. / How far can you go?", file: "02-survival" },
      { label: "WEAK NOTES TRAINING", headline: "Find your weak notes. / Fix them.", file: "03-weaknotes" },
      { label: "HOT STREAKS", headline: "Catch fire. / Stay on it.", file: "04-onfire" },
      { label: "YOUR PROGRESS", headline: "Every note, / every day, / sharper.", file: "05-progress" },
      { label: "CLIMB THE RANKS", headline: "Level up. / Lock in streaks.", file: "06-rank" },
    ],
  },
  science: {
    eyebrow: "The science",
    title: "Adult ears keep learning.",
    body: "Folk wisdom says perfect pitch is \"inborn or never.\" That's only half the story. Children can develop full absolute pitch during a critical childhood window — especially with early musical training. But adult ears keep learning too: focused, repeated practice still sharpens accurate note recognition at any age. We built the app on the part of the science that works for grown-up brains.",
    pull: "It's not too late to start.",
  },
  cta: {
    eyebrow: "Ready when you are",
    title: "Train the ear musicians spend years dreaming about.",
    body: "Free to start — Survival and the Daily Challenge included. Premium is a one-time purchase, no subscription: it unlocks the higher difficulty levels, the AI Coach, the Pitch Slider test, Weak Notes training, advanced statistics, transposition for B♭, A, E♭ and F instruments, guitar & violin, and exclusive app icons.",
    button: "Download on the App Store",
  },
  faq: {
    eyebrow: "Common questions",
    title: "Honest answers about training pitch.",
    items: [
      {
        q: "Can adults really learn perfect pitch?",
        a: "Sort of, and the nuance matters. Full classical-style perfect pitch — naming any note you hear cold — develops most reliably during a childhood critical period. But adult ears keep getting better with focused, repeated practice: faster identification, fewer near-misses, and real progress on the scale you actually train. We built the app on the part of the science that works for grown-up brains.",
      },
      {
        q: "What's the difference between absolute pitch and perfect pitch?",
        a: "They're the same thing. \"Absolute pitch\" is the academic term, \"perfect pitch\" is what most people search for. Both mean naming a note you hear without a reference tone.",
      },
      {
        q: "How is this different from interval ear training apps?",
        a: "Most ear-training apps train intervals — the distance between two notes — which is relative pitch. This app trains absolute pitch from the ground up: starting with three colour-coded notes and progressing through 9 levels to full chord progressions and melodies. Intervals come in at the higher levels, but the foundation is identifying notes in isolation.",
      },
      {
        q: "How long does it take to see results?",
        a: "Most people see their accuracy curve move within the first 7 days of daily practice. That's why the Stats screen shows 7, 30, 90 day, and 1 year accuracy graphs — the change is small day-to-day and obvious week-to-week.",
      },
      {
        q: "I play clarinet, trumpet or sax. Can I train in my instrument's key?",
        a: "Yes. Under Settings → Transposition, choose B♭ (clarinet, trumpet, tenor sax), A (clarinet), E♭ (alto and baritone sax) or F (horn). The app then shows the note your instrument reads, with the concert pitch underneath, and you answer with the written note. A quick switch in every session helps when you change between A and B♭ clarinet. Statistics and leaderboards stay in concert pitch. Transposition is part of Premium.",
      },
      {
        q: "What is the AI Coach, and does my data leave my phone?",
        a: "The AI Coach (Premium) reads your statistics and tells you what stands out: notes you miss, pairs you confuse, this week against last week. It gives you three concrete next steps, each starting the right mode with one tap. It all happens on your iPhone: no account, no chat, no cloud AI, nothing uploaded. On an iPhone 15 Pro, iPhone 16 or newer with iOS 27 and Apple Intelligence, Apple's on-device language model words the report in English, German, Spanish or French. On every other device, and in other languages, the app calculates the same report from your numbers with its own sentences.",
      },
      {
        q: "Is the app free?",
        a: "Yes — the core training is free forever, and so are Survival, the Daily Challenge and Pitch Slider Free Play. Premium is a one-time purchase, no subscription. It unlocks the higher difficulty levels (chords, melodies), the AI Coach, the Pitch Slider test, Weak Notes training, advanced statistics, transposition for B♭, A, E♭ and F instruments, guitar and violin sounds, and exclusive app icons. No accounts, no trackers, no ads.",
      },
    ],
  },
  consent: {
    body: "We use anonymous analytics (Vercel, Metricool) to understand which pages people visit. No cookies, no cross-site tracking. Details in",
    accept: "Accept",
    decline: "Decline",
  },
  footer: {
    tagline: "Hear the note. Name the note.",
    support: "Support",
    privacy: "Privacy Policy",
    legalNotice: "Impressum",
    copyright: "© 2026 EmigLabs. Not affiliated with Apple Inc.",
    appBy: "An app by EmigLabs",
    languageLabel: "Language",
    themeLabel: "Theme",
  },
};

export default en;
