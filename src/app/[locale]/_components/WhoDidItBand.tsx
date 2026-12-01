import Image from "next/image";
import { WHO_DID_IT_URL } from "../_dictionaries/config";
import type { Dictionary } from "../_dictionaries/types";

type Props = { dict: Dictionary };

/**
 * Poster band above the hero headline: the free browser game, one tap away.
 * The whole band is one plain <a> (the game is a static file behind a rewrite and English-only,
 * so no next/link and hrefLang="en"). The picture is decorative (alt=""), the link's name is the
 * visible text. Fixed sizes live in CSS (.wb in globals.css), so nothing shifts.
 */
export default function WhoDidItBand({ dict }: Props) {
  const t = dict.whoDidIt;
  return (
    <a href={WHO_DID_IT_URL} hrefLang="en" className="wb group">
      <span className="wb-shot">
        <Image
          src="/who-did-it-band.jpg"
          alt=""
          width={560}
          height={376}
          sizes="(min-width: 768px) 156px, 128px"
          priority
          className="wb-img"
        />
      </span>
      <span className="wb-text">
        <span className="wb-label">{t.eyebrow}</span>
        <span className="wb-title headline">{t.title}</span>
      </span>
      <span className="wb-sub">{t.sub}</span>
      <span className="wb-play">
        <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" aria-hidden>
          <path d="M3.5 1.8v12.4a.6.6 0 0 0 .92.5l9.6-6.2a.6.6 0 0 0 0-1L4.42 1.3a.6.6 0 0 0-.92.5Z" />
        </svg>
        <span>{t.button}</span>
      </span>
    </a>
  );
}
