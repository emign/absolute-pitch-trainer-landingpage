"use client";

import type { ReactNode } from "react";
import { appStoreDownloadUrl } from "../_dictionaries/config";
import { useCampaign } from "./campaign";

type Props = { className?: string; children: ReactNode };

/** App Store download link; the campaign token follows the visit's source (see campaign.ts). */
export default function AppStoreLink({ className, children }: Props) {
  const { ct } = useCampaign();
  return (
    <a href={appStoreDownloadUrl(ct)} target="_blank" rel="noopener" className={className}>
      {children}
    </a>
  );
}
