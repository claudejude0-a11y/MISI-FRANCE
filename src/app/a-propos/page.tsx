import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { Eyebrow } from "@/components/common/Eyebrow";
import { FooterMini } from "@/components/site/FooterMini";
import { Header } from "@/components/site/Header";
import { generateMetadata as buildMetadata } from "@/utils/seo/generate-page-metadata";
import { getBreadcrumbStructuredData } from "@/utils/seo/structured-data";

export const metadata: Metadata = buildMetadata({
  title: "À propos de MISI — sécurité incendie depuis 2021",
  description:
    "MISI, société de sécurité incendie créée en 2021 : une équipe de 3 techniciens. Exemples d'interventions : extincteurs, BAES, RIA, poteaux, détection.",
  url: "/a-propos",
});

// Logos affichés avec l'accord des clients (confirmé par le dirigeant le 8 décembre 2026).
const interventions: { place: string; work: string; logo?: { src: string; alt: string } }[] = [
  {
    place: "EHPAD Hovia à La Courneuve (93)",
    logo: { src: "/images/clients/hovia.png", alt: "Logo Hovia" },
    work: "Vérification annuelle des extincteurs et vérification semestrielle des BAES : un passage tous les 6 mois pour l'éclairage de sécurité.",
  },
  {
    place: "Château en Seine-et-Marne (77)",
    work: "Maintenance de la détection incendie : déclencheurs manuels et signaux sonores d'évacuation.",
  },
  {
    place: "Site classé ICPE à Gournay-Loizé (79)",
    logo: { src: "/images/clients/scaprim-logo.jpg", alt: "Logo Groupe SCAPRIM" },
    work: "Vérification des extincteurs et des poteaux incendie.",
  },
  {
    place: "Site classé ICPE à Roullet-Saint-Estèphe (16)",
    logo: { src: "/images/clients/scaprim-logo.jpg", alt: "Logo Groupe SCAPRIM" },
    work: "Vérification des extincteurs et des RIA.",
  },
];

const photos = [
  {
    src: "/images/terrain/tableau-alarme-type-4.jpg",
    alt: "Tableau d'alarme incendie de type 4 avec l'étiquette de vérification MISI",
    caption: "Tableau d'alarme de type 4, avec notre étiquette de vérification",
    width: 960,
    height: 930,
  },
  {
    src: "/images/terrain/ria-extincteurs.jpg",
    alt: "Robinet d'incendie armé et extincteurs",
    caption: "RIA et extincteurs",
    width: 1280,
    height: 853,
  },
  {
    src: "/images/terrain/alarme-detection.jpg",
    alt: "Centrale d'alarme, déclencheur manuel et diffuseurs d'alarme incendie",
    caption: "Alarme et détection incendie",
    width: 1280,
    height: 853,
  },
  {
    src: "/images/terrain/materiel-verification.jpg",
    alt: "Extincteur, étiquettes et scellés sur un chariot de technicien",
    caption: "Notre matériel de vérification",
    width: 960,
    height: 1280,
  },
  {
    src: "/images/terrain/vehicules.jpg",
    alt: "Deux véhicules d'intervention rouges de MISI",
    caption: "Nos véhicules d'intervention",
    width: 1280,
    height: 960,
  },
];

