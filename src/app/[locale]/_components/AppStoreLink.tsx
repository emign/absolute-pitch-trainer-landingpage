"use client";

import type { ReactNode } from "react";
import { appStoreDownloadUrl, type Campaign } from "../_dictionaries/config";
import { armStoreNet, openStoreCard, useCampaign } from "./campaign";

type Props = {
  className?: string;
  children: ReactNode;
  /** Campaign for a plain web visit (default "website"); TikTok/Instagram visits keep their own. */
  webCampaign?: Campaign;
};

/**
 * App Store download link; the campaign token follows the visit's source (see campaign.ts).
 * Inside TikTok's in-app browser the link cannot work, so it is a button that opens the
 * "how to get the app" card instead. Other iOS in-app webviews keep the link and show the
 * card only if the tap visibly did nothing. The server always renders the plain link.
 */
export default function AppStoreLink({ className, children, webCampaign }: Props) {
  const { ct: sourceCt, tiktokWebview, webview } = useCampaign();
  const ct = sourceCt === "website" && webCampaign ? webCampaign : sourceCt;
  if (tiktokWebview) {
    return (
      <button
        type="button"
        aria-haspopup="dialog"
        className={className}
        onClick={(e) => openStoreCard(e.currentTarget)}
      >
        {children}
      </button>
    );
  }
  return (
    <a
      href={appStoreDownloadUrl(ct)}
      target="_blank"
      rel="noopener"
      className={className}
      onClick={webview ? (e) => armStoreNet(e.currentTarget) : undefined}
    >
      {children}
    </a>
  );
}
