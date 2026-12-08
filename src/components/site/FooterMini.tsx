import Image from "next/image";
import Link from "next/link";

import { interventionGroups, interventionsCityCount, interventionsCount, zoneDepartments } from "@/lib/interventions-data";
import { zones } from "@/lib/zones-data";

const serviceLinks = [
  { href: "/prestations/extincteurs", label: "Extincteurs" },
  { href: "/prestations/ria", label: "RIA" },
  { href: "/prestations/baes", label: "BAES" },
  { href: "/prestations/desenfumage", label: "Désenfumage" },
  { href: "/prestations/portes-coupe-feu", label: "Portes coupe-feu" },
  { href: "/prestations/hydrants", label: "Poteaux incendie" },
  { href: "/prestations/baches", label: "Bâches incendie" },
  { href: "/prestations/centrales-qti", label: "CATI" },
  { href: "/prestations/ppms", label: "Alarme Type 4 & PPMS" },
  { href: "/prestations/reflex-o-feu", label: "Réflex O Feu" },
  { href: "/prestations/plans-signaletique", label: "Plans & signalétique" },
];

const label = "font-tech shrink-0 text-[11px] font-medium tracking-[0.15em] text-red-light uppercase";
const ileDeFrance = ["75", "77", "78", "91", "92", "93", "94", "95"];
const deps = (slug: string) => zoneDepartments[slug] ?? [];
const inYonne = (slug: string) => deps(slug).includes("89");
const inIdf = (slug: string) => deps(slug).length > 0 && deps(slug).every((c) => ileDeFrance.includes(c));
const zoneGroups = [
  { title: "Yonne", zones: zones.filter((z) => inYonne(z.slug)) },
  { title: "Île-de-France", zones: zones.filter((z) => inIdf(z.slug)) },
];
// Autres départements qui ont leur propre page (Aube, Loiret…).
const otherZones = zones.filter((z) => !inYonne(z.slug) && !inIdf(z.slug));
const otherZoneCodes = otherZones.flatMap((z) => deps(z.slug));
// Départements où nous sommes réellement intervenus, hors Yonne, Île-de-France et pages ci-dessus.
const elsewhere = interventionGroups
  .filter((g) => g.code !== "89" && !ileDeFrance.includes(g.code) && !otherZoneCodes.includes(g.code))
  .map((g) => g.departement);

