import type { ReactNode } from "react";
import HeroVideo from "./HeroVideo";
import { MusicNoteIcon } from "./Icons";
import type { Locale } from "../_dictionaries/config";
import HeroActions from "./HeroActions";
import WhoDidItBand from "./WhoDidItBand";
import type { Dictionary } from "../_dictionaries/types";

type Props = {
  locale: Locale;
  dict: Dictionary;
  /** The "Who did it?" card. On phones it sits between the text and the video; from lg it is the grid's second row. */
  card?: ReactNode;
};

const NOTE_LABELS = ["C", "D", "E", "F", "G", "A", "B"] as const;

export default function Hero({ dict, card }: Props) {
  return (
    <section className="relative isolate overflow-hidden border-b border-[var(--color-rule)]/60">
      <div className="aurora absolute inset-0 -z-10" aria-hidden />
      <div className="gp-hide absolute inset-x-0 -top-32 -z-10 h-[420px] bg-gradient-to-b from-[var(--color-primary)]/20 via-transparent to-transparent blur-3xl" aria-hidden />

      <div className="mx-auto max-w-6xl px-5 sm:px-8 pt-3 sm:pt-5">
        <WhoDidItBand dict={dict} />
      </div>

      <div className="mx-auto max-w-6xl px-5 sm:px-8 pt-6 sm:pt-8 lg:pt-9 pb-20 sm:pb-32 grid lg:grid-cols-[1.05fr_0.95fr] gap-9 sm:gap-12 lg:gap-x-16 lg:gap-y-14 lg:items-start">
        <div className="text-left lg:col-start-1 lg:row-start-1">
          {/* Keyword-bearing H1 for SEO + screen readers. Visible hero
              below stays as the brand-voice display headline (h2). */}
          <h1 className="sr-only">{dict.hero.seoHeadline}</h1>

          <div className="gp-tape gp-tape--yellow inline-flex items-center gap-2 rounded-full border border-[var(--color-secondary)]/30 bg-[var(--color-secondary)]/5 px-3 py-1 text-[11px] font-bold tracking-[0.18em] text-[var(--color-secondary)]">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-[var(--color-secondary)]" />
            {dict.hero.eyebrow}
          </div>

          <h2 className="headline gp-hero-headline mt-4 sm:mt-5 text-[clamp(2.6rem,7vw,5.5rem)] lg:text-[clamp(2.8rem,4vw,4.4rem)] text-[var(--color-text)]" aria-hidden>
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

          <p className="mt-4 sm:mt-5 max-w-xl text-base sm:text-lg text-[var(--color-text-muted)] leading-relaxed">
            {dict.hero.sub}
          </p>

          <a
            href="#features"
            className="gp-tape gp-tape--pink mt-4 sm:mt-5 inline-flex items-center gap-2 rounded-full border border-[var(--color-primary)]/40 bg-[var(--color-primary)]/10 px-4 py-2 text-sm font-bold text-[var(--color-text)] hover:bg-[var(--color-primary)]/20 transition"
          >
            <span aria-hidden>✦</span>
            {dict.hero.news}
            <span aria-hidden>→</span>
          </a>

          <HeroActions
            cta={dict.hero.cta}
            secondary={dict.hero.secondary}
            play={dict.whoDidIt.button}
          />

          <div className="mt-6 sm:mt-8 flex items-center gap-4 text-xs text-[var(--color-text-muted)]">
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

        {card ? <div className="lg:col-span-2 lg:row-start-2">{card}</div> : null}

        {/* Marketing short "Can you name this note?" — brings its own phone frame */}
        <div className="gp-stage relative mx-auto w-full max-w-[340px] sm:max-w-[380px] lg:col-start-2 lg:row-start-1">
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
