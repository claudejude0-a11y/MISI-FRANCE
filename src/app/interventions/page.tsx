import type { Metadata } from "next";
import Link from "next/link";

import { Eyebrow } from "@/components/common/Eyebrow";
import { InterventionSentence } from "@/components/common/InterventionSentence";
import { FooterMini } from "@/components/site/FooterMini";
import { Header } from "@/components/site/Header";
import {
  interventionGroups,
  interventionsCityCount,
  interventionsCount,
  type InterventionGroup,
} from "@/lib/interventions-data";
import { generateMetadata as buildMetadata } from "@/utils/seo/generate-page-metadata";
import { getBreadcrumbStructuredData } from "@/utils/seo/structured-data";

export const metadata: Metadata = buildMetadata({
  title: "Nos interventions sécurité incendie : Yonne, Seine-et-Marne, Île-de-France | MISI",
  description:
    "Les villes où MISI est intervenue en 2026 : vérification d'extincteurs, BAES, RIA, poteaux incendie, alarmes type 4, CATI et désenfumage, de l'Yonne à l'Île-de-France.",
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
    titre: "Partout en France",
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
            <Eyebrow className="mb-6">Références</Eyebrow>
            <h1 className="text-4xl font-extrabold tracking-tight text-white md:text-5xl">Nos interventions</h1>
            <p className="mt-5 text-lg text-white/70">
              Les villes où les techniciens MISI sont intervenus en 2026, et ce qu&apos;ils y ont réalisé :{" "}
              {`${interventionsCount} vérifications préventives dans ${interventionsCityCount} villes`}, de l&apos;Yonne à
              l&apos;Île-de-France et partout en France.
            </p>
          </div>
        </div>

        {sections.map((s) => (
          <section key={s.titre} className="border-b border-white/8 py-14">
            <div className="mx-auto max-w-[880px] px-8">
              <h2 className="mb-6 text-2xl font-bold text-white">{s.titre}</h2>
              <div className="flex flex-col gap-4">
                {s.groupes.map((g) => (
                  <div key={g.code} className="rounded-2xl border border-white/8 bg-surface p-6">
                    <h3 className="mb-4 text-lg font-semibold text-white">{`${g.departement} (${g.code})`}</h3>
                    <ul className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
                      {g.cities.map((c) => (
                        <li key={c.ville} className="border-l-2 border-red/40 pl-3">
                          <p className="font-semibold text-white">{c.ville}</p>
                          <p className="mt-1 text-sm leading-6 text-white/60">
                            <InterventionSentence types={c.types} />
                          </p>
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
            <h2 className="mb-3 text-2xl font-bold text-white">Une intervention près de chez vous ?</h2>
            <p className="mb-6 leading-7 text-white/60">
              Nous intervenons partout en France. Chaque passage donne lieu à un rapport d&apos;intervention pour votre registre de
              sécurité, et le devis est gratuit.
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
