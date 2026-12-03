import type { MetadataRoute } from "next";

import { guides } from "@/lib/guides-data";
import { prestations } from "@/lib/prestations-data";
import { siteConfig } from "@/lib/site";
import { zones } from "@/lib/zones-data";

// Static export has no server to run this at request time — prerender once.
export const dynamic = "force-static";

/**
 * Generates `/sitemap.xml`. Only indexable pages belong here — the legal pages
 * (`/mentions-legales`, `/politique-de-confidentialite`) are `noindex`, so
 * listing them would send Google conflicting signals; they stay out.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["", "/a-propos", "/contact", "/guides", "/interventions"];
  const prestationRoutes = [
    ...prestations.map((p) => `/prestations/${p.slug}`),
    "/prestations/centrales-qti",
    "/prestations/ppms",
    "/prestations/plans-signaletique",
  ];
  const zoneRoutes = zones.map((z) => `/zones/${z.slug}`);
  // Les guides ont une vraie date de mise à jour ; les autres pages n'en ont pas
  // de fiable, donc pas de lastmod inventé.
  const guideEntries = guides.map((g) => ({
    url: `${siteConfig.url}/guides/${g.slug}`,
    lastModified: g.dateModified,
  }));

  return [
    ...[...staticRoutes, ...prestationRoutes, ...zoneRoutes].map((path) => ({ url: `${siteConfig.url}${path}` })),
    ...guideEntries,
  ];
}
