"use client";

import { useEffect, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import { WHO_DID_IT_URL } from "../_dictionaries/config";
import type { Campaign } from "../_dictionaries/config";

// Where did this visit come from? The pages are static, so the server always
// renders ct=website; after hydration the App Store links switch to the
// source's own campaign token. TikTok and Instagram open links in an in-app
// browser, so the UA is the best signal, the referrer and ?from= (set by the
// /tt and /ig redirects) are the fallbacks. Nothing is stored in cookies or
// storage: the result lives in this module, which survives client-side
// navigation (language switch) for the rest of the visit.
//
// TikTok's in-app browser on iOS does not open App Store links at all (no
// scheme, no target, no script navigation works). So there the App Store
// buttons open a card that tells the visitor how to get the app (StoreCard).
// Every other iOS in-app webview keeps the real link, but if the page is still
// in front of the visitor 1.5 s after the tap, the same card appears.

type State = {
  ct: Campaign;
  /** TikTok's in-app browser (UA, or iOS webview reached from TikTok): the store hop is known to fail. */
  tiktokWebview: boolean;
  /** Any iOS in-app webview (WKWebView without the Safari token), TikTok included. */
  webview: boolean;
};

const SERVER_STATE: State = { ct: "website", tiktokWebview: false, webview: false };

const TIKTOK_UA = /BytedanceWebview|ByteLocale|ByteFullLocale|musical_ly|TikTok|trill_/i;
const INSTAGRAM_UA = /Instagram/i;
const FROM_VALUES: Record<string, Campaign> = { tiktok: "tiktok", instagram: "instagram" };

const hostIs = (host: string, domain: string) => host === domain || host.endsWith(`.${domain}`);
// TikTok's link-safety redirector (www.tiktoklinksafety.eu, ...); no lookalikes.
const LINK_SAFETY_HOST = /^([a-z0-9-]+\.)*tiktoklinksafety\.(eu|com)$/;

/** iOS WKWebView: Safari and the other browsers carry a "Safari/" token, in-app webviews do not. */
const isIosWebview = (ua: string) => /iPhone|iPad|iPod/.test(ua) && /AppleWebKit/.test(ua) && !/Safari\//.test(ua);

function detect(): State {
  const ua = navigator.userAgent || "";
  let from: Campaign | undefined;
  let host = "";
  try {
    from = FROM_VALUES[new URLSearchParams(location.search).get("from") ?? ""];
    host = document.referrer ? new URL(document.referrer).hostname.toLowerCase() : "";
  } catch {
    /* malformed URL: treat as unknown */
  }
  const webview = isIosWebview(ua);
  const tiktokReferrer = hostIs(host, "tiktok.com") || LINK_SAFETY_HOST.test(host);
  const tiktokUa = TIKTOK_UA.test(ua);
  const ct: Campaign =
    from ??
    (tiktokUa || tiktokReferrer
      ? "tiktok"
      : INSTAGRAM_UA.test(ua) || hostIs(host, "instagram.com")
        ? "instagram"
        : "website");
  // ?from=tiktok counts like the referrer, but only in an iOS webview: real Safari with the param is a normal visit.
  return { ct, tiktokWebview: tiktokUa || ((tiktokReferrer || from === "tiktok") && webview), webview };
}

// ---- tiny external store (campaign state + the open card) ----

type CardState = { open: boolean; opener: HTMLElement | null };
const CLOSED: CardState = { open: false, opener: null };

let state: State | null = null;
let card: CardState = CLOSED;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((fn) => fn());
const subscribe = (fn: () => void) => {
  listeners.add(fn);
  return () => void listeners.delete(fn);
};

const getSnapshot = (): State => (state ??= detect());
const getServerSnapshot = (): State => SERVER_STATE;
const getCardSnapshot = (): CardState => card;
const getServerCardSnapshot = (): CardState => CLOSED;

/** Campaign state of this visit; the server and the hydration pass see "website". */
export function useCampaign(): State {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

export function useStoreCard(): CardState {
  return useSyncExternalStore(subscribe, getCardSnapshot, getServerCardSnapshot);
}

export function openStoreCard(opener: HTMLElement | null) {
  if (card.open) return;
  card = { open: true, opener };
  emit();
}

export function closeStoreCard() {
  if (!card.open) return;
  card = CLOSED;
  emit();
}

let netTimer: number | undefined;

/**
 * Safety net for in-app webviews that are not known to fail (Instagram, an
 * unknown TikTok UA): the real link was tapped; if the store did open, the page
 * is hidden, blurred or unloaded within a moment. If it is still visible after
 * 1.5 s, the hop failed silently and the card shows.
 */
export function armStoreNet(opener: HTMLElement | null) {
  window.clearTimeout(netTimer);
  let left = false;
  const leave = () => {
    left = true;
  };
  const stop = () => {
    document.removeEventListener("visibilitychange", leave);
    window.removeEventListener("pagehide", leave);
    window.removeEventListener("blur", leave);
  };
  document.addEventListener("visibilitychange", leave);
  window.addEventListener("pagehide", leave);
  window.addEventListener("blur", leave);
  netTimer = window.setTimeout(() => {
    stop();
    if (!left && document.visibilityState === "visible") openStoreCard(opener);
  }, 1500);
}

/**
 * Inside TikTok's in-app browser, keep ?from=tiktok in the address bar (path, hash and other
 * params untouched, history.state passed through so Next's router state stays intact). "Open in
 * browser" and "Open link" hand that URL to Safari, which then counts the visit as TikTok.
 * Runs again after every client-side navigation (language switch).
 */
export function useKeepTikTokSource() {
  const { tiktokWebview } = useCampaign();
  const pathname = usePathname();
  useEffect(() => {
    if (!tiktokWebview) return;
    try {
      const u = new URL(window.location.href);
      if (u.searchParams.has("from")) return;
      u.searchParams.set("from", "tiktok");
      window.history.replaceState(window.history.state, "", u.pathname + u.search + u.hash);
    } catch {
      /* ignore */
    }
  }, [tiktokWebview, pathname]);
}

/** Link to the game: in TikTok's in-app browser it carries ?from=tiktok so the game knows where the visit comes from. */
export function useGameHref(): string {
  const { tiktokWebview } = useCampaign();
  return tiktokWebview ? `${WHO_DID_IT_URL}?from=tiktok` : WHO_DID_IT_URL;
}
