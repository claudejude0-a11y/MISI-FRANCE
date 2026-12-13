/**
 * Site-wide configuration — the single source of truth for SEO.
 *
 * Consumed by the metadata generator, `robots.ts`, `sitemap.ts`, and the
 * JSON-LD structured-data helper. Update the placeholder values per project.
 */
import { publicEnv } from "@/env";

export const siteConfig = {
  name: "MISI — Maintenance Installation Sécurité Incendie",
  description:
    "MISI assure la maintenance, l'installation et la vérification de tous vos équipements de sécurité incendie : extincteurs, RIA, BAES, désenfumage, CATI, PPMS.",
  /**
   * Public origin, no trailing slash. Drives canonical URLs, OG tags, the
   * sitemap, and JSON-LD. Set `NEXT_PUBLIC_SITE_URL` in production.
   */
  url: publicEnv.NEXT_PUBLIC_SITE_URL ?? "https://www.misifrance.fr",
  /** Default Open Graph / Twitter share image (path under `public/`).
   *  Nom versionné : Google/WhatsApp/Facebook mettent les images en cache PAR
   *  URL. Pour changer l'image, créer un nouveau fichier avec un nouveau nom
   *  (ne pas écraser l'ancien), sinon l'ancienne image reste affichée. */
  ogImage: "/og-misi-2026.png",
  /** Compte X/Twitter officiel — laisser `undefined` tant qu'il n'existe pas
   *  (évite de pointer les Twitter Cards vers un handle inexistant). */
  twitterHandle: undefined as string | undefined,
  author: "MISI",
  /** Codes de vérification des outils pour webmasters (balises <meta>).
   *  Ne pas supprimer : Bing revérifie régulièrement la présence de la balise. */
  siteVerification: {
    bing: "86B8EF9730D692ABD1E8ACBF8A35663F",
  },
  /** Jeton public de Cloudflare Web Analytics (visible dans le code de chaque page). */
  cloudflareAnalyticsToken: "7cc86c99ff5d4a2ca5d8d6fa62121ca1",
  /** Browser theme-color (address bar / PWA). */
  themeColor: "#0D0D0D",
  /**
   * Business identity for local SEO (JSON-LD LocalBusiness + zone pages).
   *
   * ⚠️ À VÉRIFIER AVANT MISE EN LIGNE — ces valeurs seront publiées sur le web.
   * Confirmer/compléter le téléphone et l'adresse exacte que vous souhaitez
   * rendre publics (les valeurs ci-dessous sont pré-remplies à titre indicatif).
   */
  business: {
    legalName: "Maintenance et Installation Sécurité Incendie",
    email: "direction@misifrance.com",
    /** Numéro public au format E.164 (confirmé : identique aux mentions légales, footer et page contact). */
    phone: "+33750644854",
    address: {
      street: "1 bis chemin de la Renauderie",
      locality: "Dollot",
      postalCode: "89150",
      region: "Bourgogne-Franche-Comté",
      country: "FR",
    },
    /** Profils officiels de MISI sur d'autres sites (balise sameAs). N'ajouter que des fiches qui appartiennent à MISI. */
    sameAs: ["https://www.pagesjaunes.fr/pros/65608564"],
    /** Lien direct pour laisser un avis sur la fiche PagesJaunes. */
    reviewUrl: "https://www.pagesjaunes.fr/contribution/votre-avis/65608564",
    /** Zones citées dans les données structurées : MISI intervient partout en France. */
    areaServed: [
      "Yonne",
      "Seine-et-Marne",
      "Yvelines",
      "Aube",
      "Loiret",
      "Nièvre",
      "Côte-d'Or",
      "Paris",
      "Essonne",
      "Hauts-de-Seine",
      "Seine-Saint-Denis",
      "Val-de-Marne",
      "Val-d'Oise",
      "Île-de-France",
      "France",
    ],
  },
  forms: {
    /**
     * Destinataire réel des formulaires (ContactForm + DevisForm), via le relais
     * FormSubmit. Volontairement SÉPARÉ de `business.email` : cette dernière est
     * publiée dans le JSON-LD et les mentions légales, alors que celle-ci peut
     * être basculée temporairement (recette, test) sans rien exposer.
     *
     * ⚠️ FormSubmit exige une activation par e-mail, **propre à chaque adresse**.
     * Changer cette valeur ré-arme l'activation : le premier envoi vers la nouvelle
     * adresse déclenche un lien de confirmation à cliquer, et AUCUN message n'est
     * délivré avant ce clic. Autrement dit, un changement non suivi d'activation
     * fait disparaître silencieusement les demandes des prospects.
     *
     * 2026-09-21 : basculé sur `direction@misifrance.com` (boîte désormais
     * relevée), qui est aussi l'adresse de contact affichée publiquement.
     * ⚠️ FormSubmit exige une (ré)activation : le premier envoi vers cette
     * adresse déclenche un e-mail de confirmation à cliquer dans la boîte
     * `direction@` — aucun message n'est délivré tant que ce n'est pas fait.
     */
    recipient: "direction@misifrance.com",
  },
} as const;
