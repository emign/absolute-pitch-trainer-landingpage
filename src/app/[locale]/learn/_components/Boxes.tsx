import Link from "next/link";
import type { Locale } from "../../_dictionaries/config";
import { WHO_DID_IT_URL } from "../../_dictionaries/config";
import AppStoreLink from "../../_components/AppStoreLink";
import { AppleIcon } from "../../_components/Icons";
import PaletteIcon from "../../_components/PaletteIcon";
import { entryById, learnHref } from "../../_content/learn";
import type { Directive } from "../../_content/markdown";
import { fill, LEARN_UI } from "../../_content/ui";
import type { EntryCardData } from "./learnData";

const box =
  "gp-card not-prose my-10 rounded-3xl border border-[var(--color-rule)] bg-[var(--color-bg-lift)]/60 p-6 sm:p-8";
const btn =
  "gp-btn mt-5 inline-flex items-center gap-2 rounded-full bg-[var(--color-primary)] px-5 py-3 text-sm font-bold text-white hover:bg-[var(--color-primary-bright)] transition";

export function AppBox({ locale, title, body, button }: { locale: Locale; title?: string; body?: string; button?: string }) {
  const t = LEARN_UI[locale].appBox;
  return (
    <aside className={`${box} gp-card--yellow gp-tilt-r flex flex-col sm:flex-row gap-5 sm:items-center`}>
      <span className="gp-logo relative h-16 w-16 shrink-0 rounded-2xl overflow-hidden ring-1 ring-white/10 shadow-lg shadow-black/40">
        <PaletteIcon sizes="64px" className="object-cover" />
      </span>
      <div>
        <p className="gp-title text-xl font-extrabold tracking-tight">{title ?? t.title}</p>
        <p className="gp-body mt-2 text-[15px] leading-relaxed text-[var(--color-text-muted)]">{body ?? t.body}</p>
        <AppStoreLink webCampaign="guides" className={btn}>
          <AppleIcon size={18} />
          {button ?? t.button}
        </AppStoreLink>
      </div>
    </aside>
  );
}

export function TestBox({ locale }: { locale: Locale }) {
  const t = LEARN_UI[locale].testBox;
  const test = entryById("pitch-test");
  if (!test) return null;
  return (
    <aside className={`${box} gp-card--turq gp-tilt-l`}>
      <p className="gp-title text-xl font-extrabold tracking-tight">{t.title}</p>
      <p className="gp-body mt-2 text-[15px] leading-relaxed text-[var(--color-text-muted)]">{t.body}</p>
      <Link href={learnHref(locale, test)} className={btn}>
        <span aria-hidden>▶</span>
        {t.button}
      </Link>
    </aside>
  );
}

export function GameBox({ locale }: { locale: Locale }) {
  const t = LEARN_UI[locale].gameBox;
  return (
    <aside className={`${box} gp-card--pink gp-tilt-r`}>
      <p className="gp-title text-xl font-extrabold tracking-tight">{t.title}</p>
      <p className="gp-body mt-2 text-[15px] leading-relaxed text-[var(--color-text-muted)]">{t.body}</p>
      <a href={WHO_DID_IT_URL} className={btn}>
        <span aria-hidden>▶</span>
        {t.button}
      </a>
    </aside>
  );
}

export function DirectiveBox({ name, locale }: { name: Directive; locale: Locale }) {
  if (name === "app") return <AppBox locale={locale} />;
  if (name === "test") return <TestBox locale={locale} />;
  return <GameBox locale={locale} />;
}

export function EntryCard({ locale, card }: { locale: Locale; card: EntryCardData }) {
  const ui = LEARN_UI[locale];
  const isTool = card.kind === "tool";
  return (
    <Link
      href={card.href}
      className={`gp-card ${isTool ? "gp-card--yellow" : "gp-card--paper"} group flex flex-col rounded-3xl border border-[var(--color-rule)] bg-[var(--color-bg-lift)]/50 p-6 sm:p-7 transition hover:border-[var(--color-secondary)]/50 hover:bg-[var(--color-bg-lift)]/80`}
    >
      <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[var(--color-text-muted)]">
        {isTool ? ui.toolLabel : card.eyebrow}
      </span>
      <span className="gp-title mt-3 text-lg sm:text-xl font-extrabold leading-snug tracking-tight text-[var(--color-text)]">
        {card.title}
      </span>
      <span className="gp-body mt-3 text-[15px] leading-relaxed text-[var(--color-text-muted)]">
        {card.description}
      </span>
      {!isTool && (
        <span className="mt-auto pt-5 text-xs font-semibold text-[var(--color-text-muted)]">
          {fill(ui.readingTime, { n: card.minutes })}
        </span>
      )}
    </Link>
  );
}
