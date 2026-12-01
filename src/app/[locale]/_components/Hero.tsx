import HeroVideo from "./HeroVideo";
import { AppleIcon, ArrowRightIcon, MusicNoteIcon } from "./Icons";
import { WHO_DID_IT_URL, type Locale } from "../_dictionaries/config";
import AppStoreLink from "./AppStoreLink";
import InAppHint from "./InAppHint";
import type { Dictionary } from "../_dictionaries/types";

type Props = {
  locale: Locale;
  dict: Dictionary;
};

const NOTE_LABELS = ["C", "D", "E", "F", "G", "A", "B"] as const;

export default function Hero({ dict }: Props) {
  return (
    <section className="relative isolate overflow-hidden border-b border-[var(--color-rule)]/60">
      <div className="aurora absolute inset-0 -z-10" aria-hidden />
      <div className="gp-hide absolute inset-x-0 -top-32 -z-10 h-[420px] bg-gradient-to-b from-[var(--color-primary)]/20 via-transparent to-transparent blur-3xl" aria-hidden />

      <div className="mx-auto max-w-6xl px-5 sm:px-8 pt-16 sm:pt-24 pb-20 sm:pb-32 grid lg:grid-cols-[1.05fr_0.95fr] gap-12 lg:gap-16 items-center">
        <div className="text-left">
          {/* Keyword-bearing H1 for SEO + screen readers. Visible hero
              below stays as the brand-voice display headline (h2). */}
          <h1 className="sr-only">{dict.hero.seoHeadline}</h1>

          <div className="gp-tape gp-tape--yellow inline-flex items-center gap-2 rounded-full border border-[var(--color-secondary)]/30 bg-[var(--color-secondary)]/5 px-3 py-1 text-[11px] font-bold tracking-[0.18em] text-[var(--color-secondary)]">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-[var(--color-secondary)]" />
            {dict.hero.eyebrow}
          </div>

          <h2 className="headline gp-hero-headline mt-6 text-[clamp(2.6rem,7vw,5.5rem)] text-[var(--color-text)]" aria-hidden>
            {dict.hero.headline.map((line, i) => (
              <span
                key={i}
                className={`block gp-line${i === dict.hero.headline.length - 1 ? " gp-line--key" : ""}`}
              >
                {i === dict.hero.headline.length - 1 ? (
                  <span className="gp-accent bg-gradient-to-r from-[var(--color-primary-bright)] via-[var(--color-primary)] to-[var(--color-secondary)] bg-clip-text text-transparent">
                    {line}
                  </span>
                ) : (
                  line
                )}
              </span>
            ))}
          </h2>

          <p className="mt-6 max-w-xl text-base sm:text-lg text-[var(--color-text-muted)] leading-relaxed">
            {dict.hero.sub}
          </p>

          <a
            href="#features"
            className="gp-tape gp-tape--pink mt-6 inline-flex items-center gap-2 rounded-full border border-[var(--color-primary)]/40 bg-[var(--color-primary)]/10 px-4 py-2 text-sm font-bold text-[var(--color-text)] hover:bg-[var(--color-primary)]/20 transition"
          >
            <span aria-hidden>✦</span>
            {dict.hero.news}
            <span aria-hidden>→</span>
          </a>

          <div className="mt-9 flex flex-wrap items-center gap-3 sm:gap-4">
            <AppStoreLink
              className="gp-btn pulse-ring group inline-flex items-center gap-2.5 rounded-full bg-[var(--color-primary)] px-6 py-3.5 text-sm sm:text-base font-bold text-white shadow-2xl shadow-[var(--color-primary)]/40 hover:bg-[var(--color-primary-bright)] transition"
            >
              <AppleIcon size={20} />
              <span>{dict.hero.cta}</span>
              <ArrowRightIcon
                size={18}
                className="transition group-hover:translate-x-0.5"
              />
            </AppStoreLink>
            <a
              href="#features"
              className="gp-btn gp-btn--quiet inline-flex items-center gap-1.5 rounded-full border border-[var(--color-rule)] px-5 py-3.5 text-sm font-semibold text-[var(--color-text)] hover:bg-[var(--color-surface)] transition"
            >
              {dict.hero.secondary}
            </a>
          </div>

          <InAppHint text={dict.inApp.tiktokHint} dismissLabel={dict.inApp.dismiss} />

          <a
            href={WHO_DID_IT_URL}
            hrefLang="en"
            className="gp-btn gp-btn--sm gp-btn--quiet mt-5 inline-flex items-center gap-2 rounded-full border border-[var(--color-rule)] px-4 py-2 text-sm font-semibold text-[var(--color-text)] transition hover:bg-[var(--color-surface)]"
          >
            <svg width="12" height="12" viewBox="0 0 16 16" fill="currentColor" aria-hidden>
              <path d="M3.5 1.8v12.4a.6.6 0 0 0 .92.5l9.6-6.2a.6.6 0 0 0 0-1L4.42 1.3a.6.6 0 0 0-.92.5Z" />
            </svg>
            {dict.whoDidIt.heroLink}
          </a>

          <div className="mt-8 flex items-center gap-4 text-xs text-[var(--color-text-muted)]">
            <span className="inline-flex items-center gap-1.5">
              <MusicNoteIcon size={14} />
              {dict.hero.badge}
            </span>
            <span className="h-1 w-1 rounded-full bg-[var(--color-rule)]" />
            <span className="tracking-widest uppercase">
              {NOTE_LABELS.join("  ·  ")}
            </span>
          </div>
        </div>

        {/* Marketing short "Can you name this note?" — brings its own phone frame */}
        <div className="gp-stage relative mx-auto w-full max-w-[340px] sm:max-w-[380px]">
          <div
            className="gp-hide absolute -inset-10 -z-10 rounded-full bg-[var(--color-primary)]/15 blur-3xl"
            aria-hidden
          />
          {/* Gig Poster only: the rail and the swinging lamp of the app's home
              screen; its hard-edged light cone falls behind the video. */}
          <div className="gp-only gp-rail" aria-hidden />
          <div className="gp-only gp-lamp" aria-hidden>
            <svg viewBox="0 0 132 86">
              <rect x="50" y="-6" width="32" height="14" rx="4" fill="#22142c" />
              <line x1="66" y1="6" x2="66" y2="34" stroke="#22142c" strokeWidth="7" />
              <path d="M44 30 H88 L122 76 H10 Z" fill="#3a324a" stroke="#22142c" strokeWidth="5" strokeLinejoin="round" />
              <ellipse cx="66" cy="76" rx="56" ry="8" fill="#ffec6e" stroke="#22142c" strokeWidth="4" />
            </svg>
            <div className="gp-cone" />
          </div>
          {/* One clip per look; CSS shows the matching one (no flash while
              the saved palette is applied before hydration). */}
          <div className="gp-only">
            <HeroVideo label={dict.hero.videoPlay} variant="poster" />
          </div>
          <div className="gp-hide">
            <HeroVideo label={dict.hero.videoPlay} variant="classic" />
          </div>
        </div>
      </div>
    </section>
  );
}
