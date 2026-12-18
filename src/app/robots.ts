import type { MetadataRoute } from "next";

// Cloudflare's managed robots.txt is put in front of this one (its content
// signals and per-bot rules); this file adds what only the site knows: the
// sitemap and the unlinked test area.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/test/"] }],
    sitemap: "https://absolutepitchtrainer.app/sitemap.xml",
  };
}
