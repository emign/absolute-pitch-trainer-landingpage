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
