/**
 * Local-SEO zone pages — the geographic counterpart to `prestations-data.ts`.
 *
 * Each entry renders a `/zones/{slug}` landing page targeting "sécurité
 * incendie + {ville/département}" queries, links back to the service pages,
 * and feeds the LocalBusiness JSON-LD. Content is unique per zone (town names,
 * local context) to avoid thin/duplicate pages.
 */

export type ZoneKind = "department" | "city" | "region";

export type Zone = {
  slug: string;
  /** Display name of the area, e.g. "Yonne (89)". */
  name: string;
  kind: ZoneKind;
  /** SEO <title>. */
  titleTag: string;
  /** Meta description (~150–160 chars). */
  metaDescription: string;
  /** Eyebrow label above the H1. */
  label: string;
  /** Page H1. */
  h1: string;
  /** Hero lead paragraph. */
  intro: string;
  /** Body H2. */
  h2: string;
  /** Body paragraphs. */
  paragraphs: string[];
  /** Towns / sectors served — rendered as chips for local relevance. */
  communes: string[];
  /** Value emphasised in the LocalBusiness areaServed for this page. */
  areaServed: string;
  /** Sections supplémentaires (méthode, réglementation locale…). */
  sections?: { h2: string; paragraphs?: string[]; bullets?: string[] }[];
  /** Questions fréquentes affichées sur la page et balisées pour Google. */
  faq?: { q: string; a: string }[];
};

/** Services linked from every zone page (slug under `/prestations/`). */
export const zonePrestationLinks: { slug: string; label: string }[] = [
  { slug: "extincteurs", label: "Vente, installation & maintenance d'extincteurs" },
  { slug: "ria", label: "RIA — Robinets d'Incendie Armés" },
  { slug: "baes", label: "BAES — éclairage de sécurité" },
  { slug: "desenfumage", label: "Désenfumage" },
  { slug: "portes-coupe-feu", label: "Portes coupe-feu" },
  { slug: "ppms", label: "Alarme incendie type 4 & PPMS" },
  { slug: "hydrants", label: "Poteaux & bouches incendie" },
  { slug: "baches", label: "Bâches & réserves incendie" },
  { slug: "centrales-qti", label: "CATI — centrales" },
];

/** Départements cités à titre d'exemple : MISI intervient partout en France, sans ordre de priorité. */
export const namedDepartments = [
  "Paris (75)",
  "Yonne (89)",
  "Seine-et-Marne (77)",
  "Yvelines (78)",
  "Aube (10)",
  "Loiret (45)",
  "Essonne (91)",
  "Hauts-de-Seine (92)",
  "Seine-Saint-Denis (93)",
  "Val-de-Marne (94)",
  "Val-d'Oise (95)",
];

