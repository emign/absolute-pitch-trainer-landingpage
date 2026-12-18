import "server-only";
import { HTML_LANG, LOCALES, type Locale } from "../../_dictionaries/config";
import { LEARN_ENTRIES, learnHref, type LearnEntry } from "../../_content/learn";
import { hasArticle, loadArticle } from "../../_content/markdown";

export const SITE = "https://absolutepitchtrainer.app";

/** Entries that have a text in this language, in registry order. */
export function entriesFor(locale: Locale): LearnEntry[] {
  return LEARN_ENTRIES.filter((e) => hasArticle(e.id, locale));
}

/** Locales in which an entry exists. */
export function localesOf(entry: LearnEntry): Locale[] {
  return LOCALES.filter((l) => hasArticle(entry.id, l));
}

/** Same entry in each language that has it (for the language switcher). */
export function alternatesOf(entry?: LearnEntry): Partial<Record<Locale, string>> {
  const locales = entry ? localesOf(entry) : LOCALES;
  return Object.fromEntries(locales.map((l) => [l, learnHref(l, entry)]));
}

/** hreflang map for <link rel="alternate">, relative to metadataBase. */
export function hreflangOf(entry?: LearnEntry): Record<string, string> {
  const locales = entry ? localesOf(entry) : [...LOCALES];
  const map: Record<string, string> = Object.fromEntries(
    locales.map((l) => [HTML_LANG[l], learnHref(l, entry)]),
  );
  if (locales.includes("en")) map["x-default"] = learnHref("en", entry);
  return map;
}

export type EntryCardData = {
  id: string;
  kind: LearnEntry["kind"];
  href: string;
  title: string;
  description: string;
  eyebrow: string;
  minutes: number;
};

export function cardData(locale: Locale, entry: LearnEntry): EntryCardData {
  const a = loadArticle(entry.id, locale);
  return {
    id: entry.id,
    kind: entry.kind,
    href: learnHref(locale, entry),
    title: a.title,
    description: a.description,
    eyebrow: a.eyebrow,
    minutes: readingMinutes(a.words),
  };
}

export const readingMinutes = (words: number) => Math.max(1, Math.round(words / 220));
