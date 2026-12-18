import type { MetadataRoute } from "next";
import { HTML_LANG, LOCALES } from "./[locale]/_dictionaries/config";
import { LEARN_ENTRIES, learnHref } from "./[locale]/_content/learn";
import { hasArticle } from "./[locale]/_content/markdown";

// Same host as metadataBase and the canonical tags, so sitemap and
// canonicals agree.
const SITE = "https://absolutepitchtrainer.app";

const languages = Object.fromEntries(
  LOCALES.map((l) => [HTML_LANG[l], `${SITE}/${l}`]),
);

export default function sitemap(): MetadataRoute.Sitemap {
  const localePages: MetadataRoute.Sitemap = LOCALES.map((locale) => ({
    url: `${SITE}/${locale}`,
    changeFrequency: "monthly",
    priority: locale === "en" ? 1 : 0.9,
    alternates: { languages },
  }));

  // Learn section: hub + every article/tool in each language that has it,
  // with its translations as hreflang alternates.
  const hubLanguages = Object.fromEntries(LOCALES.map((l) => [HTML_LANG[l], `${SITE}${learnHref(l)}`]));
  const hubPages: MetadataRoute.Sitemap = LOCALES.map((locale) => ({
    url: `${SITE}${learnHref(locale)}`,
    changeFrequency: "weekly",
    priority: 0.8,
    alternates: { languages: hubLanguages },
  }));
  const entryPages: MetadataRoute.Sitemap = LEARN_ENTRIES.flatMap((entry) => {
    const locales = LOCALES.filter((l) => hasArticle(entry.id, l));
    const langs = Object.fromEntries(locales.map((l) => [HTML_LANG[l], `${SITE}${learnHref(l, entry)}`]));
    return locales.map((locale) => ({
      url: `${SITE}${learnHref(locale, entry)}`,
      lastModified: entry.updated,
      changeFrequency: "monthly" as const,
      priority: entry.kind === "tool" ? 0.9 : 0.8,
      alternates: { languages: langs },
    }));
  });

  return [
    ...localePages,
    ...hubPages,
    ...entryPages,
    // Browser game (static page, English only).
    { url: `${SITE}/who-did-it`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE}/support`, changeFrequency: "monthly", priority: 0.5 },
    { url: `${SITE}/privacy`, changeFrequency: "yearly", priority: 0.3 },
  ];
}
