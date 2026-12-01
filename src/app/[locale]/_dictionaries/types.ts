export type Dictionary = {
  nav: {
    appStore: string;
    download: string;
  };
  hero: {
    eyebrow: string;
    seoHeadline: string;
    headline: string[];
    sub: string;
    news: string;
    cta: string;
    secondary: string;
    badge: string;
    videoPlay: string;
  };
  whoDidIt: {
    eyebrow: string;
    /** The game's name; stays "Who did it?" in every language. */
    title: string;
    sub: string;
    body: string;
    hearts: string;
    button: string;
    meta: string;
    alt: string;
    navLink: string;
  };
  storeCard: {
    title: string;
    blockedTikTok: string;
    blockedOther: string;
    step1: string;
    step2: string;
    copyName: string;
    copyLink: string;
    copied: string;
    manual: string;
    close: string;
    fieldLabel: string;
    linkHint: string;
    /** TikTok card: ttAlt: {k} is the ••• key cap, {b}…{/b} bold. */
    ttHold: string;
    ttHoldSub: string;
    ttNudge: string;
    ttAlt: string;
    ttOr: string;
  };
  features: {
    title: string;
    eyebrow: string;
    list: Array<{
      icon:
        | "ear"
        | "levels"
        | "flame"
        | "calendar"
        | "chart"
        | "trophy"
        | "tuning"
        | "shield"
        | "palette"
        | "transpose"
        | "coach"
        | "slider"
        | "notes"
        | "reset";
      title: string;
      body: string;
      /** Short badge (e.g. "New in 2.0"); a card with a badge is a larger, highlighted card (two of them sit side by side). */
      badge?: string;
    }>;
  };
  screens: {
    title: string;
    eyebrow: string;
    list: Array<{
      label: string;
      headline: string;
      file: "01-hero" | "02-survival" | "03-weaknotes" | "04-onfire" | "05-progress" | "06-rank";
    }>;
  };
  science: {
    eyebrow: string;
    title: string;
    body: string;
    pull: string;
  };
  cta: {
    eyebrow: string;
    title: string;
    body: string;
    button: string;
  };
  faq: {
    eyebrow: string;
    title: string;
    items: Array<{
      q: string;
      a: string;
    }>;
  };
  consent: {
    body: string;
    accept: string;
    decline: string;
  };
  footer: {
    tagline: string;
    support: string;
    privacy: string;
    legalNotice: string;
    copyright: string;
    appBy: string;
    languageLabel: string;
    themeLabel: string;
  };
};
