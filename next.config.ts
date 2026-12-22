import type { NextConfig } from "next";
import path from "node:path";

// Short, typeable links for the video channels (links in Shorts/Reels
// descriptions are not clickable). Each one lands in the App Store with
// its own campaign token: App Store Connect → Analytics → Campaigns.
const APP_STORE_CAMPAIGN_LINK = (ct: string) =>
  `https://apps.apple.com/app/apple-store/id6762354184?pt=117720297&ct=${ct}&mt=8`;
const SOCIAL_LINKS = { yt: "youtube", tt: "tiktok", ig: "instagram" };

// TikTok's and Instagram's in-app browsers do not hand a redirect to
// apps.apple.com over to the App Store. For those user agents /tt and /ig land
// on the homepage instead (?from= keeps the campaign for the App Store
// buttons there, see _components/campaign.ts); a real button tap does the hop.
// Everyone else keeps the plain 307 to the App Store. /yt is unchanged.
const IN_APP_UA = ".*(BytedanceWebview|ByteLocale|ByteFullLocale|musical_ly|TikTok|tiktok|trill_|Instagram).*";
const IN_APP_LINKS = { tt: "tiktok", ig: "instagram" } as const;

const nextConfig: NextConfig = {
  reactStrictMode: true,
  async redirects() {
    const inApp = Object.entries(IN_APP_LINKS).map(([path, from]) => ({
      source: `/${path}`,
      has: [{ type: "header" as const, key: "user-agent", value: IN_APP_UA }],
      destination: `/en?from=${from}`,
      permanent: false,
    }));
    const direct = Object.entries(SOCIAL_LINKS).map(([path, ct]) => ({
      source: `/${path}`,
      destination: APP_STORE_CAMPAIGN_LINK(ct),
      permanent: false,
    }));
    return [
      ...inApp,
      ...direct,
      // The game is public at /who-did-it (rewrite below); one URL only.
      { source: "/who-did-it.html", destination: "/who-did-it", permanent: true },
      // Former diagnosis page; the TikTok profile link may still point here.
      { source: "/test/tt", destination: "/en?from=tiktok", permanent: false },
    ];
  },
  // Unlinked test area: static pages in public/test (built in web-test/ of the app repo).
  async rewrites() {
    return [
      { source: "/test/wer-wars", destination: "/test/wer-wars.html" },
      // Browser game "Who did it?": static file public/who-did-it.html.
      { source: "/who-did-it", destination: "/who-did-it.html" },
    ];
  },
  async headers() {
    return [
      // Universal Links for the book's QR codes. The file has no extension, so
      // the type is set here; Apple fetches it without following redirects.
      {
        source: "/.well-known/apple-app-site-association",
        headers: [{ key: "Content-Type", value: "application/json" }],
      },
      {
        source: "/test/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },
  // Pin Turbopack to this directory; the repo root contains another lockfile
  // (marketing-screenshots/) and Next would otherwise pick the wrong one.
  turbopack: {
    root: path.resolve(__dirname),
  },
};

export default nextConfig;
