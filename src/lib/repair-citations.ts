import type { GuideResearchSource, RepairGuide } from "@/lib/content";
import { learningGuides } from "@/lib/learning-guides";

// Use the same public citation set for visible HTML, structured data and agent exports.
export function getRepairCitations(guide: Pick<RepairGuide, "slug" | "source" | "sources">): GuideResearchSource[] {
  const sources = [...(guide.sources ?? [])];
  if (guide.source === "curated") {
    for (const article of learningGuides.filter((item) => item.relatedGuide === guide.slug)) {
      sources.push(article.source, ...(article.additionalSources ?? []));
    }
  }
  const unique = new Map<string, GuideResearchSource>();
  for (const source of sources) {
    try {
      const url = new URL(source.url);
      if (url.protocol !== "https:" && url.protocol !== "http:") continue;
      if (url.username || url.password || !source.title.trim() || !source.publisher.trim()) continue;
      if (!unique.has(url.href)) unique.set(url.href, { ...source, url: url.href });
    } catch {
      // Ignore malformed citation records.
    }
  }
  return [...unique.values()];
}
