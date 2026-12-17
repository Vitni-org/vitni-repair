import type { Metadata } from "next";
import { rssAlternate } from "@/lib/guide-feed";
import { Link } from "@/i18n/navigation";
import { getTranslations } from "next-intl/server";
import { ArrowRight, ArrowUpLeft, ShieldCheck } from "lucide-react";
import { notFound } from "next/navigation";
import { GuideCard } from "@/components/guide-card";
import { buttonVariants } from "@/components/ui/button";
import { getRepairSector, repairSectors } from "@/lib/repair-sectors";
import { getLocalizedSectors } from "@/lib/catalog-localization";
import { searchGuides } from "@/lib/guide-repository";
import { learningGuides } from "@/lib/learning-guides";
import { getCuratedGuide } from "@/lib/content";
import { createBreadcrumbList, createFaqPage, createOrganization, serializeJsonLd } from "@/lib/structured-data";

export const runtime = "nodejs";

export function generateStaticParams() {
  return repairSectors.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }): Promise<Metadata> {
  const { slug, locale } = await params;
  const canonical = getRepairSector(slug);
  const sector = getLocalizedSectors(locale).find((item) => item.slug === slug);
  if (!canonical || !sector)
    return { title: await (await getTranslations({ locale, namespace: "sectorPage" }))("notFound"), robots: { index: false, follow: false } };
  const t = await getTranslations({ locale, namespace: "sectorPage" });
  const prefix = locale === "fr" ? "/fr" : "";
  const title = t("metaTitle", { sector: sector.label });
  const description = t("metaDescription", { sector: sector.label.toLowerCase() });
  const path = `/guides/sector/${slug}/`;
  return {
    title,
    description,
    alternates: {
      canonical: `${prefix}${path}`,
      languages: { en: path, fr: `/fr${path}`, "x-default": path },
      types: rssAlternate(locale),
    },
    openGraph: {
      type: "website",
      title,
      description,
      url: `${prefix}${path}`,
      images: [{ url: "/images/og/repairlens-share.png", alt: locale === "fr" ? "Vitni, votre compagnon réparation" : "Vitni repair guides" }],
    },
    twitter: { card: "summary_large_image", title, description, images: ["/images/og/repairlens-share.png"] },
  };
}

export default async function RepairSectorPage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { slug, locale } = await params;
  const canonicalSector = getRepairSector(slug);
  const sector = getLocalizedSectors(locale).find((item) => item.slug === slug);
  if (!canonicalSector || !sector) notFound();
  const language = locale === "fr" ? "fr" : "en";
  const sectorAdvice = learningGuides.filter(
    (guide) => (guide.sector ?? (guide.relatedGuide ? getCuratedGuide(guide.relatedGuide)?.sector : undefined)) === canonicalSector.label,
  );
  const t = await getTranslations({ locale, namespace: "sectorPage" });
  const common = await getTranslations({ locale, namespace: "common" });
  const page = await searchGuides({ sector: canonicalSector.label, limit: 24, locale });
  const prefix = locale === "fr" ? "/fr" : "";
  const base = (process.env.PUBLIC_SITE_URL || "https://vitni.cc").replace(/\/$/, "");
  const jsonLd = serializeJsonLd({
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        name: t("metaTitle", { sector: sector.label }),
        description: sector.description,
        relatedLink: sectorAdvice.map((guide) => `${base}${prefix}/learn/${guide.slug}/`),
        url: `${base}${prefix}/guides/sector/${slug}/`,
        inLanguage: locale,
        mainEntity: {
          "@type": "ItemList",
          itemListElement: page.items.map((guide, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: guide.title,
            url: `${base}${prefix}/guides/${guide.slug}/`,
          })),
        },
      },
      createBreadcrumbList(base, [
        { name: common("home"), path: `${prefix}/` },
        { name: t("allSectors"), path: `${prefix}/guides/` },
        { name: sector.label, path: `${prefix}/guides/sector/${slug}/` },
      ]),
      createFaqPage(sector.questions),
      createOrganization(base, locale),
    ],
  });

  return (
    <main className="sector-page" id="content">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
      <nav aria-label={t("allSectors")} className="breadcrumb">
        <Link href="/">{common("home")}</Link>
        <span aria-hidden="true">/</span>
        <Link href="/guides/">{t("allSectors")}</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{sector.label}</span>
      </nav>
      <header className="sector-page__hero">
        <Link className="sector-page__back" href="/guides/">
          <ArrowUpLeft aria-hidden="true" /> {t("allSectors")}
        </Link>
        <p className="eyebrow">{t("available", { count: page.total })}</p>
        <h1>{sector.label}</h1>
        <p>{sector.intro}</p>
        <div className="sector-page__actions">
          <Link className={buttonVariants()} href="/#diagnose">
            {t("ask")} <ArrowRight aria-hidden="true" />
          </Link>
          <Link className={buttonVariants({ variant: "outline" })} href={`/guides/?sector=${encodeURIComponent(canonicalSector.label)}`}>
            {t("search")}
          </Link>
        </div>
        <div className="sector-safety-note">
          <ShieldCheck aria-hidden="true" />
          <p>{t("safety")}</p>
        </div>
      </header>

      {sectorAdvice.length > 0 && (
        <section className="learning-teaser" aria-labelledby="sector-advice-title">
          <h2 id="sector-advice-title">{language === "fr" ? "Diagnostiquer une panne courante" : "Troubleshoot a common problem"}</h2>
          <div className="learning-teaser__links">
            {sectorAdvice.map((guide) => (
              <Link href={`/learn/${guide.slug}/`} key={guide.slug}>
                <span>{guide[language].title} →</span>
                <small className="block font-normal">{guide[language].description}</small>
              </Link>
            ))}
          </div>
        </section>
      )}
      <section aria-labelledby="sector-guides-title" className="sector-page__library">
        <div className="guide-detail-section-heading">
          <p className="eyebrow">{t("startingPoints")}</p>
          <h2 id="sector-guides-title">{page.total ? t("guidesFor", { sector: sector.label.toLowerCase() }) : t("onTheWay")}</h2>
        </div>
        {page.items.length ? (
          <div className="guide-card-grid">
            {page.items.map((guide) => (
              <GuideCard guide={guide} key={guide.slug} />
            ))}
          </div>
        ) : (
          <div className="sector-empty">
            <p>{t("empty")}</p>
            <Link className={buttonVariants({ variant: "outline" })} href="/partners/">
              {t("shareResource")} <ArrowRight aria-hidden="true" />
            </Link>
          </div>
        )}
        {"degraded" in page && page.degraded && <p className="library-note">{t("unavailable")}</p>}
      </section>
      <section aria-labelledby="sector-faq-title" className="sector-faq">
        <p className="eyebrow">{t("faqEyebrow")}</p>
        <h2 id="sector-faq-title">{t("faqTitle", { sector: sector.label.toLowerCase() })}</h2>
        <div className="sector-faq__list">
          {sector.questions.map(({ question, answer }) => (
            <details key={question}>
              <summary>{question}</summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </section>
    </main>
  );
}
