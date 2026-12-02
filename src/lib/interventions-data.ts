/**
 * Villes où MISI a réalisé des vérifications préventives (planning 2026).
 * Données agrégées : jamais de nom de client ni d'adresse. Le type « EAT » du planning
 * n'est pas publié (libellé à confirmer).
 */

export type InterventionCity = { ville: string; types: string[] };
export type InterventionGroup = { code: string; departement: string; cities: InterventionCity[] };

export const interventionsCount = 62;
export const interventionsCityCount = 30;

export const interventionGroups: InterventionGroup[] = [
  {
    code: "16",
    departement: "Charente",
    cities: [
      { ville: "Roullet-Saint-Estèphe", types: ["extincteurs", "BAES", "RIA", "poteaux incendie", "compartimentage"] },
    ],
  },
  {
    code: "18",
    departement: "Cher",
    cities: [
      { ville: "Levet", types: ["RIA", "poteaux incendie"] },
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
      { ville: "Meung-sur-Loire", types: ["centrale CATI"] },
    ],
  },
  {
    code: "66",
    departement: "Pyrénées-Orientales",
    cities: [
      { ville: "Rivesaltes", types: ["extincteurs", "BAES", "désenfumage"] },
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
      { ville: "Chanteloup-en-Brie", types: ["extincteurs", "désenfumage"] },
      { ville: "Chelles", types: ["extincteurs", "désenfumage"] },
      { ville: "Montereau-Fault-Yonne", types: ["extincteurs"] },
      { ville: "Pontault-Combault", types: ["poteaux incendie"] },
      { ville: "Provins", types: ["centrale CATI"] },
      { ville: "Thomery", types: ["extincteurs"] },
      { ville: "Varennes-sur-Seine", types: ["extincteurs"] },
      { ville: "Voisenon", types: ["centrale CATI"] },
      { ville: "Écuelles", types: ["extincteurs"] },
    ],
  },
  {
    code: "79",
    departement: "Deux-Sèvres",
    cities: [
      { ville: "Gournay-Loizé", types: ["BAES", "RIA", "poteaux incendie", "compartimentage"] },
    ],
  },
  {
    code: "89",
    departement: "Yonne",
    cities: [
      { ville: "Chéroy", types: ["extincteurs"] },
      { ville: "Dollot", types: ["extincteurs", "BAES"] },
      { ville: "Savigny-sur-Clairis", types: ["extincteurs", "poteaux incendie"] },
      { ville: "Sens", types: ["extincteurs"] },
    ],
  },
  {
    code: "91",
    departement: "Essonne",
    cities: [
      { ville: "Athis-Mons", types: ["BAES"] },
      { ville: "Les Ulis", types: ["centrale CATI"] },
      { ville: "Prunay-sur-Essonne", types: ["extincteurs"] },
      { ville: "Quincy-sous-Sénart", types: ["BAES"] },
      { ville: "Villiers-sur-Orge", types: ["extincteurs", "BAES"] },
    ],
  },
  {
    code: "93",
    departement: "Seine-Saint-Denis",
    cities: [
      { ville: "La Courneuve", types: ["extincteurs", "BAES"] },
      { ville: "Saint-Ouen", types: ["Réflex O Feu"] },
    ],
  },
  {
    code: "94",
    departement: "Val-de-Marne",
    cities: [
      { ville: "Joinville-le-Pont", types: ["extincteurs", "centrale CATI"] },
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

export function typesLabel(types: string[]) {
  return types.join(", ");
}
