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
      "Commerces, bureaux, hôtels, restaurants, établissements recevant du public, copropriétés : MISI accompagne les professionnels parisiens dans le suivi de leurs équipements de sécurité incendie.",
      "Extincteurs, RIA, BAES, désenfumage, portes coupe-feu, alarme incendie : chaque passage donne lieu à un rapport d'intervention et à la mise à jour de votre registre de sécurité. Vous pouvez demander un devis gratuit en ligne ou nous appeler au 07 50 64 48 54.",
    ],
    sections: [
      {
        h2: "Commerces, bureaux, ERP : les vérifications à prévoir",
        bullets: [
          "ERP : les extincteurs, BAES, RIA, portes coupe-feu et le désenfumage sont vérifiés au moins une fois par an (articles MS 72 et MS 73 du règlement de sécurité).",
          "Bureaux et locaux de travail : au moins un extincteur à eau pulvérisée pour 200 m² et par niveau, plus des appareils adaptés aux risques particuliers, comme un CO₂ près des armoires électriques (article R4227-29 du Code du travail).",
          "Blocs de secours (BAES) : un essai chaque mois par l'exploitant, un contrôle d'autonomie tous les six mois et une vérification générale chaque année.",
          "Registre de sécurité : obligatoire pour les ERP de catégories 1 à 4, il rassemble les rapports de vérification.",
        ],
      },
      {
        h2: "Immeubles partagés et copropriétés",
        paragraphs: [
          "Dans un immeuble parisien occupé par plusieurs commerces, bureaux ou logements, chaque occupant reste responsable des équipements de ses propres locaux. Les équipements des parties communes, eux, relèvent du propriétaire ou du syndic. Nous pouvons suivre les uns comme les autres.",
        ],
      },
      {
        h2: "Comment se passe une intervention",
        bullets: [
          "Nouveau client : rendez-vous, puis étude sur place du matériel et des locaux. Le devis est gratuit.",
          "Le technicien vérifie chaque équipement et remplit le registre de sécurité.",
          "Rapport d'intervention envoyé par e-mail sous 24 heures, 48 heures au maximum.",
        ],
      },
    ],
    faq: [
      {
        q: "Intervenez-vous dans tout Paris ?",
        a: "Oui, dans tous les arrondissements, ainsi que dans le reste de l'Île-de-France.",
      },
      {
        q: "À quelle fréquence faut-il vérifier les extincteurs d'un commerce ou d'un bureau ?",
        a: "Au moins une fois par an. Entre deux visites, l'exploitant contrôle que les appareils sont en place, accessibles et que le scellé n'a pas été retiré.",
      },
      {
        q: "Combien coûte une vérification à Paris ?",
        a: "Le prix dépend du nombre et du type d'équipements. Le devis est gratuit, après une étude sur place pour un nouveau client.",
      },
    ],
    communes: ["Paris (75)", "Tous les arrondissements, du 1er au 20e"],
    areaServed: "Paris",
  },
  {
    slug: "yonne-89",
    name: "Yonne (89)",
    kind: "department",
    titleTag: "Maintenance et sécurité incendie dans l'Yonne (89) | MISI",
    metaDescription:
      "MISI, sécurité incendie dans l'Yonne (89) : maintenance et installation d'extincteurs, RIA, BAES, désenfumage, alarme incendie. Devis gratuit.",
    label: "Zone d'intervention",
    h1: "Maintenance et sécurité incendie dans l'Yonne (89)",
    intro:
      "MISI est votre partenaire de proximité pour la sécurité incendie dans tout le département de l'Yonne : vérification, maintenance et installation de vos équipements, en conformité avec la réglementation ERP et Code du travail.",
    h2: "Votre spécialiste sécurité incendie de proximité dans l'Yonne",
    paragraphs: [
      "Implantée dans l'Yonne, l'entreprise MISI intervient auprès des ERP, des collectivités, des industries et des commerces du département pour assurer la conformité de leurs équipements de sécurité incendie. Notre établissement se trouve à Dollot, dans le nord du département : nous planifions vos vérifications annuelles et intervenons sous 48 heures en cas d'urgence.",
      "De la vérification annuelle des extincteurs à l'installation d'un système d'alarme, en passant par la maintenance des BAES, des RIA et du désenfumage, nous couvrons l'ensemble de vos obligations réglementaires. Chaque intervention donne lieu à un rapport détaillé pour la mise à jour de votre registre de sécurité.",
    ],
    sections: [
      {
        h2: "Extincteurs : ce qu'il faut savoir",
        bullets: [
          "Vérification au moins une fois par an dans les ERP (article MS 73) ; c'est aussi la référence de la norme NF S 61-919 pour les lieux de travail.",
          "Au moins un extincteur à eau pulvérisée pour 200 m² et par niveau dans les locaux de travail (article R4227-29 du Code du travail).",
          "Appareils à eau avec additif : charge renouvelée à 5 et 15 ans, révision en atelier à 10 ans, durée de vie de 20 ans.",
          "Lors de la visite, chaque appareil est contrôlé un par un : scellé, état du corps, pesée des CO₂, joints, puis pose d'une étiquette datée.",
        ],
      },
      {
        h2: "Poteaux incendie privés",
        paragraphs: [
          "Si un poteau incendie ou une réserve d'eau se trouve sur votre terrain et vous appartient, son contrôle est à votre charge. Le règlement départemental de défense extérieure contre l'incendie de l'Yonne prévoit un contrôle technique au plus tous les trois ans. Nous réalisons l'essai de débit et de pression et vous remettons le rapport avec les mesures.",
        ],
      },
    ],
    faq: [
      {
        q: "Intervenez-vous dans tout le département de l'Yonne ?",
        a: "Oui : Sens, Auxerre, Joigny, Avallon, Migennes, Tonnerre, Saint-Florentin, Toucy et toutes les autres communes du département.",
      },
      {
        q: "En combien de temps pouvez-vous intervenir en cas d'urgence ?",
        a: "Sous 48 heures. Les vérifications périodiques sont planifiées avec vous à l'avance.",
      },
      {
        q: "Mon entreprise n'est pas un ERP : dois-je faire vérifier mes extincteurs ?",
        a: "Oui. Le Code du travail impose des extincteurs adaptés et en état de fonctionner ; la vérification annuelle est la référence de la norme NF S 61-919.",
      },
      {
        q: "Combien coûte une vérification dans l'Yonne ?",
        a: "Le prix dépend du nombre et du type d'équipements. Le devis est gratuit, après une étude sur place pour un nouveau client.",
      },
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
    titleTag: "Maintenance sécurité incendie en Seine-et-Marne (77) | MISI",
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
    sections: [
      {
        h2: "Blocs de secours (BAES) : les contrôles à prévoir",
        paragraphs: [
          "Les blocs autonomes d'éclairage de sécurité balisent les sorties et les circulations quand le courant est coupé. Ils doivent fonctionner le jour où il faut évacuer :",
        ],
        bullets: [
          "un essai chaque mois par l'exploitant, pour vérifier que les blocs passent en mode secours ;",
          "un contrôle d'autonomie tous les six mois ;",
          "une vérification générale chaque année, que nous réalisons, avec remplacement des blocs ou des batteries défaillants.",
        ],
      },
      {
        h2: "Désenfumage en Seine-et-Marne : entretien et vérification",
        paragraphs: [
          "En cas d'incendie, le désenfumage évacue les fumées et la chaleur pour que les escaliers et les circulations restent praticables pendant l'évacuation. Il doit être vérifié au moins une fois par an, avec un essai de fonctionnement. En 2026, nous avons par exemple vérifié le désenfumage de sites à Chelles et à Chanteloup-en-Brie.",
          "Ce que nous contrôlons dépend du type de commande :",
        ],
        bullets: [
          "commande mécanique à câble : ouverture de l'exutoire, câble, poulies de renvoi, fusible thermique, graissage et réarmement ;",
          "commande pneumatique au CO₂ : cartouche de déclenchement, treuil et canalisations ;",
          "commande électrique : déclencheur, ventouses, détecteurs et liaison avec la centrale ;",
          "dans tous les cas, les amenées d'air en partie basse, puis un rapport qui liste les anomalies et nos préconisations.",
        ],
      },
      {
        h2: "Extincteurs et portes coupe-feu",
        bullets: [
          "Extincteurs : vérification au moins une fois par an, avec des appareils adaptés aux risques de chaque local.",
          "Portes coupe-feu : contrôle des déclencheurs, du ferme-porte et de la fermeture complète.",
        ],
      },
    ],
    faq: [
      {
        q: "Intervenez-vous dans toute la Seine-et-Marne ?",
        a: "Oui : Montereau-Fault-Yonne, Provins, Fontainebleau, Melun, Nemours, Chelles, Pontault-Combault et le reste du département.",
      },
      {
        q: "Tous les combien faut-il contrôler un poteau incendie privé en Seine-et-Marne ?",
        a: "Le règlement départemental prévoit un contrôle au moins tous les deux ans, à la charge du propriétaire. Nous réalisons l'essai de débit et de pression et remettons un rapport avec les mesures.",
      },
      {
        q: "Qui teste les blocs de secours chaque mois ?",
        a: "L'exploitant, avec un simple essai de passage en mode secours. Nous réalisons la vérification annuelle et le contrôle d'autonomie.",
      },
      {
        q: "Combien coûte une vérification en Seine-et-Marne ?",
        a: "Le prix dépend du nombre et du type d'équipements. Le devis est gratuit, après une étude sur place pour un nouveau client.",
      },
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
    slug: "aube-10",
    name: "Aube (10)",
    kind: "department",
    titleTag: "Sécurité incendie dans l'Aube (10) | MISI",
    metaDescription:
      "Extincteurs, RIA, BAES, désenfumage, poteaux incendie dans l'Aube (10) : MISI intervient sous 48 h à Troyes et dans tout le département. Devis gratuit.",
    label: "Zone d'intervention",
    h1: "Sécurité incendie dans l'Aube (10)",
    intro:
      "MISI intervient dans tout le département de l'Aube, sous 48 heures, pour la vente, l'installation, la vérification et la maintenance de vos équipements de sécurité incendie. Notre établissement de Dollot, dans le nord de l'Yonne, se trouve à environ 75 km de Troyes à vol d'oiseau.",
    h2: "Votre entreprise de sécurité incendie dans l'Aube",
    paragraphs: [
      "Commerces et bureaux de l'agglomération troyenne, établissements recevant du public, entrepôts, sites industriels, collectivités et copropriétés : nous suivons leurs extincteurs, RIA, blocs de secours (BAES), désenfumage, portes coupe-feu et alarmes incendie.",
      "Vous avez un poteau incendie ou une réserve d'eau privée ? Le règlement départemental de défense extérieure contre l'incendie de l'Aube prévoit des contrôles techniques périodiques au moins tous les deux ans, ou tous les trois ans pour les communes de plus de 300 points d'eau. Pour un poteau privé, ce contrôle est à la charge du propriétaire. Nous réalisons la mesure de débit et de pression et vous remettons un rapport avec les résultats.",
      "Chaque passage donne lieu à un rapport d'intervention et à la mise à jour de votre registre de sécurité. Vous pouvez demander un devis gratuit en ligne ou nous appeler au 07 50 64 48 54.",
    ],
    sections: [
      {
        h2: "Commerces et magasins d'usine de l'agglomération troyenne",
        paragraphs: [
          "Troyes est connue pour ses magasins d'usine. Comme tous les magasins, ce sont des établissements recevant du public de type M. Leurs moyens de secours doivent être vérifiés au moins une fois par an (article MS 73 du règlement de sécurité), et les sorties doivent rester dégagées malgré les stocks et les présentoirs.",
        ],
        bullets: [
          "Extincteurs répartis dans la surface de vente et les réserves, avec des CO₂ près des tableaux électriques ;",
          "Blocs de secours au-dessus des sorties et le long des allées : un essai chaque mois par l'exploitant, une vérification générale chaque année ;",
          "Désenfumage et alarme incendie vérifiés chaque année, avec un essai de fonctionnement ;",
          "Registre de sécurité à jour, à présenter lors des visites de la commission de sécurité.",
        ],
      },
    ],
    faq: [
      {
        q: "Intervenez-vous dans tout le département de l'Aube ?",
        a: "Oui : Troyes et son agglomération, Romilly-sur-Seine, Nogent-sur-Seine, Bar-sur-Aube, Bar-sur-Seine, Brienne-le-Château et le reste du département.",
      },
      {
        q: "Quel est votre délai d'intervention dans l'Aube ?",
        a: "Nous intervenons sous 48 heures. Pour un nouveau client, nous commençons par une étude sur place, puis nous envoyons un devis gratuit.",
      },
      {
        q: "Tous les combien faut-il contrôler un poteau incendie privé dans l'Aube ?",
        a: "Le règlement départemental prévoit des contrôles techniques au moins tous les deux ans (tous les trois ans au-delà de 300 points d'eau sur la commune). Pour un poteau privé, c'est au propriétaire de les faire réaliser.",
      },
      {
        q: "Combien coûte une vérification dans l'Aube ?",
        a: "Le prix dépend du nombre et du type d'équipements. Le devis est gratuit.",
      },
    ],
    communes: [
      "Troyes",
      "Romilly-sur-Seine",
      "La Chapelle-Saint-Luc",
      "Saint-André-les-Vergers",
      "Sainte-Savine",
      "Saint-Julien-les-Villas",
      "Nogent-sur-Seine",
      "Bar-sur-Aube",
      "Bar-sur-Seine",
      "Brienne-le-Château",
      "Arcis-sur-Aube",
      "Aix-Villemaur-Pâlis",
    ],
    areaServed: "Aube",
  },
  {
    slug: "loiret-45",
    name: "Loiret (45)",
    kind: "department",
    titleTag: "Sécurité incendie dans le Loiret (45) | MISI",
    metaDescription:
      "Extincteurs, RIA, BAES, désenfumage, CATI, poteaux incendie dans le Loiret (45) : MISI intervient sous 48 h à Orléans, Montargis, Gien. Devis gratuit.",
    label: "Zone d'intervention",
    h1: "Sécurité incendie dans le Loiret (45)",
    intro:
      "MISI intervient dans tout le Loiret, sous 48 heures, pour la vente, l'installation, la vérification et la maintenance de vos équipements de sécurité incendie. Notre établissement de Dollot, dans l'Yonne, se trouve à environ 35 km de Montargis et 90 km d'Orléans à vol d'oiseau.",
    h2: "Votre entreprise de sécurité incendie dans le Loiret",
    paragraphs: [
      "Commerces, bureaux, établissements recevant du public, entrepôts logistiques, sites industriels, collectivités et copropriétés : nous suivons leurs extincteurs, RIA, blocs de secours (BAES), désenfumage, portes coupe-feu, alarmes et centrales d'alarme technique incendie (CATI). En 2026, nous avons par exemple vérifié une CATI à Meung-sur-Loire.",
      "Vous avez un poteau incendie privé ? Le règlement départemental de défense extérieure contre l'incendie du Loiret prévoit un contrôle fonctionnel chaque année (accès, visibilité, présence d'eau, manœuvre) et une mesure de débit et de pression au moins tous les trois ans, ainsi qu'après toute modification du réseau. Pour un poteau privé, c'est au propriétaire de les faire réaliser. Nous pouvons nous en charger et vous remettre un rapport avec les mesures.",
      "Chaque passage donne lieu à un rapport d'intervention et à la mise à jour de votre registre de sécurité. Vous pouvez demander un devis gratuit en ligne ou nous appeler au 07 50 64 48 54.",
    ],
    sections: [
      {
        h2: "Centrales d'alarme technique incendie (CATI)",
        paragraphs: [
          "La CATI commande la mise en sécurité du bâtiment en cas d'alarme : désenfumage, fermeture des portes coupe-feu, alarme d'évacuation. Lors de la vérification, nous contrôlons chaque détecteur, déclencheur manuel, sirène et flash, la centrale elle-même et les asservissements.",
        ],
      },
      {
        h2: "Entrepôts logistiques du Loiret",
        paragraphs: [
          "Autour d'Orléans, de Saran ou de Montargis, le Loiret accueille de nombreux entrepôts logistiques. Les grands entrepôts couverts relèvent de la réglementation des installations classées (rubrique 1510), qui impose notamment des moyens de lutte contre l'incendie et le désenfumage des cellules de stockage.",
        ],
        bullets: [
          "Extincteurs adaptés aux marchandises stockées et aux zones de charge des chariots ;",
          "RIA : vérification annuelle, avec contrôle de la pression au robinet le plus éloigné ;",
          "Désenfumage des cellules : exutoires et commandes vérifiés au moins une fois par an ;",
          "Portes coupe-feu entre les cellules : contrôle des déclencheurs et de la fermeture complète.",
        ],
      },
    ],
    faq: [
      {
        q: "Intervenez-vous dans tout le Loiret ?",
        a: "Oui : Orléans et sa métropole, Montargis, Gien, Pithiviers, Meung-sur-Loire, Briare et le reste du département.",
      },
      {
        q: "Quel est votre délai d'intervention dans le Loiret ?",
        a: "Nous intervenons sous 48 heures. Pour un nouveau client, nous commençons par une étude sur place, puis nous envoyons un devis gratuit.",
      },
      {
        q: "Tous les combien faut-il contrôler un poteau incendie privé dans le Loiret ?",
        a: "Le règlement départemental prévoit un contrôle fonctionnel chaque année et une mesure de débit et de pression au moins tous les trois ans. Pour un poteau privé, c'est au propriétaire de les faire réaliser.",
      },
      {
        q: "Combien coûte une vérification dans le Loiret ?",
        a: "Le prix dépend du nombre et du type d'équipements. Le devis est gratuit.",
      },
    ],
    communes: [
      "Orléans",
      "Montargis",
      "Gien",
      "Pithiviers",
      "Meung-sur-Loire",
      "Fleury-les-Aubrais",
      "Saran",
      "Olivet",
      "Saint-Jean-de-Braye",
      "Amilly",
      "Châlette-sur-Loing",
      "Briare",
    ],
    areaServed: "Loiret",
  },
  {
    slug: "nievre-58",
    name: "Nièvre (58)",
    kind: "department",
    titleTag: "Sécurité incendie dans la Nièvre (58) | MISI",
    metaDescription:
      "Extincteurs, RIA, BAES, désenfumage, poteaux incendie dans la Nièvre (58) : MISI intervient sous 48 h à Nevers, Cosne, Clamecy. Devis gratuit.",
    label: "Zone d'intervention",
    h1: "Sécurité incendie dans la Nièvre (58)",
    intro:
      "MISI intervient dans toute la Nièvre, sous 48 heures, pour la vente, l'installation, la vérification et la maintenance de vos équipements de sécurité incendie. Depuis notre établissement de Dollot, dans l'Yonne, Clamecy et Cosne-Cours-sur-Loire sont à environ 90 km à vol d'oiseau, Nevers à environ 135 km.",
    h2: "Votre entreprise de sécurité incendie dans la Nièvre",
    paragraphs: [
      "Commerces et bureaux de Nevers et de son agglomération, établissements recevant du public, maisons de retraite, sites industriels, collectivités et copropriétés : nous suivons leurs extincteurs, RIA, blocs de secours (BAES), désenfumage, portes coupe-feu et alarmes incendie.",
      "Vous avez un poteau ou une bouche d'incendie privés ? Le règlement départemental de défense extérieure contre l'incendie de la Nièvre précise que le contrôle technique (les mesures) est à la charge du propriétaire pour les points d'eau privés, et qu'il doit être réalisé au maximum tous les trois ans. Nous réalisons la mesure de débit et de pression et vous remettons un rapport avec les résultats.",
      "Chaque passage donne lieu à un rapport d'intervention et à la mise à jour de votre registre de sécurité. Vous pouvez demander un devis gratuit en ligne ou nous appeler au 07 50 64 48 54.",
    ],
    sections: [
      {
        h2: "Comment se passe une intervention",
        bullets: [
          "Nouveau client : rendez-vous, puis étude sur place du matériel et des locaux. Le devis est gratuit.",
          "Le technicien vérifie chaque équipement et remplit le registre de sécurité.",
          "Rapport d'intervention envoyé par e-mail sous 24 heures, 48 heures au maximum.",
        ],
      },
      {
        h2: "Maisons de retraite, résidences et hôtels",
        paragraphs: [
          "EHPAD, résidences, hôtels : ces établissements ont des locaux à sommeil, où l'alerte et la mise en sécurité des personnes doivent être rapides. Nous connaissons ce type de site : nous assurons par exemple la maintenance d'un EHPAD à La Courneuve, en Seine-Saint-Denis.",
        ],
        bullets: [
          "Système de sécurité incendie : détecteurs, déclencheurs manuels, alarme et mise en sécurité du bâtiment ;",
          "Portes coupe-feu maintenues ouvertes par des ventouses, qui doivent se fermer seules à l'alarme ;",
          "Désenfumage des circulations, vérifié au moins une fois par an ;",
          "Blocs de secours et extincteurs, vérifiés chaque année, avec mise à jour du registre de sécurité.",
        ],
      },
    ],
    faq: [
      {
        q: "Intervenez-vous dans toute la Nièvre ?",
        a: "Oui : Nevers et son agglomération, Cosne-Cours-sur-Loire, Clamecy, Decize, La Charité-sur-Loire, Château-Chinon et le reste du département.",
      },
      {
        q: "Quel est votre délai d'intervention dans la Nièvre ?",
        a: "Nous intervenons sous 48 heures. Pour un nouveau client, nous commençons par une étude sur place, puis nous envoyons un devis gratuit.",
      },
      {
        q: "Tous les combien faut-il contrôler un poteau incendie privé dans la Nièvre ?",
        a: "Le règlement départemental prévoit un contrôle technique au maximum tous les trois ans, à la charge du propriétaire pour un poteau privé.",
      },
      {
        q: "Combien coûte une vérification dans la Nièvre ?",
        a: "Le prix dépend du nombre et du type d'équipements. Le devis est gratuit.",
      },
    ],
    communes: [
      "Nevers",
      "Cosne-Cours-sur-Loire",
      "Varennes-Vauzelles",
      "Decize",
      "Clamecy",
      "La Charité-sur-Loire",
      "Fourchambault",
      "Imphy",
      "Château-Chinon",
      "Corbigny",
      "Luzy",
      "Cercy-la-Tour",
    ],
    areaServed: "Nièvre",
  },
  {
    slug: "cote-d-or-21",
    name: "Côte-d'Or (21)",
    kind: "department",
    titleTag: "Sécurité incendie en Côte-d'Or (21) | MISI",
    metaDescription:
      "Extincteurs, RIA, BAES, désenfumage, poteaux incendie en Côte-d'Or (21) : MISI intervient sous 48 h à Dijon, Beaune, Montbard. Devis gratuit.",
    label: "Zone d'intervention",
    h1: "Sécurité incendie en Côte-d'Or (21)",
    intro:
      "MISI intervient dans toute la Côte-d'Or, sous 48 heures, pour la vente, l'installation, la vérification et la maintenance de vos équipements de sécurité incendie. Depuis notre établissement de Dollot, dans l'Yonne, Montbard est à environ 115 km à vol d'oiseau et Dijon à environ 180 km.",
    h2: "Votre entreprise de sécurité incendie en Côte-d'Or",
    paragraphs: [
      "Commerces et bureaux de la métropole dijonnaise, établissements recevant du public, hôtels et restaurants, entrepôts, sites industriels, collectivités et copropriétés : nous suivons leurs extincteurs, RIA, blocs de secours (BAES), désenfumage, portes coupe-feu et alarmes incendie.",
      "Vous avez un poteau incendie privé ? Le règlement départemental de défense extérieure contre l'incendie de la Côte-d'Or confie le contrôle technique périodique des points d'eau privés à leur propriétaire, avec une périodicité maximale de trois ans. Ce contrôle peut être confié à un prestataire : nous réalisons la mesure de débit et de pression et vous remettons un rapport avec les résultats.",
      "Chaque passage donne lieu à un rapport d'intervention et à la mise à jour de votre registre de sécurité. Vous pouvez demander un devis gratuit en ligne ou nous appeler au 07 50 64 48 54.",
    ],
    sections: [
      {
        h2: "Portes coupe-feu et désenfumage",
        paragraphs: [
          "En cas d'incendie, les portes coupe-feu doivent se fermer seules et le désenfumage doit s'ouvrir pour évacuer les fumées. Nous vérifions :",
        ],
        bullets: [
          "les portes coupe-feu : déclencheurs, ferme-porte et fermeture complète ;",
          "le désenfumage et les exutoires, au moins une fois par an, avec un essai de fonctionnement.",
        ],
      },
      {
        h2: "Hôtels, restaurants et caves : des risques particuliers",
        paragraphs: [
          "Dijon, Beaune et la route des Grands Crus accueillent de nombreux visiteurs. Les hôtels (ERP de type O) ont des locaux à sommeil, et les restaurants (type N) des cuisines où l'huile peut s'enflammer.",
        ],
        bullets: [
          "Cuisines : extincteurs adaptés aux feux d'huiles et de graisses (classe F), et CO₂ près des équipements électriques ;",
          "Hôtels : alarme incendie, portes coupe-feu des couloirs et blocs de secours vérifiés chaque année ;",
          "Caves et salles de dégustation ouvertes au public : sorties balisées et extincteurs accessibles ;",
          "Blocs de secours : un essai chaque mois par l'exploitant, une vérification générale chaque année, que nous réalisons.",
        ],
      },
    ],
    faq: [
      {
        q: "Intervenez-vous dans toute la Côte-d'Or ?",
        a: "Oui : Dijon et sa métropole, Beaune, Montbard, Châtillon-sur-Seine, Semur-en-Auxois, Auxonne et le reste du département.",
      },
      {
        q: "Quel est votre délai d'intervention en Côte-d'Or ?",
        a: "Nous intervenons sous 48 heures. Pour un nouveau client, nous commençons par une étude sur place, puis nous envoyons un devis gratuit.",
      },
      {
        q: "Tous les combien faut-il contrôler un poteau incendie privé en Côte-d'Or ?",
        a: "Le règlement départemental prévoit un contrôle technique au maximum tous les trois ans, à la charge du propriétaire pour un poteau privé. Il peut être réalisé par un prestataire comme MISI.",
      },
      {
        q: "Combien coûte une vérification en Côte-d'Or ?",
        a: "Le prix dépend du nombre et du type d'équipements. Le devis est gratuit.",
      },
    ],
    communes: [
      "Dijon",
      "Beaune",
      "Chenôve",
      "Talant",
      "Quetigny",
      "Longvic",
      "Chevigny-Saint-Sauveur",
      "Montbard",
      "Châtillon-sur-Seine",
      "Semur-en-Auxois",
      "Auxonne",
      "Is-sur-Tille",
    ],
    areaServed: "Côte-d'Or",
  },
  {
    slug: "auxerre",
    name: "Auxerre",
    kind: "city",
    titleTag: "Extincteurs et sécurité incendie à Auxerre (89) | MISI",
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
    titleTag: "Extincteurs et sécurité incendie à Sens (89) | MISI",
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
    titleTag: "Extincteurs et sécurité incendie à Joigny (89) | MISI",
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
    titleTag: "Extincteurs et sécurité incendie à Avallon (89) | MISI",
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
    titleTag: "Extincteurs et sécurité incendie à Migennes (89) | MISI",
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