/** Bas de page commun à tout le site. `home` masque le lien « ← Accueil » sur l'accueil. */
export function FooterMini({ home = false }: { home?: boolean }) {
  return (
    <footer className="border-t border-white/8 bg-surface">
      {/* Une seule zone « où intervenons-nous » : carte réelle (IGN Admin Express)
          + liens fixes vers les pages de villes, sans défilement. */}
      <nav aria-labelledby="footer-zones" className="border-b border-white/8 py-10">
        <div className="mx-auto grid max-w-[1240px] items-center gap-8 px-8 md:grid-cols-[minmax(0,560px)_minmax(0,1fr)] md:gap-14">
          <figure className="order-2 md:order-1">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
              <img
                src="/images/carte-interventions.svg"
                alt={`Carte de France : ${interventionsCityCount} villes où MISI est intervenu et son établissement de Dollot (Yonne)`}
                width={600}
                height={578}
                loading="lazy"
                decoding="async"
                className="h-auto w-full sm:w-[62%]"
              />
              <div className="w-full max-w-[300px] sm:w-[38%]">
                <p className="mb-1.5 text-xs text-white/60">Zoom : Île-de-France et nord de l&apos;Yonne</p>
                <img
                  src="/images/carte-ile-de-france.svg"
                  alt="Zoom sur l'Île-de-France et le nord de l'Yonne, avec les villes où MISI est intervenu"
                  width={300}
                  height={249}
                  loading="lazy"
                  decoding="async"
                  className="h-auto w-full rounded-sm"
                />
              </div>
            </div>
            <figcaption className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-xs text-white/60">
              <span className="flex items-center gap-2">
                <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-red-light" />
                Ville où nous sommes intervenus
              </span>
              <span className="flex items-center gap-2">
                <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full border-2 border-red bg-white" />
                Notre établissement, Dollot (89)
              </span>
            </figcaption>
          </figure>

          <div className="order-1 md:order-2">
            <p id="footer-zones" className={label}>
              Zones d&apos;intervention — partout en France
            </p>
            <p className="mt-3 text-sm leading-6 text-white/60">
              Basés à Dollot, dans l&apos;Yonne, nous avons réalisé {interventionsCount} vérifications préventives
              dans {interventionsCityCount} villes en 2026.
            </p>
            <div className="mt-6 grid gap-6 sm:grid-cols-3">
              {zoneGroups.map((group) => (
                <div key={group.title}>
                  <p className="mb-2 text-sm font-semibold text-white">{group.title}</p>
                  <ul className="flex flex-col text-sm">
                    {group.zones.map((z) => (
                      <li key={z.slug}>
                        <Link href={`/zones/${z.slug}`} className="inline-block py-1.5 text-white/60 transition hover:text-white">
                          {z.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
              <div>
                <p className="mb-2 text-sm font-semibold text-white">Partout en France</p>
                <ul className="flex flex-col text-sm">
                  {otherZones.map((z) => (
                    <li key={z.slug}>
                      <Link href={`/zones/${z.slug}`} className="inline-block py-1.5 text-white/60 transition hover:text-white">
                        {z.name}
                      </Link>
                    </li>
                  ))}
                </ul>
                <p className="mt-1 text-sm leading-6 text-white/60">{elsewhere.join(", ")}…</p>
                <Link href="/interventions" className="mt-1 inline-block py-1.5 text-sm text-red-light transition hover:text-white">
                  Toutes nos interventions →
                </Link>
              </div>
            </div>

            <div className="mt-8 grid gap-4 border-t border-white/8 pt-6 sm:grid-cols-[auto_1fr] sm:items-center sm:gap-8">
              <div>
                <p className={label}>Contact</p>
                <a href="tel:+33750644854" className="mt-2 inline-block py-1 text-2xl font-bold text-white transition hover:text-red-light">
                  07 50 64 48 54
                </a>
                <p className="text-sm">
                  <a href="mailto:direction@misifrance.com" className="inline-block py-1.5 text-white/60 transition hover:text-white">
                    direction@misifrance.com
                  </a>
                </p>
              </div>
              <div className="text-sm leading-6 text-white/60">
                <p>1 chemin de la Renauderie, 89150 Dollot</p>
                <p>Du lundi au vendredi, 8h30–17h30</p>
                <div className="mt-3 flex flex-wrap gap-3">
                  <Link href="/#devis" className="inline-block rounded-xl bg-red-strong px-4 py-2.5 font-semibold text-white transition hover:bg-red-dark">
                    Demander un devis
                  </Link>
                  <Link href="/contact" className="inline-block rounded-xl border border-white/16 px-4 py-2.5 text-white/80 transition hover:border-white/30 hover:text-white">
                    Formulaire de contact
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </nav>

      <nav aria-label="Prestations" className="mx-auto max-w-[1240px] px-8 py-6">
        <p className={`${label} mb-3`}>Prestations</p>
        <ul className="flex flex-wrap gap-2">
          {serviceLinks.map((s) => (
            <li key={s.href}>
              <Link
                href={s.href}
                className="block rounded-full border border-white/8 bg-surface-2 px-3.5 py-1.5 text-sm text-white/60 transition hover:border-white/20 hover:text-white"
              >
                {s.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="border-t border-white/8 py-5">
        <div className="mx-auto flex max-w-[1240px] flex-col items-center gap-4 px-8 text-sm text-white/60 md:flex-row md:justify-between">
          <div className="flex items-center gap-3">
            <Image src="/images/logo-misi.png" alt="MISI" width={32} height={32} className="h-8 w-auto object-contain" />
            <p>© 2026 MISI — Maintenance Installation Sécurité Incendie</p>
          </div>
          <ul className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1">
            <li><Link href="/a-propos" className="inline-block py-1.5 transition hover:text-white">À propos</Link></li>
            <li><Link href="/interventions" className="inline-block py-1.5 transition hover:text-white">Nos interventions</Link></li>
            <li><Link href="/guides" className="inline-block py-1.5 transition hover:text-white">Guides et questions</Link></li>
            <li><Link href="/mentions-legales" className="inline-block py-1.5 transition hover:text-white">Mentions légales</Link></li>
            <li><Link href="/politique-de-confidentialite" className="inline-block py-1.5 transition hover:text-white">Confidentialité</Link></li>
            {!home && (
              <li><Link href="/" className="inline-block py-1.5 text-red transition hover:text-white">← Accueil</Link></li>
            )}
          </ul>
        </div>
      </div>
    </footer>
  );
}
