/**
 * Guides « questions fréquentes » : réponses courtes, sourcées sur les textes
 * officiels ou l'INRS. Vérifier les références avant toute modification : une
 * erreur réglementaire nuit à la crédibilité du site.
 */

export type GuideLink = { text: string; href: string; note?: string };
export type GuideSection = { h2: string; paragraphs?: string[]; bullets?: string[]; links?: GuideLink[] };
export type GuideSource = { label: string; url: string };

export type Guide = {
  slug: string;
  title: string;
  titleTag: string;
  description: string;
  /** Réponse directe, affichée en tête de page. */
  answer: string;
  sections: GuideSection[];
  sources: GuideSource[];
  /** Prestation liée (slug sous `/prestations/`). */
  prestation?: string;
  /** Autres prestations qui renvoient vers ce guide. */
  alsoFor?: string[];
  /** Guides proposés en « À lire aussi » (slugs). */
  related: string[];
  /** Dates réelles de publication et de dernière mise à jour (AAAA-MM-JJ). */
  datePublished: string;
  dateModified: string;
};

const INRS = {
  label: "INRS, brochure ED 828, « Principales vérifications périodiques » (édition 2026)",
  url: "https://inrs.fr/dam/inrs/CataloguePapier/ED/TI-ED-828.pdf",
};
const MS = {
  label: "Légifrance, articles MS 72 à MS 75 du règlement de sécurité ERP (arrêté du 25 juin 1980)",
  url: "https://www.legifrance.gouv.fr/codes/section_lc/JORFTEXT000000290033/LEGISCTA000020317753/",
};
const HABITATION = {
  label: "Légifrance, arrêté du 31 janvier 1986 (bâtiments d'habitation)",
  url: "https://www.legifrance.gouv.fr/loda/id/JORFTEXT000000474032/",
};

