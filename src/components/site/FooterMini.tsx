import Link from "next/link";

import { Marquee } from "@/components/common/Marquee";
import { namedDepartments, zones } from "@/lib/zones-data";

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
const otherDepartments = namedDepartments.filter((d) => !zones.some((z) => z.name === d));
const dot = <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-red/70" />;

export function FooterMini() {
  return (
    <footer className="border-t border-white/8 bg-surface">
      {/* Liens vers les pages de villes : sans eux, seules les pages de zones se
          citaient entre elles et Google les explorait peu. */}
      <nav aria-label="Zones d'intervention" className="border-b border-white/8 py-4">
        <div className="mx-auto flex max-w-[1240px] flex-col gap-3 px-8 md:flex-row md:items-center md:gap-8">
          <p className={label}>Zones d&apos;intervention</p>
          <Marquee duration={35}>
            {zones.map((z) => (
              <li key={z.slug} className="flex items-center gap-3 text-sm whitespace-nowrap">
                {dot}
                <Link href={`/zones/${z.slug}`} className="inline-block py-1.5 text-white/70 transition hover:text-white">
                  {z.name}
                </Link>
              </li>
            ))}
          </Marquee>
        </div>
      </nav>

      <div className="border-b border-white/8 py-4">
        <div className="mx-auto flex max-w-[1240px] flex-col gap-3 px-8 md:flex-row md:items-center md:gap-8">
          <p className={label}>Partout en France</p>
          <Marquee reverse duration={45}>
            {otherDepartments.map((d) => (
              <li key={d} className="flex items-center gap-3 text-sm whitespace-nowrap text-white/60">
                {dot}
                {d}
              </li>
            ))}
          </Marquee>
        </div>
      </div>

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
        <div className="mx-auto flex max-w-[1240px] flex-col gap-4 px-8 text-sm text-white/60 md:flex-row md:items-center md:justify-between">
          <div className="text-center md:text-left">
            <p>© 2026 MISI — Maintenance Installation Sécurité Incendie</p>
            <p className="mt-1">1 chemin de la Renauderie, 89150 Dollot — du lundi au vendredi, 8h30–17h30</p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            <a href="tel:+33750644854" className="font-semibold text-white transition hover:text-red-light">
              07 50 64 48 54
            </a>
            <Link href="/interventions" className="inline-block py-1.5 transition hover:text-white">
              Nos interventions
            </Link>
            <Link href="/guides" className="inline-block py-1.5 transition hover:text-white">
              Guides et questions
            </Link>
            <Link href="/" className="text-red transition hover:text-white">
              ← Accueil
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
