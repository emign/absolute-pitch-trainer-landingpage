"use client";

import type { ReactNode } from "react";
import { useGameHref } from "./campaign";

/** Plain link to the (English, static) game; gets ?from=tiktok after hydration inside TikTok's in-app browser. */
export default function GameLink({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <a href={useGameHref()} hrefLang="en" className={className}>
      {children}
    </a>
  );
}
