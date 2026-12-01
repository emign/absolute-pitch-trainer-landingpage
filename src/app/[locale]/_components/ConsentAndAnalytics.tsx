"use client";

import { Analytics } from "@vercel/analytics/next";
import Script from "next/script";
import { useEffect, useState } from "react";
import type { Dictionary } from "../_dictionaries/types";
import { PRIVACY_URL } from "../_dictionaries/config";

/// DSGVO/TTDSG-konform: Vercel Analytics wird NUR geladen, nachdem
/// der Besucher explizit zugestimmt hat. Bis dahin zeigt ein
/// Consent-Banner. Die Entscheidung wird in localStorage persistiert
/// (`pitch-analytics-consent` = `accepted` | `declined`).
///
/// Was technisch passiert:
/// - "pending" (kein Eintrag): Banner sichtbar, kein Analytics-Script
/// - "accepted": <Analytics /> wird gerendert, Banner unsichtbar
/// - "declined": kein Analytics, Banner unsichtbar
///
/// Vercel Analytics setzt keine Cookies und keine persistenten
/// Browser-Identifier. Es verarbeitet aber HTTP-Anfragen serverseitig
/// (inkl. IP-Adresse, die täglich rotierend gehasht wird) — unter
/// strenger TTDSG-§-25-Auslegung gilt das als Zugriff auf das
/// Endgerät und ist daher einwilligungspflichtig.
///
/// Metricool (Web-Statistik für die Social-Kampagnen) läuft hinter
/// derselben Einwilligung: be.js lädt ein Zählpixel mit URL,
/// Fenstergröße und Referrer — ohne Cookies, aber mit IP an Metricool.

const METRICOOL_HASH = "320f5b03d48a333da37e687f96a0fdab";

declare global {
  interface Window {
    beTracker?: { t: (params: { hash: string }) => void };
  }
}

type Decision = "pending" | "accepted" | "declined";
const STORAGE_KEY = "pitch-analytics-consent";

type Props = {
  dict: Dictionary;
};

export default function ConsentAndAnalytics({ dict }: Props) {
  const [decision, setDecision] = useState<Decision>("pending");
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setHydrated(true);
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored === "accepted" || stored === "declined") {
        setDecision(stored);
      }
    } catch {
      // localStorage can throw in private-mode Safari etc. — treat as pending.
    }
  }, []);

  const decide = (value: "accepted" | "declined") => {
    try {
      localStorage.setItem(STORAGE_KEY, value);
    } catch {
      // Persist best-effort; the in-memory decision still applies for this session.
    }
    setDecision(value);
  };

  // Don't render anything during SSR/first paint to avoid hydration mismatch
  // (localStorage isn't available on the server).
  if (!hydrated) return null;

  return (
    <>
      {decision === "accepted" && (
        <>
          <Analytics />
          <Script
            src="https://tracker.metricool.com/resources/be.js"
            strategy="afterInteractive"
            onLoad={() => window.beTracker?.t({ hash: METRICOOL_HASH })}
          />
        </>
      )}
      {decision === "pending" && (
        <div className="fixed inset-x-0 bottom-0 z-50 px-1.5 pb-[max(0.25rem,env(safe-area-inset-bottom))] sm:px-6 sm:pb-3 pointer-events-none">
          <div
            role="dialog"
            aria-modal="false"
            aria-labelledby="consent-body"
            className="gp-card pointer-events-auto mx-auto flex max-w-6xl items-center gap-3 rounded-xl border border-[var(--color-rule)] bg-[var(--color-surface)]/95 backdrop-blur-md px-2.5 py-1.5 max-sm:gap-2 sm:gap-5 sm:px-5 sm:py-2 shadow-2xl"
          >
            <p id="consent-body" className="min-w-0 flex-1 text-[11px] leading-[1.28] text-[var(--color-text)] sm:text-[13px] sm:leading-snug">
              {dict.consent.body}{" "}
              <a
                href={PRIVACY_URL}
                target="_blank"
                rel="noopener"
                className="underline underline-offset-2 text-[var(--color-primary)] hover:text-[var(--color-primary-bright)]"
              >
                {dict.footer.privacy}
              </a>
              .
            </p>
            <div className="flex shrink-0 flex-col items-stretch gap-1.5 sm:flex-row sm:items-center sm:gap-2">
              <button
                onClick={() => decide("declined")}
                className="gp-btn gp-btn--quiet gp-btn--sm rounded-full border border-[var(--color-rule)] px-3 py-1.5 text-xs max-sm:min-h-[34px] max-sm:px-2! max-sm:py-1! max-sm:text-[11px]! sm:text-sm font-semibold text-[var(--color-text-muted)] hover:bg-[var(--color-bg-lift)] transition"
              >
                {dict.consent.decline}
              </button>
              <button
                onClick={() => decide("accepted")}
                className="gp-btn gp-btn--sm rounded-full bg-[var(--color-primary)] px-3 py-1.5 text-xs max-sm:min-h-[34px] max-sm:px-2! max-sm:py-1! max-sm:text-[11px]! sm:text-sm font-bold text-white shadow-lg shadow-[var(--color-primary)]/30 hover:bg-[var(--color-primary-bright)] transition"
              >
                {dict.consent.accept}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
