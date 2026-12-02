import type { Metadata } from "next";
import Link from "next/link";

import { Eyebrow } from "@/components/common/Eyebrow";
import { FooterMini } from "@/components/site/FooterMini";
import { Header } from "@/components/site/Header";
import {
  interventionGroups,
  interventionsCityCount,
  interventionsCount,
  typesLabel,
  type InterventionGroup,
} from "@/lib/interventions-data";
import { generateMetadata as buildMetadata } from "@/utils/seo/generate-page-metadata";
import { getBreadcrumbStructuredData } from "@/utils/seo/structured-data";

export const metadata: Metadata = buildMetadata({
  title: "Nos interventions sécurité incendie : Yonne, Seine-et-Marne, Île-de-France | MISI",
  description:
    "Les villes où MISI est intervenue en 2026 : vérification préventive d'extincteurs, BAES, RIA, poteaux incendie, CATI et désenfumage. Yonne, Seine-et-Marne, Île-de-France et ailleurs.",
  url: "/interventions",
});

const proches = ["89", "77"];
const ileDeFrance = ["75", "91", "93", "94"];

const sections: { titre: string; groupes: InterventionGroup[] }[] = [
  {
    titre: "Yonne et Seine-et-Marne",
    groupes: proches.flatMap((code) => interventionGroups.filter((g) => g.code === code)),
  },
  { titre: "Île-de-France", groupes: interventionGroups.filter((g) => ileDeFrance.includes(g.code)) },
  {
    titre: "Dans le reste de la France",
    groupes: interventionGroups.filter((g) => !proches.includes(g.code) && !ileDeFrance.includes(g.code)),
  },
];

export default function InterventionsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(getBreadcrumbStructuredData([{ name: "Nos interventions", path: "/interventions" }])),
        }}
      />
      <Header />
      <main id="contenu">
        <div className="relative overflow-hidden border-b border-white/8 pt-[140px] pb-16">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_80%_at_0%_50%,rgba(230,48,48,0.1)_0%,transparent_60%)]" />
          <div className="relative mx-auto max-w-[880px] px-8">
            <Eyebrow className="mb-6">Nos interventions</Eyebrow>
            <h1 className="text-4xl font-extrabold tracking-tight text-white md:text-5xl">
              Où nous intervenons : Yonne, Seine-et-Marne, Île-de-France et partout en France
            </h1>
            <p className="mt-5 text-lg text-white/70">
              En 2026, nos techniciens ont réalisé {interventionsCount} vérifications préventives dans {interventionsCityCount} villes,
              réparties dans {`${interventionGroups.length} départements`}. Pour la confidentialité de nos clients, nous n&apos;indiquons ni
              leur nom ni leur adresse.
            </p>
          </div>
        </div>

        {sections.map((s) => (
          <section key={s.titre} className="border-b border-white/8 py-14">
            <div className="mx-auto max-w-[880px] px-8">
              <h2 className="mb-6 text-2xl font-bold text-white">{s.titre}</h2>
              <div className="grid gap-4 md:grid-cols-2">
                {s.groupes.map((g) => (
                  <div key={g.code} className="rounded-2xl border border-white/8 bg-surface p-6">
                    <h3 className="mb-3 text-base font-semibold text-white">
                      {g.departement} ({g.code})
                    </h3>
                    <ul className="flex flex-col gap-2 text-sm">
                      {g.cities.map((c) => (
                        <li key={c.ville} className="text-white/60">
                          <span className="font-semibold text-white">{c.ville}</span> : {typesLabel(c.types)}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </section>
        ))}

        <section className="py-14">
          <div className="mx-auto max-w-[880px] px-8">
            <h2 className="mb-3 text-2xl font-bold text-white">Votre ville n&apos;est pas dans la liste ?</h2>
            <p className="mb-6 leading-7 text-white/60">
              Nous intervenons partout en France. Chaque passage donne lieu à un rapport d&apos;intervention pour votre registre de
              sécurité. Le devis est gratuit.
            </p>
            <Link
              href="/#devis"
              className="inline-block rounded-xl bg-red-strong px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-red-dark"
            >
              Demander un devis
            </Link>
          </div>
        </section>
      </main>
      <FooterMini />
    </>
  );
}
