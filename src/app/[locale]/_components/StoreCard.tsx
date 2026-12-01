"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import type { Locale } from "../_dictionaries/config";
import type { Dictionary } from "../_dictionaries/types";
import { closeStoreCard, useCampaign, useKeepTikTokSource, useStoreCard } from "./campaign";
import PaletteIcon from "./PaletteIcon";

const APP_NAME = "Absolute Pitch Trainer";
const SITE = "https://www.absolutepitchtrainer.app";

type Props = { locale: Locale; strings: Dictionary["storeCard"] };
type Kind = "name" | "link";

/** Clipboard API first, then the old execCommand route through a throw-away textarea. */
function execCopy(text: string, host: HTMLElement): boolean {
  const prev = document.activeElement as HTMLElement | null;
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.setAttribute("aria-hidden", "true");
  ta.style.cssText = "position:fixed;top:0;left:0;width:1px;height:1px;opacity:0;font-size:16px;";
  host.appendChild(ta);
  let ok = false;
  try {
    ta.focus();
    ta.select();
    ta.setSelectionRange(0, text.length);
    ok = document.execCommand("copy");
  } catch {
    ok = false;
  }
  ta.remove();
  try {
    prev?.focus();
  } catch {
    /* ignore */
  }
  return ok;
}

/**
 * "Get the app" card for browsers that cannot open the App Store (TikTok's in-app
 * browser, or any iOS webview where the tap visibly did nothing). Lives in a portal
 * on <body>; renders nothing until opened, so server and hydration markup are empty.
 */
export default function StoreCard(props: Props) {
  useKeepTikTokSource();
  const { open } = useStoreCard();
  if (!open || typeof document === "undefined") return null;
  return createPortal(<Card {...props} />, document.body);
}