export const zones: Zone[] = [
  {
    slug: "paris",
    name: "Paris (75)",
    kind: "city",
    titleTag: "Sécurité incendie à Paris (75) | MISI",
    metaDescription:
      "MISI, entreprise de sécurité incendie à Paris : vérification et maintenance d'extincteurs, BAES, RIA, désenfumage, portes coupe-feu. Devis gratuit.",
    label: "Zone d'intervention",
    h1: "Sécurité incendie à Paris",
    intro:
      "MISI intervient à Paris pour la vérification, la maintenance et l'installation de vos équipements de sécurité incendie.",
    h2: "Vos équipements de sécurité incendie à Paris",
    paragraphs: [
      "Commerces, bureaux, hôtels, restaurants, établissements recevant du public, copropriétés : MISI accompagne les professionnels parisiens dans le suivi de leurs équipements de sécurité incendie, dans tous les arrondissements.",
      "Extincteurs, RIA, BAES, désenfumage, portes coupe-feu, alarme incendie : chaque passage donne lieu à un rapport d'intervention et à la mise à jour de votre registre de sécurité. Vous pouvez demander un devis gratuit en ligne ou nous appeler au 07 50 64 48 54.",
    ],
    communes: ["Paris (75)", "Tous les arrondissements, du 1er au 20e"],
    areaServed: "Paris",
  },
  {
    slug: "yonne-89",
    name: "Yonne (89)",
    kind: "department",
    titleTag: "Sécurité incendie dans l'Yonne (89) | MISI",
    metaDescription:
      "MISI, sécurité incendie dans l'Yonne (89) : maintenance et installation d'extincteurs, RIA, BAES, désenfumage, alarme incendie. Devis gratuit.",
    label: "Zone d'intervention",
    h1: "Sécurité incendie dans l'Yonne (89)",
    intro:
      "MISI est votre partenaire de proximité pour la sécurité incendie dans tout le département de l'Yonne : vérification, maintenance et installation de vos équipements, en conformité avec la réglementation ERP et Code du travail.",
    h2: "Votre spécialiste sécurité incendie de proximité dans l'Yonne",
    paragraphs: [
      "Implantée dans l'Yonne, l'entreprise MISI intervient auprès des ERP, des collectivités, des industries et des commerces du département pour assurer la conformité de leurs équipements de sécurité incendie. Notre proximité garantit des délais d'intervention courts et un suivi régulier de votre parc d'équipements.",
      "De la vérification annuelle des extincteurs à l'installation d'un système d'alarme, en passant par la maintenance des BAES, des RIA et du désenfumage, nous couvrons l'ensemble de vos obligations réglementaires. Chaque intervention donne lieu à un rapport détaillé pour la mise à jour de votre registre de sécurité.",
    ],
    communes: [
      "Auxerre",
      "Sens",
      "Joigny",
      "Avallon",
      "Migennes",
      "Villeneuve-sur-Yonne",
      "Tonnerre",
      "Saint-Florentin",
      "Chablis",
      "Toucy",
      "Pont-sur-Yonne",
      "Brienon-sur-Armançon",
    ],
    areaServed: "Yonne",
  },
  {
    slug: "seine-et-marne-77",
    name: "Seine-et-Marne (77)",
    kind: "department",
    titleTag: "Sécurité incendie en Seine-et-Marne (77) | MISI",
    metaDescription:
      "Extincteurs, RIA, BAES, désenfumage, poteaux incendie en Seine-et-Marne (77). MISI est basée à Dollot, près du 77. Devis gratuit.",
    label: "Zone d'intervention",
    h1: "Sécurité incendie en Seine-et-Marne (77)",
    intro:
      "MISI intervient dans toute la Seine-et-Marne pour la vente, l'installation, la vérification et la maintenance de vos équipements de sécurité incendie. Notre base de Dollot, dans l'Yonne, se trouve à quelques kilomètres du sud du département.",
    h2: "Votre entreprise de sécurité incendie dans le sud de la Seine-et-Marne",
    paragraphs: [
      "Entreprises, établissements recevant du public, copropriétés, sites industriels et domaines privés : nous suivons leurs extincteurs, RIA, BAES, désenfumage, portes coupe-feu et alarmes incendie. En Seine-et-Marne, nous assurons par exemple la maintenance de la détection incendie d'un château : déclencheurs manuels et signaux sonores d'évacuation.",
      "Vous avez un poteau incendie ou une réserve d'eau privée ? Le règlement départemental de défense extérieure contre l'incendie de Seine-et-Marne prévoit un contrôle au moins tous les deux ans, à la charge du propriétaire. Nous réalisons l'essai de débit et de pression et vous remettons un rapport avec les mesures.",
      "Chaque passage donne lieu à un rapport d'intervention et à la mise à jour de votre registre de sécurité. Vous pouvez demander un devis gratuit en ligne ou nous appeler au 07 50 64 48 54.",
    ],
    communes: [
      "Montereau-Fault-Yonne",
      "Nemours",
      "Fontainebleau",
      "Provins",
      "Melun",
      "Moret-Loing-et-Orvanne",
      "Souppes-sur-Loing",
      "Bray-sur-Seine",
      "Château-Landon",
      "Lorrez-le-Bocage-Préaux",
      "Donnemarie-Dontilly",
      "Nangis",
    ],
    areaServed: "Seine-et-Marne",
  },
  {
    slug: "auxerre",
    name: "Auxerre",
    kind: "city",
    titleTag: "Sécurité incendie à Auxerre (89) | MISI",
    metaDescription:
      "Maintenance et installation d'équipements de sécurité incendie à Auxerre : extincteurs, RIA, BAES, désenfumage, alarme. Devis gratuit.",
    label: "Yonne (89)",
    h1: "Sécurité incendie à Auxerre",
    intro:
      "MISI vérifie, entretient et installe les équipements de sécurité incendie des établissements d'Auxerre et de son agglomération, depuis son établissement de Dollot, dans le nord de l'Yonne.",
    h2: "Vos équipements de sécurité incendie à Auxerre",
    paragraphs: [
      "Préfecture de l'Yonne, Auxerre compte environ 35 000 habitants et de nombreux établissements recevant du public : commerces, bureaux, établissements scolaires, structures de santé. Leurs extincteurs, blocs de secours (BAES), robinets d'incendie armés (RIA), portes coupe-feu et systèmes de désenfumage doivent être vérifiés au moins une fois par an.",
      "Notre établissement de Dollot se trouve à environ 60 km à vol d'oiseau d'Auxerre. Nous planifions vos vérifications annuelles et intervenons sous 48 heures en cas d'urgence, à Auxerre comme dans les communes voisines.",
    ],
    sections: [
      {
        h2: "ERP à Auxerre : ce que vérifie la commission de sécurité",
        bullets: [
          "Les équipements sont entretenus et vérifiés au moins une fois par an (articles MS 72 et MS 73 du règlement de sécurité).",
          "Le registre de sécurité est obligatoire pour les ERP de catégories 1 à 4 : il rassemble les rapports de vérification et les travaux.",
          "Pour la 5e catégorie, les règles sont adaptées, mais les moyens de secours doivent rester contrôlés et en état.",
        ],
      },
    ],
    faq: [
      {
        q: "Intervenez-vous à Auxerre et dans son agglomération ?",
        a: "Oui : Auxerre, Monéteau, Appoigny, Saint-Georges-sur-Baulche, Perrigny et les communes voisines, comme le reste de l'Yonne.",
      },
      {
        q: "Mon commerce d'Auxerre doit-il avoir un registre de sécurité ?",
        a: "Il est obligatoire pour les ERP de catégories 1 à 4. Pour un petit ERP de 5e catégorie sans locaux à sommeil, le règlement ne l'impose pas, mais il reste conseillé pour prouver le suivi de vos équipements.",
      },
      {
        q: "Combien coûte une vérification à Auxerre ?",
        a: "Le prix dépend du nombre et du type d'équipements, pas de la ville. Le devis est gratuit, après une étude sur place pour un nouveau client.",
      },
    ],
    communes: ["Auxerre", "Monéteau", "Appoigny", "Saint-Georges-sur-Baulche", "Perrigny", "Venoy"],
    areaServed: "Auxerre",
  },
  {
    slug: "sens",
    name: "Sens",
    kind: "city",
    titleTag: "Sécurité incendie à Sens (89) | MISI",
    metaDescription:
      "MISI, près de Sens : vérification et installation d'extincteurs, BAES, RIA, alarmes et poteaux incendie. Devis gratuit.",
    label: "Yonne (89)",
    h1: "Entreprise de sécurité incendie à Sens",
    intro:
      "Basée à Dollot, tout près de Sens, MISI vérifie, entretient et installe les équipements de sécurité incendie des entreprises, commerces, établissements recevant du public et copropriétés de Sens et du Sénonais.",
    h2: "Vos équipements de sécurité incendie à Sens et dans le Sénonais",
    paragraphs: [
      "Sous-préfecture de l'Yonne, Sens accueille des commerces, des entreprises industrielles et des établissements recevant du public qui doivent faire vérifier leurs équipements chaque année. Nous intervenons sur l'ensemble de ces équipements : extincteurs, blocs de secours (BAES), robinets d'incendie armés (RIA), désenfumage, portes coupe-feu, alarmes incendie type 4 et poteaux incendie.",
      "Notre base de Dollot est proche de Sens : nous pouvons organiser vos passages réguliers comme une intervention ponctuelle, avec un rapport à chaque visite pour votre registre de sécurité.",
    ],
    sections: [
      {
        h2: "Comment se passe une intervention",
        bullets: [
          "Nouveau client : nous prenons rendez-vous et faisons une étude sur place du matériel, de son emplacement, des locaux à risque et des circulations. Le devis est gratuit.",
          "Client suivi : le technicien arrive en connaissant déjà le nombre, le type et l'emplacement de votre matériel, réalise la vérification et remplit le registre de sécurité.",
          "Vous recevez le rapport d'intervention par e-mail sous 24 heures, 48 heures au maximum.",
        ],
      },
      {
        h2: "Poteaux incendie privés dans l'Yonne",
        paragraphs: [
          "Si un poteau incendie ou une réserve d'eau se trouve sur votre terrain et vous appartient, son entretien et ses contrôles sont à votre charge. Le règlement départemental de défense extérieure contre l'incendie de l'Yonne prévoit un contrôle technique au plus tous les trois ans, avec un compte rendu envoyé à la mairie, au service public de la DECI et au SDIS. Nous réalisons l'essai de débit et de pression et vous remettons le rapport avec les mesures.",
        ],
      },
    ],
    faq: [
      {
        q: "Intervenez-vous à Sens et dans les communes autour ?",
        a: "Oui. Nous intervenons à Sens, dans tout le Sénonais et le reste de l'Yonne, ainsi qu'en Seine-et-Marne voisine.",
      },
      {
        q: "À quelle fréquence faire vérifier ses extincteurs ?",
        a: "Au moins une fois par an. C'est imposé dans les établissements recevant du public (article MS 73) et c'est la référence professionnelle pour les autres locaux.",
      },
      {
        q: "Combien coûte une vérification ?",
        a: "Le prix dépend du nombre et du type d'équipements. Le devis est gratuit, après une étude sur place pour un nouveau client.",
      },
      {
        q: "Quand reçoit-on le rapport d'intervention ?",
        a: "Par e-mail, sous 24 heures et au plus tard 48 heures après le passage du technicien.",
      },
    ],
    communes: ["Sens", "Saint-Clément", "Paron", "Maillot", "Gron", "Villeneuve-la-Guyard", "Pont-sur-Yonne", "Chéroy", "Villeneuve-sur-Yonne"],
    areaServed: "Sens",
  },
  {
    slug: "joigny",
    name: "Joigny",
    kind: "city",
    titleTag: "Sécurité incendie à Joigny (89) | MISI",
    metaDescription:
      "Sécurité incendie à Joigny (89) : maintenance et installation d'extincteurs, RIA, BAES, désenfumage, alarme incendie. Devis gratuit.",
    label: "Yonne (89)",
    h1: "Sécurité incendie à Joigny",
    intro:
      "MISI vérifie, entretient et installe les équipements de sécurité incendie des entreprises, commerces et collectivités de Joigny et du Jovinien, depuis son établissement de Dollot.",
    h2: "Vos obligations incendie à Joigny",
    paragraphs: [
      "À Joigny, environ 9 000 habitants, les commerces du centre, les ateliers, les bureaux et les bâtiments publics ont tous des équipements de sécurité incendie à faire vérifier : extincteurs, blocs de secours (BAES), robinets d'incendie armés (RIA), portes coupe-feu, désenfumage et alarmes incendie de type 4.",
      "Joigny est à environ 34 km à vol d'oiseau de notre établissement de Dollot. Nous intervenons sous 48 heures en cas d'urgence et pouvons planifier vos passages annuels.",
    ],
    sections: [
      {
        h2: "Entreprises et ateliers : ce que prévoit le Code du travail",
        bullets: [
          "Au moins un extincteur portatif à eau pulvérisée pour 200 m² et par niveau, plus des appareils adaptés aux risques particuliers, comme un CO₂ près des armoires électriques (article R4227-29).",
          "Une consigne de sécurité incendie ou des instructions d'évacuation, selon l'effectif et l'activité (article R4227-37).",
          "Des essais et exercices au moins tous les six mois, notés dans un registre (article R4227-39).",
          "Une vérification annuelle des extincteurs, référence de la norme NF S 61-919.",
        ],
      },
    ],
    faq: [
      {
        q: "Intervenez-vous à Joigny et dans les communes autour ?",
        a: "Oui : Joigny, Cézy, Saint-Aubin-sur-Yonne, Villecien, Brion et le reste de l'Yonne.",
      },
      {
        q: "Combien d'extincteurs faut-il dans un atelier ?",
        a: "Au moins un extincteur à eau pulvérisée pour 200 m² et par niveau, plus des appareils adaptés aux risques particuliers. Nous le vérifions lors de l'étude sur place.",
      },
      {
        q: "Quand reçoit-on le rapport d'intervention ?",
        a: "Par e-mail, sous 24 heures et au plus tard 48 heures après le passage du technicien.",
      },
    ],
    communes: ["Joigny", "Migennes", "Cézy", "Saint-Aubin-sur-Yonne", "Villecien", "Brion"],
    areaServed: "Joigny",
  },
  {
    slug: "avallon",
    name: "Avallon",
    kind: "city",
    titleTag: "Sécurité incendie à Avallon (89) | MISI",
    metaDescription:
      "MISI intervient à Avallon et dans l'Avallonnais : extincteurs, RIA, BAES, désenfumage et alarme incendie. Devis gratuit.",
    label: "Yonne (89)",
    h1: "Sécurité incendie à Avallon",
    intro:
      "MISI vérifie, entretient et installe les équipements de sécurité incendie des établissements d'Avallon et de l'Avallonnais, depuis son établissement de Dollot.",
    h2: "Sécurité incendie à Avallon et dans l'Avallonnais",
    paragraphs: [
      "Sous-préfecture du sud de l'Yonne, Avallon est la porte du Morvan et de Vézelay, dont la basilique est inscrite au patrimoine mondial de l'Unesco. Le secteur compte des commerces, des établissements publics et de nombreux hébergements touristiques, qui reçoivent du public et parfois le font dormir sur place.",
      "Avallon se trouve à environ 100 km à vol d'oiseau de notre établissement de Dollot. Nous planifions vos vérifications annuelles et intervenons sous 48 heures en cas d'urgence.",
    ],
    sections: [
      {
        h2: "Hôtels, gîtes et établissements qui hébergent du public",
        paragraphs: [
          "Un établissement où le public dort a des enjeux particuliers : les occupants doivent être alertés et trouver la sortie, de nuit, dans des lieux qu'ils connaissent mal. Les points à suivre en priorité :",
        ],
        bullets: [
          "l'alarme incendie et ses déclencheurs manuels, testés lors de la vérification ;",
          "les blocs de secours (BAES), qui balisent les sorties si le courant est coupé ;",
          "les plans d'évacuation affichés, à jour après chaque réaménagement ;",
          "les extincteurs, vérifiés chaque année, et le registre de sécurité, où sont notées les vérifications.",
        ],
      },
    ],
    faq: [
      {
        q: "Intervenez-vous à Avallon, Vézelay et dans le Morvan icaunais ?",
        a: "Oui : Avallon, Vézelay, Sauvigny-le-Bois, Girolles, Sermizelles, Quarré-les-Tombes et le reste de l'Yonne.",
      },
      {
        q: "Faites-vous les plans d'évacuation pour un hôtel ou un gîte ?",
        a: "Oui. Nous relevons les locaux, concevons les plans d'évacuation et d'intervention, les imprimons sur un support durable et les posons.",
      },
      {
        q: "À quelle fréquence vérifier les blocs de secours ?",
        a: "Un essai chaque mois par l'exploitant, un contrôle d'autonomie tous les six mois et une vérification générale chaque année, que nous réalisons.",
      },
    ],
    communes: ["Avallon", "Sauvigny-le-Bois", "Girolles", "Sermizelles", "Vézelay", "Quarré-les-Tombes"],
    areaServed: "Avallon",
  },
  {
    slug: "migennes",
    name: "Migennes",
    kind: "city",
    titleTag: "Sécurité incendie à Migennes (89) | MISI",
    metaDescription:
      "Maintenance et installation d'extincteurs, RIA, BAES, désenfumage et alarme incendie à Migennes, pour ERP et industries. Devis gratuit.",
    label: "Yonne (89)",
    h1: "Sécurité incendie à Migennes",
    intro:
      "MISI vérifie, entretient et installe les équipements de sécurité incendie des entreprises, entrepôts, ERP et collectivités de Migennes, depuis son établissement de Dollot.",
    h2: "Maintenance incendie pour les entreprises de Migennes",
    paragraphs: [
      "Ville ferroviaire de l'Yonne, autour de la gare de Laroche-Migennes, Migennes accueille des ateliers, des entrepôts et des établissements recevant du public. Sur ces sites, les équipements à suivre sont souvent plus nombreux : robinets d'incendie armés, désenfumage, portes coupe-feu, poteaux incendie privés.",
      "Migennes est à environ 44 km à vol d'oiseau de notre établissement de Dollot. Nous intervenons sous 48 heures en cas d'urgence et planifions vos vérifications périodiques.",
    ],
    sections: [
      {
        h2: "Ateliers et entrepôts : les équipements à suivre",
        bullets: [
          "RIA : surveillance chaque trimestre, vérification annuelle selon la norme NF EN 671-3, joints remplacés tous les 5 ans.",
          "Désenfumage et exutoires : vérification au moins annuelle, avec un essai de fonctionnement.",
          "Portes coupe-feu battantes ou coulissantes : contrôle des déclencheurs, du ferme-porte ou du contrepoids, de la fermeture complète.",
          "Extincteurs : vérification annuelle, avec des appareils adaptés aux risques (CO₂ près des armoires électriques, poudre près des zones de stockage).",
        ],
      },
      {
        h2: "Poteaux incendie privés dans l'Yonne",
        paragraphs: [
          "Si un poteau incendie ou une réserve d'eau se trouve sur votre terrain et vous appartient, son entretien et ses contrôles sont à votre charge. Le règlement départemental de défense extérieure contre l'incendie de l'Yonne prévoit un contrôle technique au plus tous les trois ans, avec un compte rendu envoyé à la mairie, au service public de la DECI et au SDIS. Nous réalisons l'essai de débit et de pression et vous remettons le rapport avec les mesures.",
        ],
      },
    ],
    faq: [
      {
        q: "Intervenez-vous à Migennes et dans les communes autour ?",
        a: "Oui : Migennes, Laroche-Saint-Cydroine, Cheny, Bonnard, Charmoy, Épineau-les-Voves et le reste de l'Yonne.",
      },
      {
        q: "Qui doit contrôler un poteau incendie situé sur le terrain d'une entreprise ?",
        a: "S'il appartient à l'entreprise, c'est elle qui en a la charge. Nous réalisons le contrôle de débit et de pression et vous remettons un rapport avec les mesures.",
      },
      {
        q: "Combien coûte la maintenance des RIA ?",
        a: "Le prix dépend du nombre de RIA et de l'installation, avec ou sans surpresseur. Le devis est gratuit, après une étude sur place.",
      },
    ],
    communes: ["Migennes", "Laroche-Saint-Cydroine", "Cheny", "Bonnard", "Charmoy", "Épineau-les-Voves"],
    areaServed: "Migennes",
  },
  {
    slug: "ile-de-france",
    name: "Île-de-France",
    kind: "region",
    titleTag: "Sécurité incendie en Île-de-France | MISI",
    metaDescription:
      "MISI intervient en Île-de-France : extincteurs, BAES, RIA, désenfumage, alarmes, CATI. Interventions faites à Paris, en 77, 91, 93 et 94. Devis gratuit.",
    label: "Zone d'intervention",
    h1: "Entreprise de sécurité incendie en Île-de-France",
    intro:
      "MISI vérifie, entretient et installe les équipements de sécurité incendie des entreprises, établissements recevant du public, établissements de santé et copropriétés dans les huit départements d'Île-de-France.",
    h2: "Vos équipements de sécurité incendie en Île-de-France",
    paragraphs: [
      "Extincteurs, blocs de secours (BAES), robinets d'incendie armés (RIA), désenfumage, portes coupe-feu, alarmes incendie type 4, centrales d'alarme technique (CATI) et poteaux incendie : nous suivons l'ensemble de vos équipements, avec un rapport à chaque passage et la mise à jour de votre registre de sécurité.",
      "En 2026, nos techniciens sont intervenus à Paris, en Seine-et-Marne, en Essonne, en Seine-Saint-Denis et dans le Val-de-Marne. Nous assurons par exemple la vérification des extincteurs et des blocs de secours d'un EHPAD à La Courneuve, et la maintenance de la détection incendie d'un château en Seine-et-Marne. Nous intervenons aussi dans les Yvelines, les Hauts-de-Seine et le Val-d'Oise.",
    ],
    sections: [
      {
        h2: "Comment se passe une intervention",
        bullets: [
          "Nouveau client : nous prenons rendez-vous et faisons une étude sur place du matériel, de son emplacement, des locaux à risque et des circulations. Le devis est gratuit.",
          "Client suivi : le technicien arrive en connaissant déjà le nombre, le type et l'emplacement de votre matériel, réalise la vérification et remplit le registre de sécurité.",
          "Vous recevez le rapport d'intervention par e-mail sous 24 heures, 48 heures au maximum.",
        ],
      },
      {
        h2: "Poteaux incendie privés en Seine-et-Marne",
        paragraphs: [
          "Le guide technique du règlement départemental de défense extérieure contre l'incendie de Seine-et-Marne prévoit un contrôle des poteaux et réserves d'eau privés au moins tous les deux ans, par des mesures sur le terrain, en alternance avec les passages des pompiers. Le compte rendu est adressé au maire. Nous réalisons l'essai de débit et de pression et vous remettons le rapport avec les mesures.",
        ],
      },
    ],
    faq: [
      {
        q: "Intervenez-vous dans toute l'Île-de-France ?",
        a: "Oui, dans les huit départements : Paris, Seine-et-Marne, Yvelines, Essonne, Hauts-de-Seine, Seine-Saint-Denis, Val-de-Marne et Val-d'Oise.",
      },
      {
        q: "Quelles vérifications sont obligatoires dans un ERP ?",
        a: "Les installations de sécurité et les extincteurs se vérifient au moins une fois par an (article MS 73). Les systèmes de sécurité incendie de catégorie A ou B sont en plus vérifiés tous les trois ans par un organisme agréé.",
      },
      {
        q: "Combien coûte une vérification ?",
        a: "Le prix dépend du nombre et du type d'équipements. Le devis est gratuit, après une étude sur place pour un nouveau client.",
      },
      {
        q: "Quand reçoit-on le rapport d'intervention ?",
        a: "Par e-mail, sous 24 heures et au plus tard 48 heures après le passage du technicien.",
      },
    ],
    communes: [
      "Paris (75)",
      "Seine-et-Marne (77)",
      "Yvelines (78)",
      "Essonne (91)",
      "Hauts-de-Seine (92)",
      "Seine-Saint-Denis (93)",
      "Val-de-Marne (94)",
      "Val-d'Oise (95)",
    ],
    areaServed: "Île-de-France",
  },
];

export function getZone(slug: string) {
  return zones.find((z) => z.slug === slug);
}
