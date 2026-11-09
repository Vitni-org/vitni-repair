import { createGuideFeed } from "@/lib/guide-feed";

export const runtime = "nodejs";

export async function GET() {
  const body = await createGuideFeed("en");
  return new Response(body, {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8", "Cache-Control": "public, s-maxage=300, stale-while-revalidate=3600" },
  });
}
