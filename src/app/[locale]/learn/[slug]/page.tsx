import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Link } from "@/i18n/navigation";
import { getLearningGuide, learningGuides } from "@/lib/learning-guides";
import { createBreadcrumbList, serializeJsonLd } from "@/lib/structured-data";

const origin = (process.env.PUBLIC_SITE_URL || "https://vitni.cc").replace(/\/$/, "");
const labels = (locale: string) =>
  locale === "fr"
    ? {
        home: "Accueil",
        hub: "Comprendre avant de réparer",
        answer: "En bref",
        steps: "Comment vérifier",
        questions: "Questions fréquentes",
        source: "Source et méthode",
        sourceNote:
          "Ce guide synthétise les consignes citées. Vérifiez toujours la notice du modèle concerné et les limites de sécurité avant d'agir.",
        repair: "Voir les étapes de réparation",
        breadcrumb: "Fil d'Ariane",
        published: "Publié le",
        expertReview: "Relu par un expert",
        sourceBased: "Guide fondé sur les sources citées",
        reviewStandards: "Comment les guides sont préparés",
      }
    : {
        home: "Home",
        hub: "Understand before you repair",
        answer: "Short answer",
        steps: "What to check",
        questions: "Common questions",
        source: "Source and method",
        sourceNote: "This guide summarises the linked instructions. Always check your exact model's manual and the safety limits before acting.",
        repair: "See repair steps",
        breadcrumb: "Breadcrumb",
        published: "Published",
        expertReview: "Expert reviewed",
        sourceBased: "Guide based on the cited sources",
        reviewStandards: "How guides are prepared",
      };

export function generateStaticParams() {
  return learningGuides.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }): Promise<Metadata> {
  const { locale, slug } = await params;
  const guide = getLearningGuide(slug);
  if (!guide) return { robots: { index: false, follow: false } };
  const french = locale === "fr";
  const text = guide[french ? "fr" : "en"];
  const path = `/learn/${slug}/`;
  return {
    title: `${text.title} | Vitni`,
    description: text.description,
    alternates: { canonical: french ? `/fr${path}` : path, languages: { en: path, fr: `/fr${path}`, "x-default": path } },
    openGraph: {
      type: "article",
      title: text.title,
      description: text.description,
      url: locale === "fr" ? `/fr${path}` : path,
      locale: locale === "fr" ? "fr_FR" : "en_GB",
    },
  };
}

export default async function LearningGuidePage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  const guide = getLearningGuide(slug);
  if (!guide) notFound();
  const language = locale === "fr" ? "fr" : "en";
  const text = guide[language];
  const c = labels(locale);
  const prefix = locale === "fr" ? "/fr" : "";
  const url = `${origin}${prefix}/learn/${slug}/`;
  const sources = [guide.source, ...(guide.additionalSources ?? [])];
  const datePublished = guide.datePublished;
  const formattedDate = datePublished
    ? new Intl.DateTimeFormat(language === "fr" ? "fr-FR" : "en-GB", { dateStyle: "long", timeZone: "UTC" }).format(new Date(datePublished))
    : undefined;
  const jsonLd = serializeJsonLd({
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${url}#article`,
        headline: text.title,
        description: text.description,
        url,
        mainEntityOfPage: url,
        inLanguage: locale,
        ...(datePublished ? { datePublished } : {}),
        author: { "@id": `${origin}/#organization` },
        publisher: { "@id": `${origin}/#organization` },
        citation: sources.map(({ url }) => url),
        about: text.sections.map(({ heading }) => heading),
      },
      createBreadcrumbList(origin, [
        { name: c.home, path: `${prefix}/` },
        { name: c.hub, path: `${prefix}/learn/` },
        { name: text.title, path: `${prefix}/learn/${slug}/` },
      ]),
    ],
  });
  return (
    <main id="content" className="learning-page learning-article">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
      <nav aria-label={c.breadcrumb} className="breadcrumb">
        <Link href="/">{c.home}</Link>
        <span aria-hidden="true">/</span>
        <Link href="/learn/">{c.hub}</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{text.title}</span>
      </nav>
      <article>
        <header className="learning-hero">
          <p className="eyebrow">{c.hub}</p>
          <h1>{text.title}</h1>
          <p>{text.description}</p>
          {datePublished && (
            <p className="learning-date">
              {c.published} <time dateTime={datePublished}>{formattedDate}</time>
            </p>
          )}
          <p className="guide-provenance">
            <strong>{guide.expertReviewed === true ? c.expertReview : c.sourceBased}</strong>
            <Link href="/repair-safety/">{c.reviewStandards} →</Link>
          </p>
        </header>
        <section className="learning-answer" aria-labelledby="learning-answer-heading">
          <h2 id="learning-answer-heading">{c.answer}</h2>
          <p>{text.answer}</p>
          <p className="learning-answer__source">
            {locale === "fr" ? "Source consultée" : "Source consulted"}:{" "}
            <a href={guide.source.url} rel="noopener noreferrer" target="_blank">
              {guide.source.publisher}
            </a>
          </p>
          {guide.relatedGuide && (
            <p className="learning-library-link">
              <Link href={`/guides/${guide.relatedGuide}/`}>{c.repair} →</Link>
            </p>
          )}
        </section>
        <section aria-labelledby="learning-checks-heading">
          <h2 id="learning-checks-heading">{c.steps}</h2>
          {text.sections.map((section) => (
            <div className="learning-section" key={section.heading}>
              <h3>{section.heading}</h3>
              <p>{section.text}</p>
            </div>
          ))}
        </section>
        <section aria-labelledby="learning-questions-heading">
          <h2 id="learning-questions-heading">{c.questions}</h2>
          {text.questions.map((item) => (
            <div className="learning-section" key={item.question}>
              <h3>{item.question}</h3>
              <p>{item.answer}</p>
            </div>
          ))}
        </section>
        <section className="learning-source" aria-labelledby="learning-source-heading">
          <h2 id="learning-source-heading">{c.source}</h2>
          <p>{c.sourceNote}</p>
          {sources.map((source) => (
            <p key={source.url}>
              <a href={source.url} rel="noopener noreferrer" target="_blank">
                {source.publisher}: {source.title} ↗
              </a>
            </p>
          ))}
        </section>
        {guide.relatedGuide && (
          <p className="learning-library-link">
            <Link href={`/guides/${guide.relatedGuide}/`}>{c.repair} →</Link>
          </p>
        )}
        {guide.relatedLinks?.map((link) => (
          <p className="learning-library-link" key={link.href}>
            <Link href={link.href}>{link[language]} →</Link>
          </p>
        ))}
      </article>
    </main>
  );
}
