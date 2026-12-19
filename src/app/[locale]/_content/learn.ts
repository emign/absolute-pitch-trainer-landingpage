import type { Locale } from "../_dictionaries/config";

/**
 * The Learn section ("Ratgeber"): articles and free tools under
 * /<locale>/learn/<slug>. Every entry has its own slug per language (the
 * search term in the URL); the text lives in _content/articles/<id>/<locale>.md,
 * a tool's UI strings in ui.ts. hreflang, the sitemap and the language
 * switcher all read the slugs from here, so a language only counts once it
 * has a slug AND (for articles) a Markdown file.
 */
export type LearnEntry = {
  id: string;
  kind: "article" | "tool";
  slugs: Record<Locale, string>;
  /** ISO dates; `updated` feeds dateModified and the sitemap. */
  published: string;
  updated: string;
  /** Ids shown under "Read next", in this order. */
  related: string[];
};

export const LEARN_PATH = "learn";

export const LEARN_ENTRIES: LearnEntry[] = [
  {
    id: "pitch-test",
    kind: "tool",
    slugs: {
      en: "perfect-pitch-test",
      de: "test-absolutes-gehoer",
      fr: "test-oreille-absolue",
      es: "test-oido-absoluto",
      ja: "perfect-pitch-test",
      "zh-Hans": "perfect-pitch-test",
    },
    published: "2026-12-18",
    updated: "2026-12-18",
    related: ["adults", "absolute-vs-relative", "routine"],
  },
  {
    id: "adults",
    kind: "article",
    slugs: {
      en: "can-adults-learn-perfect-pitch",
      de: "absolutes-gehoer-lernen-als-erwachsener",
      fr: "apprendre-oreille-absolue-adulte",
      es: "aprender-oido-absoluto-adulto",
      ja: "can-adults-learn-perfect-pitch",
      "zh-Hans": "can-adults-learn-perfect-pitch",
    },
    published: "2026-12-18",
    updated: "2026-12-18",
    related: ["routine", "absolute-vs-relative", "pitch-test"],
  },
  {
    id: "absolute-vs-relative",
    kind: "article",
    slugs: {
      en: "perfect-pitch-vs-relative-pitch",
      de: "absolutes-vs-relatives-gehoer",
      fr: "oreille-absolue-vs-oreille-relative",
      es: "oido-absoluto-vs-oido-relativo",
      ja: "perfect-pitch-vs-relative-pitch",
      "zh-Hans": "perfect-pitch-vs-relative-pitch",
    },
    published: "2026-12-18",
    updated: "2026-12-18",
    related: ["adults", "routine", "pitch-test"],
  },
  {
    id: "routine",
    kind: "article",
    slugs: {
      en: "how-to-train-perfect-pitch",
      de: "absolutes-gehoer-trainieren",
      fr: "entrainer-oreille-absolue",
      es: "entrenar-oido-absoluto",
      ja: "how-to-train-perfect-pitch",
      "zh-Hans": "how-to-train-perfect-pitch",
    },
    published: "2026-12-18",
    updated: "2026-12-18",
    related: ["pitch-test", "adults", "absolute-vs-relative"],
  },
  {
    id: "tone-generator",
    kind: "tool",
    slugs: {
      en: "online-tone-generator",
      de: "tongenerator-online",
      fr: "generateur-de-frequences",
      es: "generador-de-tonos",
      ja: "online-tone-generator",
      "zh-Hans": "online-tone-generator",
    },
    published: "2026-12-19",
    updated: "2026-12-19",
    related: ["note-frequencies", "pitch-test", "tuning-432"],
  },
  {
    id: "note-frequencies",
    kind: "tool",
    slugs: {
      en: "note-frequency-chart",
      de: "frequenztabelle-noten",
      fr: "frequences-des-notes",
      es: "frecuencias-de-las-notas",
      ja: "note-frequency-chart",
      "zh-Hans": "note-frequency-chart",
    },
    published: "2026-12-19",
    updated: "2026-12-19",
    related: ["tone-generator", "cents", "tuning-432"],
  },
  {
    id: "rarity",
    kind: "article",
    slugs: {
      en: "how-rare-is-perfect-pitch",
      de: "wie-selten-ist-das-absolute-gehoer",
      fr: "oreille-absolue-rarete",
      es: "que-tan-raro-es-el-oido-absoluto",
      ja: "how-rare-is-perfect-pitch",
      "zh-Hans": "how-rare-is-perfect-pitch",
    },
    published: "2026-12-19",
    updated: "2026-12-19",
    related: ["adults", "famous", "pitch-test"],
  },
  {
    id: "cents",
    kind: "article",
    slugs: {
      en: "what-is-a-cent-in-music",
      de: "cent-in-der-musik",
      fr: "cent-en-musique",
      es: "cent-en-musica",
      ja: "what-is-a-cent-in-music",
      "zh-Hans": "what-is-a-cent-in-music",
    },
    published: "2026-12-19",
    updated: "2026-12-19",
    related: ["note-frequencies", "tuning-432", "tone-generator"],
  },
  {
    id: "transposing",
    kind: "article",
    slugs: {
      en: "transposing-instruments-and-perfect-pitch",
      de: "transponierende-instrumente-absolutes-gehoer",
      fr: "instruments-transpositeurs-oreille-absolue",
      es: "instrumentos-transpositores-oido-absoluto",
      ja: "transposing-instruments-and-perfect-pitch",
      "zh-Hans": "transposing-instruments-and-perfect-pitch",
    },
    published: "2026-12-19",
    updated: "2026-12-19",
    related: ["absolute-vs-relative", "starting-note", "routine"],
  },
  {
    id: "tuning-432",
    kind: "article",
    slugs: {
      en: "432-hz-vs-440-hz",
      de: "432-hz-vs-440-hz",
      fr: "432-hz-vs-440-hz",
      es: "432-hz-vs-440-hz",
      ja: "432-hz-vs-440-hz",
      "zh-Hans": "432-hz-vs-440-hz",
    },
    published: "2026-12-19",
    updated: "2026-12-19",
    related: ["cents", "tone-generator", "note-frequencies"],
  },
  {
    id: "starting-note",
    kind: "article",
    slugs: {
      en: "find-your-starting-note-without-a-piano",
      de: "anfangston-finden-ohne-instrument",
      fr: "trouver-sa-note-de-depart-sans-instrument",
      es: "encontrar-la-nota-inicial-sin-instrumento",
      ja: "find-your-starting-note-without-a-piano",
      "zh-Hans": "find-your-starting-note-without-a-piano",
    },
    published: "2026-12-19",
    updated: "2026-12-19",
    related: ["routine", "absolute-vs-relative", "tone-generator"],
  },
  {
    id: "famous",
    kind: "article",
    slugs: {
      en: "famous-musicians-with-perfect-pitch",
      de: "beruehmte-musiker-mit-absolutem-gehoer",
      fr: "musiciens-celebres-oreille-absolue",
      es: "musicos-famosos-con-oido-absoluto",
      ja: "famous-musicians-with-perfect-pitch",
      "zh-Hans": "famous-musicians-with-perfect-pitch",
    },
    published: "2026-12-19",
    updated: "2026-12-19",
    related: ["rarity", "adults", "pitch-test"],
  },
];

export function entryById(id: string): LearnEntry | undefined {
  return LEARN_ENTRIES.find((e) => e.id === id);
}

export function entryBySlug(locale: Locale, slug: string): LearnEntry | undefined {
  return LEARN_ENTRIES.find((e) => e.slugs[locale] === slug);
}

export function learnHref(locale: Locale, entry?: LearnEntry): string {
  return entry ? `/${locale}/${LEARN_PATH}/${entry.slugs[locale]}` : `/${locale}/${LEARN_PATH}`;
}
