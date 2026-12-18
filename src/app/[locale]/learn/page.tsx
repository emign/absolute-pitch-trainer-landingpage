import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { HTML_LANG, LOCALES, isLocale } from "../_dictionaries/config";
import { getDictionary } from "../_dictionaries";
import Nav from "../_components/Nav";
import Footer from "../_components/Footer";
import StoreCard from "../_components/StoreCard";
import ConsentAndAnalytics from "../_components/ConsentAndAnalytics";
import { learnHref } from "../_content/learn";
import { LEARN_UI } from "../_content/ui";
import { AppBox, EntryCard } from "./_components/Boxes";
import { alternatesOf, cardData, entriesFor, hreflangOf, SITE } from "./_components/learnData";

export async function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const ui = LEARN_UI[locale];
  return {
    title: ui.hub.metaTitle,
    description: ui.hub.metaDescription,
    alternates: { canonical: learnHref(locale), languages: hreflangOf() },
    openGraph: {
      title: ui.hub.metaTitle,
      description: ui.hub.metaDescription,
      locale: HTML_LANG[locale],
      url: learnHref(locale),
      images: ["/app-icon.png"],
    },
  };
}

export default async function LearnHub({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = await getDictionary(locale);
  const ui = LEARN_UI[locale];
  const entries = entriesFor(locale);
  const tools = entries.filter((e) => e.kind === "tool").map((e) => cardData(locale, e));
  const articles = entries.filter((e) => e.kind === "article").map((e) => cardData(locale, e));

  const listLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: ui.hub.title,
    description: ui.hub.metaDescription,
    inLanguage: HTML_LANG[locale],
    url: `${SITE}${learnHref(locale)}`,
    hasPart: [...tools, ...articles].map((c) => ({ "@type": c.kind === "tool" ? "WebApplication" : "Article", name: c.title, url: `${SITE}${c.href}` })),
  };

  return (
    <main className="relative">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(listLd) }} />
      <Nav locale={locale} dict={dict} alternates={alternatesOf()} webCampaign="guides" />

      <section className="mx-auto max-w-6xl px-5 sm:px-8 pt-14 sm:pt-20 pb-10">
        <div className="gp-tape gp-tape--yellow inline-flex items-center gap-2 rounded-full border border-[var(--color-rule)] bg-[var(--color-bg-lift)]/60 px-3 py-1 text-[11px] font-bold tracking-[0.18em] text-[var(--color-text-muted)] uppercase">
          {ui.hub.eyebrow}
        </div>
        <h1 className="headline mt-5 text-[clamp(2.4rem,7vw,4.4rem)]">{ui.hub.title}</h1>
        <p className="gp-body mt-6 max-w-3xl text-lg leading-relaxed text-[var(--color-text)]">{ui.hub.intro}</p>
      </section>

      {tools.length > 0 && (
        <section className="mx-auto max-w-6xl px-5 sm:px-8 py-8">
          <h2 className="headline text-[clamp(1.6rem,4vw,2.4rem)]">{ui.hub.tools}</h2>
          <div className="gp-grid mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {tools.map((c) => (
              <EntryCard key={c.id} locale={locale} card={c} />
            ))}
          </div>
        </section>
      )}

      <section className="mx-auto max-w-6xl px-5 sm:px-8 py-8">
        <h2 className="headline text-[clamp(1.6rem,4vw,2.4rem)]">{ui.hub.articles}</h2>
        <div className="gp-grid mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {articles.map((c) => (
            <EntryCard key={c.id} locale={locale} card={c} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-5 sm:px-8 pb-24">
        <AppBox locale={locale} />
      </section>

      <Footer locale={locale} dict={dict} />
      <StoreCard locale={locale} strings={dict.storeCard} />
      <ConsentAndAnalytics dict={dict} />
    </main>
  );
}