export default function AProposPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(getBreadcrumbStructuredData([{ name: "À propos", path: "/a-propos" }])),
        }}
      />
      <Header />
      <main id="contenu">
        <div className="relative overflow-hidden border-b border-white/8 pt-[140px] pb-16">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_80%_at_0%_50%,rgba(230,48,48,0.1)_0%,transparent_60%)]" />
          <div className="relative mx-auto max-w-[880px] px-8">
            <Eyebrow className="mb-6">À propos</Eyebrow>
            <h1 className="text-4xl font-extrabold tracking-tight text-white md:text-5xl">
              Trois techniciens en sécurité incendie, depuis 2021
            </h1>
            <p className="mt-5 text-lg text-white/60">
              MISI assure la maintenance, l&apos;installation et la vérification de vos équipements de sécurité
              incendie, partout en France.
            </p>
          </div>
        </div>

        <section className="py-16">
          <div className="mx-auto flex max-w-[880px] flex-col gap-12 px-8">
            <div>
              <h2 className="mb-3 text-2xl font-bold text-white">Notre équipe</h2>
              <p className="leading-7 text-white/60">
                MISI a été créée en 2021 et est dirigée par son président, Vincent Adobet. Notre équipe compte trois techniciens spécialisés en sécurité incendie, formés et qualifiés sur l&apos;ensemble des équipements que nous vérifions.
                Nous intervenons sur des sites variés : établissements recevant du public, sites patrimoniaux et
                sites industriels classés ICPE.
              </p>
            </div>

            <div>
              <h2 className="mb-3 text-2xl font-bold text-white">Notre façon de travailler</h2>
              <ol className="flex list-decimal flex-col gap-2 pl-5 leading-7 text-white/60">
                <li>
                  <strong className="text-white">Étude sur place.</strong> Pour un nouveau client, nous prenons
                  rendez-vous et relevons le matériel, son emplacement, les locaux à risque et les circulations. Le
                  devis est gratuit.
                </li>
                <li>
                  <strong className="text-white">Vérification.</strong> Le technicien contrôle chaque équipement un par
                  un, selon nos procédures de maintenance, et remplit le registre de sécurité.
                </li>
                <li>
                  <strong className="text-white">Rapport.</strong> Le rapport d&apos;intervention vous est envoyé par
                  e-mail sous 24 heures, 48 heures au maximum.
                </li>
                <li>
                  <strong className="text-white">Suivi.</strong> Nous planifions les passages suivants. En cas
                  d&apos;urgence, nous intervenons sous 48 heures.
                </li>
              </ol>
            </div>

            <div>
              <h2 className="mb-3 text-2xl font-bold text-white">Ce que nous vérifions et installons</h2>
              <p className="leading-7 text-white/60">
                <Link href="/prestations/extincteurs" className="text-white hover:underline">Extincteurs</Link>,{" "}
                <Link href="/prestations/baes" className="text-white hover:underline">blocs de secours (BAES)</Link>,{" "}
                <Link href="/prestations/ria" className="text-white hover:underline">robinets d&apos;incendie armés</Link>,{" "}
                <Link href="/prestations/desenfumage" className="text-white hover:underline">désenfumage</Link>,{" "}
                <Link href="/prestations/portes-coupe-feu" className="text-white hover:underline">portes coupe-feu</Link>,{" "}
                <Link href="/prestations/hydrants" className="text-white hover:underline">poteaux incendie</Link>,{" "}
                <Link href="/prestations/ppms" className="text-white hover:underline">alarmes incendie de type 4</Link>{" "}
                et <Link href="/prestations/plans-signaletique" className="text-white hover:underline">plans d&apos;évacuation</Link>.
                Nos tarifs sont établis sur devis, selon le nombre et le type d&apos;équipements.
              </p>
            </div>

            <div>
              <h2 className="mb-3 text-2xl font-bold text-white">Où nous intervenons</h2>
              <p className="leading-7 text-white/60">
                Notre établissement est à Dollot, dans le nord de l&apos;Yonne. Nous intervenons dans{" "}
                <Link href="/zones/yonne-89" className="text-white hover:underline">l&apos;Yonne</Link>, en{" "}
                <Link href="/zones/seine-et-marne-77" className="text-white hover:underline">Seine-et-Marne</Link>, en{" "}
                <Link href="/zones/ile-de-france" className="text-white hover:underline">Île-de-France</Link> et partout en
                France. La liste des villes où nous avons réalisé des vérifications est sur la page{" "}
                <Link href="/interventions" className="text-white hover:underline">Nos interventions</Link>.
              </p>
            </div>

            <div>
              <h2 className="mb-5 text-2xl font-bold text-white">Sur le terrain</h2>
              <ul className="grid gap-4 md:grid-cols-2">
                {photos.map((photo) => (
                  <li key={photo.src} className="overflow-hidden rounded-2xl border border-white/8 bg-surface">
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      width={photo.width}
                      height={photo.height}
                      sizes="(max-width: 768px) 100vw, 440px"
                      className="aspect-[4/3] w-full object-cover"
                    />
                    <p className="p-4 text-sm text-white/60">{photo.caption}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="mb-5 text-2xl font-bold text-white">Exemples d&apos;interventions</h2>
              <ul className="grid gap-4 md:grid-cols-2">
                {interventions.map((item) => (
                  <li key={item.place} className="rounded-2xl border border-white/8 bg-surface p-6">
                    {item.logo && (
                      <Image src={item.logo.src} alt={item.logo.alt} width={160} height={64} sizes="160px" className="mb-3 h-16 w-auto rounded bg-white p-1.5" />
                    )}
                    <h3 className="mb-2 font-semibold text-white">{item.place}</h3>
                    <p className="text-sm leading-6 text-white/60">{item.work}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="mb-3 text-2xl font-bold text-white">Nous contacter</h2>
              <p className="leading-7 text-white/60">
                1 bis chemin de la Renauderie, 89150 Dollot
                <br />
                Du lundi au vendredi, de 8h30 à 17h30
                <br />
                <a href="tel:+33750644854" className="text-white hover:underline">07 50 64 48 54</a>
              </p>
              <Link
                href="/#devis"
                className="mt-6 inline-block rounded-full bg-red-strong px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-red-dark"
              >
                Demander un devis
              </Link>
            </div>
          </div>
        </section>
      </main>

      <FooterMini />
    </>
  );
}
