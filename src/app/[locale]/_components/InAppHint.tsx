"use client";

import { dismissHint, useCampaign } from "./campaign";

type Props = { text: string; dismissLabel: string };

/**
 * TikTok's in-app browser often refuses to hand over to the App Store. Only
 * there (UA match, never on the server) a small dismissible note says how to
 * get out. Dismissal is kept in memory for the visit, not in storage.
 */
export default function InAppHint({ text, dismissLabel }: Props) {
  const { tiktokWebview, hintDismissed } = useCampaign();
  if (!tiktokWebview || hintDismissed) return null;
  return (
    <p
      role="note"
      className="gp-card gp-card--paper mt-4 flex max-w-md items-start gap-3 rounded-xl border border-[var(--color-rule)] bg-[var(--color-surface)] py-2.5 pl-3.5 pr-2 text-[13px] leading-snug text-[var(--color-text-muted)]"
    >
      <span className="flex-1">{text}</span>
      <button
        type="button"
        onClick={dismissHint}
        aria-label={dismissLabel}
        className="-my-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full text-base font-bold leading-none text-[var(--color-text)] hover:bg-[var(--color-rule)]/50"
      >
        <span aria-hidden>×</span>
      </button>
    </p>
  );
}
