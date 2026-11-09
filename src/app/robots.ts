import type { MetadataRoute } from "next";

const base = process.env.PUBLIC_SITE_URL || "https://vitni.cc";

// Search engine crawlers.
const searchEngines = ["Googlebot", "Bingbot", "YandexBot", "Applebot"];

// AI assistants that index site content to answer questions or browse with a
// user identity. See /llms.txt for the agent-facing content index.
const aiCrawlers = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "Google-Extended",
  "ClaudeBot",
  "Claude-User",
  "Claude-SearchBot",
  "Meta-ExternalAgent",
  "Meta-ExternalSearch",
  "PerplexityBot",
  "Perplexity-User",
  "Apple-Extended",
  "Amazonbot",
];

const crawlerRules = [...searchEngines, ...aiCrawlers, "*"].map((userAgent) => ({
  userAgent,
  allow: "/",
  disallow: ["/api/"],
}));

export default function robots(): MetadataRoute.Robots {
  return {
    rules: crawlerRules,
    sitemap: `${base.replace(/\/$/, "")}/sitemap.xml`,
    host: base.replace(/\/$/, ""),
  };
}
