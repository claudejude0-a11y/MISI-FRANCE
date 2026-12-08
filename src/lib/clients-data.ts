/**
 * Clients displayed in the home-page trust marquee (`ClientsMarquee`).
 *
 * `logo` is optional: when a real logo file is dropped into
 * `public/images/clients/`, set its path here and the marquee renders the
 * image; otherwise a styled text wordmark is shown as a placeholder.
 *
 * Accord des clients pour l'affichage de leur logo : confirmé par le
 * dirigeant le 8 décembre 2026. Ne pas ajouter de client sans son accord.
 */
export type Client = {
  name: string;
  /** e.g. "/images/clients/scaprim.png" — leave undefined to show the name. */
  logo?: string;
};

export const clients: Client[] = [
  { name: "Groupe SCAPRIM", logo: "/images/clients/scaprim.jpg" },
  { name: "Hovia", logo: "/images/clients/hovia.png" },
  { name: "Ceka Services", logo: "/images/clients/ceka.png" },
  { name: "Garnier Logistics", logo: "/images/clients/garnier-logistics.png" },
  { name: "Fondation Partage et Vie", logo: "/images/clients/partage-et-vie.jpg" },
  { name: "Fnac Darty", logo: "/images/clients/fnac-darty.jpg" },
  { name: "CH Léon Binet — Provins", logo: "/images/clients/leon-binet.jpg" },
  { name: "Spirale", logo: "/images/clients/spirale.jpg" },
];
