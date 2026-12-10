/**
 * @fileoverview JSON-LD structured data helpers.
 *
 * Structured data lets search engines understand the site as entities
 * (Organization, WebSite) rather than just text — improving rich results.
 * Render the output inside a `<script type="application/ld+json">` tag.
 */

import type { FaqItem } from "@/lib/faq-data";
import { siteConfig } from "@/lib/site";

/**
 * MISI décrite par UNE seule fiche (LocalBusiness, qui est une Organization),
 * toujours sous le même `@id`. Les autres données (site, prestations, guides)
 * y renvoient par cet `@id`.
 *
 * @param areaServed Zone à mettre en avant sur une page ville (ex. « Auxerre »).
 */
function getBusinessNode(areaServed?: string) {
  const { business, name, url, description, ogImage } = siteConfig;
  const areas = [...(areaServed ? [areaServed] : []), ...business.areaServed];

  return {
    "@type": "LocalBusiness",
    "@id": `${url}/#organization`,
    name,
    legalName: business.legalName,
    description,
    url,
    image: `${url}${ogImage}`,
    // Logo carré sur fond transparent, 512×512 (> minimum 112×112 de Google).
    logo: { "@type": "ImageObject", url: `${url}/logo.png`, width: 512, height: 512 },
    email: business.email,
    ...(business.phone ? { telephone: business.phone } : {}),
    ...(business.phone
      ? {
          contactPoint: {
            "@type": "ContactPoint",
            contactType: "customer service",
            telephone: business.phone,
            email: business.email,
            areaServed: "FR",
            availableLanguage: "fr",
          },
        }
      : {}),
    sameAs: business.sameAs,
    foundingDate: "2021",
    employee: { "@type": "Person", name: "Vincent Adobet", jobTitle: "Président" },
    address: {
      "@type": "PostalAddress",
      streetAddress: business.address.street,
      addressLocality: business.address.locality,
      postalCode: business.address.postalCode,
      addressRegion: business.address.region,
      addressCountry: business.address.country,
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "08:30",
      closes: "17:30",
    },
    areaServed: [...new Set(areas)].map((a) => ({
      "@type": a === "France" ? "Country" : "AdministrativeArea",
      name: a,
    })),
  };
}

/** Fiche MISI + WebSite, émis une fois dans le layout racine (donc sur toutes les pages). */
export function getSiteStructuredData() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      getBusinessNode(),
      {
        "@type": "WebSite",
        "@id": `${siteConfig.url}/#website`,
        name: siteConfig.name,
        description: siteConfig.description,
        url: siteConfig.url,
        publisher: { "@id": `${siteConfig.url}/#organization` },
      },
    ],
  };
}

/**
 * Page de zone : décrit la page elle-même et renvoie à la fiche MISI (émise une
 * seule fois, dans le layout), au lieu de répéter la fiche.
 */
export function getZoneWebPageStructuredData(path: string, place: string) {
  const { url } = siteConfig;
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${url}${path}#webpage`,
    url: `${url}${path}`,
    inLanguage: "fr-FR",
    isPartOf: { "@id": `${url}/#website` },
    about: { "@id": `${url}/#organization` },
    spatialCoverage: { "@type": "Place", name: place },
  };
}

/** Service schema — décrit une prestation et l'entreprise qui la fournit. */
export function getServiceStructuredData(name: string, description: string, path: string) {
  const { business, url } = siteConfig;
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}${path}#service`,
    name,
    description,
    url: `${url}${path}`,
    serviceType: name,
    // Renvoie à la fiche MISI publiée sur toutes les pages (layout racine).
    provider: { "@id": `${url}/#organization` },
    areaServed: business.areaServed.map((a) => ({
      "@type": a === "France" ? "Country" : "AdministrativeArea",
      name: a,
    })),
  };
}

/** Article schema pour les guides, relié à l'organisation (auteur et éditeur). */
export function getArticleStructuredData(a: {
  headline: string;
  description: string;
  path: string;
  datePublished: string;
  dateModified: string;
}) {
  const { url } = siteConfig;
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: a.headline,
    description: a.description,
    url: `${url}${a.path}`,
    mainEntityOfPage: `${url}${a.path}`,
    inLanguage: "fr-FR",
    datePublished: a.datePublished,
    dateModified: a.dateModified,
    image: `${url}${siteConfig.ogImage}`,
    // Renvoient à la fiche MISI émise une fois par page (layout racine).
    author: { "@id": `${url}/#organization` },
    publisher: { "@id": `${url}/#organization` },
  };
}

/** BreadcrumbList schema — le chemin de la page, de l'accueil à la page courante. */
export function getBreadcrumbStructuredData(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Accueil", path: "" }, ...items].map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${siteConfig.url}${item.path}`,
    })),
  };
}

/**
 * FAQPage schema — mirrors the on-page FAQ so Google can surface the questions
 * as a rich result. Emit once, on the page that renders the visible FAQ.
 */
export function getFaqStructuredData(faqs: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.a,
      },
    })),
  };
}
