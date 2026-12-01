import Image from "next/image";
import { WHO_DID_IT_URL } from "../_dictionaries/config";
import type { Dictionary } from "../_dictionaries/types";
import { NEW_LABEL } from "./gigSlides";
import type { Locale } from "../_dictionaries/config";

type Props = { locale: Locale; dict: Dictionary };

export function Heart({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 29" className={className} aria-hidden>
      <path
        d="M16 27.2C5.4 19.6 2 14.6 2 9.6 2 5.4 5.2 2.4 9 2.4c2.8 0 5.2 1.5 7 4 1.8-2.5 4.2-4 7-4 3.8 0 7 3 7 7.2 0 5-3.4 10-14 17.6Z"
        fill="var(--gp-heart, #ff4f9a)"
        stroke="var(--gp-heart-ink, #22142c)"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path d="M8.6 8.2c1.200-1.600 3-1.500 3.800-.4" fill="none" stroke="#fff6e2" strokeWidth="2" strokeLinecap="round" opacity=".85" />
    </svg>
  );
}

/**
 * Homepage teaser for the browser game. A plain <a> (not next/link): the
 * target is a static file served through a rewrite, and the game is English.
 * The whole card is the link (stretched ::after), the play button is the
 * visible target.
 */
export default function WhoDidIt({ locale, dict }: Props) {
  const t = dict.whoDidIt;
  return (
    <section className="relative mx-auto max-w-6xl px-5 sm:px-8 pt-4 pb-16 sm:pb-24" aria-labelledby="who-did-it-title">
      <div className="gp-teaser gp-card gp-card--yellow gp-tilt-l group relative isolate grid gap-7 overflow-hidden rounded-[2rem] border border-[var(--color-rule)] bg-gradient-to-br from-[var(--color-bg-lift)] via-[var(--color-surface)] to-[var(--color-bg-lift)] p-6 sm:p-10 md:grid-cols-[1fr_1.05fr] md:items-center md:gap-10 lg:p-12 motion-safe:transition-transform motion-safe:duration-200 motion-safe:hover:-translate-y-1">
        <div className="gp-hide absolute -left-16 -top-20 h-64 w-64 rounded-full bg-[var(--color-primary)]/20 blur-3xl" aria-hidden />

        <div className="relative order-2 md:order-1">
          <div className="gp-tape gp-tape--pink inline-flex items-center gap-2 rounded-full border border-[var(--color-secondary)]/40 bg-[var(--color-secondary)]/5 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-[var(--color-secondary)]">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-[var(--color-secondary)]" aria-hidden />
            {t.eyebrow}
          </div>

          <h2 id="who-did-it-title" className="headline gp-teaser-title mt-5 text-[clamp(2.4rem,10vw,5rem)]">
            {t.title}
          </h2>

          <p className="gp-body mt-5 max-w-md text-lg font-semibold leading-snug text-[var(--color-text)] sm:text-xl">
            {t.sub}
          </p>
          <p className="gp-body mt-2 max-w-md text-[0.95rem] leading-relaxed text-[var(--color-text-muted)]">
            {t.body}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-4">
            <a
              href={WHO_DID_IT_URL}
              hrefLang="en"
              className="gp-btn gp-teaser-play inline-flex items-center gap-2.5 rounded-full bg-[var(--color-primary)] px-6 py-3.5 text-sm font-bold text-white shadow-2xl shadow-[var(--color-primary)]/40 transition after:absolute after:inset-0 after:z-10 after:content-[''] hover:bg-[var(--color-primary-bright)] sm:text-base"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden>
                <path d="M3.5 1.8v12.400a.6.6 0 0 0 .92.5l9.6-6.2a.6.6 0 0 0 0-1L4.42 1.3a.6.6 0 0 0-.92.5Z" />
              </svg>
              <span>{t.button}</span>
            </a>
            <div className="flex items-center gap-3">
              <span className="gp-hearts flex gap-1" role="img" aria-label={t.hearts}>
                <Heart className="gp-heart h-7 w-7" />
                <Heart className="gp-heart h-7 w-7" />
                <Heart className="gp-heart h-7 w-7" />
              </span>
              <span className="text-xs font-semibold text-[var(--color-text-muted)]">{t.meta}</span>
            </div>
          </div>
        </div>

        <div className="relative order-1 md:order-2">
          <div className="gp-teaser-shot relative aspect-[16/10] overflow-hidden rounded-2xl border border-[var(--color-rule)] bg-black shadow-2xl shadow-black/50">
            <Image
              src="/who-did-it-teaser.jpg"
              alt={t.alt}
              width={1600}
              height={1000}
              sizes="(max-width: 768px) 90vw, 560px"
              className="h-full w-full object-cover"
            />
          </div>
          <span className="gp-teaser-sticker absolute -right-2 -top-4 grid h-[4.4rem] w-[4.4rem] place-items-center rounded-full bg-[var(--color-secondary)] text-center text-[0.8rem] font-extrabold uppercase leading-none tracking-wide text-black sm:-right-4 sm:h-20 sm:w-20" aria-hidden>
            {NEW_LABEL[locale]}
          </span>
        </div>
      </div>
    </section>
  );
}
