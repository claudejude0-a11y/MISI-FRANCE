import Link from "next/link";

/** Boutons d'appel placés sous l'introduction, visibles sans défiler sur mobile. */
export function HeroCta() {
  return (
    <div className="mt-6 flex flex-wrap gap-3">
      <a
        href="tel:+33750644854"
        className="rounded-xl bg-red-strong px-5 py-3 text-sm font-semibold text-white transition hover:bg-red-dark"
      >
        Appeler le 07 50 64 48 54
      </a>
      <Link
        href="/#devis"
        className="rounded-xl border border-white/20 px-5 py-3 text-sm font-semibold text-white transition hover:border-white/40"
      >
        Devis gratuit
      </Link>
    </div>
  );
}

/** Bloc d'appel à l'action placé dans le corps des pages de prestation. */
export function PrestationCta({ title }: { title: string }) {
  return (
    <div className="my-8 rounded-2xl border border-red/25 bg-gradient-to-br from-red/12 to-red/4 p-6">
      <p className="mb-1 text-lg font-semibold text-white">{title}</p>
      <p className="mb-4 text-sm leading-6 text-white/60">
        Devis gratuit et sans engagement. Réponse sous 24 h ouvrées, intervention sous 48 h. Yonne, Seine-et-Marne,
        Île-de-France et partout en France.
      </p>
      <div className="flex flex-wrap gap-3">
        <a
          href="tel:+33750644854"
          className="rounded-xl bg-red-strong px-5 py-3 text-sm font-semibold text-white transition hover:bg-red-dark"
        >
          Appeler le 07 50 64 48 54
        </a>
        <Link
          href="/#devis"
          className="rounded-xl border border-white/20 px-5 py-3 text-sm font-semibold text-white transition hover:border-white/40"
        >
          Demander un devis
        </Link>
      </div>
    </div>
  );
}
