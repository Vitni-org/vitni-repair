import type { Metadata } from "next";
import { rssAlternate } from "@/lib/guide-feed";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { getTranslations } from "next-intl/server";
import { ArrowLeft, ArrowRight, Search, SlidersHorizontal } from "lucide-react";
import { GuideCard } from "@/components/guide-card";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { isRepairSector } from "@/lib/repair-sectors";
import { getLocalizedSectors, localizedAreaLabel, localizedSectorLabel } from "@/lib/catalog-localization";
import { searchGuides } from "@/lib/guide-repository";
import { createBreadcrumbList, createOrganization, serializeJsonLd } from "@/lib/structured-data";
import { learningGuides } from "@/lib/learning-guides";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "guideLibrary" });
  const prefix = locale === "fr" ? "/fr" : "";
  return {
    title: `${t("title")} | Vitni`,
    description: t("intro"),
    alternates: { canonical: `${prefix}/guides/`, languages: { en: "/guides/", fr: "/fr/guides/", "x-default": "/guides/" }, types: rssAlternate(locale) },
    openGraph: {
      type: "website",
      title: `${t("title")} | Vitni`,
      description: t("intro"),
      url: `${prefix}/guides/`,
      images: [
        {
          url: "/images/og/repairlens-share.png",
          width: 1200,
          height: 630,
          alt: locale === "fr" ? "Vitni, votre compagnon réparation" : "Vitni repair guides",
        },
      ],
    },
    twitter: { card: "summary_large_image", title: `${t("title")} | Vitni`, description: t("intro"), images: ["/images/og/repairlens-share.png"] },
  };
}

const areas = ["All", "Bike", "Home", "Clothes", "Other"];

