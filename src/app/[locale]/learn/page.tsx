import type { Metadata } from "next";
import { Link } from "@/i18n/navigation";
import { learningGuides } from "@/lib/learning-guides";
import { createBreadcrumbList, serializeJsonLd } from "@/lib/structured-data";

const origin = (process.env.PUBLIC_SITE_URL || "https://vitni.cc").replace(/\/$/, "");
const copy = (locale: string) =>
  locale === "fr"
    ? {
        title: "Comprendre avant de réparer",
        description:
          "Des conseils de réparation inspirés par la communauté et relus par un expert pour identifier une panne courante et choisir la suite.",
        home: "Accueil",
        library: "Guides de réparation",
        read: "Lire le guide",
        eyebrow: "Conseils sourcés",
        community: "Des questions partagées par la communauté et des guides relus par un expert.",
        reviewed: "Relu par un expert",
      }
    : {
        title: "Understand before you repair",
        description: "Community-inspired, expert-reviewed repair advice to identify common faults and choose a suitable next step.",
        home: "Home",
        library: "Repair guides",
        read: "Read guide",
        eyebrow: "Sourced repair advice",
        community: "Community-shared repair questions and expert-reviewed guides.",
        reviewed: "Expert reviewed",
      };

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const c = copy(locale);
  const path = `${locale === "fr" ? "/fr" : ""}/learn/`;
  return {
    title: `${c.title} | Vitni`,
    description: c.description,
    alternates: { canonical: path, languages: { en: "/learn/", fr: "/fr/learn/" } },
    openGraph: { type: "website", title: c.title, description: c.description, url: path },
  };
}

export default async function LearnPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const c = copy(locale);
  const prefix = locale === "fr" ? "/fr" : "";
  const jsonLd = serializeJsonLd({
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        name: c.title,
        description: c.description,
        url: `${origin}${prefix}/learn/`,
        inLanguage: locale,
        mainEntity: {
          "@type": "ItemList",
          itemListElement: learningGuides.map((guide, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: guide[locale === "fr" ? "fr" : "en"].title,
            url: `${origin}${prefix}/learn/${guide.slug}/`,
          })),
        },
      },
      createBreadcrumbList(origin, [
        { name: c.home, path: `${prefix}/` },
        { name: c.title, path: `${prefix}/learn/` },
      ]),
    ],
  });
  return (
    <main id="content" className="learning-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
      <nav aria-label={locale === "fr" ? "Fil d'Ariane" : "Breadcrumb"} className="breadcrumb">
        <Link href="/">{c.home}</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{c.title}</span>
      </nav>
      <header className="learning-hero">
        <p className="eyebrow">{c.eyebrow}</p>
        <h1>{c.title}</h1>
        <p>{c.description}</p>
        <p className="learning-community-note">{c.community}</p>
      </header>
      <div className="learning-grid">
        {learningGuides.map((guide) => {
          const text = guide[locale === "fr" ? "fr" : "en"];
          return (
            <article className="learning-card" key={guide.slug}>
              <p className="eyebrow">
                {c.reviewed} · {guide.source.publisher}
              </p>
              <h2>
                <Link href={`/learn/${guide.slug}/`}>{text.title}</Link>
              </h2>
              <p>{text.description}</p>
              <Link href={`/learn/${guide.slug}/`}>{c.read} →</Link>
            </article>
          );
        })}
      </div>
      <p className="learning-library-link">
        <Link href="/guides/">{c.library} →</Link>
      </p>
    </main>
  );
}
