export type BreadcrumbEntry = { name: string; path: string };

const organizationDescription = "Practical repair guides and safe next steps for the things people use every day.";

export function serializeJsonLd(value: unknown) {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}

// Signatures accept plain route params (e.g. "fr" | "en" | raw strings) and
// branch on the two supported locales.
export function createOrganization(baseUrl: string, locale: string, withLogoAndDescription = false) {
  const siteUrl = baseUrl.replace(/\/$/, "");
  const localizedSiteUrl = locale === "fr" ? `${siteUrl}/fr/` : `${siteUrl}/`;
  return {
    "@type": "Organization",
    "@id": `${siteUrl}/#organization`,
    name: "Vitni",
    url: localizedSiteUrl,
    inLanguage: locale,
    ...(withLogoAndDescription ? { logo: { "@type": "ImageObject", url: `${siteUrl}/images/vitni-mark.svg` } } : {}),
    ...(withLogoAndDescription ? { description: organizationDescription } : {}),
  };
}

export function createBreadcrumbList(baseUrl: string, entries: BreadcrumbEntry[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: entries.map(({ name, path }, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name,
      item: new URL(path, baseUrl).href,
    })),
  };
}

export function createFaqPage(questions: readonly { question: string; answer: string }[]) {
  return {
    "@type": "FAQPage",
    mainEntity: questions.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };
}

export function createSearchAction(baseUrl: string, locale: string = "en") {
  const siteUrl = baseUrl.replace(/\/$/, "");
  return {
    "@type": "SearchAction",
    target: {
      "@type": "EntryPoint",
      urlTemplate: `${siteUrl}${locale === "fr" ? "/fr" : ""}/guides/?q={search_term_string}`,
    },
    "query-input": "required name=search_term_string",
  };
}

export function createSiteStructuredData(baseUrl: string, locale: "en" | "fr" = "en") {
  const siteUrl = baseUrl.replace(/\/$/, "");
  const localizedSiteUrl = locale === "fr" ? `${siteUrl}/fr/` : `${siteUrl}/`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      createOrganization(siteUrl, locale, true),
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        name: "Vitni",
        url: localizedSiteUrl,
        inLanguage: locale,
        publisher: { "@id": `${siteUrl}/#organization` },
        potentialAction: createSearchAction(siteUrl, locale),
      },
    ],
  };
}
