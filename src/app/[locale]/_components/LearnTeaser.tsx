import Link from "next/link";
import type { Locale } from "../_dictionaries/config";
import { learnHref } from "../_content/learn";
import { LEARN_UI } from "../_content/ui";
import { EntryCard } from "../learn/_components/Boxes";
import { cardData, entriesFor } from "../learn/_components/learnData";

/** Homepage band with the Learn section: crawlable links to the test and the guides. */
export default function LearnTeaser({ locale }: { locale: Locale }) {
  const ui = LEARN_UI[locale];
  const cards = entriesFor(locale).slice(0, 4).map((e) => cardData(locale, e));
  if (cards.length === 0) return null;
  return (
    <section className="relative mx-auto max-w-6xl px-5 sm:px-8 py-20 sm:py-28">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <div className="gp-tape inline-flex items-center gap-2 rounded-full border border-[var(--color-rule)] bg-[var(--color-bg-lift)]/60 px-3 py-1 text-[11px] font-bold tracking-[0.18em] text-[var(--color-text-muted)] uppercase">
            {ui.homeTeaser.eyebrow}
          </div>
          <h2 className="headline mt-5 text-[clamp(2rem,5vw,3.5rem)]">{ui.homeTeaser.title}</h2>
        </div>
        <Link
          href={learnHref(locale)}
          className="gp-textlink text-sm font-bold text-[var(--color-secondary)] underline underline-offset-4"
        >
          {ui.homeTeaser.all} →
        </Link>
      </div>
      <div className="gp-grid mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((c) => (
          <EntryCard key={c.id} locale={locale} card={c} />
        ))}
      </div>
    </section>
  );
}
