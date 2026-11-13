import type { Metadata } from "next";
import { Anton, Plus_Jakarta_Sans, Rokkitt } from "next/font/google";
import "./globals.css";

const font = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

// Gig Poster look only (see globals.css): the house style sets loud lines in
// Futura Condensed ExtraBold and sentences in Rockwell Bold. Both ship with
// Apple devices and are used from there; Anton and Rokkitt are the web
// fallbacks for everyone else. Exposed as CSS variables on <html> (the
// font stacks in globals.css are defined there too), never as a class.
const posterFont = Anton({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
  variable: "--font-anton",
});
const slabFont = Rokkitt({
  subsets: ["latin"],
  weight: ["500", "700"],
  display: "swap",
  variable: "--font-rokkitt",
});

export const metadata: Metadata = {
  title: "Absolute Pitch Trainer — Hear the note. Name the note.",
  description:
    "The ear-training app for adult musicians who never gave up on perfect pitch. Nine difficulty levels, a daily challenge, and a science-backed approach you can actually keep.",
  metadataBase: new URL("https://absolutepitchtrainer.app"),
  openGraph: {
    title: "Absolute Pitch Trainer",
    description: "Hear the note. Name the note.",
    type: "website",
    images: ["/app-icon.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Absolute Pitch Trainer",
    description: "Hear the note. Name the note.",
    images: ["/app-icon.png"],
  },
  // Safari on iOS reads this and shows the native install banner —
  // zero-click path from web visit to App Store sheet.
  other: {
    // affiliate-data carries the campaign tokens, so installs from the
    // banner count towards the "website" campaign as well.
    "apple-itunes-app": "app-id=6762354184, affiliate-data=pt=117720297&ct=website",
  },
  // Favicon + apple-touch are picked up from src/app/icon.png and
  // src/app/apple-icon.png via the Next.js file convention.
};

// Runs synchronously before paint so the chosen palette is in place
// for the first frame — no flash of default theme. Also swaps the
// favicon <link> so returning visitors who saved e.g. tube-glow see
// the matching app-icon in the browser tab right away. Kept inline
// + minified by hand so it's a single tag, no bundler indirection.
const paletteInit = `(function(){try{var k='pitch-palette';var v=localStorage.getItem(k);var allow=['gig-poster','jukebox-chrome','tube-glow','reel-to-reel','rainbow-pride'];if(v&&allow.indexOf(v)>=0){document.documentElement.dataset.palette=v;requestAnimationFrame(function(){var u='/app-icons/'+v+'.png?v='+v;var l=document.querySelector('link[rel=\\\"icon\\\"]');if(l)l.href=u;var a=document.querySelector('link[rel=\\\"apple-touch-icon\\\"]');if(a)a.href=u;});}}catch(e){}})();`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    // data-palette is the default look (Gig Poster); the script above swaps
    // it before paint for visitors who saved another one.
    <html
      lang="en"
      data-palette="gig-poster"
      className={`${posterFont.variable} ${slabFont.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: paletteInit }} />
      </head>
      <body className={`${font.className} grain`}>{children}</body>
    </html>
  );
}
