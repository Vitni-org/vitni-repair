import "server-only";
import { searchGuides } from "@/lib/guide-repository";
import { getLocalizedSectors } from "@/lib/catalog-localization";
import type { Locale } from "@/i18n/routing";

const origin = (process.env.PUBLIC_SITE_URL || "https://vitni.cc").replace(/\/$/, "");
const route = (locale: Locale, path: string) => `${origin}${locale === "fr" ? "/fr" : ""}${path}`;

function escapeXml(value: string) {
  return value.replace(/[<>&'"]/g, (char) => {
    switch (char) {
      case "<":
        return "&lt;";
      case ">":
        return "&gt;";
      case "&":
        return "&amp;";
      case "'":
        return "&apos;";
      default:
        return "&quot;";
    }
  });
}

async function readPublicGuides(locale: Locale) {
  const guides: Awaited<ReturnType<typeof searchGuides>>["items"] = [];
  try {
    let cursor: string | null = null;
    for (let pageCount = 0; pageCount < 5; pageCount += 1) {
      const page = await searchGuides({ limit: 24, cursor, locale });
      guides.push(...page.items);
      cursor = page.nextCursor;
      if (!cursor) break;
    }
  } catch {
    // The feed stays useful with curated guides while storage is unavailable.
  }
  return guides.filter((guide) => guide.visibility === "public");
}

// Guides carry no per-entry timestamps, so items intentionally omit pubDate.
export function rssAlternate(locale: Locale | string) {
  return { "application/rss+xml": locale === "fr" ? "/fr/feed.xml" : "/feed.xml" };
}
export async function createGuideFeed(locale: Locale = "en") {
  const guides = await readPublicGuides(locale);
  const sectors = getLocalizedSectors(locale);
  const feedUrl = route(locale, "/feed.xml");
  const french = locale === "fr";
  const items = guides.map((guide) => {
    const link = route(locale, `/guides/${guide.slug}/`);
    const category = sectors.find((sector) => sector.label === guide.sector)?.label;
    const levelText = guide.level ? `${french ? "Niveau" : "Level"}: ${guide.level}. ` : "";
    return [
      "    <item>",
      `      <title>${escapeXml(guide.title)}</title>`,
      `      <link>${escapeXml(link)}</link>`,
      `      <guid isPermaLink="true">${escapeXml(link)}</guid>`,
      `      <description>${escapeXml(`${levelText}${guide.desc}`)}</description>`,
      category ? `      <category>${escapeXml(category)}</category>` : null,
      "    </item>",
    ]
      .filter(Boolean)
      .join("\n");
  });
  const guideLibrary = french ? "Guides de réparation publics" : "Public repair guides";
  const description = french
    ? "Nouveaux guides de réparation pratique, niveau et durées estimés, publiés sur Vitni."
    : "New practical repair guides with estimated level and time, as published on Vitni.";
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(`Vitni — ${guideLibrary}`)}</title>
    <link>${escapeXml(route(locale, "/guides/"))}</link>
    <description>${escapeXml(description)}</description>
    <language>${french ? "fr-FR" : "en-GB"}</language>
    <atom:link href="${escapeXml(feedUrl)}" rel="self" type="application/rss+xml" />
${items.join("\n")}
  </channel>
</rss>`;
}
