import { Eyebrow } from "@/components/common/Eyebrow";
import { siteConfig } from "@/lib/site";

/**
 * Vrai avis client publié sur la fiche PagesJaunes de MISI (recopié mot pour mot).
 * Pas de balisage Review / AggregateRating : Google ignore les avis qu'une entreprise
 * publie sur son propre site, et un seul avis ne fait pas une note moyenne.
 * Ne jamais ajouter d'avis inventé ou reformulé.
 */
const avis = {
  texte:
    "Société sérieuse et réactive, intervention rapide et efficace pour le remplacement de mes anciens BAES et extincteurs. Je recommande",
  auteur: "denzel.ultra973",
  date: "23 novembre 2026",
  note: 5,
};

export const AvisClient = () => {
  const { sameAs, reviewUrl } = siteConfig.business;
  return (
    <section id="avis" aria-labelledby="avis-titre" className="py-20">
      <div className="mx-auto max-w-[860px] px-8 text-center">
        <Eyebrow className="mb-4">Avis client</Eyebrow>
        <h2 id="avis-titre" className="mt-4 text-3xl font-bold text-white md:text-4xl">
          Ce que nos clients disent de nous
        </h2>
        <figure className="mt-10 rounded-[28px] border border-white/8 bg-surface p-8 md:p-10">
          <div className="mb-5 text-2xl tracking-[0.2em] text-amber-400" role="img" aria-label={`Note : ${avis.note} sur 5`}>
            ★★★★★
          </div>
          <blockquote className="text-lg leading-relaxed text-white md:text-xl">« {avis.texte} »</blockquote>
          <figcaption className="mt-5 text-sm text-white/60">
            {avis.auteur} — avis publié sur PagesJaunes le {avis.date}
          </figcaption>
        </figure>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm">
          <a
            href={sameAs[0]}
            target="_blank"
            rel="noopener"
            className="inline-block py-2 text-white underline hover:text-red-light"
          >
            Voir tous nos avis sur PagesJaunes
          </a>
          <a
            href={reviewUrl}
            target="_blank"
            rel="noopener"
            className="inline-block rounded-xl border border-white/15 px-5 py-2.5 font-semibold text-white transition hover:border-red hover:text-red-light"
          >
            Vous êtes client ? Laissez votre avis
          </a>
        </div>
      </div>
    </section>
  );
};
