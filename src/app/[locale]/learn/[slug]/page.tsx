import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { HTML_LANG, LOCALES, isLocale, type Locale } from "../../_dictionaries/config";
import { getDictionary } from "../../_dictionaries";
import Nav from "../../_components/Nav";
import Footer from "../../_components/Footer";
import StoreCard from "../../_components/StoreCard";
import ConsentAndAnalytics from "../../_components/ConsentAndAnalytics";
import { entryById, entryBySlug, learnHref } from "../../_content/learn";
import { loadArticle } from "../../_content/markdown";
import { fill, formatDate, LEARN_UI } from "../../_content/ui";
import { AppBox, DirectiveBox, EntryCard } from "../_components/Boxes";
import PitchTest from "../_components/PitchTest";
import ToneGenerator from "../_components/ToneGenerator";
import FrequencyChart from "../_components/FrequencyChart";
import { TONE_GENERATOR_UI } from "../../_content/tools/tone-generator";
import { FREQUENCY_CHART_UI } from "../../_content/tools/note-frequencies";
import { alternatesOf, cardData, entriesFor, hreflangOf, readingMinutes, SITE } from "../_components/learnData";

export const dynamicParams = false;

export async function generateStaticParams() {
  return LOCALES.flatMap((locale) => entriesFor(locale).map((e) => ({ locale, slug: e.slugs[locale] })));
}

type Props = { params: Promise<{ locale: string; slug: string }> };

async function resolve(params: Props["params"]) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return null;
  const entry = entryBySlug(locale, decodeURIComponent(slug));
  if (!entry) return null;
  return { locale, entry, article: loadArticle(entry.id, locale) };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const r = await resolve(params);
  if (!r) return {};
  const { locale, entry, article } = r;
  const title = `${article.title} — Absolute Pitch Trainer`;
  return {
    title,
    description: article.description,
    alternates: { canonical: learnHref(locale, entry), languages: hreflangOf(entry) },
    openGraph: {
      type: "article",
      title: article.title,
      description: article.description,
      locale: HTML_LANG[locale],
      url: learnHref(locale, entry),
      publishedTime: entry.published,
      modifiedTime: entry.updated,
      images: ["/app-icon.png"],
    },
    twitter: { card: "summary", title: article.title, description: article.description },
  };
}

/** The interactive part of a tool page; its strings live next to the tool. */
function toolFor(id: string, locale: Locale, url: string) {
  const ui = LEARN_UI[locale];
  if (id === "tone-generator") {
    const t = TONE_GENERATOR_UI[locale];
    return (
      <ToneGenerator
        strings={t}
        noteNames={ui.noteNames}
        decimal={FREQUENCY_CHART_UI[locale].decimal}
        cta={<AppBox locale={locale} title={t.ctaTitle} body={t.ctaBody} button={t.ctaButton} />}
      />
    );
  }
  if (id === "note-frequencies") {
    const t = FREQUENCY_CHART_UI[locale];
    return (
      <FrequencyChart
        strings={t}
        noteNames={ui.noteNames}
        cta={<AppBox locale={locale} title={t.ctaTitle} body={t.ctaBody} button={t.ctaButton} />}
      />
    );
  }
  return (
    <PitchTest
      strings={ui.test}
      noteNames={ui.noteNames}
      pageUrl={url}
      cta={<AppBox locale={locale} title={ui.test.ctaTitle} body={ui.test.ctaBody} button={ui.test.ctaButton} />}
    />
  );
}

