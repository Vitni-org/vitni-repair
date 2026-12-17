import assert from "node:assert/strict";

const base = new URL(process.env.SEO_TEST_BASE_URL || "http://127.0.0.1:4174");
const expectedOrigin = new URL(process.env.PUBLIC_SITE_URL || base.origin).origin;
const canonicalUrl = (path) => new URL(path, expectedOrigin).href;
const request = async (path) => {
  const response = await fetch(new URL(path, base), {
    headers: { "Accept-Language": "en", "User-Agent": "Vitni SEO regression check" },
    redirect: "manual",
    signal: AbortSignal.timeout(30000),
  });
  assert.equal(response.status, 200, path + " must return HTTP 200 without redirects");
  return { response, body: await response.text() };
};
function tags(html, name) {
  return [...html.matchAll(new RegExp("<" + name + "\\b[^>]*>", "gi"))].map(([tag]) =>
    Object.fromEntries([...tag.matchAll(/([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g)].map(([, key, a, b]) => [key.toLowerCase(), a ?? b])),
  );
}
const paths = ["/", "/guides/", "/guides/bottle-lid-seal/", "/learn/why-bike-tyre-keeps-going-flat/"];
for (const path of paths) {
  for (const prefix of ["", "/fr"]) {
    const route = prefix + path;
    const { response, body } = await request(route);
    const links = tags(body, "link");
    const canonical = links.filter((link) => link.rel === "canonical");
    assert.equal(canonical.length, 1, route + " must have one canonical");
    assert.equal(canonical[0].href, canonicalUrl(route), route + " canonical");
    for (const [language, target] of [["en", path], ["fr", "/fr" + path]]) {
      assert.ok(links.some((link) => link.rel === "alternate" && link.hreflang === language && link.href === canonicalUrl(target)), route + " alternate " + language);
    }
    const robots = tags(body, "meta").filter((tag) => tag.name === "robots" || tag.name === "googlebot");
    assert.ok(!robots.some((tag) => /\bnoindex\b/i.test(tag.content || "")), route + " must be indexable");
    assert.ok(!/\bnoindex\b/i.test(response.headers.get("x-robots-tag") || ""), route + " must be indexable in HTTP headers");
  }
}
const { body: sitemap } = await request("/sitemap.xml");
const locations = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, value]) => value);
assert.ok(locations.length > 10, "sitemap should expose the public catalogue");
assert.equal(new Set(locations).size, locations.length, "duplicate sitemap locations");
for (const path of paths) {
  for (const prefix of ["", "/fr"]) {
    assert.ok(locations.includes(canonicalUrl(prefix + path)), "missing sitemap entry " + prefix + path);
  }
}
for (const location of locations) {
  const url = new URL(location);
  assert.equal(url.origin, expectedOrigin, "unexpected sitemap origin");
  assert.ok(!url.search && !url.hash && !/\/(?:repairs|api)\//.test(url.pathname), "nonpublic or parameterized sitemap URL");
}
const { body: robots } = await request("/robots.txt");
assert.ok(robots.includes(canonicalUrl("/sitemap.xml")), "robots.txt must advertise sitemap");
const { body: llms } = await request("/llms.txt");
assert.ok(llms.includes(canonicalUrl("/guides/")), "agent index must link to public library");
assert.ok(!/https?:\/\/[^\s)]+\/repairs\/[^)\s]+/.test(llms), "agent index exposes a private repair route");
console.log("SEO smoke checks passed for " + locations.length + " sitemap locations.");
