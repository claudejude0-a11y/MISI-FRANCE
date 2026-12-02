import type { Metadata } from "next";

import { faqs } from "@/lib/faq-data";
import { generateMetadata as buildMetadata } from "@/utils/seo/generate-page-metadata";
import {
  getFaqStructuredData,
  getLocalBusinessStructuredData,
} from "@/utils/seo/structured-data";
import { HomeView } from "@/views/home";

export const metadata: Metadata = buildMetadata({
  title: "MISI — Entreprise de sécurité incendie Yonne, Seine-et-Marne, Paris",
  description:
    "Entreprise de sécurité incendie : vente et pose d'extincteurs, RIA, BAES, désenfumage. Yonne, Seine-et-Marne, Île-de-France et toute la France. Devis gratuit.",
  url: "/",
});

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(getLocalBusinessStructuredData()),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(getFaqStructuredData(faqs)),
        }}
      />
      <HomeView />
    </>
  );
}