export default async function LearnEntryPage({ params }: Props) {
  const r = await resolve(params);
  if (!r) notFound();
  const { locale, entry, article } = r;
  const dict = await getDictionary(locale);
  const ui = LEARN_UI[locale];
  const url = `${SITE}${learnHref(locale, entry)}`;
  const isTool = entry.kind === "tool";
  const minutes = readingMinutes(article.words);
  const available = new Set(entriesFor(locale).map((e) => e.id));
  const related = entry.related
    .map(entryById)
    .filter((e): e is NonNullable<typeof e> => !!e && available.has(e.id))
    .map((e) => cardData(locale, e));

  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Absolute Pitch Trainer", item: `${SITE}/${locale}` },
      { "@type": "ListItem", position: 2, name: ui.navLabel, item: `${SITE}${learnHref(locale)}` },
      { "@type": "ListItem", position: 3, name: article.title, item: url },
    ],
  };
  const publisher = {
    "@type": "Organization",
    name: "EmigLabs",
    url: SITE,
    logo: { "@type": "ImageObject", url: `${SITE}/app-icon.png` },
  };
  const mainLd = isTool
    ? {
        "@context": "https://schema.org",
        "@type": "WebApplication",
        name: article.title,
        description: article.description,
        url,
        inLanguage: HTML_LANG[locale],
        applicationCategory: "MusicApplication",
        operatingSystem: "Any (web browser)",
        isAccessibleForFree: true,
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        publisher,
      }
    : {
        "@context": "https://schema.org",
        "@type": "Article",
        headline: article.title,
        description: article.description,
        inLanguage: HTML_LANG[locale],
        datePublished: entry.published,
        dateModified: entry.updated,
        mainEntityOfPage: url,
        image: `${SITE}/app-icon.png`,
        author: publisher,
        publisher,
        wordCount: article.words,
      };

  return (
    <main className="relative">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(mainLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <Nav locale={locale} dict={dict} alternates={alternatesOf(entry)} webCampaign="guides" />

      <article className="mx-auto max-w-3xl px-5 sm:px-8 pt-10 sm:pt-14 pb-20">
        <nav aria-label="Breadcrumb" className="text-xs font-semibold text-[var(--color-text-muted)]">
          <ol className="flex flex-wrap items-center gap-1.5">
            <li>
              <Link href={`/${locale}`} className="hover:text-[var(--color-text)]">{ui.home}</Link>
            </li>
            <li aria-hidden>/</li>
            <li>
              <Link href={learnHref(locale)} className="hover:text-[var(--color-text)]">{ui.navLabel}</Link>
            </li>
          </ol>
        </nav>

        <header className="mt-6">
          <div className="gp-tape gp-tape--yellow inline-flex items-center gap-2 rounded-full border border-[var(--color-rule)] bg-[var(--color-bg-lift)]/60 px-3 py-1 text-[11px] font-bold tracking-[0.18em] text-[var(--color-text-muted)] uppercase">
            {isTool ? ui.toolLabel : article.eyebrow}
          </div>
          <h1 className="headline mt-5 text-[clamp(2.1rem,6vw,3.6rem)]">{article.title}</h1>
          <p className="gp-body mt-6 text-lg sm:text-xl leading-relaxed text-[var(--color-text)]">{article.lead}</p>
          <p className="mt-5 text-xs font-semibold text-[var(--color-text-muted)]">
            {ui.byline} · {fill(ui.updated, { date: formatDate(locale, entry.updated) })}
            {!isTool && <> · {fill(ui.readingTime, { n: minutes })}</>}
          </p>
        </header>

        {isTool && <div className="mt-10">{toolFor(entry.id, locale, url)}</div>}

        {!isTool && article.toc.length >= 3 && (
          <nav aria-label={ui.toc} className="gp-card gp-card--paper mt-10 rounded-2xl border border-[var(--color-rule)] bg-[var(--color-bg-lift)]/40 px-6 py-5">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[var(--color-text-muted)]">{ui.toc}</p>
            <ol className="mt-3 space-y-1.5 text-[15px] font-semibold">
              {article.toc.map((h) => (
                <li key={h.id}>
                  <a href={`#${h.id}`} className="hover:text-[var(--color-secondary)] transition">{h.text}</a>
                </li>
              ))}
            </ol>
          </nav>
        )}

        <div className="ap-prose mt-12">
          {article.blocks.map((b, i) =>
            b.type === "html" ? (
              <div key={i} dangerouslySetInnerHTML={{ __html: b.html }} />
            ) : (
              <DirectiveBox key={i} name={b.name} locale={locale as Locale} />
            ),
          )}
        </div>
      </article>

      {related.length > 0 && (
        <section className="mx-auto max-w-6xl px-5 sm:px-8 pb-24">
          <h2 className="headline text-[clamp(1.8rem,4vw,2.6rem)]">{ui.readNext}</h2>
          <div className="gp-grid mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((c) => (
              <EntryCard key={c.id} locale={locale} card={c} />
            ))}
          </div>
        </section>
      )}

      <Footer locale={locale} dict={dict} />
      <StoreCard locale={locale} strings={dict.storeCard} />
      <ConsentAndAnalytics dict={dict} />
    </main>
  );
}
