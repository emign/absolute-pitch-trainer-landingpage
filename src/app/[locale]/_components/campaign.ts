"use client";

import { useSyncExternalStore } from "react";
import type { Campaign } from "../_dictionaries/config";

// Where did this visit come from? The pages are static, so the server always
// renders ct=website; after hydration the App Store links switch to the
// source's own campaign token. TikTok and Instagram open links in an in-app
// browser, so the UA is the best signal, the referrer and ?from= (set by the
// /tt and /ig redirects) are the fallbacks. Nothing is stored in cookies or
// storage: the result lives in this module, which survives client-side
// navigation (language switch) for the rest of the visit.

type State = {
  ct: Campaign;
  /** True only inside TikTok's in-app browser (UA), where the store hop can fail. */
  tiktokWebview: boolean;
  hintDismissed: boolean;
};

const SERVER_STATE: State = { ct: "website", tiktokWebview: false, hintDismissed: false };

const TIKTOK_UA = /BytedanceWebview|musical_ly|TikTok/i;
const INSTAGRAM_UA = /Instagram/i;
const FROM_VALUES: Record<string, Campaign> = { tiktok: "tiktok", instagram: "instagram" };

const hostIs = (host: string, domain: string) => host === domain || host.endsWith(`.${domain}`);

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
  const tiktokUa = TIKTOK_UA.test(ua);
  const ct: Campaign =
    from ??
    (tiktokUa || hostIs(host, "tiktok.com")
      ? "tiktok"
      : INSTAGRAM_UA.test(ua) || hostIs(host, "instagram.com")
        ? "instagram"
        : "website");
  return { ct, tiktokWebview: tiktokUa, hintDismissed: false };
}

let state: State | null = null;
const listeners = new Set<() => void>();

const getSnapshot = (): State => (state ??= detect());
const getServerSnapshot = (): State => SERVER_STATE;
const subscribe = (fn: () => void) => {
  listeners.add(fn);
  return () => void listeners.delete(fn);
};

/** Campaign state of this visit; the server and the hydration pass see "website". */
export function useCampaign(): State {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

export function dismissHint() {
  state = { ...getSnapshot(), hintDismissed: true };
  listeners.forEach((fn) => fn());
}
