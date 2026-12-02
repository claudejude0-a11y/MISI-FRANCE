/**
 * Villes où MISI a réalisé des vérifications préventives (planning 2026).
 * Données agrégées : jamais de nom de client ni d'adresse. « EAT » du planning = alarme type 4.
 */

export type InterventionCity = { ville: string; types: string[] };
export type InterventionGroup = { code: string; departement: string; cities: InterventionCity[] };

export const interventionsCount = 65;
export const interventionsCityCount = 30;

export const interventionGroups: InterventionGroup[] = [
  {
    code: "16",
    departement: "Charente",
    cities: [
      { ville: "Roullet-Saint-Estèphe", types: ["extincteurs", "baes", "ria", "poteaux", "compartimentage"] },
    ],
  },
  {
    code: "18",
    departement: "Cher",
    cities: [
      { ville: "Levet", types: ["ria", "poteaux"] },
    ],
  },
  {
    code: "25",
    departement: "Doubs",
    cities: [
      { ville: "Valdahon", types: ["extincteurs"] },
    ],
  },
  {
    code: "45",
    departement: "Loiret",
    cities: [
      { ville: "Meung-sur-Loire", types: ["cati"] },
    ],
  },
  {
    code: "66",
    departement: "Pyrénées-Orientales",
    cities: [
      { ville: "Rivesaltes", types: ["extincteurs", "baes", "desenfumage"] },
    ],
  },
  {
    code: "75",
    departement: "Paris",
    cities: [
      { ville: "Paris", types: ["extincteurs"] },
    ],
  },
  {
    code: "77",
    departement: "Seine-et-Marne",
    cities: [
      { ville: "Bois-le-Roi", types: ["extincteurs"] },
      { ville: "Bray-sur-Seine", types: ["extincteurs"] },
      { ville: "Chanteloup-en-Brie", types: ["extincteurs", "desenfumage"] },
      { ville: "Chelles", types: ["extincteurs", "desenfumage"] },
      { ville: "Montereau-Fault-Yonne", types: ["extincteurs", "alarme4"] },
      { ville: "Pontault-Combault", types: ["poteaux"] },
      { ville: "Provins", types: ["alarme4", "cati"] },
      { ville: "Thomery", types: ["extincteurs"] },
      { ville: "Varennes-sur-Seine", types: ["extincteurs"] },
      { ville: "Voisenon", types: ["cati"] },
      { ville: "Écuelles", types: ["extincteurs"] },
    ],
  },
  {
    code: "79",
    departement: "Deux-Sèvres",
    cities: [
      { ville: "Gournay-Loizé", types: ["baes", "ria", "poteaux", "compartimentage"] },
    ],
  },
  {
    code: "89",
    departement: "Yonne",
    cities: [
      { ville: "Chéroy", types: ["extincteurs"] },
      { ville: "Dollot", types: ["extincteurs", "baes"] },
      { ville: "Savigny-sur-Clairis", types: ["extincteurs", "poteaux"] },
      { ville: "Sens", types: ["extincteurs"] },
    ],
  },
  {
    code: "91",
    departement: "Essonne",
    cities: [
      { ville: "Athis-Mons", types: ["baes"] },
      { ville: "Les Ulis", types: ["cati"] },
      { ville: "Prunay-sur-Essonne", types: ["extincteurs"] },
      { ville: "Quincy-sous-Sénart", types: ["baes"] },
      { ville: "Villiers-sur-Orge", types: ["extincteurs", "baes"] },
    ],
  },
  {
    code: "93",
    departement: "Seine-Saint-Denis",
    cities: [
      { ville: "La Courneuve", types: ["extincteurs", "baes"] },
      { ville: "Saint-Ouen", types: ["cati", "rof"] },
    ],
  },
  {
    code: "94",
    departement: "Val-de-Marne",
    cities: [
      { ville: "Joinville-le-Pont", types: ["extincteurs", "cati"] },
    ],
  },
];

export function getInterventionGroups(codes: string[]) {
  return interventionGroups.filter((g) => codes.includes(g.code));
}

/** Départements lus pour chaque page de zone (slug de zone → codes). */
export const zoneDepartments: Record<string, string[]> = {
  "yonne-89": ["89"],
  auxerre: ["89"],
  sens: ["89"],
  joigny: ["89"],
  avallon: ["89"],
  migennes: ["89"],
  "seine-et-marne-77": ["77"],
  paris: ["75"],
  "ile-de-france": ["75", "77", "91", "93", "94"],
};

/** Ce qui a été vérifié, rédigé pour une phrase, avec la page de la prestation. */
export const interventionTypes: Record<string, { text: string; href: string }> = {
  extincteurs: { text: "des extincteurs", href: "/prestations/extincteurs" },
  baes: { text: "des blocs de secours (BAES)", href: "/prestations/baes" },
  ria: { text: "des robinets d'incendie armés (RIA)", href: "/prestations/ria" },
  poteaux: { text: "des poteaux incendie", href: "/prestations/hydrants" },
  desenfumage: { text: "du désenfumage", href: "/prestations/desenfumage" },
  compartimentage: { text: "du compartimentage coupe-feu", href: "/prestations/portes-coupe-feu" },
  alarme4: { text: "de l'alarme incendie type 4", href: "/prestations/ppms" },
  cati: { text: "de la centrale d'alarme technique (CATI)", href: "/prestations/centrales-qti" },
  rof: { text: "du système Réflex O Feu", href: "/prestations/reflex-o-feu" },
};