export const guides: Guide[] = [
  {
    slug: "verification-extincteurs-obligatoire",
    title: "La vérification des extincteurs est-elle obligatoire ?",
    titleTag: "Vérification des extincteurs : obligatoire, fréquence | MISI",
    description:
      "Vérification annuelle des extincteurs : ce que prévoient le règlement ERP, le Code du travail et les normes, et ce qui se passe à 5, 10 et 15 ans.",
    answer:
      "Oui. Il faut prévoir une vérification tous les ans : elle est imposée au moins une fois par an dans les établissements recevant du public (ERP), et c'est la référence professionnelle dans les autres locaux.",
    prestation: "extincteurs",
    related: ["registre-de-securite", "prix-et-deroulement-intervention", "obligations-securite-incendie-erp-entreprise-copropriete"],
    datePublished: "2026-11-06",
    dateModified: "2026-12-03",
    sections: [
      {
        h2: "Ce que disent les textes",
        bullets: [
          "ERP : le règlement de sécurité (article MS 73) impose de vérifier les appareils mobiles au moins une fois par an, en cours d'exploitation.",
          "Lieux de travail : le Code du travail (articles R4227-29 et R4227-39) impose des extincteurs adaptés, en état de fonctionner, et des essais et exercices au moins tous les six mois. La fréquence annuelle vient de la norme NF S 61-919 et de la règle APSAD R4.",
          "La vérification annuelle se fait avec une tolérance de deux mois, selon l'INRS.",
        ],
      },
      {
        h2: "Quel extincteur pour quel feu ?",
        bullets: [
          "Eau pulvérisée avec additif : feux de solides (classe A) et de liquides (classe B). C'est l'appareil de base des bureaux, commerces et parties communes.",
          "Poudre ABC : feux de solides, de liquides et de gaz (classes A, B et C). On la trouve souvent dans les parkings, les chaufferies et les ateliers.",
          "CO₂ : feux de liquides et équipements électriques. Il ne laisse pas de résidu, d'où sa place près des armoires électriques et des salles informatiques.",
        ],
      },
      {
        h2: "Ce que contrôle le technicien pendant la visite annuelle",
        paragraphs: [
          "Chaque appareil est contrôlé un par un, selon notre procédure de maintenance :",
        ],
        bullets: [
          "la présence du scellé et de la goupille de sécurité ;",
          "l'état extérieur du corps : corrosion, chocs, déformations ;",
          "la lisibilité du mode d'emploi, le flexible ou le diffuseur, la tête de commande ;",
          "pour un CO₂, la pesée : au-delà de 10 % de perte, l'appareil est rechargé ;",
          "pour un appareil à pression auxiliaire, l'ouverture et l'inspection intérieure, le contrôle de la poudre (pas de prise en masse) et la pesée de la cartouche de gaz, remplacée au-delà de 10 % de perte ;",
          "pour un appareil à pression permanente, le contrôle du manomètre ;",
          "le remplacement des joints, avec une membrane toujours neuve, puis la pose d'un nouveau scellé et d'une étiquette de maintenance datée.",
        ],
      },
      {
        h2: "Les échéances selon le type d'appareil",
        bullets: [
          "Inspection régulière par l'exploitant : au moins tous les trois mois, de préférence tous les mois (INRS).",
          "Eau avec additif : visite chaque année, renouvellement de la charge à 5 ans et à 15 ans, révision en atelier à 10 ans, durée de vie de 20 ans.",
          "Poudre : visite chaque année, durée de vie de 20 ans.",
          "CO₂ : visite chaque année avec pesée, sans maintenance à 5 ans ; pas de durée de vie fixée, l'appareil est remplacé s'il n'est plus en état.",
        ],
      },
      {
        h2: "Ce que vous pouvez vérifier entre deux visites",
        bullets: [
          "L'extincteur est à sa place, visible, signalé et facile à atteindre.",
          "Le scellé et la goupille sont en place : sinon, l'appareil a peut-être servi.",
          "L'aiguille du manomètre est dans la zone verte, pour les appareils qui en ont un.",
          "L'étiquette de vérification date de moins d'un an.",
          "Un extincteur qui a servi, même un peu, doit être rechargé avant d'être remis en place.",
        ],
      },
      {
        h2: "Que devient la vérification dans le registre ?",
        paragraphs: [
          "Chaque vérification est notée sur l'appareil et consignée dans le registre de sécurité. MISI signe le registre à la fin du passage et envoie son rapport par e-mail. Le rapport signale les appareils à recharger, à réviser ou à remplacer, avec leur emplacement.",
        ],
      },
    ],
    sources: [MS, INRS, { label: "Code du travail, article R4227-39", url: "https://code.travail.gouv.fr/code-du-travail/r4227-39" }],
  },
  {
    slug: "verification-baes",
    title: "Quelles vérifications pour les BAES ?",
    titleTag: "Vérification des BAES : mensuelle, semestrielle, annuelle",
    description:
      "Blocs d'éclairage de sécurité : essai de basculement, contrôle d'autonomie et vérification annuelle. Les fréquences à respecter en ERP et au travail.",
    answer:
      "Un BAES se contrôle à trois rythmes : un essai de basculement chaque mois, un contrôle d'autonomie tous les six mois et une vérification générale chaque année.",
    prestation: "baes",
    related: ["registre-de-securite", "obligations-securite-incendie-erp-entreprise-copropriete", "plan-evacuation-obligatoire"],
    datePublished: "2026-11-06",
    dateModified: "2026-12-03",
    sections: [
      {
        h2: "Le calendrier",
        bullets: [
          "Chaque mois : essai de passage en éclairage de sécurité.",
          "Tous les 6 mois : contrôle de l'autonomie (une heure sur les lieux de travail).",
          "Chaque année : vérification générale de l'installation.",
        ],
      },
      {
        h2: "BAES d'évacuation et BAES d'ambiance",
        paragraphs: [
          "Le BAES d'évacuation porte un pictogramme : il signale les sorties et le chemin pour les atteindre. Le BAES d'ambiance, dit anti-panique, éclaire les grands locaux de façon diffuse pour que les occupants ne se retrouvent pas dans le noir. Les deux se vérifient de la même façon.",
        ],
      },
      {
        h2: "Qui fait quoi ?",
        paragraphs: [
          "Les contrôles mensuels et semestriels peuvent être faits par l'exploitant ou une personne qualifiée. Certains blocs dits SATI réalisent eux-mêmes une partie des tests, mais il faut en suivre les résultats. La vérification annuelle est faite par un technicien, ou par un organisme accrédité ou une personne qualifiée sur les lieux de travail.",
          "MISI réalise la vérification annuelle et, sur demande, le passage semestriel, et les inscrit au registre de sécurité. L'essai mensuel reste en général à la charge de l'exploitant.",
        ],
      },
      {
        h2: "Blocs SATI : ce qui change",
        paragraphs: [
          "Un bloc SATI teste tout seul sa lampe, sa charge et son autonomie d'une heure. Son voyant indique le résultat : vert, le bloc est bon ; jaune, il a un défaut à traiter. Ces tests automatiques ne dispensent pas de regarder les voyants régulièrement, ni de la vérification annuelle.",
        ],
      },
      {
        h2: "Ce que fait MISI pendant la vérification annuelle",
        bullets: [
          "Coupure de l'alimentation normale : tous les blocs doivent s'allumer.",
          "Essai de la télécommande : mise au repos des blocs, puis remise en fonction.",
          "Contrôle d'une autonomie d'au moins une heure et contrôle des batteries.",
          "Nettoyage des blocs et contrôle des pictogrammes.",
          "Remise en charge : il faut environ 12 heures pour que les blocs retrouvent leur pleine autonomie.",
          "Étiquette de vérification, rapport d'intervention et mise à jour du registre de sécurité.",
        ],
      },
      {
        h2: "Bon à savoir",
        bullets: [
          "Après l'essai d'autonomie, les blocs sont déchargés pendant plusieurs heures : mieux vaut planifier ce contrôle en dehors des heures d'ouverture.",
          "Une autonomie inférieure à une heure signale le plus souvent une batterie à remplacer.",
          "Un bloc masqué par une étagère, une enseigne ou une cloison ne joue plus son rôle, même s'il fonctionne.",
        ],
      },
    ],
    sources: [
      INRS,
      {
        label: "Légifrance, articles EL 18 et EL 19 du règlement de sécurité ERP",
        url: "https://www.legifrance.gouv.fr/codes/section_lc/JORFTEXT000000290033/LEGISCTA000020314182/2023-09-20",
      },
    ],
  },
  {
    slug: "verification-ria-desenfumage-portes-coupe-feu",
    title: "RIA, désenfumage, portes coupe-feu : quelles vérifications ?",
    alsoFor: ["ria", "desenfumage", "portes-coupe-feu"],
    titleTag: "RIA, désenfumage, portes coupe-feu : vérifications | MISI",
    description:
      "Les fréquences de vérification à connaître pour les RIA, le désenfumage et les portes coupe-feu, selon le type de bâtiment.",
    answer:
      "En ERP, les équipements de sécurité se vérifient au moins une fois par an. Pour les portes coupe-feu, la fréquence dépend du bâtiment et du type de porte : il faut d'abord regarder les textes applicables.",
    related: ["exutoires-desenfumage-verification", "registre-de-securite", "obligations-securite-incendie-erp-entreprise-copropriete"],
    datePublished: "2026-11-06",
    dateModified: "2026-12-03",
    sections: [
      {
        h2: "RIA",
        paragraphs: [
          "La référence professionnelle (règle APSAD R5) prévoit une surveillance chaque trimestre, une maintenance chaque année et un contrôle de conformité après 10 ans. Voici ce que prévoit notre procédure de maintenance :",
        ],
        bullets: [
          "Chaque trimestre : manœuvre des vannes, arrivée de l'eau jusqu'à la lance, essai à plein débit du RIA le plus défavorisé et d'un autre, et, s'il y a un surpresseur, démarrage, arrêt et pressions statique et dynamique.",
          "Chaque année : vérification selon la norme NF EN 671-3, avec une pression d'au moins 0,25 MPa au RIA le plus éloigné, lance ouverte ; contrôle du clapet anti-retour, de l'anti-bélier et des moteurs de pompe.",
          "Tous les 3 ans : nettoyage des réservoirs, s'il y en a.",
          "Tous les 5 ans : remplacement de tous les joints.",
          "Tous les 10 ans : analyse d'un échantillon de tuyauterie et rinçage du réseau.",
        ],
      },
      {
        h2: "Désenfumage",
        paragraphs: [
          "En ERP, le désenfumage se vérifie chaque année. Un contrôle tous les trois ans par un organisme agréé s'ajoute dans certains cas : désenfumage mécanique avec un système de sécurité incendie de catégorie A ou B. Dans les immeubles d'habitation concernés, l'arrêté de 1986 prévoit un contrôle au moins annuel.",
          "Ce que nous contrôlons dépend du type de commande :",
        ],
        bullets: [
          "Commande mécanique à câble : câble, poulies, fusible thermique, graissage et réarmement.",
          "Commande pneumatique au CO₂ : cartouche de déclenchement, treuil, canalisations en cuivre.",
          "Commande électrique : déclencheur, ventouse électromagnétique, détecteurs et liaison avec la centrale.",
        ],
      },
      {
        h2: "Portes coupe-feu",
        paragraphs: [
          "Nous n'avons pas trouvé de fréquence unique valable pour toutes les portes. L'exploitant doit s'assurer qu'elles fonctionnent correctement, et les portes automatiques des ERP demandent un contrat d'entretien. Nous définissons le suivi avec vous selon votre bâtiment.",
        ],
        bullets: [
          "Porte battante : vantaux, joints intumescents, paumelles, ferme-porte et sa tension, jeux autour de la porte, dispositifs de déclenchement.",
          "Porte coulissante : tablier, rails, câbles et fusibles, contrepoids, verrouillage, contacts de fin de course, déclencheurs thermiques ou électromagnétiques, vitesse de fermeture et synchronisation.",
          "Dans les deux cas : réglage, lubrification et nettoyage.",
        ],
      },
      {
        h2: "Bon à savoir",
        bullets: [
          "Une porte coupe-feu calée ouverte ne protège plus rien. Si elle doit rester ouverte, elle doit être tenue par un dispositif qui la libère en cas d'alarme, comme une ventouse.",
          "Un RIA dont l'accès est encombré ou dont le tuyau est mal enroulé perd de précieuses secondes le jour où il sert.",
          "Après une rénovation de toiture, faites vérifier les exutoires : un ouvrant bloqué ou un câble arraché passe facilement inaperçu.",
        ],
      },
    ],
    sources: [INRS, MS, HABITATION],
  },
  {
    slug: "obligations-securite-incendie-erp-entreprise-copropriete",
    title: "Quelles obligations pour un ERP, une entreprise ou une copropriété ?",
    titleTag: "Obligations incendie : ERP, entreprise, copropriété | MISI",
    description:
      "Les principales obligations de sécurité incendie selon votre bâtiment : établissement recevant du public, lieu de travail ou immeuble d'habitation.",
    answer:
      "Les règles dépendent du bâtiment. Dans tous les cas, le responsable doit maintenir ses équipements en bon état et pouvoir prouver qu'ils sont vérifiés.",
    related: ["verification-extincteurs-obligatoire", "registre-de-securite", "batiment-plusieurs-occupants-copropriete-securite-incendie"],
    datePublished: "2026-11-06",
    dateModified: "2026-11-26",
    sections: [
      {
        h2: "ERP",
        bullets: [
          "Équipements entretenus et maintenus en bon état de fonctionnement (article MS 72).",
          "Vérifications au moins annuelles (article MS 73).",
          "Registre de sécurité pour les catégories 1 à 4 (article MS 75 et Code de la construction).",
          "Pour la 5e catégorie, les règles sont adaptées : un technicien compétent contrôle les moyens de secours (article PE 4).",
        ],
      },
      {
        h2: "Article MS 73 : ce qu'il impose",
        bullets: [
          "Avant leur mise en service, les appareils et installations fixes sont vérifiés, fonctionnement compris.",
          "En cours d'exploitation, ces installations et les appareils mobiles, comme les extincteurs, sont vérifiés au moins une fois par an.",
          "Les systèmes de sécurité incendie de catégories A et B et les sprinkleurs sont toujours vérifiés par une personne ou un organisme agréé : avant leur mise en service, puis tous les trois ans.",
        ],
      },
      {
        h2: "ERP en copropriété",
        paragraphs: [
          "Un commerce, un cabinet ou un bureau qui reçoit du public dans un immeuble en copropriété reste un ERP : son exploitant applique le règlement ERP dans ses propres locaux, dont les vérifications annuelles de l'article MS 73.",
          "Les parties communes de l'immeuble suivent les règles des bâtiments d'habitation : le propriétaire, en pratique le syndic, fait vérifier chaque année les équipements communs et tient le registre de sécurité (articles 101 et 103 de l'arrêté du 31 janvier 1986).",
        ],
      },
      {
        h2: "Entreprise et lieu de travail",
        bullets: [
          "Au moins un extincteur portatif à eau pulvérisée pour 200 m² et par niveau, plus des appareils adaptés aux risques particuliers (article R4227-29).",
          "Consigne de sécurité incendie ou instructions d'évacuation selon l'établissement (article R4227-37).",
          "Essais et exercices au moins tous les six mois, consignés dans un registre (article R4227-39).",
        ],
      },
      {
        h2: "Copropriété et habitation",
        bullets: [
          "Parkings : un extincteur portatif pour quinze véhicules et à chaque niveau, plus des bacs à sable (article 96 de l'arrêté de 1986).",
          "Consignes et plans affichés dans les halls d'entrée (article 100).",
          "Contrôles au moins annuels de la détection, du désenfumage et des colonnes sèches, avec un registre de sécurité (articles 101 et 103), pour les installations présentes.",
        ],
      },
      {
        h2: "Besoin d'y voir clair sur votre bâtiment ?",
        paragraphs: [
          "Ces règles sont un résumé. Elles varient selon la catégorie, la date et l'usage du bâtiment. Nous pouvons regarder votre situation lors d'un devis.",
        ],
      },
    ],
    sources: [
      MS,
      { label: "Code du travail, article R4227-29", url: "https://code.travail.gouv.fr/code-du-travail/r4227-29" },
      HABITATION,
      INRS,
    ],
  },
  {
    slug: "registre-de-securite",
    title: "Qu'est-ce qu'un registre de sécurité, et qui doit en avoir un ?",
    titleTag: "Registre de sécurité incendie : rôle, qui doit l'avoir",
    description:
      "Le registre de sécurité rassemble les vérifications et travaux de sécurité incendie. Qui doit le tenir en ERP, en copropriété, et que contient-il ?",
    answer:
      "C'est le dossier qui prouve le suivi de la sécurité incendie d'un bâtiment. Il est exigé dans les ERP de catégories 1 à 4 et dans les immeubles d'habitation concernés par l'arrêté de 1986.",
    related: ["commission-de-securite-avis-defavorable-fermeture", "obligations-securite-incendie-erp-entreprise-copropriete", "verification-extincteurs-obligatoire"],
    datePublished: "2026-11-06",
    dateModified: "2026-12-03",
    sections: [
      {
        h2: "Qui doit le tenir ?",
        bullets: [
          "ERP de catégories 1 à 4 : obligatoire.",
          "ERP de 5e catégorie sans locaux à sommeil : selon des guides officiels, le règlement incendie ne l'impose pas, mais il reste une bonne pratique. Certaines sources sont moins nuancées : vérifiez auprès de votre commission de sécurité.",
          "Immeubles d'habitation : le propriétaire tient un registre de sécurité pour les installations concernées (arrêté de 1986).",
        ],
      },
      {
        h2: "Que contient-il ?",
        paragraphs: [
          "On y classe le dossier technique de l'installation, ainsi que les documents, rapports et attestations établis après une vérification ou des travaux (article MS 75). Le Code de la construction et de l'habitation y ajoute les renseignements utiles au service de sécurité :",
        ],
        bullets: [
          "l'état du personnel chargé du service incendie ;",
          "les consignes générales et particulières en cas d'incendie ;",
          "les dates des contrôles et vérifications, avec les observations faites ;",
          "les dates, la nature des travaux d'aménagement et de transformation, et le nom des entreprises qui les ont réalisés.",
        ],
      },
      {
        h2: "Qui le consulte ?",
        paragraphs: [
          "Lors de ses visites, la commission de sécurité demande le registre : c'est lui qui montre que les équipements sont vérifiés et que les défauts relevés ont été traités. En cas de sinistre, c'est aussi la preuve que le suivi était fait.",
        ],
      },
      {
        h2: "Registre de sécurité et registre des exercices",
        paragraphs: [
          "Sur un lieu de travail, les essais et exercices d'évacuation, au moins tous les six mois, sont notés dans un registre tenu à la disposition de l'inspection du travail (article R4227-39). Beaucoup d'établissements les classent avec le registre de sécurité, pour tout avoir au même endroit.",
        ],
      },
      {
        h2: "Quelques conseils pour le tenir à jour",
        bullets: [
          "Un seul registre, rangé sur place et facile à trouver le jour d'une visite.",
          "Un classement par équipement et par date : extincteurs, éclairage de sécurité, alarme, désenfumage, portes coupe-feu…",
          "Pour chaque défaut relevé, la trace de sa correction : date, intervenant, travaux réalisés.",
          "Les anciens rapports restent dans le registre : ils montrent le suivi dans la durée.",
        ],
      },
      {
        h2: "Comment MISI s'en occupe",
        paragraphs: [
          "À la fin de l'intervention, le technicien inscrit dans le registre la date et la nature de la vérification, ainsi que ses observations, puis il le signe. Le rapport est ensuite envoyé par e-mail, pour être imprimé ou intégré au registre.",
        ],
      },
    ],
    sources: [
      MS,
      {
        label: "Préfecture de la Drôme, guide de sécurité incendie des ERP de 5e catégorie",
        url: "https://www.drome.gouv.fr/contenu/telechargement/19275/127323/file/guide_sur_la_securite_incendie_dans_les_erp_de_5eme_categorie_sans_locaux_a_sommeil.pdf",
      },
      HABITATION,
    ],
  },
  {
    slug: "plan-evacuation-obligatoire",
    title: "Un plan d'évacuation est-il obligatoire ?",
    titleTag: "Plan d'évacuation obligatoire ? ERP, entreprises | MISI",
    description:
      "Consigne incendie, plan d'évacuation, plan d'intervention : ce qu'exigent le Code du travail, le règlement ERP et l'habitation, et ce qu'ils contiennent.",
    answer:
      "Oui, sous une forme qui dépend du bâtiment : consigne de sécurité incendie ou instructions d'évacuation sur les lieux de travail, plan d'intervention à chaque entrée dans les ERP, consignes et plans dans les halls des immeubles d'habitation.",
    prestation: "plans-signaletique",
    related: ["obligations-securite-incendie-erp-entreprise-copropriete", "registre-de-securite", "verification-baes"],
    datePublished: "2026-11-06",
    dateModified: "2026-12-02",
    sections: [
      {
        h2: "Selon votre bâtiment",
        bullets: [
          "Lieu de travail de plus de 50 personnes, ou où l'on manipule des matières inflammables : une consigne de sécurité incendie est établie et affichée de manière très apparente, dans chaque local de plus de cinq personnes, sinon dans chaque local ou dans le dégagement qui dessert un groupe de locaux (articles R4227-34 et R4227-37).",
          "Autres lieux de travail : des instructions sont établies pour assurer l'évacuation des personnes présentes (article R4227-37).",
          "ERP : un plan schématique, sous forme de pancarte inaltérable, est installé à chaque entrée de bâtiment pour faciliter l'intervention des sapeurs-pompiers (article MS 41).",
          "Habitation : les consignes et plans sont affichés dans les halls d'entrée (article 100 de l'arrêté de 1986).",
        ],
      },
      {
        h2: "Ce que doit indiquer la consigne de sécurité incendie",
        paragraphs: ["Sur un lieu de travail, l'article R4227-38 fixe le contenu de la consigne. Elle indique :"],
        bullets: [
          "le matériel d'extinction et de secours présent dans le local ou à ses abords, et les personnes chargées de le mettre en action ;",
          "pour chaque local, les personnes chargées de diriger l'évacuation des travailleurs et, le cas échéant, du public ;",
          "les mesures prévues pour les personnes handicapées, notamment le nombre et l'emplacement des espaces d'attente sécurisés ;",
          "les moyens d'alerte et les personnes chargées d'appeler les sapeurs-pompiers dès le début d'un incendie ;",
          "l'adresse et le numéro d'appel du service de secours, en caractères apparents ;",
          "le devoir, pour toute personne qui aperçoit un début d'incendie, de donner l'alarme et d'utiliser les moyens de premier secours sans attendre.",
        ],
      },
      {
        h2: "Ce que montre le plan d'intervention d'un ERP",
        paragraphs: [
          "L'article MS 41 renvoie à la norme NF S 60-303 sur les plans et consignes de protection contre l'incendie. Le plan représente au minimum le sous-sol, le rez-de-chaussée et chaque étage, ou l'étage courant.",
        ],
        bullets: [
          "les dégagements, les espaces d'attente sécurisés et les cloisonnements principaux ;",
          "les locaux techniques et les locaux à risques particuliers ;",
          "les dispositifs et commandes de sécurité ;",
          "les organes de coupure des fluides et des sources d'énergie ;",
          "les moyens d'extinction fixes et d'alarme.",
        ],
      },
      {
        h2: "Ce que contient un plan d'évacuation lisible",
        paragraphs: [
          "Le plan d'évacuation s'adresse aux occupants. Les normes NF X 08-070 et ISO 23601 en précisent la présentation : un repère « Vous êtes ici » à l'endroit exact où le plan est affiché, un plan orienté dans le sens de lecture, les cheminements vers les sorties, l'emplacement des extincteurs et des déclencheurs manuels d'alarme, et des pictogrammes conformes à la norme ISO 7010.",
          "Un plan d'évacuation n'a de valeur que s'il correspond aux locaux. Après un réaménagement, un cloisonnement ou le déplacement d'un équipement, il doit être mis à jour.",
        ],
      },
      {
        h2: "Plan d'évacuation ou plan d'intervention ?",
        paragraphs: [
          "Le plan d'évacuation guide les occupants vers la sortie. Le plan d'intervention aide les secours à repérer le bâtiment, ses dégagements, ses locaux à risques et ses organes de coupure.",
        ],
      },
      {
        h2: "Les exercices d'évacuation",
        paragraphs: [
          "Sur un lieu de travail, la consigne prévoit des essais et visites du matériel, et des exercices au cours desquels les salariés apprennent à reconnaître le signal d'alarme, à rejoindre les espaces d'attente sécurisés et à se servir des moyens de premier secours. Ces exercices ont lieu au moins tous les six mois. Leur date et leurs observations sont notées dans un registre tenu à la disposition de l'inspection du travail (article R4227-39).",
        ],
      },
      {
        h2: "Ce que fait MISI",
        paragraphs: [
          "Nous relevons vos locaux, concevons vos plans d'évacuation, plans d'intervention et consignes, les imprimons sur un support durable et les posons. Nous les mettons à jour quand vos locaux ou vos équipements changent.",
        ],
      },
    ],
    sources: [
      {
        label: "Légifrance, article MS 41 du règlement de sécurité ERP",
        url: "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000021231064",
      },
      { label: "Code du travail, article R4227-34", url: "https://code.travail.gouv.fr/code-du-travail/r4227-34" },
      { label: "Code du travail, article R4227-37", url: "https://code.travail.gouv.fr/code-du-travail/r4227-37" },
      { label: "Code du travail, article R4227-38", url: "https://code.travail.gouv.fr/code-du-travail/r4227-38" },
      { label: "Code du travail, article R4227-39", url: "https://code.travail.gouv.fr/code-du-travail/r4227-39" },
      HABITATION,
    ],
  },
  {
    slug: "prix-et-deroulement-intervention",
    title: "Combien ça coûte, et comment se passe une intervention ?",
    titleTag: "Prix et déroulement d'une intervention incendie | MISI",
    description:
      "Tarif sur devis selon le nombre et le type d'équipements. Étude sur place pour un nouveau client, rapport envoyé sous 24 à 48 h pour un client suivi.",
    answer:
      "Le prix se fait sur devis, selon le nombre et le type d'équipements. Chaque intervention se fait sur rendez-vous. Pour un nouveau client, nous commençons par une étude sur place.",
    related: ["verification-extincteurs-obligatoire", "verification-baes", "registre-de-securite"],
    datePublished: "2026-11-06",
    dateModified: "2026-12-03",
    sections: [
      {
        h2: "Vous êtes un nouveau client",
        bullets: [
          "Vous nous indiquez ce que vous avez sur place et nous prenons rendez-vous. Le devis est envoyé par e-mail et, en général, signé avant notre venue.",
          "Sur place, nous faisons toujours une étude, même si vous nous avez déjà donné un nombre d'appareils par téléphone : il n'est pas toujours simple d'identifier soi-même le type de matériel.",
          "Nous contrôlons l'ensemble du matériel, sa quantité exacte et son emplacement, ainsi que les locaux, les locaux à risque et la circulation.",
          "Nous enregistrons ces informations dans notre propre registre, pour préparer les passages suivants.",
          "Si le devis n'a pas encore été établi, nous vous l'envoyons par e-mail après cette étude.",
        ],
      },
      {
        h2: "Vous êtes déjà client",
        bullets: [
          "Nous prenons rendez-vous avec vous.",
          "Le technicien arrive préparé : il connaît déjà le nombre, le type et l'emplacement de votre matériel.",
          "Il réalise l'intervention, puis remplit le registre de sécurité.",
          "Vous recevez le rapport d'intervention par e-mail sous 24 heures, 48 heures au maximum.",
        ],
      },
      {
        h2: "Ce qui détermine le prix",
        paragraphs: [
          "Le devis est gratuit. Il dépend de plusieurs éléments :",
        ],
        bullets: [
          "le nombre d'équipements à vérifier ;",
          "leur type : un extincteur, un bloc d'éclairage, un RIA ou un poteau incendie ne demandent ni le même temps ni le même matériel ;",
          "votre site : nombre de bâtiments, d'étages et facilité d'accès ;",
          "les recharges, pièces ou appareils à remplacer, s'il y en a ;",
          "une intervention ponctuelle ou un contrat de maintenance avec des passages planifiés.",
        ],
      },
      {
        h2: "Pourquoi nous n'affichons pas de prix",
        paragraphs: [
          "Deux sites avec le même nombre d'extincteurs peuvent demander un travail très différent, selon le type d'appareils, leur âge et leur accès. Un prix affiché au hasard serait faux pour la plupart des clients. Nous préférons un devis établi sur votre situation, détaillé poste par poste.",
        ],
      },
      {
        h2: "Nos délais",
        bullets: [
          "Réponse à votre demande sous 24 heures ouvrées.",
          "Intervention sous 48 heures en cas d'urgence.",
          "Rapport envoyé par e-mail sous 24 heures, 48 heures au maximum.",
        ],
      },
      {
        h2: "Pour préparer notre venue",
        bullets: [
          "Prévoir l'accès à tous les locaux concernés, y compris les locaux techniques.",
          "Tenir le registre de sécurité à disposition du technicien.",
          "Si vous changez de prestataire, nous transmettre le dernier rapport : il aide à repérer les échéances à venir.",
        ],
      },
      {
        h2: "Avec un contrat de maintenance",
        paragraphs: [
          "Les passages sont planifiés chaque année. Nous vous recontactons avant l'échéance suivante : vous n'avez pas à suivre vous-même les dates de vérification.",
        ],
      },
    ],
    sources: [],
  },
  {
    slug: "exutoires-desenfumage-verification",
    title: "Exutoires de désenfumage : quelles vérifications et quel entretien ?",
    titleTag: "Exutoires de fumée : vérification et entretien | MISI",
    description:
      "Exutoires et ouvrants de désenfumage : à quoi ils servent, à quelle fréquence les vérifier en ERP, en entreprise ou en habitation.",
    answer:
      "Un exutoire de fumée se vérifie au moins une fois par an, avec un essai de fonctionnement. C'est imposé dans les ERP et dans les immeubles d'habitation concernés, et c'est ce que demande l'INRS pour les lieux de travail.",
    prestation: "desenfumage",
    related: ["verification-ria-desenfumage-portes-coupe-feu", "obligations-securite-incendie-erp-entreprise-copropriete", "registre-de-securite"],
    datePublished: "2026-11-26",
    dateModified: "2026-11-26",
    sections: [
      {
        h2: "À quoi sert un exutoire ?",
        paragraphs: [
          "Un exutoire est un ouvrant placé en toiture ou en haut de façade : lanterneau, trappe ou fenêtre haute. En cas d'incendie, il s'ouvre pour évacuer les fumées et la chaleur. Il fonctionne avec une commande, manuelle ou automatique, et avec des amenées d'air en partie basse.",
          "Le but est de garder l'air respirable le plus longtemps possible pour évacuer les personnes et faciliter l'intervention des pompiers. Selon l'INRS, l'évacuation des fumées doit commencer le plus tôt possible : un désenfumage qui se déclenche trop tard sert peu.",
        ],
      },
      {
        h2: "Ce que disent les textes",
        bullets: [
          "ERP : les installations de sécurité sont vérifiées au moins une fois par an en cours d'exploitation (article MS 73). Si l'établissement a un système de sécurité incendie de catégorie A ou B, ce système est en plus vérifié tous les trois ans par un organisme agréé.",
          "Immeubles d'habitation : le propriétaire fait vérifier le désenfumage au moins une fois par an, par des organismes ou techniciens compétents, et s'assure que les ouvertures en haut des escaliers fonctionnent (articles 101 et 103 de l'arrêté du 31 janvier 1986).",
          "Lieux de travail : l'INRS demande des inspections visuelles régulières, une vérification annuelle et des essais au moins annuels, réalisés par des personnes compétentes.",
          "Dimensionnement sur les lieux de travail : la surface des exutoires doit atteindre au moins 1/100 de la surface du local, et leur surface utile au moins 1/200 (article R4216-14 du Code du travail et article 14 de l'arrêté du 5 août 1992). Les entrepôts classés ICPE ont leurs propres règles, souvent plus exigeantes.",
        ],
      },
      {
        h2: "Ce qui est contrôlé",
        bullets: [
          "Le fonctionnement de chaque élément : commandes, exutoires, ouvrants et réseau qui les relie.",
          "L'état du matériel, par un contrôle visuel.",
          "Les amenées d'air : elles ne doivent pas être bouchées, par exemple par du stockage.",
          "L'adaptation de l'installation aux changements du bâtiment et de l'activité : nouvelles cloisons, nouveaux stockages.",
          "Pour le désenfumage mécanique : l'étanchéité des conduits et la mesure des vitesses et des débits.",
        ],
      },
      {
        h2: "Les trois types de commande que nous vérifions",
        bullets: [
          "Commande mécanique (tirez-lâchez) : ouverture de l'exutoire, usure, liaison et tension du câble, fixation des poulies de renvoi, fusibles, graissage, puis fermeture et plombage.",
          "Commande pneumatique (cartouche de CO2) : déclenchement par percussion, remplacement de la cartouche, treuil, percuteur, canalisation en cuivre, câble et fusible thermique.",
          "Commande électrique : déclenchement par le boîtier bris de glace ou par la détection, treuil, électro-aimant, câble, fusible thermique et détecteurs.",
        ],
      },
      {
        h2: "Après la vérification",
        paragraphs: [
          "Chaque passage donne lieu à un rapport, à classer dans le registre de sécurité. Les anomalies sont listées avec nos préconisations, pour que vous sachiez quoi réparer en priorité.",
        ],
      },
    ],
    sources: [
      {
        label: "INRS, brochure ED 6061, « Désenfumage » (2e édition, 2025)",
        url: "https://www.inrs.fr/dam/inrs/CataloguePapier/ED/TI-ED-6061.pdf",
      },
      MS,
      HABITATION,
      { label: "Code du travail, article R4216-14", url: "https://code.travail.gouv.fr/code-du-travail/r4216-14" },
    ],
  },
  {
    slug: "poteau-bache-incendie-prive-controle",
    title: "Poteau ou bâche incendie privé : qui le contrôle, et tous les combien ?",
    titleTag: "Poteau et bâche incendie privés : contrôle, fréquence",
    description:
      "Poteaux, bouches et réserves d'eau incendie privés : charge du propriétaire, fréquence des contrôles dans l'Yonne et en Seine-et-Marne, points mesurés.",
    answer:
      "Si le poteau ou la réserve d'eau vous appartient, l'entretien et les contrôles sont à votre charge. La fréquence dépend du règlement de votre département : au plus tous les trois ans dans l'Yonne, au moins tous les deux ans en Seine-et-Marne.",
    prestation: "hydrants",
    alsoFor: ["baches"],
    related: ["obligations-securite-incendie-erp-entreprise-copropriete", "registre-de-securite", "prix-et-deroulement-intervention"],
    datePublished: "2026-11-26",
    dateModified: "2026-11-26",
    sections: [
      {
        h2: "Un point d'eau incendie, c'est quoi ?",
        paragraphs: [
          "C'est un équipement qui alimente en eau les engins des pompiers : poteau, bouche, réserve artificielle comme une bâche souple ou une citerne, ou point d'eau naturel aménagé. Ces points d'eau font partie de la défense extérieure contre l'incendie (DECI), encadrée par le Code général des collectivités territoriales et par un règlement propre à chaque département.",
        ],
      },
      {
        h2: "Public ou privé : qui paie ?",
        bullets: [
          "Les points d'eau publics relèvent du service public de la DECI, en général la commune ou l'intercommunalité.",
          "Les points d'eau privés relèvent de leur propriétaire : achat, installation, entretien, signalisation et contrôle sont à sa charge (articles 202 et 203 du règlement de l'Yonne).",
          "La maintenance préventive et les réparations sont aussi à la charge du propriétaire. Elles peuvent être confiées à la collectivité par une convention (article 215).",
          "Pour une réserve, le premier remplissage et le remplissage après une intervention des pompiers sont à la charge du propriétaire (article 185).",
        ],
      },
      {
        h2: "Tous les combien ?",
        bullets: [
          "Yonne (89) : contrôle technique au plus tous les trois ans. Le compte rendu est envoyé dans les deux mois au maire, au service public de la DECI et au SDIS (articles 218 et 219). Les pompiers font en plus un passage visuel chaque année, sans manœuvrer le poteau (articles 222 et 223).",
          "Seine-et-Marne (77) : contrôle technique au moins tous les deux ans, par des mesures sur le terrain, en alternance avec les passages des pompiers. Il peut être fait par un prestataire extérieur compétent, et le compte rendu est adressé au maire.",
          "Ailleurs : la fréquence est fixée par le règlement départemental de DECI, disponible auprès du SDIS ou de la préfecture.",
        ],
      },
      {
        h2: "Ce qui est contrôlé",
        bullets: [
          "Pour un poteau ou une bouche : le débit sous 1 bar, la pression et la présence d'eau.",
          "Pour une réserve : le volume et l'aménagement du point d'aspiration.",
          "Pour tous : l'état général, le fonctionnement des appareils et l'accès pour les engins.",
        ],
      },
      {
        h2: "Ce que nous faisons",
        paragraphs: [
          "Nous réalisons l'essai hydraulique des poteaux (débit et pression), la manœuvre et le graissage des organes et le dégagement des accès. Pour les bâches, nous contrôlons le niveau, le volume et l'étanchéité. Vous recevez un rapport avec les mesures, à transmettre selon les règles de votre département.",
        ],
      },
    ],
    sources: [
      {
        label: "SDIS 89, règlement départemental de DECI de l'Yonne (2018)",
        url: "https://www.sdis89.fr/wp-content/uploads/2023/03/RDECI-version-definitive-04052018-avec-fusion.pdf",
      },
      {
        label: "SDIS 77, guide technique du règlement départemental de DECI (septembre 2026)",
        url: "https://www.sdis77.fr/wp-content/uploads/2026/09/Guide-technique-du-RDDECI-version-du-4-septembre-2026.pdf",
      },
      {
        label: "Légifrance, Code général des collectivités territoriales, articles R2225-1 et suivants",
        url: "https://www.legifrance.gouv.fr/codes/section_lc/LEGITEXT000006070633/LEGISCTA000006149391/",
      },
    ],
  },
  {
    slug: "batiment-plusieurs-occupants-copropriete-securite-incendie",
    title: "Plusieurs entreprises ou une copropriété dans un bâtiment : qui gère la sécurité incendie ?",
    titleTag: "Copropriété, plusieurs exploitants : qui gère ? | MISI",
    description:
      "Plusieurs ERP dans un bâtiment, commerce en pied d'immeuble, copropriété : qui est responsable de la sécurité incendie et des vérifications annuelles ?",
    answer:
      "Cela dépend du bâtiment. Plusieurs ERP regroupés dans un même bâtiment doivent avoir une direction unique, responsable de la sécurité. Dans un immeuble d'habitation, le propriétaire fait vérifier chaque année les équipements communs.",
    related: ["obligations-securite-incendie-erp-entreprise-copropriete", "registre-de-securite", "plan-evacuation-obligatoire"],
    datePublished: "2026-11-26",
    dateModified: "2026-11-26",
    sections: [
      {
        h2: "Plusieurs ERP dans un même bâtiment",
        paragraphs: [
          "Plusieurs établissements recevant du public peuvent partager un bâtiment, même si chacun, pris seul, ne respecterait pas les règles d'implantation et d'isolement. Ce regroupement n'est autorisé que s'ils sont placés sous une direction unique, responsable auprès des autorités de la sécurité de l'ensemble et de chaque établissement (article R143-21 du Code de la construction et de l'habitation). On parle souvent de responsable unique de sécurité.",
          "Concrètement, il faut savoir qui commande les vérifications des équipements communs, comme l'alarme, le désenfumage ou l'éclairage de sécurité, et qui tient le registre de sécurité.",
        ],
      },
      {
        h2: "Les vérifications en ERP (article MS 73)",
        bullets: [
          "Avant leur mise en service, les installations fixes sont vérifiées, fonctionnement compris.",
          "En cours d'exploitation, ces installations et les appareils mobiles, comme les extincteurs, sont vérifiés au moins une fois par an.",
          "Les systèmes de sécurité incendie de catégories A et B et les sprinkleurs sont en plus vérifiés tous les trois ans par une personne ou un organisme agréé.",
        ],
      },
      {
        h2: "Immeuble d'habitation et copropriété",
        bullets: [
          "Le propriétaire, ou la personne qu'il désigne, fait vérifier au moins une fois par an la détection, le désenfumage, la ventilation, les installations automatiques et les colonnes sèches (article 101 de l'arrêté du 31 janvier 1986).",
          "Il s'assure du bon fonctionnement des portes coupe-feu, des ferme-portes et des ouvertures en haut des escaliers.",
          "Les vérifications sont faites par des organismes ou techniciens compétents qu'il choisit. Le registre de sécurité contient les rapports de vérification, d'entretien et de maintenance (article 103).",
          "En copropriété, c'est en pratique le syndic qui organise ces vérifications pour les parties communes, au nom du syndicat des copropriétaires.",
        ],
      },
      {
        h2: "Un commerce ou un cabinet en pied d'immeuble",
        paragraphs: [
          "Un local qui reçoit du public reste un ERP : son exploitant applique le règlement ERP dans ses propres locaux. Les parties communes de l'immeuble restent suivies par le propriétaire ou le syndic. Chacun a donc ses vérifications à faire.",
        ],
      },
      {
        h2: "Besoin d'y voir clair ?",
        paragraphs: [
          "Ces situations se mélangent souvent, et les règles varient selon la catégorie et l'usage du bâtiment. Nous pouvons faire le point sur place lors d'un devis.",
        ],
      },
    ],
    sources: [
      {
        label: "Légifrance, article R143-21 du Code de la construction et de l'habitation",
        url: "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000043818981",
      },
      MS,
      HABITATION,
    ],
  },
  {
    slug: "commission-de-securite-avis-defavorable-fermeture",
    title: "Commission de sécurité : pourquoi un établissement peut-il être fermé ?",
    titleTag: "Commission de sécurité, avis défavorable, fermeture d'ERP | MISI",
    description:
      "Visite de la commission de sécurité, avis défavorable, arrêté de fermeture : ce que dit la loi, et comment la maintenance incendie évite d'en arriver là.",
    answer:
      "Un établissement recevant du public (ERP) peut être fermé par arrêté du maire ou du préfet s'il ne respecte pas les règles de sécurité incendie, après avis de la commission de sécurité et une mise en demeure restée sans effet. Des équipements vérifiés et un registre de sécurité à jour sont la meilleure façon d'éviter d'en arriver là.",
    alsoFor: ["extincteurs", "baes", "ria", "desenfumage", "portes-coupe-feu", "centrales-qti"],
    related: ["registre-de-securite", "obligations-securite-incendie-erp-entreprise-copropriete", "verification-extincteurs-obligatoire"],
    datePublished: "2026-12-19",
    dateModified: "2026-12-19",
    sections: [
      {
        h2: "La commission de sécurité, c'est quoi ?",
        paragraphs: [
          "C'est un groupe de spécialistes, avec notamment des sapeurs-pompiers préventionnistes, qui visite les établissements recevant du public. Elle ne décide pas seule : elle donne un avis, et c'est le maire, ou le préfet, qui prend la décision.",
          "Les établissements de la 1re à la 4e catégorie sont visités périodiquement, tous les 3 ou 5 ans selon leur type et leur catégorie (article GE 4 du règlement de sécurité). Après deux avis favorables de suite, le délai peut être allongé jusqu'à 5 ans pour un établissement sans hébergement. Le maire ou le préfet peut aussi décider de visites plus fréquentes.",
        ],
      },
      {
        h2: "Ce que la commission regarde",
        paragraphs: [
          "Lors de la visite, elle demande le registre de sécurité : c'est lui qui prouve que les équipements ont été vérifiés et que les défauts relevés ont été corrigés. Elle regarde aussi l'état des installations sur place.",
        ],
        bullets: [
          "Les rapports de vérification des équipements, rangés dans le registre.",
          "Les extincteurs : présents, accessibles, vérifiés dans l'année.",
          "L'éclairage de sécurité (BAES) : en état de fonctionner.",
          "L'alarme et, s'il y en a, la centrale d'alarme technique (CATI).",
          "Le désenfumage, les portes coupe-feu, les RIA et les points d'eau incendie quand le bâtiment en a.",
          "Les plans et consignes d'évacuation.",
        ],
      },
      {
        h2: "Avis favorable ou défavorable",
        paragraphs: [
          "À la fin de la visite, la commission donne un avis favorable ou défavorable à la poursuite de l'exploitation. Un avis défavorable s'accompagne de prescriptions : les travaux ou corrections à faire, et souvent un délai.",
          "Un avis défavorable n'entraîne pas automatiquement la fermeture. Mais si rien n'est fait, il peut y conduire.",
        ],
      },
      {
        h2: "Quand un établissement peut-il être fermé ?",
        paragraphs: [
          "Le Code de la construction et de l'habitation (article L143-3) permet au maire ou au préfet d'ordonner par arrêté la fermeture d'un ERP en infraction avec les règles de sécurité, jusqu'à ce que les travaux de mise en conformité soient faits.",
        ],
        bullets: [
          "L'arrêté est pris après avis de la commission de sécurité.",
          "Il vient après une mise en demeure restée sans effet : l'exploitant ou le propriétaire avait un délai pour faire les travaux et ne les a pas faits.",
          "L'arrêté peut fixer les travaux à réaliser et leurs délais (article R143-45).",
          "Il peut prévoir une astreinte, jusqu'à 500 € par jour de retard si l'établissement ne ferme pas.",
          "Refuser de fermer malgré une mise en demeure est puni de 10 000 € d'amende.",
        ],
      },
      {
        h2: "Ce qui pose souvent problème",
        paragraphs: [
          "Sur le terrain, les difficultés viennent souvent de choses simples, liées au suivi des équipements :",
        ],
        bullets: [
          "Des vérifications annuelles non faites, ou faites mais non notées dans le registre.",
          "Des défauts signalés lors d'une vérification, mais jamais corrigés.",
          "Des blocs de secours qui ne s'allument plus, un extincteur manquant ou hors délai.",
          "Une porte coupe-feu calée ouverte ou qui ne se referme plus.",
          "Un désenfumage qui ne s'ouvre pas, une alarme en défaut.",
        ],
      },
      {
        h2: "Sans maintenance, quels risques ?",
        paragraphs: [
          "Le premier risque est simple : le jour d'un départ de feu, un équipement non entretenu peut ne pas fonctionner. Un extincteur vide, une alarme muette ou un couloir sans éclairage de sécurité mettent en danger les personnes présentes.",
          "Le second est administratif : sans preuve de vérification, la commission peut rendre un avis défavorable, avec à la clé des travaux à faire en urgence, et dans le pire des cas une fermeture.",
        ],
      },
      {
        h2: "Les équipements à faire vérifier",
        paragraphs: ["Chaque équipement a ses propres règles. Pour en savoir plus :"],
        links: [
          { text: "Extincteurs", href: "/prestations/extincteurs", note: "vérification tous les ans" },
          { text: "Éclairage de sécurité (BAES)", href: "/prestations/baes" },
          { text: "Robinets d'incendie armés (RIA)", href: "/prestations/ria" },
          { text: "Désenfumage", href: "/prestations/desenfumage" },
          { text: "Portes coupe-feu", href: "/prestations/portes-coupe-feu" },
          { text: "Centrale d'alarme technique (CATI)", href: "/prestations/centrales-qti" },
          { text: "Poteaux et bâches incendie", href: "/prestations/hydrants" },
          { text: "Le registre de sécurité", href: "/guides/registre-de-securite" },
        ],
      },
      {
        h2: "Comment MISI vous aide",
        paragraphs: [
          "Nos 3 techniciens formés et qualifiés vérifient vos équipements, notent chaque vérification dans le registre de sécurité et vous envoient le rapport par e-mail. Si un défaut est relevé, nous vous proposons sa correction sur devis. Vous avez une visite de commission bientôt ? Nous intervenons sous 48 h, partout en France.",
        ],
      },
    ],
    sources: [
      {
        label: "Légifrance, article L143-3 du Code de la construction et de l'habitation (fermeture, astreinte, amende)",
        url: "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000041566328",
      },
      {
        label: "Légifrance, article R143-45 du Code de la construction et de l'habitation",
        url: "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000043819041",
      },
      {
        label: "Légifrance, article GE 4 du règlement de sécurité ERP (visites périodiques)",
        url: "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000029642660",
      },
      MS,
    ],
  },
  {
    slug: "icpe-inspection-dreal-securite-incendie",
    title: "Site classé ICPE : que contrôle la DREAL, et que risquez-vous ?",
    titleTag: "ICPE et inspection DREAL : sécurité incendie, sanctions | MISI",
    description:
      "Installations classées (ICPE) : rôle de la DREAL, contrôles périodiques, mise en demeure et sanctions. Et pourquoi vos équipements incendie doivent être suivis.",
    answer:
      "Une ICPE (installation classée pour la protection de l'environnement) est surveillée par l'inspection des installations classées, assurée le plus souvent par la DREAL. En cas d'écart, le préfet peut mettre l'exploitant en demeure, puis suspendre l'activité ou prononcer une amende allant jusqu'à 45 000 €.",
    alsoFor: ["extincteurs", "ria", "desenfumage", "hydrants"],
    related: ["commission-de-securite-avis-defavorable-fermeture", "registre-de-securite", "poteau-bache-incendie-prive-controle"],
    datePublished: "2026-12-19",
    dateModified: "2026-12-19",
    sections: [
      {
        h2: "ICPE, DREAL : de quoi parle-t-on ?",
        paragraphs: [
          "Une ICPE est une activité qui peut présenter des risques pour son voisinage ou pour l'environnement : entrepôt, atelier, stockage de produits, chaufferie importante, station-service… Selon son importance, elle relève de la déclaration, de l'enregistrement ou de l'autorisation.",
          "La DREAL (direction régionale de l'environnement, de l'aménagement et du logement) est le service de l'État dont les inspecteurs contrôlent la plupart de ces installations, pour le compte du préfet. Ce n'est pas la commission de sécurité : celle-ci s'occupe des établissements qui reçoivent du public. Un même site peut avoir affaire aux deux.",
        ],
      },
      {
        h2: "Les contrôles",
        bullets: [
          "Installations soumises à autorisation ou à enregistrement : visites de l'inspection des installations classées, annoncées ou non.",
          "Certaines installations soumises à déclaration (« DC ») : contrôle périodique par un organisme agréé, au plus tard tous les 5 ans (10 ans avec une certification ISO 14001).",
          "Après un contrôle périodique, les non-conformités majeures doivent être traitées : l'exploitant envoie un échéancier de corrections dans les 3 mois.",
          "Les 2 derniers rapports de contrôle sont à garder et à présenter à l'inspection si elle les demande.",
        ],
      },
      {
        h2: "Et la sécurité incendie dans tout ça ?",
        paragraphs: [
          "Les arrêtés qui encadrent les installations classées imposent souvent des moyens de lutte contre l'incendie adaptés au risque : extincteurs, RIA, poteaux ou réserves d'eau, désenfumage, détection ou alarme. Ils demandent aussi que ces équipements soient entretenus et vérifiés régulièrement, avec une trace écrite.",
          "Lors d'une inspection, ce sont souvent ces preuves qui sont demandées : rapports de vérification, dates, défauts relevés et corrigés. Les prescriptions exactes dépendent de votre activité et de l'arrêté qui s'applique à votre site.",
        ],
      },
      {
        h2: "Que se passe-t-il en cas d'écart ?",
        paragraphs: [
          "Le Code de l'environnement (article L171-8) prévoit une procédure en deux temps. D'abord, le préfet met l'exploitant en demeure de se mettre en règle dans un délai donné. Si rien n'est fait à la fin du délai, il peut :",
        ],
        bullets: [
          "obliger l'exploitant à consigner une somme correspondant au montant des travaux à réaliser ;",
          "faire réaliser les travaux d'office, aux frais de l'exploitant ;",
          "suspendre le fonctionnement de l'installation jusqu'à la mise en conformité ;",
          "prononcer une amende jusqu'à 45 000 € et une astreinte jusqu'à 4 500 € par jour.",
        ],
      },
      {
        h2: "Ce qui pose souvent problème",
        bullets: [
          "Des équipements incendie présents mais jamais vérifiés, ou des vérifications sans rapport écrit.",
          "Des défauts relevés lors d'un contrôle et restés sans suite.",
          "Un poteau ou une réserve d'eau incendie dont le débit n'a pas été contrôlé.",
          "Des extincteurs qui ne correspondent plus aux produits stockés, après un changement d'activité.",
        ],
      },
      {
        h2: "Les équipements que nous vérifions",
        paragraphs: ["Pour en savoir plus sur chaque équipement :"],
        links: [
          { text: "Extincteurs", href: "/prestations/extincteurs" },
          { text: "Robinets d'incendie armés (RIA)", href: "/prestations/ria" },
          { text: "Poteaux et bâches incendie", href: "/prestations/hydrants" },
          { text: "Désenfumage", href: "/prestations/desenfumage" },
          { text: "Éclairage de sécurité (BAES)", href: "/prestations/baes" },
          { text: "Centrale d'alarme technique (CATI)", href: "/prestations/centrales-qti" },
        ],
      },
      {
        h2: "Comment MISI vous aide",
        paragraphs: [
          "Nous ne remplaçons ni l'inspection, ni l'organisme agréé : nous nous occupons de vos équipements de sécurité incendie. Nos 3 techniciens formés et qualifiés les vérifient, vous remettent un rapport écrit et vous proposent la correction des défauts sur devis. Vous avez ainsi les preuves à présenter le jour d'une inspection. Intervention sous 48 h, partout en France.",
        ],
      },
    ],
    sources: [
      {
        label: "Légifrance, article L171-8 du Code de l'environnement (mise en demeure et sanctions)",
        url: "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000048248715",
      },
      {
        label: "Service-public.fr, Installations classées pour la protection de l'environnement (ICPE)",
        url: "https://entreprendre.service-public.fr/vosdroits/F33414",
      },
      {
        label: "Ministère de la Transition écologique, Tout savoir sur les ICPE",
        url: "https://www.ecologie.gouv.fr/politiques-publiques/installations-classees-protection-lenvironnement",
      },
    ],
  },
  {
    slug: "securite-incendie-ecole-creche",
    title: "Sécurité incendie dans une école ou une crèche : quelles obligations ?",
    titleTag: "Sécurité incendie école, crèche : obligations, exercices | MISI",
    description:
      "École, crèche, centre de loisirs : exercices d'évacuation, vérifications annuelles, alarme, visites de la commission de sécurité. Ce qu'il faut savoir.",
    answer:
      "Les écoles et les crèches sont des établissements recevant du public de type R. Elles doivent organiser des exercices d'évacuation pendant l'année, le premier dans le mois qui suit la rentrée, et faire vérifier leurs équipements de sécurité incendie au moins une fois par an.",
    alsoFor: ["extincteurs", "baes"],
    related: ["commission-de-securite-avis-defavorable-fermeture", "plan-evacuation-obligatoire", "registre-de-securite"],
    datePublished: "2026-12-19",
    dateModified: "2026-12-19",
    sections: [
      {
        h2: "Quels établissements sont concernés ?",
        paragraphs: [
          "Le type R du règlement de sécurité regroupe les établissements d'enseignement et d'accueil des enfants : écoles, collèges, lycées, crèches, haltes-garderies, centres de loisirs… Ils suivent les règles communes à tous les ERP, plus des règles propres au type R.",
        ],
      },
      {
        h2: "Les exercices d'évacuation",
        bullets: [
          "Des exercices pratiques d'évacuation doivent avoir lieu au cours de l'année scolaire (article R 33).",
          "Le premier doit se dérouler dans le mois qui suit la rentrée.",
          "Si l'établissement a des locaux réservés au sommeil, comme un internat, des exercices de nuit doivent aussi être organisés.",
          "Ces exercices sont différents des exercices PPMS (risques majeurs, attentat-intrusion), qui ont leurs propres règles.",
        ],
      },
      {
        h2: "Les vérifications annuelles",
        paragraphs: [
          "Comme dans tout ERP, les équipements de sécurité sont vérifiés au moins une fois par an, en cours d'exploitation (article MS 73) : extincteurs, éclairage de sécurité, alarme, désenfumage, portes coupe-feu… Chaque vérification est notée dans le registre de sécurité.",
        ],
      },
      {
        h2: "Les visites de la commission de sécurité",
        paragraphs: [
          "Les établissements de type R de la 1re à la 3e catégorie sont visités par la commission de sécurité tous les 3 ans (article GE 4). Elle vérifie notamment le registre et l'état des équipements.",
        ],
      },
      {
        h2: "Les points d'attention avec des enfants",
        bullets: [
          "Des extincteurs accessibles aux adultes, mais fixés et hors de portée des jeux.",
          "Des sorties et circulations toujours dégagées : pas de poussettes, de jouets ou de mobilier devant les issues.",
          "Des portes coupe-feu qui se referment bien, jamais calées ouvertes.",
          "Des plans d'évacuation et des consignes à jour, connus de tout le personnel.",
          "Une alarme que tout le monde reconnaît, testée régulièrement.",
        ],
      },
      {
        h2: "Les équipements que nous vérifions",
        links: [
          { text: "Extincteurs", href: "/prestations/extincteurs" },
          { text: "Éclairage de sécurité (BAES)", href: "/prestations/baes" },
          { text: "Alarme incendie type 4 et PPMS", href: "/prestations/ppms" },
          { text: "Portes coupe-feu", href: "/prestations/portes-coupe-feu" },
          { text: "Désenfumage", href: "/prestations/desenfumage" },
          { text: "Plans d'évacuation et signalétique", href: "/prestations/plans-signaletique" },
        ],
      },
      {
        h2: "Comment MISI vous aide",
        paragraphs: [
          "Nous pouvons intervenir pendant les vacances scolaires ou en dehors des heures d'accueil, pour ne pas gêner les enfants. Nos 3 techniciens formés et qualifiés vérifient vos équipements, notent le passage dans le registre de sécurité et vous envoient le rapport par e-mail. Intervention sous 48 h, partout en France.",
        ],
      },
    ],
    sources: [
      {
        label: "Légifrance, article R 33 du règlement de sécurité ERP (exercices d'évacuation, type R)",
        url: "https://www.legifrance.gouv.fr/codes/section_lc/JORFTEXT000000290033/LEGISCTA000020334983/",
      },
      {
        label: "Assemblée nationale, réponse à la question écrite n° 13186 (exercices de sécurité dans les écoles)",
        url: "https://questions.assemblee-nationale.fr/q15/15-13186QE.htm",
      },
      {
        label: "Légifrance, article GE 4 du règlement de sécurité ERP (visites périodiques)",
        url: "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000029642660",
      },
      MS,
    ],
  },
  {
    slug: "apres-depart-de-feu-extincteurs-remise-en-service",
    title: "Après un départ de feu : que faire de vos extincteurs et équipements ?",
    titleTag: "Après un départ de feu : recharge d'extincteurs, remise en service | MISI",
    description:
      "Extincteur utilisé, alarme déclenchée, désenfumage ouvert : les étapes pour remettre vos équipements de sécurité incendie en état après un départ de feu.",
    answer:
      "Un extincteur utilisé, même un peu, doit être rechargé ou remplacé tout de suite : il n'est plus fiable. Après un départ de feu, il faut aussi faire contrôler l'alarme, le désenfumage et les portes coupe-feu, et tout noter dans le registre de sécurité.",
    alsoFor: ["extincteurs", "desenfumage"],
    related: ["verification-extincteurs-obligatoire", "registre-de-securite", "prix-et-deroulement-intervention"],
    datePublished: "2026-12-19",
    dateModified: "2026-12-19",
    sections: [
      {
        h2: "D'abord, la sécurité",
        bullets: [
          "Appelez les pompiers (18 ou 112), même si le feu semble éteint : il peut reprendre dans un faux plafond ou une gaine.",
          "Aérez et ne laissez personne revenir dans la zone tant qu'elle n'est pas sûre.",
          "Ne remettez pas en route une machine ou une installation électrique touchée par le feu sans l'avis d'un professionnel.",
        ],
      },
      {
        h2: "Les extincteurs utilisés",
        paragraphs: [
          "Un extincteur qui a servi, même quelques secondes, a perdu une partie de sa pression ou de sa charge. Il ne fonctionnera pas correctement la prochaine fois. Le Code du travail impose des extincteurs en bon état de fonctionnement (article R4227-29) : il faut donc le recharger ou le remplacer sans attendre la prochaine visite annuelle.",
          "En attendant, ne le raccrochez pas à sa place comme s'il était bon : mettez-le de côté, pour que personne ne compte dessus.",
        ],
      },
      {
        h2: "Les autres équipements à contrôler",
        bullets: [
          "L'alarme ou la centrale d'alarme : elle doit être réarmée et testée après son déclenchement.",
          "Le désenfumage : les exutoires et volets ouverts doivent être refermés et réarmés.",
          "Les portes coupe-feu : elles ont pu se fermer automatiquement ; vérifiez qu'elles fonctionnent toujours.",
          "L'éclairage de sécurité (BAES) : les blocs ont pu se décharger s'il y a eu une coupure de courant.",
          "Les RIA utilisés : ils doivent être enroulés, vérifiés et remis en état.",
        ],
      },
      {
        h2: "Noter dans le registre de sécurité",
        paragraphs: [
          "Notez la date, ce qui s'est passé, les équipements utilisés et les travaux de remise en état. C'est la preuve que tout a été remis en service, utile lors d'une visite de la commission de sécurité ou d'un contrôle.",
        ],
      },
      {
        h2: "En savoir plus sur chaque équipement",
        links: [
          { text: "Extincteurs", href: "/prestations/extincteurs" },
          { text: "Désenfumage", href: "/prestations/desenfumage" },
          { text: "Portes coupe-feu", href: "/prestations/portes-coupe-feu" },
          { text: "Éclairage de sécurité (BAES)", href: "/prestations/baes" },
          { text: "Robinets d'incendie armés (RIA)", href: "/prestations/ria" },
          { text: "Centrale d'alarme technique (CATI)", href: "/prestations/centrales-qti" },
        ],
      },
      {
        h2: "Comment MISI vous aide",
        paragraphs: [
          "Nous rechargeons ou remplaçons vos extincteurs, contrôlons et réarmons vos équipements, puis notons l'intervention dans votre registre de sécurité. Intervention sous 48 h, partout en France. Appelez-nous au 07 50 64 48 54.",
        ],
      },
    ],
    sources: [{ label: "Code du travail, article R4227-29", url: "https://code.travail.gouv.fr/code-du-travail/r4227-29" }, MS],
  },
  {
    slug: "permis-de-feu-travaux-par-points-chauds",
    title: "Permis de feu : quand est-il obligatoire pour des travaux ?",
    titleTag: "Permis de feu : travaux par points chauds, obligations | MISI",
    description:
      "Soudage, meulage, découpage : le permis de feu encadre les travaux par points chauds. Ce que disent le Code du travail, l'INRS et le règlement des ERP.",
    answer:
      "Le permis de feu est un document écrit qui autorise des travaux par points chauds (soudure, meulage, découpe…) et fixe les précautions à prendre. L'INRS le présente comme obligatoire pour tous ces travaux, et les travaux dangereux sont interdits en présence du public dans un ERP.",
    alsoFor: ["extincteurs"],
    related: ["apres-depart-de-feu-extincteurs-remise-en-service", "verification-extincteurs-obligatoire", "obligations-securite-incendie-erp-entreprise-copropriete"],
    datePublished: "2026-12-19",
    dateModified: "2026-12-19",
    sections: [
      {
        h2: "Les travaux concernés",
        paragraphs: [
          "On parle de travaux par points chauds quand ils produisent des flammes, des étincelles ou de la chaleur : soudage, découpage au chalumeau, meulage, brasage, travaux de toiture au chalumeau… Une seule étincelle peut couver plusieurs heures avant de déclencher un incendie.",
        ],
      },
      {
        h2: "Ce que disent les textes",
        bullets: [
          "Code du travail : quand une entreprise extérieure intervient, un plan de prévention est établi par écrit pour les travaux dangereux listés par l'arrêté du 19 mars 1993, qui cite les « travaux de soudage oxyacétylénique exigeant le recours à un permis de feu ».",
          "INRS : le permis de feu est présenté comme obligatoire pour tous les travaux par points chauds, qu'ils soient faits par l'entreprise elle-même ou par une entreprise extérieure.",
          "ERP : l'article GN 13 du règlement de sécurité interdit les travaux dangereux en présence du public.",
          "Certains arrêtés, notamment pour les installations classées, imposent aussi le permis de feu.",
        ],
      },
      {
        h2: "Ce que contient un permis de feu",
        bullets: [
          "Le lieu, la date, la durée et la nature des travaux.",
          "Les risques repérés : produits inflammables, poussières, isolants, faux plafonds…",
          "Les précautions avant les travaux : dégager ou protéger les matériaux combustibles, prévoir des extincteurs adaptés à portée de main.",
          "La surveillance pendant les travaux, et après : une ronde est prévue une fois les travaux finis, car le feu peut couver.",
          "Les signatures du donneur d'ordre et de l'exécutant.",
        ],
      },
      {
        h2: "Les extincteurs pendant les travaux",
        paragraphs: [
          "Le permis de feu prévoit des moyens d'extinction sur place. Ils doivent être vérifiés, chargés et adaptés au type de feu possible. Après les travaux, un extincteur utilisé doit être rechargé ou remplacé.",
        ],
        links: [
          { text: "Nos vérifications d'extincteurs", href: "/prestations/extincteurs" },
          { text: "Après un départ de feu : que faire ?", href: "/guides/apres-depart-de-feu-extincteurs-remise-en-service" },
        ],
      },
      {
        h2: "Comment MISI vous aide",
        paragraphs: [
          "Avant des travaux, nous pouvons vérifier vos extincteurs et vous conseiller sur les appareils adaptés au chantier. Nos 3 techniciens formés et qualifiés interviennent sous 48 h, partout en France.",
        ],
      },
    ],
    sources: [
      {
        label: "INRS, brochure ED 6030, « Le permis de feu »",
        url: "https://www.inrs.fr/dam/inrs/CataloguePapier/ED/TI-ED-6030-2.pdf",
      },
      {
        label: "Légifrance, arrêté du 19 mars 1993 fixant la liste des travaux dangereux (plan de prévention)",
        url: "https://www.legifrance.gouv.fr/loda/id/JORFTEXT000000179892",
      },
      {
        label: "Légifrance, règlement de sécurité ERP, article GN 13",
        url: "https://www.legifrance.gouv.fr/codes/section_lc/JORFTEXT000000290033/LEGISCTA000020303815/",
      },
    ],
  },
];

export function getGuide(slug: string) {
  return guides.find((g) => g.slug === slug);
}

/** Guides affichés sur les pages de zone : équipements courants + questions générales. */
export const zoneGuides = [
  "verification-extincteurs-obligatoire",
  "verification-baes",
  "verification-ria-desenfumage-portes-coupe-feu",
  "exutoires-desenfumage-verification",
  "poteau-bache-incendie-prive-controle",
  "registre-de-securite",
  "plan-evacuation-obligatoire",
  "obligations-securite-incendie-erp-entreprise-copropriete",
  "prix-et-deroulement-intervention",
]
  .map((slug) => guides.find((g) => g.slug === slug))
  .filter((g): g is Guide => Boolean(g));

/** Guides utiles quel que soit le service ou la zone. */
export const generalGuides = guides.filter((g) =>
  [
    "obligations-securite-incendie-erp-entreprise-copropriete",
    "batiment-plusieurs-occupants-copropriete-securite-incendie",
    "registre-de-securite",
    "commission-de-securite-avis-defavorable-fermeture",
    "prix-et-deroulement-intervention",
  ].includes(g.slug),
);