export default async function GuidesPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ q?: string; area?: string; sector?: string; cursor?: string }>;
}) {
  const [{ locale }, paramsValue] = await Promise.all([params, searchParams]);
  const t = await getTranslations({ locale, namespace: "guideLibrary" });
  const common = await getTranslations({ locale, namespace: "common" });
  const query = (paramsValue.q || "").slice(0, 160);
  const sector = isRepairSector(paramsValue.sector || "") ? paramsValue.sector! : "All";
  const area = sector === "All" && areas.includes(paramsValue.area || "") ? paramsValue.area || "All" : "All";
  const page = await searchGuides({ query, area, sector, cursor: paramsValue.cursor || null, limit: 9, locale });
  const prefix = locale === "fr" ? "/fr" : "";
  const sectors = getLocalizedSectors(locale);
  const origin = (process.env.PUBLIC_SITE_URL || "https://vitni.cc").replace(/\/$/, "");
  const jsonLd = serializeJsonLd({
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        name: `${t("title")}`,
        description: t("intro"),
        url: `${origin}${prefix}/guides/`,
        inLanguage: locale,
        mainEntity: {
          "@type": "ItemList",
          itemListElement: page.items.map((guide, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: guide.title,
            url: `${origin}${prefix}/guides/${guide.slug}/`,
          })),
        },
      },
      createBreadcrumbList(origin, [
        { name: common("home"), path: `${prefix}/` },
        { name: t("title"), path: `${prefix}/guides/` },
      ]),
      createOrganization(origin, locale),
    ],
  });

  const paginationHref = (cursor: string) => {
    const next = new URLSearchParams();
    if (query) next.set("q", query);
    if (sector !== "All") next.set("sector", sector);
    else if (area !== "All") next.set("area", area);
    next.set("cursor", cursor);
    return `/guides/?${next.toString()}`;
  };
  const showing =
    sector !== "All"
      ? t("showingSector", { sector: localizedSectorLabel(sector, locale) })
      : area !== "All"
        ? t("showingArea", { area: localizedAreaLabel(area as "Bike" | "Home" | "Clothes" | "Other", locale) })
        : t("showingAll");

  return (
    <main className="library-page" id="content">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
      <section className="library-hero">
        <div>
          <p className="eyebrow">{t("eyebrow")}</p>
          <h1 className="hero-title">
            {t("heroLead")}
            <br /> {t("heroEmphasis")}
          </h1>
          <p>{t("heroIntro")}</p>
        </div>
        <div className="library-hero__mascot">
          <Image alt={t("mascotAlt")} fill priority sizes="(max-width: 760px) 40vw, 230px" src="/images/vitni.svg" />
          <span>{t("learnRepairKeep")}</span>
        </div>
      </section>

      <section aria-labelledby="sectors-title" className="sector-directory">
        <div className="sector-directory__heading">
          <div>
            <p className="eyebrow">{t("sectorHeading")}</p>
            <h2 className="section-title" id="sectors-title">
              {t("sectorTitle")}
            </h2>
          </div>
          <Link href="/#diagnose">
            {t("describeRepair")} <ArrowRight aria-hidden="true" />
          </Link>
        </div>
        <div className="sector-grid">
          {sectors.map((item, index) => (
            <Link className="sector-card" href={`/guides/sector/${item.slug}/`} key={item.slug}>
              <span aria-hidden="true" className="sector-card__number">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="sector-card__arrow" aria-hidden="true">
                <ArrowRight />
              </span>
              <h3>{item.label}</h3>
              <p>{item.description}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="learning-teaser" aria-labelledby="learning-teaser-heading">
        <p className="eyebrow">{locale === "fr" ? "Conseils sourcés" : "Sourced repair advice"}</p>
        <h2 id="learning-teaser-heading">{locale === "fr" ? "Comprendre avant de réparer" : "Understand before you repair"}</h2>
        <p>
          {locale === "fr"
            ? "Identifiez la cause du problème, les vérifications utiles et le moment où demander de l'aide."
            : "Find the cause, make the right checks, and know when to ask for help."}
        </p>
        <div className="learning-teaser__links">
          {learningGuides
            .slice(-10)
            .reverse()
            .map((guide) => (
              <Link href={`/learn/${guide.slug}/`} key={guide.slug}>
                {guide[locale === "fr" ? "fr" : "en"].title} →
              </Link>
            ))}
        </div>
        <Link className="learning-teaser__all" href="/learn/">
          {locale === "fr" ? "Tous les conseils" : "All advice guides"} →
        </Link>
      </section>

      <section aria-labelledby="library-title" className="library-tools">
        <div className="library-tools__heading">
          <div>
            <p className="eyebrow">{t("commonEyebrow")}</p>
            <h2 className="section-title" id="library-title">
              {t("findStartingPoint")}
            </h2>
          </div>
          <span aria-live="polite">
            {page.total === 1 ? t("resultCountOne", { count: page.total }) : t("resultCountOther", { count: page.total })}
          </span>
        </div>
        <form action={`${prefix}/guides/`} className="library-search" data-analytics-form="guide-search">
          <label className="sr-only" htmlFor="guide-query">
            {t("searchLabel")}
          </label>
          <Search aria-hidden="true" />
          <Input id="guide-query" maxLength={160} name="q" placeholder={t("searchPlaceholder")} defaultValue={query} />
          {sector !== "All" && <input name="sector" type="hidden" value={sector} />}
          {sector === "All" && area !== "All" && <input name="area" type="hidden" value={area} />}
          <Button type="submit" variant="outline">
            {t("searchButton")}
          </Button>
        </form>
        <div className="library-active-filter">
          <SlidersHorizontal aria-hidden="true" />
          <span>{showing}</span>
          {(sector !== "All" || area !== "All") && <Link href={`/guides/${query ? `?q=${encodeURIComponent(query)}` : ""}`}>{t("clearFilter")}</Link>}
        </div>
        {!page.items.length ? (
          <div className="library-empty">
            <Image alt="" aria-hidden="true" height={100} src="/images/vitni-mark.svg" width={100} />
            <h3>{t("emptyTitle")}</h3>
            <p>{t("emptyDescription")}</p>
            <Link className={buttonVariants()} href="/#diagnose">
              {t("askVitni")} <ArrowRight aria-hidden="true" />
            </Link>
          </div>
        ) : (
          <div className="guide-card-grid">
            {page.items.map((guide) => (
              <GuideCard guide={guide} key={guide.slug} />
            ))}
          </div>
        )}
        <div className="library-pagination">
          {page.previousCursor ? (
            <Link className={buttonVariants({ variant: "outline" })} href={paginationHref(page.previousCursor)}>
              <ArrowLeft aria-hidden="true" /> {common("previous")}
            </Link>
          ) : (
            <span />
          )}
          {page.nextCursor ? (
            <Link className={buttonVariants({ variant: "outline" })} href={paginationHref(page.nextCursor)}>
              {t("moreGuides")} <ArrowRight aria-hidden="true" />
            </Link>
          ) : (
            <span />
          )}
        </div>
        {"degraded" in page && page.degraded && <p className="library-note">{t("libraryUnavailable")}</p>}
        <p className="library-partner-nudge">
          {t("partnerNudge")} <Link href="/partners/">{t("partnerLink")}</Link>
        </p>
      </section>
    </main>
  );
}
