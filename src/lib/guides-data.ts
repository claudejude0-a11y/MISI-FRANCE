/**
 * Guides « questions fréquentes » : réponses courtes, sourcées sur les textes
 * officiels ou l'INRS. Vérifier les références avant toute modification : une
 * erreur réglementaire nuit à la crédibilité du site.
 */

export type GuideSection = { h2: string; paragraphs?: string[]; bullets?: string[] };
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
    titleTag: "Vérification des extincteurs : obligatoire et tous les combien ? | MISI",
    description:
      "Vérification annuelle des extincteurs : ce que prévoient le règlement ERP, le Code du travail et les normes, et ce qui se passe à 5, 10 et 15 ans.",
    answer:
      "Oui. Il faut prévoir une vérification tous les ans : elle est imposée au moins une fois par an dans les établissements recevant du public (ERP), et c'est la référence professionnelle dans les autres locaux.",
    prestation: "extincteurs",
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
        h2: "Ce qui s'ajoute avec le temps",
        bullets: [
          "Inspection régulière : au moins tous les trois mois, de préférence tous les mois.",
          "Maintenance approfondie : à 5 ans et à 15 ans.",
          "Révision en atelier : à 10 ans.",
          "Durée de vie : 20 ans pour les appareils à eau ou à poudre, selon la norme citée par l'INRS.",
        ],
      },
      {
        h2: "Que devient la vérification dans le registre ?",
        paragraphs: [
          "Chaque vérification est notée sur l'appareil et consignée dans le registre de sécurité. MISI signe le registre à la fin du passage et envoie son rapport par e-mail.",
        ],
      },
    ],
    sources: [MS, INRS, { label: "Code du travail, article R4227-39", url: "https://code.travail.gouv.fr/code-du-travail/r4227-39" }],
  },
  {
    slug: "verification-baes",
    title: "Quelles vérifications pour les BAES ?",
    titleTag: "Vérification des BAES : tous les mois, tous les 6 mois, tous les ans | MISI",
    description:
      "Blocs d'éclairage de sécurité : essai de basculement, contrôle d'autonomie et vérification annuelle. Les fréquences à respecter, en ERP et en lieu de travail.",
    answer:
      "Un BAES se contrôle à trois rythmes : un essai de basculement chaque mois, un contrôle d'autonomie tous les six mois et une vérification générale chaque année.",
    prestation: "baes",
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
        h2: "Qui fait quoi ?",
        paragraphs: [
          "Les contrôles mensuels et semestriels peuvent être faits par l'exploitant ou une personne qualifiée. Certains blocs dits SATI réalisent eux-mêmes une partie des tests, mais il faut en suivre les résultats. La vérification annuelle est faite par un technicien, ou par un organisme accrédité ou une personne qualifiée sur les lieux de travail.",
          "MISI peut réaliser ces passages semestriels et annuels et les inscrire au registre de sécurité.",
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
    titleTag: "RIA, désenfumage, portes coupe-feu : quelles vérifications ? | MISI",
    description:
      "Les fréquences de vérification à connaître pour les RIA, le désenfumage et les portes coupe-feu, selon le type de bâtiment.",
    answer:
      "En ERP, les équipements de sécurité se vérifient au moins une fois par an. Pour les portes coupe-feu, la fréquence dépend du bâtiment et du type de porte : il faut d'abord regarder les textes applicables.",
    sections: [
      {
        h2: "RIA",
        paragraphs: [
          "La référence professionnelle (règle APSAD R5) prévoit une surveillance chaque trimestre, une maintenance chaque année et un contrôle de conformité après 10 ans.",
        ],
      },
      {
        h2: "Désenfumage",
        paragraphs: [
          "En ERP, le désenfumage se vérifie chaque année. Un contrôle tous les trois ans par un organisme agréé s'ajoute dans certains cas : désenfumage mécanique avec un système de sécurité incendie de catégorie A ou B. Dans les immeubles d'habitation concernés, l'arrêté de 1986 prévoit un contrôle au moins annuel.",
        ],
      },
      {
        h2: "Portes coupe-feu",
        paragraphs: [
          "Nous n'avons pas trouvé de fréquence unique valable pour toutes les portes. L'exploitant doit s'assurer qu'elles fonctionnent correctement, et les portes automatiques des ERP demandent un contrat d'entretien. Nous définissons le suivi avec vous selon votre bâtiment.",
        ],
      },
    ],
    sources: [INRS, MS, HABITATION],
  },
  {
    slug: "obligations-securite-incendie-erp-entreprise-copropriete",
    title: "Quelles obligations pour un ERP, une entreprise ou une copropriété ?",
    titleTag: "Sécurité incendie : obligations ERP, entreprise, copropriété | MISI",
    description:
      "Les principales obligations de sécurité incendie selon votre bâtiment : établissement recevant du public, lieu de travail ou immeuble d'habitation.",
    answer:
      "Les règles dépendent du bâtiment. Dans tous les cas, le responsable doit maintenir ses équipements en bon état et pouvoir prouver qu'ils sont vérifiés.",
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
    titleTag: "Registre de sécurité incendie : à quoi il sert, qui doit l'avoir | MISI",
    description:
      "Le registre de sécurité rassemble les vérifications et les travaux de sécurité incendie. Qui doit le tenir en ERP, en copropriété, et que doit-il contenir ?",
    answer:
      "C'est le dossier qui prouve le suivi de la sécurité incendie d'un bâtiment. Il est exigé dans les ERP de catégories 1 à 4 et dans les immeubles d'habitation concernés par l'arrêté de 1986.",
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
          "On y classe le dossier technique de l'installation, ainsi que les documents, rapports et attestations établis après une vérification ou des travaux (article MS 75).",
        ],
      },
      {
        h2: "Comment MISI s'en occupe",
        paragraphs: [
          "À la fin de l'intervention, le technicien signe le registre. Le rapport est ensuite envoyé par e-mail, pour être imprimé ou intégré au registre.",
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
    titleTag: "Prix et déroulement d'une intervention de sécurité incendie | MISI",
    description:
      "Tarif sur devis selon le nombre et le type d'équipements. Étude sur place pour un nouveau client, rendez-vous et rapport envoyé sous 24 à 48 h pour un client suivi.",
    answer:
      "Le prix se fait sur devis, selon le nombre et le type d'équipements. Chaque intervention se fait sur rendez-vous. Pour un nouveau client, nous commençons par une étude sur place.",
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
        paragraphs: ["Le nombre et le type d'équipements à traiter, ainsi que votre site. Le devis est gratuit."],
      },
    ],
    sources: [],
  },
  {
    slug: "exutoires-desenfumage-verification",
    title: "Exutoires de désenfumage : quelles vérifications et quel entretien ?",
    titleTag: "Exutoires de fumée : vérification et entretien du désenfumage | MISI",
    description:
      "Exutoires et ouvrants de désenfumage : à quoi ils servent, à quelle fréquence les vérifier en ERP, en entreprise ou en habitation, et ce qui est contrôlé.",
    answer:
      "Un exutoire de fumée se vérifie au moins une fois par an, avec un essai de fonctionnement. C'est imposé dans les ERP et dans les immeubles d'habitation concernés, et c'est ce que demande l'INRS pour les lieux de travail.",
    prestation: "desenfumage",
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
    titleTag: "Poteau et bâche incendie privés : contrôle et fréquence | MISI",
    description:
      "Poteaux, bouches et réserves d'eau incendie privés : ce qui est à la charge du propriétaire, la fréquence des contrôles dans l'Yonne et en Seine-et-Marne, et ce qui est mesuré.",
    answer:
      "Si le poteau ou la réserve d'eau vous appartient, l'entretien et les contrôles sont à votre charge. La fréquence dépend du règlement de votre département : au plus tous les trois ans dans l'Yonne, au moins tous les deux ans en Seine-et-Marne.",
    prestation: "hydrants",
    alsoFor: ["baches"],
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
    titleTag: "ERP à plusieurs exploitants, copropriété : qui gère la sécurité ? | MISI",
    description:
      "Plusieurs ERP dans un bâtiment, commerce en pied d'immeuble, copropriété : qui est responsable de la sécurité incendie et des vérifications annuelles, selon les textes.",
    answer:
      "Cela dépend du bâtiment. Plusieurs ERP regroupés dans un même bâtiment doivent avoir une direction unique, responsable de la sécurité. Dans un immeuble d'habitation, le propriétaire fait vérifier chaque année les équipements communs.",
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
];

export function getGuide(slug: string) {
  return guides.find((g) => g.slug === slug);
}

/** Guides utiles quel que soit le service ou la zone. */
export const generalGuides = guides.filter((g) =>
  [
    "obligations-securite-incendie-erp-entreprise-copropriete",
    "batiment-plusieurs-occupants-copropriete-securite-incendie",
    "registre-de-securite",
    "prix-et-deroulement-intervention",
  ].includes(g.slug),
);