function Card({ locale, strings: s }: Props) {
  const { opener } = useStoreCard();
  const { ct, tiktokWebview } = useCampaign();
  const titleId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const manualRef = useRef<HTMLInputElement>(null);
  const timer = useRef<number | undefined>(undefined);
  const [done, setDone] = useState<Kind | null>(null);
  const [manual, setManual] = useState<string | null>(null);
  const [nudge, setNudge] = useState(0);

  const tt = tiktokWebview;
  const from = tt ? "?from=tiktok" : ct === "tiktok" || ct === "instagram" ? `?from=${ct}` : "";
  const link = `${SITE}/${locale}${from}`;
  const why = tiktokWebview || ct === "tiktok" ? s.blockedTikTok : s.blockedOther;

  // Modal: lock scroll, make everything else inert, focus in, give focus back.
  useEffect(() => {
    const root = rootRef.current!;
    const others = Array.from(document.body.children).filter((el) => el !== root) as HTMLElement[];
    const wasInert = others.map((el) => el.inert);
    others.forEach((el) => (el.inert = true));
    const html = document.documentElement;
    const overflow = html.style.overflow;
    html.style.overflow = "hidden";
    dialogRef.current?.querySelector<HTMLElement>("[data-first]")?.focus();
    return () => {
      others.forEach((el, i) => (el.inert = wasInert[i]));
      html.style.overflow = overflow;
      window.clearTimeout(timer.current);
      if (opener && document.contains(opener)) opener.focus();
    };
  }, [opener]);

  useEffect(() => {
    if (manual !== null) {
      manualRef.current?.focus();
      manualRef.current?.select();
    }
  }, [manual]);

  const copy = useCallback(
    async (kind: Kind) => {
      const text = kind === "name" ? APP_NAME : link;
      let ok = false;
      try {
        if (navigator.clipboard?.writeText) {
          await navigator.clipboard.writeText(text);
          ok = true;
        }
      } catch {
        /* denied or blocked: fall through */
      }
      if (!ok && dialogRef.current) ok = execCopy(text, dialogRef.current);
      window.clearTimeout(timer.current);
      if (ok) {
        setManual(null);
        setDone(kind);
        timer.current = window.setTimeout(() => setDone(null), 2200);
      } else {
        setDone(null);
        setManual(text);
      }
    },
    [link],
  );

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      e.preventDefault();
      e.stopPropagation();
      closeStoreCard();
      return;
    }
    if (e.key !== "Tab") return;
    const f = Array.from(
      dialogRef.current!.querySelectorAll<HTMLElement>("button, input, [href]"),
    ).filter((el) => !(el as HTMLButtonElement).disabled);
    if (!f.length) return;
    const first = f[0];
    const last = f[f.length - 1];
    const active = document.activeElement;
    if (e.shiftKey && (active === first || !dialogRef.current!.contains(active))) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && (active === last || !dialogRef.current!.contains(active))) {
      e.preventDefault();
      first.focus();
    }
  };

  const btn =
    "gp-btn sc-btn inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full bg-[var(--color-primary)] px-4 py-3 text-sm font-bold text-white transition hover:bg-[var(--color-primary-bright)]";
  const btnQuiet =
    "gp-btn gp-btn--quiet sc-btn inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full border border-[var(--color-rule)] px-4 py-3 text-sm font-bold text-[var(--color-text)] transition hover:bg-[var(--color-bg-lift)]";

  const btnMini = btn.replace("min-h-12", "min-h-11").replace("py-3", "py-2");
  const btnMiniQuiet = btnQuiet.replace("min-h-12", "min-h-11").replace("py-3", "py-2");

  return (
    <div ref={rootRef} className="sc-backdrop" onPointerDown={(e) => e.target === e.currentTarget && closeStoreCard()}>
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onKeyDown={onKeyDown}
        className={`sc-card${tt ? " sc-card--tt" : ""} gp-card gp-card--paper relative w-full max-w-[26rem] rounded-3xl border border-[var(--color-rule)] bg-[var(--color-surface)] text-[var(--color-text)]`}
      >
        <button type="button" onClick={closeStoreCard} aria-label={s.close} className="sc-x gp-btn gp-btn--sm gp-btn--quiet">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" aria-hidden>
            <path d="M5 5l14 14M19 5L5 19" />
          </svg>
        </button>

        <h2 id={titleId} className="headline sc-title">
          {s.title}
        </h2>
        <p className="sc-why gp-body text-[var(--color-text-muted)]">{why}</p>

        {tt ? (
          <>
            {/* A real link: a short tap only nudges, press and hold gives the iOS menu with "Open link". */}
            <a
              data-first
              href={link}
              className={`sc-hold${nudge ? " is-nudged" : ""}`}
              onClick={(e) => {
                e.preventDefault();
                setNudge((n) => n + 1);
              }}
            >
              <span key={nudge} className="sc-hold-in">
              <span className="sc-finger" aria-hidden>
                <span className="sc-ring" />
                <svg viewBox="0 0 48 56" width="44" height="52">
                  <path
                    d="M16 29V10.5a5 5 0 0 1 10 0V24l2.2-.7a4.2 4.2 0 0 1 5 2.4l.4.9 1.6-.4a4.2 4.2 0 0 1 4.8 2.7l.5 1.5 1.2-.2a4.2 4.2 0 0 1 4.7 4.1V41c0 7.5-5.5 13-13 13h-6.5c-5 0-8-2-10.8-6.2L6 38.600a3.800 3.800 0 0 1 6.200-4.400L16 38.600z"
                    fill="#fff"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <span className="sc-hold-t">
                <strong>{s.ttHold}</strong>
                <span role="status" aria-live="polite" className="sc-hold-s">
                  {nudge ? s.ttNudge : s.ttHoldSub}
                </span>
              </span>
              </span>
            </a>
            <p className="sc-alt gp-body">{rich(s.ttAlt)}</p>
            <div className="sc-or" aria-hidden>
              <span>{s.ttOr}</span>
            </div>
            <div className="sc-search sc-search--mini">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden>
                <circle cx="10.5" cy="10.5" r="6.5" />
                <path d="M15.5 15.5 21 21" />
              </svg>
              <span className="sc-icon">
                <PaletteIcon sizes="32px" className="object-cover" />
              </span>
              <strong className="sc-name">{APP_NAME}</strong>
            </div>
          </>
        ) : (
          <>
        <ol className="sc-steps">
          <li>
            <span className="sc-n" aria-hidden>
              1
            </span>
            <span className="gp-body">{s.step1}</span>
          </li>
          <li>
            <span className="sc-n" aria-hidden>
              2
            </span>
            <div className="min-w-0 flex-1">
              <span className="gp-body">{s.step2}</span>
              <div className="sc-search">
                <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden>
                  <circle cx="10.5" cy="10.5" r="6.5" />
                  <path d="M15.5 15.5 21 21" />
                </svg>
                <span className="sc-icon">
                  <PaletteIcon sizes="40px" className="object-cover" />
                </span>
                <strong className="sc-name">{APP_NAME}</strong>
              </div>
            </div>
          </li>
        </ol>
          </>
        )}

        <div className="sc-btns">
          <button type="button" data-first={tt ? undefined : true} onClick={() => copy("name")} className={tt ? btnMini : btn}>
            {done === "name" ? <Check /> : null}
            {done === "name" ? s.copied : s.copyName}
          </button>
          <button type="button" onClick={() => copy("link")} className={tt ? btnMiniQuiet : btnQuiet}>
            {done === "link" ? <Check /> : null}
            {done === "link" ? s.copied : s.copyLink}
          </button>
        </div>
        <p className="sc-status" role="status" aria-live="polite">
          {done ? s.copied : ""}
        </p>

        {manual !== null ? (
          <div className="sc-manual">
            <label className="gp-body">
              <span>{s.manual}</span>
              <input
                ref={manualRef}
                readOnly
                value={manual}
                aria-label={s.fieldLabel}
                onFocus={(e) => e.currentTarget.select()}
              />
            </label>
          </div>
        ) : tt ? null : (
          <p className="sc-hint gp-body text-[var(--color-text-muted)]">{s.linkHint}</p>
        )}
      </div>
    </div>
  );
}

/** "{k}" becomes the ••• key cap, "{b}…{/b}" bold. */
function rich(text: string) {
  return text.split(/(\{k\}|\{b\}.*?\{\/b\})/g).map((part, i) =>
    part === "{k}" ? (
      <kbd key={i} className="sc-key" aria-label="•••">
        •••
      </kbd>
    ) : part.startsWith("{b}") ? (
      <strong key={i}>{part.slice(3, -4)}</strong>
    ) : (
      part
    ),
  );
}

function Check() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M4.5 12.5l5 5L19.5 7" />
    </svg>
  );
}
