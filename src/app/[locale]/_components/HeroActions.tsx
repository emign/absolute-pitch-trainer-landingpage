"use client";

import { AppleIcon, ArrowRightIcon } from "./Icons";
import { WHO_DID_IT_URL } from "../_dictionaries/config";
import AppStoreLink from "./AppStoreLink";
import { useCampaign } from "./campaign";

type Props = {
  cta: string;
  secondary: string;
  play: string;
  playLink: string;
};

const PlayGlyph = ({ size }: { size: number }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="currentColor" aria-hidden>
    <path d="M3.5 1.8v12.4a.6.6 0 0 0 .92.5l9.6-6.2a.6.6 0 0 0 0-1L4.42 1.3a.6.6 0 0 0-.92.5Z" />
  </svg>
);

const PRIMARY =
  "gp-btn pulse-ring group inline-flex items-center gap-2.5 rounded-full bg-[var(--color-primary)] px-6 py-3.5 text-sm sm:text-base font-bold text-white shadow-2xl shadow-[var(--color-primary)]/40 hover:bg-[var(--color-primary-bright)] transition";
const SECONDARY =
  "gp-btn gp-btn--quiet inline-flex items-center gap-1.5 rounded-full border border-[var(--color-rule)] px-5 py-3.5 text-sm font-semibold text-[var(--color-text)] hover:bg-[var(--color-surface)] transition";
const QUIET = SECONDARY.replace("gap-1.5", "gap-2.5").replace("text-sm", "text-sm sm:text-base");
const SMALL =
  "gp-btn gp-btn--sm gp-btn--quiet inline-flex items-center gap-2 rounded-full border border-[var(--color-rule)] px-4 py-2 text-sm font-semibold text-[var(--color-text)] transition hover:bg-[var(--color-surface)]";

/**
 * The hero's actions. Everywhere the App Store button leads and the game is a small link below.
 * Inside TikTok's in-app browser the App Store cannot open, so after hydration the game becomes
 * the primary action and the App Store button the second one; the slot count stays the same so
 * nothing below moves much. The server markup is always the first variant.
 */
export default function HeroActions({ cta, secondary, play, playLink }: Props) {
  const { tiktokWebview } = useCampaign();
  return (
    <>
      <div className="mt-9 flex flex-wrap items-center gap-3 sm:gap-4">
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
        {tiktokWebview ? null : (
          <a href="#features" className={SECONDARY}>
            {secondary}
          </a>
        )}
      </div>

      {tiktokWebview ? (
        <a href="#features" className={`${SMALL} mt-5`}>
          {secondary}
        </a>
      ) : (
        <a href={WHO_DID_IT_URL} hrefLang="en" className={`${SMALL} mt-5`}>
          <PlayGlyph size={12} />
          {playLink}
        </a>
      )}
    </>
  );
}
