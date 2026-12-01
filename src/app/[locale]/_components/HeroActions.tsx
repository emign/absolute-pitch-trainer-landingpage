"use client";

import { AppleIcon, ArrowRightIcon } from "./Icons";
import { WHO_DID_IT_URL } from "../_dictionaries/config";
import AppStoreLink from "./AppStoreLink";
import { useCampaign } from "./campaign";

type Props = {
  cta: string;
  secondary: string;
  play: string;
};

const PlayGlyph = ({ size }: { size: number }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="currentColor" aria-hidden>
    <path d="M3.5 1.8v12.4a.6.6 0 0 0 .92.5l9.6-6.2a.6.6 0 0 0 0-1L4.42 1.3a.6.6 0 0 0-.92.5Z" />
  </svg>
);

const PRIMARY =
  "gp-btn pulse-ring group inline-flex items-center gap-2.5 rounded-full bg-[var(--color-primary)] px-6 py-3.5 text-sm sm:text-base font-bold text-white shadow-2xl shadow-[var(--color-primary)]/40 hover:bg-[var(--color-primary-bright)] transition";
const QUIET =
  "gp-btn gp-btn--quiet inline-flex items-center gap-2.5 rounded-full border border-[var(--color-rule)] px-5 py-3.5 text-sm sm:text-base font-semibold text-[var(--color-text)] hover:bg-[var(--color-surface)] transition";
const TEXT_LINK =
  "gp-textlink text-sm font-semibold text-[var(--color-text)] underline decoration-[var(--color-text-muted)]/60 decoration-2 underline-offset-[5px] transition hover:decoration-[var(--color-secondary)]";

/**
 * The hero's actions. Everywhere the App Store button leads and "How it works" is a plain text link
 * (the game has its own band above the headline). Inside TikTok's in-app browser the App Store
 * cannot open, so after hydration the game becomes the primary action and the App Store button the
 * second one. The server markup is always the first variant.
 */
export default function HeroActions({ cta, secondary, play }: Props) {
  const { tiktokWebview } = useCampaign();
  return (
    <div className="mt-5 sm:mt-7 flex flex-wrap items-center gap-x-5 gap-y-3 sm:gap-x-6">
      {tiktokWebview ? (
        <a href={WHO_DID_IT_URL} hrefLang="en" className={PRIMARY}>
          <PlayGlyph size={16} />
          <span>{play}</span>
          <ArrowRightIcon size={18} className="transition group-hover:translate-x-0.5" />
        </a>
      ) : null}
      <AppStoreLink className={tiktokWebview ? QUIET : PRIMARY}>
        <AppleIcon size={20} />
        <span>{cta}</span>
        {tiktokWebview ? null : (
          <ArrowRightIcon size={18} className="transition group-hover:translate-x-0.5" />
        )}
      </AppStoreLink>
      <a href="#features" className={TEXT_LINK}>
        {secondary}
      </a>
    </div>
  );
}
