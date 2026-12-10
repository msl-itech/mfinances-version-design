import { LEGAL_FIGURE_NOTE } from "@/lib/legal-figure-note";
import { BOOKING_URL } from "@/lib/appointment";
import { contenusAjoutes2026 } from "@/data/blog-additions-2026";

export interface ArticleSection {
  heading?: string;
  subheading?: string;
  paragraphs: string[];
  list?: string[];
  table?: { headers: string[]; rows: string[][] };
  ctaInline?: { text: string; link: string };
  relatedLinks?: { text: string; link: string }[];
}

export interface ArticleFaq {
  question: string;
  answer: string;
}

export interface ArticleBody {
  sections: ArticleSection[];
  /** Conversion éditoriale optionnelle : ligne au premier tiers et bloc de fin. */
  conversionCta?: {
    line: string;
    question: string;
    answer: string;
    secondary: { text: string; link: string };
  };
  hideGeoFaqs?: boolean;
  singleToc?: boolean;
  faq?: ArticleFaq[];
  ctaText?: string;
  ctaDescription?: string;
  ctaLink?: string;
  ctaLabel?: string;
  showCalculator?: boolean;
  showCockpit?: boolean;
  heroCta?: { text: string; link: string };
  /** Encadré de conversion inséré après le 2e intertitre (h2) de l'article. */
  inlineCta?: {
    title: string;
    text: string;
    label: string;
  };
  /** Bandeau fixe mobile avec lien rendez-vous, activé à 30 % de défilement. */
  showStickyCta?: boolean;
}

export const articleContent: Record<string, ArticleBody> = {
  "tresorerie-vs-benefices": {
    sections: [
      {
        heading: "Le paradoxe que personne ne vous explique",
        paragraphs: [
          "Vous avez clôturé le mois avec un bénéfice positif. Et pourtant, en fin de semaine, votre compte bancaire est dans le rouge. Pour dater les risques, construisez un [prévisionnel de trésorerie sur treize semaines](/blog/tresorerie/anticiper-flux-tresorerie/).",
          "C'est le paradoxe le plus courant chez les dirigeants de TPE en croissance — et l'un des plus mal compris. Pas parce que vous êtes mauvais gestionnaire. Parce que bénéfice et trésorerie sont deux choses fondamentalement différentes, et qu'on ne vous l'a jamais expliqué clairement.",
          "Comprendre ce décalage aide à expliquer [pourquoi il n'y a jamais d'argent sur le compte](/blog/tresorerie/pourquoi-pas-argent-sur-compte/), même quand l'activité est rentable.",
        ],
      },
      {
        heading: "Définitions simples",
        paragraphs: [
          "Le bénéfice est un résultat comptable. C'est ce qui reste quand vous soustrayez toutes vos charges de tous vos revenus — sur une période donnée, selon les règles comptables. Il intègre des éléments qui ne correspondent pas à des flux d'argent réels — amortissements, provisions, produits et charges à recevoir ou à payer.",
          "La trésorerie est la réalité bancaire. C'est l'argent réellement disponible sur votre compte aujourd'hui pour payer vos fournisseurs, vos salariés, vos charges. Elle dépend uniquement des encaissements et décaissements réels — quand l'argent entre et quand il sort.",
        ],
      },
      {
        heading: "Pourquoi le décalage se produit",
        paragraphs: [
          "1. Les délais de paiement clients — Vous facturez 50 000 € en novembre. Votre client paie à 60 jours. L'argent arrive en janvier. Entre-temps, vous devez payer vos salariés, vos fournisseurs et vos charges fixes en décembre. Votre bénéfice de novembre est réel — votre trésorerie de décembre est tendue.",
          "2. Les investissements — Vous achetez une machine pour 30 000 €. Comptablement, cette machine est amortie sur 5 ans — soit 6 000 € de charge par an. Mais les 30 000 € sont sortis de votre compte le jour de l'achat. Votre bénéfice n'est impacté qu'à hauteur de 6 000 €. Votre trésorerie, elle, a pris 30 000 € d'un coup.",
          "3. La croissance elle-même — Paradoxalement, croître consomme de la trésorerie. Vous devez recruter, stocker, investir, avancer des frais — avant que les recettes supplémentaires n'arrivent. Plus vous grandissez vite, plus votre besoin en fonds de roulement augmente.",
        ],
      },
      {
        heading: "L'histoire de Thomas",
        paragraphs: [
          "Thomas dirige une société de services IT à Bruxelles. Ses résultats sont excellents — croissance de 40 % sur l'année, bénéfice en hausse. Et pourtant, en mars, il ne peut pas honorer une échéance fiscale.",
          "Le problème : deux gros clients paient à 90 jours. Thomas a facturé 180 000 € en décembre et janvier. L'argent n'arrive qu'en mars et avril. Entre-temps, il a recruté deux développeurs en janvier, payé ses charges sociales, ses loyers.",
          "Son bénéfice est là. Sa trésorerie, elle, a disparu. La solution n'était pas de moins facturer — c'était de mettre en place un [prévisionnel de trésorerie](/services/tresorerie/) qui anticipait ce décalage.",
        ],
      },
      {
        heading: "Ce que ça change concrètement pour vous",
        paragraphs: ["Voici comment cette distinction impacte vos décisions au quotidien :"],
        relatedLinks: [
          { text: "Notre accompagnement en trésorerie prévisionnelle", link: "/services/tresorerie/" },
          { text: "À lire aussi : anticiper vos flux de trésorerie", link: "/blog/tresorerie/anticiper-flux-tresorerie/" },
          { text: "Diagnostic financier gratuit", link: "/diagnostic/" },
        ],
        list: [
          "Avant de recruter, vous regardez l'impact sur votre trésorerie à 3 mois — pas seulement sur votre résultat annuel",
          "Avant d'investir, vous choisissez entre autofinancement et leasing en fonction de votre position de trésorerie",
          "Avant d'accepter un gros contrat, vous vérifiez que vous pouvez financer l'avance de trésorerie qu'il exige",
        ],
      },
    ],
    faq: [
      {
        question: "Pourquoi une entreprise rentable peut-elle faire faillite ?",
        answer: "Parce que la rentabilité ne paie pas les factures — la trésorerie le fait. Une entreprise rentable mais à court de cash ne peut pas honorer ses échéances immédiates. Si elle ne peut pas payer ses fournisseurs ou ses salariés, elle cesse d'activité — même si son bilan annuel sera positif.",
      },
      {
        question: "Quelle est la différence entre cash-flow et bénéfice ?",
        answer: "Le bénéfice est calculé selon les règles comptables — il intègre des éléments non monétaires comme les amortissements. Le cash-flow mesure uniquement les mouvements réels d'argent entrant et sortant. Une entreprise peut avoir un bénéfice positif et un cash-flow négatif.",
      },
      {
        question: "Comment suivre sa trésorerie simplement ?",
        answer: "La méthode la plus simple : un tableau avec deux colonnes — encaissements prévus et décaissements prévus — semaine par semaine sur 3 mois glissants. Mis à jour chaque semaine avec les données réelles. Pour une version automatisée, c'est ce que MFinances met en place dans Odoo.",
      },
    ],
  },
  "investir-sans-fragiliser-tresorerie": {
    sections: [
      {
        heading: "L'erreur que font 8 dirigeants sur 10",
        paragraphs: [
          "Investir comptant. Par principe. Par méfiance envers les banques. Par conviction que « ne rien devoir à personne » est une vertu de gestion. C'est une erreur financière — et elle peut transformer un bon investissement en menace existentielle pour votre trésorerie.",
        ],
      },
      {
        heading: "Pourquoi payer comptant fragilise",
        paragraphs: [
          "Imaginez : vous avez 80 000 € de trésorerie disponible. Vous investissez 60 000 € dans un équipement. Il vous reste 20 000 € — soit moins d'un mois de charges fixes. Un client qui tarde à payer, une panne imprévue, un mois de faible activité — et vous êtes en difficulté.",
        ],
      },
      {
        heading: "Les trois options et quand les utiliser",
        paragraphs: [
          "Autofinancement — À utiliser pour : les petits investissements (moins de 10-15 % de vos liquidités disponibles), les achats qui ne se financent pas autrement. À éviter si l'investissement représente une part importante de vos liquidités.",
          "Emprunt bancaire — À utiliser pour : les investissements importants à retour sur investissement prévisible. Condition : le ROI de l'investissement doit dépasser le coût du crédit. Votre trésorerie est préservée, vos mensualités sont prévisibles.",
          "Leasing — À utiliser pour : les équipements technologiques qui évoluent vite, les véhicules, les machines industrielles. Avantage fiscal : les loyers de leasing sont déductibles comme charges. Trésorerie préservée, flexibilité à l'issue du contrat.",
        ],
      },
      {
        heading: "La règle des 3 mois",
        paragraphs: [
          "Avant tout investissement, un [prévisionnel de trésorerie](/services/tresorerie/) permet de répondre à une question simple : après cet investissement, est-ce que je dispose encore de 3 mois de charges fixes en trésorerie disponible ? Si la réponse est non — quel que soit le mode de financement — l'investissement doit être revu, reporté ou financé différemment.",
        ],
        relatedLinks: [
          { text: "Notre accompagnement en trésorerie prévisionnelle", link: "/services/tresorerie/" },
          { text: "À lire aussi : anticiper vos flux de trésorerie", link: "/blog/tresorerie/anticiper-flux-tresorerie/" },
          { text: "Diagnostic financier gratuit", link: "/diagnostic/" },
        ],
      },
    ],
    faq: [
      {
        question: "Vaut-il mieux emprunter ou autofinancer un investissement ?",
        answer: "Cela dépend de votre position de trésorerie. Si l'investissement représente plus de 15-20 % de vos liquidités disponibles, le financement externe préserve mieux votre trésorerie et votre capacité à faire face aux imprévus.",
      },
      {
        question: "Comment évaluer le retour sur investissement avant d'investir ?",
        answer: "Comparez les gains générés (économies de coût, revenus supplémentaires, gains de productivité) aux coûts totaux (prix d'achat ou loyers, maintenance, formation). Si le ROI annuel dépasse le coût du financement, l'investissement mérite d'être financé plutôt que de puiser dans la trésorerie.",
      },
    ],
  },
  "gestion-stocks-tresorerie": {
    sections: [
      {
        heading: "Le stock, c'est de l'argent qui dort",
        paragraphs: [
          "Du point de vue de la [gestion de trésorerie](/services/tresorerie/), un produit en stock n'est pas une richesse — c'est de l'argent immobilisé. De l'argent que vous avez sorti de votre compte pour acheter des marchandises qui n'ont pas encore été vendues. Tant que ce produit n'est pas vendu, il ne génère pas de cash. Pire : il génère des coûts — stockage, assurance, obsolescence potentielle.",
        ],
      },
      {
        heading: "Les signaux d'alerte",
        paragraphs: ["Votre stock est un problème de trésorerie si :"],
        list: [
          "Votre taux de rotation est inférieur à ce que votre secteur exige",
          "Vous avez des références qui n'ont pas bougé depuis 3 mois",
          "Vos coûts de stockage représentent plus de 20 % de la valeur du stock",
          "Vous avez des ruptures sur les produits qui se vendent bien, et des excédents sur ceux qui se vendent mal",
        ],
      },
      {
        heading: "Trois stratégies pour libérer du cash",
        paragraphs: [
          "1. Identifier et liquider les stocks dormants — Faites l'inventaire de toutes les références qui n'ont pas bougé depuis 90 jours. Pour les libérer : promotions ciblées, vente en lot, déstockage auprès de revendeurs. L'objectif n'est pas de vendre à perte — c'est de transformer du stock mort en cash utilisable.",
          "2. Réduire les niveaux de stock sur les produits courants — Analysez votre consommation réelle sur les 6 derniers mois par référence. Calculez votre stock de sécurité réel (délai de réapprovisionnement × consommation moyenne). Souvent, les entreprises maintiennent 2 à 3 fois plus de stock que nécessaire par excès de prudence.",
          "3. Négocier des délais de livraison plus courts — Si votre fournisseur livre en 15 jours et que vous maintenez 30 jours de stock par sécurité, négocier des livraisons en 7 jours vous permet de diviser votre stock de sécurité par deux — et de libérer le cash correspondant.",
        ],
      },
      {
        heading: "La règle des 80/20 appliquée au stock",
        paragraphs: [
          "20 % des références génèrent 80 % du chiffre d'affaires. Ces références méritent un suivi serré. Les 80 % restants génèrent 20 % du CA — c'est là que se cache la majorité des liquidités immobilisées et que vous pouvez libérer le plus de cash avec le moins d'impact commercial.",
        ],
        relatedLinks: [
          { text: "Notre accompagnement en trésorerie prévisionnelle", link: "/services/tresorerie/" },
          { text: "À lire aussi : anticiper vos flux de trésorerie", link: "/blog/tresorerie/anticiper-flux-tresorerie/" },
          { text: "Diagnostic financier gratuit", link: "/diagnostic/" },
        ],
      },
    ],
  },
  "tresorerie-face-concurrence": {
    sections: [
      {
        heading: "Le réflexe qui coûte cher",
        paragraphs: [
          "Face à un concurrent qui baisse ses prix, le réflexe naturel est de s'aligner. C'est aussi le réflexe le plus dangereux pour votre trésorerie. Baisser ses prix de 10 % pour conserver un client peut transformer un client profitable en client déficitaire — et fragiliser votre trésorerie globale sans que vous le réalisiez.",
        ],
      },
      {
        heading: "Comprendre l'impact réel sur votre trésorerie",
        paragraphs: [
          "Si votre marge unitaire est de 30 € (prix 100 €, coût 70 €) et que vous baissez votre prix de 10 % (à 90 €), votre marge unitaire tombe à 20 €. Il faut donc vendre environ 50 % d'unités supplémentaires pour retrouver la même marge brute totale. C'est rarement ce qui se passe.",
        ],
      },
      {
        heading: "Trois alternatives à la guerre des prix",
        paragraphs: [
          "1. Creuser votre différenciation — Un client qui choisit uniquement sur le prix ira toujours chez le moins cher. Mais la plupart des clients choisissent sur la valeur perçue — qualité, fiabilité, service, relation. Identifiez ce que vous faites mieux que votre concurrent et rendez-le visible.",
          "2. Segmenter votre offre — Créez une offre d'entrée de gamme qui répond à la pression prix — sans dévaloriser votre offre principale. Vous gardez vos marges sur les clients qui valorisent la qualité, et vous limitez les pertes sur les clients les plus sensibles au prix.",
          "3. Renforcer la rétention avant de perdre des clients — Le coût d'acquisition d'un nouveau client est 5 à 7 fois supérieur au coût de rétention d'un client existant. Investir dans la relation client est souvent bien plus rentable que de baisser les prix pour attirer de nouveaux clients.",
        ],
      },
      {
        heading: "Ce que votre trésorerie vous dit",
        paragraphs: [
          "Une [trésorerie prévisionnelle](/services/tresorerie/) à jour vous permet de mesurer précisément l'impact d'une pression concurrentielle. Combien de clients devez-vous perdre avant que votre trésorerie soit menacée ? Quel volume supplémentaire devez-vous générer pour compenser une baisse de prix de 5 % ? Ces réponses changent complètement la nature de votre décision stratégique.",
        ],
        relatedLinks: [
          { text: "Notre accompagnement en trésorerie prévisionnelle", link: "/services/tresorerie/" },
          { text: "À lire aussi : anticiper vos flux de trésorerie", link: "/blog/tresorerie/anticiper-flux-tresorerie/" },
          { text: "Diagnostic financier gratuit", link: "/diagnostic/" },
        ],
      },
    ],
  },
  "fidelisation-tresorerie": {
    sections: [
      {
        heading: "Le lien invisible entre fidélisation et trésorerie",
        paragraphs: [
          "On parle de fidélisation en termes de satisfaction client, de réputation, de marketing. Rarement en termes de trésorerie. C'est une erreur. Un client fidèle a un impact direct et mesurable sur vos flux financiers.",
        ],
      },
      {
        heading: "La mécanique financière de la fidélisation",
        paragraphs: [
          "Coût d'acquisition vs coût de rétention — Acquérir un nouveau client coûte en moyenne 5 à 7 fois plus cher que de conserver un client existant. Pour une TPE, chaque euro investi en rétention génère un retour bien supérieur au même euro investi en acquisition.",
          "Prévisibilité des flux — Un portefeuille de clients fidèles génère des revenus prévisibles. Vous savez à l'avance que tel client commande chaque mois, paie sous 30 jours, pour un montant moyen de X euros. Cette prévisibilité est le fondement d'un [prévisionnel de trésorerie](/services/tresorerie/) fiable.",
          "Réduction du risque d'impayés — Les clients fidèles paient mieux et plus vite. Les impayés se concentrent massivement sur les nouveaux clients et les clients occasionnels.",
        ],
      },
      {
        heading: "Les actions à fort impact sur la trésorerie",
        paragraphs: [
          "Mettre en place des abonnements ou forfaits — Transformer des ventes ponctuelles en revenus récurrents est l'une des meilleures décisions financières qu'une TPE puisse prendre. Un forfait mensuel transforme votre trésorerie : vous savez exactement ce qui rentre chaque mois.",
          "Négocier des conditions de paiement favorables avec vos clients fidèles — Un client avec qui vous travaillez depuis 3 ans acceptera plus facilement de passer de 60 à 30 jours de paiement en échange d'une remise de fidélité de 2 %. Pour votre trésorerie, cette accélération des encaissements peut valoir bien plus que le coût de la remise.",
          "Identifier et protéger vos 20 % de clients qui génèrent 80 % de vos revenus — Ces clients sont le socle de votre trésorerie. Connaissez-les, soignez-les, anticipez leurs besoins. La perte d'un seul de ces clients peut créer une tension de trésorerie significative.",
        ],
        relatedLinks: [
          { text: "Notre accompagnement en trésorerie prévisionnelle", link: "/services/tresorerie/" },
          { text: "À lire aussi : anticiper vos flux de trésorerie", link: "/blog/tresorerie/anticiper-flux-tresorerie/" },
          { text: "Diagnostic financier gratuit", link: "/diagnostic/" },
        ],
      },
    ],
  },
  "anticiper-flux-tresorerie": {
    "hideGeoFaqs": true,
    "singleToc": true,
    "sections": [
      {
        "heading": "Un prévisionnel de treize semaines pour décider à temps",
        "paragraphs": [
          "Anticiper les flux de trésorerie consiste à placer les encaissements et les décaissements à leurs dates probables, puis à calculer le solde bancaire après chaque période. Une vue glissante sur treize semaines permet à une TPE belge de repérer une tension avant qu'elle n'arrive. Ce n'est ni un budget de bénéfice ni une promesse de précision absolue. Le but est de préparer des décisions concrètes : relance client, date d'investissement, acompte à négocier ou besoin de financement à discuter avec la banque.",
          "Commencez par le solde réellement disponible à une date donnée. Séparez les comptes qui appartiennent à l'entreprise des fonds privés et identifiez les montants indisponibles ou réservés à un engagement connu. Une ligne de crédit autorisée peut figurer à part, avec ses conditions ; elle ne doit pas être présentée comme un encaissement commercial. Les virements entre deux comptes de l'entreprise ne sont pas une nouvelle recette. Cette préparation évite de produire un tableau positif fondé sur des ressources comptées deux fois.",
          "Les premières données sont simples : factures clients ouvertes, factures fournisseurs à payer, paie, échéancier bancaire et calendrier fiscal réel. Le [suivi de trésorerie prévisionnelle](/services/tresorerie/) organise ensuite leur actualisation. Treize semaines constituent un horizon de travail, pas un seuil réglementaire belge. Une activité saisonnière ou un investissement long exige aussi une vue annuelle. La projection courte aide à protéger les échéances prochaines ; la projection longue explique si le modèle peut durablement financer son fonctionnement et ses projets."
        ]
      },
      {
        "heading": "Construire le tableau avec des dates et des hypothèses visibles",
        "paragraphs": [
          "Pour chaque semaine, utilisez : solde d'ouverture + encaissements − décaissements = solde de clôture. Ce solde devient l'ouverture de la semaine suivante. Ajoutez une colonne de date prévue, une source et un degré de certitude aux lignes importantes. Une facture client acceptée avec un historique de règlement fiable ne présente pas le même risque qu'une proposition commerciale non signée. Ne multipliez pas systématiquement chaque contrat possible par une probabilité pour financer des dépenses certaines : un encaissement bancaire arrive entier ou n'arrive pas.",
          "Construisez plutôt un scénario de base avec les recettes plausibles et un scénario dégradé qui décale ou retire les recettes incertaines. Les charges contractuelles restent positionnées à leur échéance, sauf accord effectif pour les modifier. Un report fournisseur imaginé n'est pas un financement acquis. Les dépenses discrétionnaires, comme une formation ou un nouvel équipement non commandé, peuvent être présentées à part. Vous saurez alors quelle décision protège le solde et quel engagement reste incontournable malgré une baisse des ventes.",
          "Pour les clients, examinez date de facture, conditions de paiement, réception et comportement habituel. Pour les fournisseurs, partez des factures et des commandes déjà engagées. Le [BFR, sa formule et ses composantes](/blog/tresorerie/bfr-definition-formule-tpe/) explique pourquoi stocks et créances immobilisent de l'argent. Mais le prévisionnel va plus loin : il traduit les postes du bilan en dates bancaires. Une réduction de créances annoncée ne soulage la trésorerie que lorsque les clients ont effectivement payé ou qu'un financement apporte les fonds."
        ]
      },
      {
        "heading": "Exemple chiffré : un atelier à Charleroi",
        "paragraphs": [
          "Prenons un atelier fictif avec 18 000 € disponibles au début de la première semaine. Les encaissements prévus des quatre premières semaines sont respectivement 6 000 €, 4 000 €, 10 000 € et 7 000 €. Les décaissements sont 8 000 €, 9 000 €, 6 000 € et 8 000 €. Les soldes de clôture sont donc 16 000 €, 11 000 €, 15 000 € et 14 000 €. Ce scénario semble supportable, mais il ne dit pas encore ce qui se passe si une recette majeure arrive plus tard que prévu.",
          "Dans le scénario dégradé, les 10 000 € de la troisième semaine sont reportés à la cinquième. Le solde de clôture de la semaine trois tombe à 5 000 €, puis à 4 000 € en semaine quatre. Si une facture fiscale de 6 000 € déjà due doit également être payée en semaine quatre et n'avait pas été intégrée au tableau initial, le solde descend à moins 2 000 €. Le problème est autant l'oubli d'une échéance que le retard client. Le scénario corrigé doit conserver cette dépense dans toutes les hypothèses applicables.",
          "Le dirigeant dispose alors de plusieurs pistes à examiner avant l'échéance : demander un règlement partiel de la créance, décaler un achat encore non engagé ou solliciter une solution de financement. Une relance peut échouer ; la banque peut refuser. Il faut donc dater les actions et conserver une alternative. Dans cet exemple, retarder un achat facultatif de 3 000 € ramènerait le solde minimal à 1 000 €, ce qui reste étroit. Le niveau de réserve souhaité dépend des risques de l'atelier, pas d'une règle universelle."
        ]
      },
      {
        "heading": "Intégrer correctement TVA, paie et investissements en Belgique",
        "paragraphs": [
          "Le taux normal de TVA belge est de 21 %, avec des taux réduits ou exemptions selon les opérations. Pour une facture de 5 000 € HTVA au taux normal, le client paie 6 050 € ; c'est ce montant qui entre en banque. Le tableau doit également intégrer la TVA nette à payer ou à récupérer selon la déclaration et son échéance réelle. Le [SPF Finances décrit les déclarations périodiques](https://finances.belgium.be/fr/entreprises/tva/declaration/declaration_periodique). Ne copiez pas automatiquement un ancien calendrier fiscal : le régime mensuel ou trimestriel et les règles applicables modifient les dates.",
          "Pour la paie, distinguez les paiements nets, le précompte professionnel, les cotisations et les autres éléments du coût employeur, en accord avec les échéances communiquées par le secrétariat social. Les primes sectorielles, pécules et assurances éventuelles doivent être planifiés sans appliquer un coefficient unique à tous les salariés. Un budget annuel moyen peut sembler exact tout en masquant un mois particulièrement chargé. Si vous envisagez une embauche, la [simulation de trésorerie avant recrutement](/blog/tresorerie/bfr-recrutement-impact-tresorerie/) aide à ajouter montée en charge, équipement et délais clients.",
          "Les investissements et emprunts suivent aussi leurs dates bancaires. Un amortissement comptable n'est pas un paiement de la semaine ; un remboursement du principal consomme du cash sans être une charge du résultat de la même façon. L'article sur la [différence entre bénéfice et trésorerie](/blog/tresorerie/tresorerie-vs-benefices/) évite ces confusions. Lorsque la TVA sur un investissement est récupérable, son remboursement ne doit pas être placé arbitrairement le jour de l'achat : il faut retenir une hypothèse de délai explicitée et tester ce qui arrive si les fonds tardent."
        ]
      },
      {
        "heading": "Mettre à jour et piloter les écarts chaque semaine",
        "paragraphs": [
          "À la fin de chaque semaine, remplacez les prévisions écoulées par les mouvements réels, rapprochez le solde de la banque et ajoutez une nouvelle semaine à l'horizon. Expliquez les écarts importants : paiement reporté, facture oubliée, montant différent ou dépense nouvelle. Un retard ne disparaît pas du tableau ; il est repositionné avec une nouvelle hypothèse. Les recettes définitivement perdues doivent être retirées. Cette discipline évite que le prévisionnel reste artificiellement favorable alors que les mouvements observés racontent autre chose.",
          "Fixez un seuil d'alerte propre à votre activité, par exemple une réserve permettant de couvrir les prochaines dépenses incontournables, et indiquez les semaines qui le franchissent. Analysez le point bas, pas uniquement le solde final du trimestre. Une entreprise peut terminer la période avec de l'argent et néanmoins manquer une échéance intermédiaire. Pour préparer la discussion avec votre prêteur, le [guide du BFR dans un dossier bancaire](/blog/tresorerie/bfr-dossier-bancaire-credit-tpe/) aide à présenter les causes du besoin, sa durée et les mesures envisagées.",
          "Enfin, un logiciel ne rend pas les hypothèses fiables par lui-même. La synchronisation bancaire facilite le rapprochement ; les dates de paiement futures nécessitent encore du jugement et des échanges commerciaux. Désignez un responsable des données et un responsable des décisions, même si c'est la même personne dans une petite structure. Un tableau court revu régulièrement, avec des actions datées, a davantage de valeur qu'une prévision annuelle très détaillée qui n'est plus confrontée au réel après sa création."
        ]
      }
    ],
    "ctaText": "Faites le point sur votre situation",
    "ctaDescription": "Un premier échange pour identifier vos priorités financières.",
    "ctaLink": "/contact/#form",
    "ctaLabel": "Parler à un expert"
  },
  "daf-externalise-definition": {
    "hideGeoFaqs": true,
    "singleToc": true,
    "sections": [
      {
        "heading": "DAF externalisé : une mission de pilotage, pas un titre magique",
        "paragraphs": [
          "Un directeur administratif et financier externalisé intervient dans une entreprise sans être son salarié à temps plein. Son mandat consiste à organiser l'information financière, analyser les résultats et préparer les décisions du dirigeant. Pour une TPE belge, la question n'est donc pas simplement « faut-il un DAF ? », mais « quelles décisions devons-nous mieux préparer ? ». Une embauche, une nouvelle activité ou une demande de crédit peut justifier une intervention ciblée, même sans grande équipe financière.",
          "La mission n'a pas de seuil légal de chiffre d'affaires ni de durée standard. Elle doit préciser les données accessibles, les livrables attendus, la fréquence des échanges et les responsabilités de chacun. Le dirigeant conserve ses décisions et la responsabilité de gestion. Le prestataire apporte une méthode et une lecture critique ; il ne garantit ni financement bancaire ni croissance. Notre [accompagnement en DAF externalisé](/services/daf-externalise/) permet de cadrer ce travail en fonction du besoin réel, plutôt que de commencer par une liste d'indicateurs.",
          "L'expert-comptable et le DAF ne s'opposent pas. Un expert-comptable peut aussi conseiller et construire des prévisions, selon sa lettre de mission. La différence se situe dans le travail explicitement confié : produire une comptabilité fiable, préparer les obligations et animer le pilotage sont des tâches complémentaires. Le dirigeant doit savoir qui réalise chacune d'elles. Le [comparatif entre DAF externalisé et expert-comptable](/blog/daf-externalise/daf-externalise-vs-expert-comptable/) aide à éviter de payer deux fois une prestation ou de laisser une responsabilité sans interlocuteur."
        ]
      },
      {
        "heading": "Les livrables à demander dès le premier mois",
        "paragraphs": [
          "Un premier livrable utile est une situation mensuelle rapprochée de la banque. Le chiffre d'affaires doit être distingué des encaissements ; les factures fournisseurs manquantes, les avoirs et les charges à rattacher doivent être identifiés. Une marge séduisante calculée sur des dépenses incomplètes ne constitue pas une base de décision. Le DAF demande donc comment les données sont produites et avec quel délai, avant de proposer un tableau de bord. Cette phase de fiabilisation peut être plus importante que le choix d'un logiciel.",
          "Le deuxième livrable est une analyse par activité ou par client. Dans une entreprise de services, les heures réellement consommées, la sous-traitance et les frais de déplacement éclairent la rentabilité d'un contrat. Dans un commerce, achats, pertes et remises changent la contribution de chaque gamme. Le [pilotage de votre rentabilité](/services/controle-de-gestion/) doit rendre visibles ces différences sans confondre chiffre d'affaires et valeur créée. Une activité très vendue peut absorber le temps de l'équipe et laisser peu de moyens pour payer la structure.",
          "Le troisième livrable est un prévisionnel de trésorerie avec des dates de paiement crédibles. Les salaires, les échéances fiscales, les remboursements de crédit et les investissements y figurent au moment où l'argent sort. Les clients y apparaissent à leur date probable de règlement, pas seulement à la date de facturation. Un tableau mensuel explique la trajectoire ; une vue hebdomadaire permet de détecter une difficulté entre deux fins de mois. Il faut également une personne responsable de la mise à jour, faute de quoi le document vieillit rapidement."
        ]
      },
      {
        "heading": "Exemple : une PME bruxelloise hésite à recruter",
        "paragraphs": [
          "Prenons un cas pédagogique, et non un résultat client : une société de services à Bruxelles facture 50 000 € HTVA par mois. Ses coûts directement liés aux prestations atteignent 20 000 € ; sa contribution est donc de 30 000 €, soit 60 % du chiffre d'affaires. Ses charges de structure s'élèvent à 26 000 €, rémunération de direction comprise dans cette hypothèse. Son résultat opérationnel simplifié est de 4 000 €. Cela ne signifie pas qu'elle possède 4 000 € supplémentaires en banque à la fin du mois.",
          "Un nouveau collaborateur représenterait un budget employeur complet estimé à 4 500 € mensuels, à confirmer par le secrétariat social. Sans nouvelle activité, le résultat simplifié passerait à moins 500 €. À marge constante de 60 %, il faut 7 500 € de chiffre d'affaires supplémentaire pour couvrir ce coût : 4 500 ÷ 0,60. Ce calcul suppose que les frais de structure restants ne changent pas et que l'entreprise peut effectivement livrer les prestations supplémentaires. Il n'inclut pas encore équipement, formation ni délai de paiement.",
          "Si cette personne permet de facturer 9 000 € supplémentaires chaque mois à pleine capacité, la contribution attendue est de 5 400 €, laissant 900 € après son coût mensuel. Mais une montée en charge progressive et des clients payant deux mois plus tard peuvent créer un creux bancaire. Le DAF compare alors plusieurs dates d'embauche et modalités de facturation. L'article consacré à [l'impact d'un recrutement sur le BFR et la trésorerie](/blog/tresorerie/bfr-recrutement-impact-tresorerie/) détaille cette différence entre rentabilité future et financement immédiat."
        ]
      },
      {
        "heading": "Ce qui doit être adapté au contexte belge",
        "paragraphs": [
          "En Belgique, la TVA ne doit pas être assimilée à une marge. Le taux normal est de 21 %, avec d'autres taux ou exonérations selon l'opération. Une facture de 10 000 € HTVA au taux normal comporte 2 100 € de TVA ; le montant de 12 100 € encaissé n'est donc pas entièrement un revenu disponible pour rémunérer l'activité. Le [SPF Finances présente les taux de TVA applicables](https://finances.belgium.be/fr/entreprises/tva/assujettissement-tva/taux-et-calcul). Le pilotage distingue résultat hors TVA et flux bancaires toutes taxes comprises lorsque cela s'applique.",
          "Le coût d'un salarié belge ne se réduit pas au salaire brut multiplié par un coefficient universel. Le statut, la commission paritaire, les cotisations, les avantages, les vacances et les éventuelles réductions changent le budget. Le DAF doit travailler avec une simulation du secrétariat social et séparer dépenses certaines, provisions et hypothèses. Il en va de même pour les délais fiscaux : on utilise les échéances réellement applicables au dossier et on actualise le calendrier, plutôt que de recopier une liste générique d'une année précédente.",
          "Une PME qui prépare un investissement gagne aussi à distinguer amortissement et remboursement. Dans un exemple simplifié, une machine de 30 000 € amortie sur cinq ans représente 6 000 € de charge annuelle, mais un achat comptant consomme immédiatement 30 000 € de trésorerie. Le financement modifie le calendrier bancaire et ajoute des intérêts ; il ne rend pas l'investissement gratuit. Une [prévision des flux de trésorerie sur treize semaines](/blog/tresorerie/anticiper-flux-tresorerie/) permet de tester la capacité à absorber cet achat avant de signer."
        ]
      },
      {
        "heading": "Choisir une mission mesurable plutôt qu'une promesse",
        "paragraphs": [
          "Avant de demander un devis, réunissez balance comptable récente, factures ouvertes, échéancier des emprunts, contrats majeurs et budget de rémunération. Notez trois décisions à préparer dans les prochains mois. Demandez ensuite quels documents seront remis, à quelle fréquence et quelles données vous devrez fournir. Un tableau de bord court, discuté et suivi d'actions datées apporte généralement davantage qu'un rapport volumineux sans responsable. Le prix dépend du périmètre ; les exemples ci-dessus ne constituent ni un tarif de mission ni une estimation salariale officielle.",
          "Après quelques cycles, évaluez la mission sur des critères observables : délai de clôture réduit, écarts expliqués, impayés identifiés, décisions documentées et projection de trésorerie tenue à jour. Ne lui attribuez pas automatiquement toutes les variations du résultat : marché, saisonnalité et décisions commerciales influencent aussi les chiffres. Le bon mandat rend ces facteurs compréhensibles. Cette démarche permet de conserver un niveau d'accompagnement proportionné, de renforcer la mission pendant un projet sensible et de l'alléger lorsque l'organisation devient autonome."
        ]
      }
    ],
    "ctaText": "Faites le point sur votre situation",
    "ctaDescription": "Un premier échange pour identifier vos priorités financières.",
    "ctaLink": "/contact/#form",
    "ctaLabel": "Parler à un expert"
  },
  "quand-faire-appel-daf": {
    sections: [
      {
        paragraphs: [
          "Beaucoup de dirigeants de TPE sentent qu'ils ont besoin d'un regard financier plus stratégique — mais ne savent pas si c'est le bon moment. Voici les 6 signaux qui indiquent que votre entreprise est prête pour un [DAF externalisé](/services/daf-externalise/). Pour préciser le mandat, consultez la [définition du DAF externalisé pour une PME belge](/blog/daf-externalise/daf-externalise-definition/).",
        ],
      },
      {
        heading: "Signal 1 — Vous prenez des décisions d'investissement sans modélisation financière",
        paragraphs: [
          "Vous achetez du matériel, vous recrutez, vous ouvrez un nouveau point de vente — sur la base de votre intuition et de votre solde bancaire. Vous n'avez pas de projection financière qui vous montre l'impact à 6 ou 12 mois. Vous décidez au feeling — et parfois, ça coûte cher.",
        ],
      },
      {
        heading: "Signal 2 — Votre banquier vous pose des questions auxquelles vous ne savez pas répondre",
        paragraphs: [
          "Quel est votre EBITDA ? Votre ratio d'endettement ? Votre prévisionnel de trésorerie à 12 mois ? Si ces questions vous mettent mal à l'aise, c'est que vous n'avez pas les outils de pilotage qu'un DAF mettrait en place. Et votre banquier le sait.",
        ],
      },
      {
        heading: "Signal 3 — Votre trésorerie est tendue malgré une activité rentable",
        paragraphs: [
          "Vous êtes rentable sur le papier, mais votre compte en banque raconte une autre histoire. C'est le signe classique d'un décalage entre bénéfice et trésorerie — et c'est exactement le type de problème qu'un DAF résout en construisant un prévisionnel de trésorerie fiable.",
        ],
      },
      {
        heading: "Signal 4 — Vous envisagez un recrutement structurant sans avoir modélisé l'impact",
        paragraphs: [
          "Recruter un salarié à 3 500 € brut en Belgique coûte environ 5 500 € à 6 000 € charges comprises. Sur 12 mois, c'est 66 000 € à 72 000 € de trésorerie. Un DAF modélise cet impact, identifie le point mort du recrutement et vous dit à partir de quel mois ce salarié sera rentable.",
        ],
      },
      {
        heading: "Signal 5 — Vous préparez une levée de fonds ou un crédit important",
        paragraphs: [
          "Les investisseurs et les banques veulent des chiffres structurés : business plan financier, prévisionnel de trésorerie, analyse de rentabilité par activité. Un DAF externalisé construit ces documents et vous accompagne dans la négociation.",
        ],
      },
      {
        heading: "Signal 6 — Vous sentez que vos chiffres ne vous aident pas à décider",
        paragraphs: [
          "Vous recevez votre bilan annuel, vos déclarations TVA, vos situations intermédiaires — mais vous ne savez pas quoi en faire concrètement. Vos chiffres ne vous aident pas à prendre de meilleures décisions. C'est le signal le plus fréquent — et le plus sous-estimé.",
        ],
      },
      {
        heading: "Si vous vous reconnaissez dans au moins 2 de ces signaux",
        paragraphs: [
          "Il est probablement temps d'explorer ce qu'un DAF externalisé peut apporter à votre entreprise. Pas nécessairement un engagement lourd — souvent, 1 à 2 jours par mois suffisent pour structurer votre pilotage financier et prendre de meilleures décisions.",
        ],
        relatedLinks: [
          { text: "En savoir plus sur le DAF externalisé", link: "/services/daf-externalise/" },
          { text: "À lire aussi : le DAF externalisé, c'est quoi ?", link: "/blog/daf-externalise/daf-externalise-definition/" },
          { text: "Diagnostic financier gratuit", link: "/diagnostic/" },
        ],
      },
    ],
    ctaText: "Vous vous reconnaissez ?",
    ctaDescription: "Premier échange gratuit — nous évaluons ensemble vos besoins de pilotage financier.",
    ctaLink: "/services/daf-externalise/",
    ctaLabel: "Découvrir notre service DAF externalisé",
  },
  "daf-externalise-vs-expert-comptable": {
    sections: [
      {
        paragraphs: [
          "C'est la question que posent 9 dirigeants sur 10 quand on leur parle de [DAF externalisé](/services/daf-externalise/) : « Mais mon expert-comptable ne fait pas déjà ça ? » La réponse est non — et comprendre cette différence peut transformer la façon dont vous pilotez votre entreprise.",
        ],
      },
      {
        heading: "Deux rôles fondamentalement différents",
        paragraphs: [
          "L'expert-comptable produit et certifie vos chiffres. Il s'assure que votre comptabilité est conforme, que vos déclarations fiscales sont correctes, que vos bilans sont fiables. C'est un rôle technique et réglementaire — indispensable et obligatoire.",
          "Le DAF externalisé utilise ces chiffres pour vous aider à décider. Il analyse vos performances, modélise des scénarios, construit des prévisionnels et vous accompagne dans vos décisions stratégiques. C'est un rôle stratégique et opérationnel — facultatif mais souvent décisif.",
        ],
      },
      {
        heading: "Comparatif détaillé",
        paragraphs: [],
        table: {
          headers: ["", "Expert-comptable", "DAF externalisé"],
          rows: [
            ["Rôle principal", "Produire et certifier les chiffres", "Analyser et aider à décider"],
            ["Horizon temporel", "Passé et présent", "Présent et futur"],
            ["Nature des interventions", "Technique et réglementaire", "Stratégique et opérationnel"],
            ["Fréquence", "Continue (comptabilité)", "Mensuelle + ad hoc"],
            ["Obligation légale", "Oui", "Non — choix stratégique"],
            ["Chez MFinances", "Inclus dans tous les forfaits", "Option Excellence — 150 € HTVA/h"],
          ],
        },
      },
      {
        heading: "Complémentaires, pas concurrents",
        paragraphs: [
          "L'expert-comptable fournit la matière première — des chiffres fiables. Le DAF la transforme en décisions. Sans comptabilité fiable, le DAF ne peut pas travailler. Sans DAF, les chiffres restent des constats sans plan d'action.",
          "C'est pourquoi chez MFinances, les deux rôles sont intégrés dans une même équipe. Votre comptable et votre DAF travaillent sur les mêmes données, dans le même outil (Odoo), avec une vision cohérente de votre entreprise.",
        ],
      },
      {
        heading: "Quand passer du comptable seul au binôme comptable + DAF ?",
        paragraphs: [
          "Tant que votre entreprise est simple — quelques clients, des charges fixes prévisibles, pas d'investissement majeur — votre expert-comptable suffit. Mais dès que la complexité augmente — croissance rapide, décisions d'investissement, besoin de financement, restructuration — le DAF devient un accélérateur de décisions.",
        ],
        relatedLinks: [
          { text: "En savoir plus sur le DAF externalisé", link: "/services/daf-externalise/" },
          { text: "À lire aussi : le DAF externalisé, c'est quoi ?", link: "/blog/daf-externalise/daf-externalise-definition/" },
          { text: "Diagnostic financier gratuit", link: "/diagnostic/" },
        ],
      },
    ],
    ctaText: "Besoin des deux ?",
    ctaDescription: "Chez MFinances, comptabilité et pilotage financier sont intégrés dans une même équipe.",
    ctaLink: "/services/daf-externalise/",
    ctaLabel: "Découvrir notre service DAF externalisé",
  },
  "decisions-daf-fait-difference": {
    sections: [
      {
        paragraphs: [
          "Un [DAF externalisé](/services/daf-externalise/) n'est pas un luxe — c'est un accélérateur de décisions. Voici les 5 moments clés où sa présence change concrètement la trajectoire d'une TPE.",
        ],
      },
      {
        heading: "Décision 1 — Investissement majeur",
        paragraphs: [
          "Le DAF modélise l'impact sur la trésorerie, évalue le ROI, recommande le mode de financement optimal. Sans lui, vous décidez sur la base de votre solde bancaire et de votre intuition — avec le risque de fragiliser votre trésorerie pour un investissement qui ne sera rentable que dans 18 mois.",
        ],
      },
      {
        heading: "Décision 2 — Recrutement structurant",
        paragraphs: [
          "Le DAF calcule le coût total réel (salaire + charges + onboarding), l'impact sur le BFR, le délai de rentabilisation. Il vous dit à partir de quel mois ce salarié sera rentable — et si votre trésorerie peut absorber la montée en charge.",
        ],
      },
      {
        heading: "Décision 3 — Dossier bancaire ou levée de fonds",
        paragraphs: [
          "Le DAF construit le dossier financier, les projections, l'argumentation chiffrée. Il parle le même langage que votre banquier ou vos investisseurs — et il sait ce qu'ils regardent en premier.",
        ],
      },
      {
        heading: "Décision 4 — Restructuration ou réduction des coûts",
        paragraphs: [
          "Le DAF identifie les leviers sans compromettre la croissance, modélise les scénarios. Réduire les coûts sans vision financière, c'est couper dans le vif au hasard. Le DAF vous montre où couper — et où investir davantage.",
        ],
      },
      {
        heading: "Décision 5 — Stratégie de croissance",
        paragraphs: [
          "Le DAF traduit les ambitions en projections financières réalistes, identifie les contraintes de financement. Il transforme un objectif de croissance en plan d'action chiffré — avec les jalons, les risques et les besoins de financement associés.",
        ],
        relatedLinks: [
          { text: "En savoir plus sur le DAF externalisé", link: "/services/daf-externalise/" },
          { text: "À lire aussi : le DAF externalisé, c'est quoi ?", link: "/blog/daf-externalise/daf-externalise-definition/" },
          { text: "Diagnostic financier gratuit", link: "/diagnostic/" },
        ],
      },
    ],
    ctaText: "Vous faites face à l'une de ces décisions ?",
    ctaDescription: "Premier échange gratuit — nous évaluons ensemble votre situation.",
    ctaLink: "/services/daf-externalise/",
    ctaLabel: "Découvrir notre service DAF externalisé",
  },
  "controle-gestion-tpe-definition": {
    sections: [
      {
        heading: "Définition simple en 3 phrases",
        paragraphs: [
          "Le [contrôle de gestion](/services/controle-de-gestion/) est un ensemble d'outils et de pratiques qui permettent au dirigeant de suivre les performances de son entreprise en temps réel, de les comparer à ses objectifs, et d'agir avant que les écarts ne deviennent des problèmes.",
          "Ce n'est pas de la comptabilité — c'est du pilotage. Ce n'est pas réservé aux grandes entreprises — c'est indispensable à toute TPE en croissance.",
        ],
      },
      {
        heading: "La différence entre comptabilité et contrôle de gestion",
        paragraphs: [
          "La comptabilité enregistre ce qui s'est passé. Le contrôle de gestion compare ce qui s'est passé à ce qui était prévu — et en tire des actions concrètes.",
          "Votre comptable vous dit que votre marge brute est de 35 %. Le contrôle de gestion vous dit que cette marge était à 38 % il y a 6 mois, que la baisse vient du client X qui négocie trop fort, et qu'il faut agir avant que ça ne s'aggrave.",
        ],
      },
      {
        heading: "Ce que ça change concrètement dans votre quotidien de dirigeant",
        paragraphs: [
          "Avec un contrôle de gestion en place, vous ne découvrez plus vos problèmes en fin d'année. Vous les voyez arriver chaque mois. Vous savez quels produits sont rentables, quels clients coûtent plus qu'ils ne rapportent, et si votre trajectoire est cohérente avec vos objectifs.",
        ],
      },
      {
        heading: "Les 3 outils de base du contrôle de gestion pour une TPE",
        paragraphs: [
          "1. Le budget annuel — votre référentiel. Il fixe les objectifs de revenus et de charges pour l'année, mois par mois.",
          "2. Le tableau de bord mensuel — votre cockpit. Il compare chaque mois le réalisé au budget et met en lumière les écarts significatifs.",
          "3. L'analyse de rentabilité par activité — votre radar. Elle vous montre quels produits, services ou clients sont rentables — et lesquels ne le sont pas.",
        ],
      },
      {
        heading: "Par où commencer — les premières étapes",
        paragraphs: [
          "Commencez par construire un budget simple sur l'année en cours. Puis chaque mois, comparez vos résultats réels à ce budget. Les écarts vous diront où concentrer votre attention. C'est le contrôle de gestion dans sa forme la plus accessible — et c'est déjà transformateur.",
        ],
        relatedLinks: [
          { text: "Découvrir notre contrôle de gestion pour TPE", link: "/services/controle-de-gestion/" },
          { text: "À lire aussi : les KPI à suivre en TPE", link: "/blog/controle-de-gestion/kpis-tpe-dirigeant/" },
          { text: "Diagnostic financier gratuit", link: "/diagnostic/" },
        ],
      },
    ],
    faq: [
      {
        question: "C'est quoi le contrôle de gestion ?",
        answer: "Le contrôle de gestion est un ensemble d'outils qui permet au dirigeant de suivre les performances de son entreprise, de les comparer à ses objectifs, et d'agir avant que les écarts ne deviennent des problèmes. Ce n'est pas de la comptabilité — c'est du pilotage.",
      },
      {
        question: "Quelle différence entre comptabilité et contrôle de gestion ?",
        answer: "La comptabilité enregistre les opérations passées et produit les documents légaux. Le contrôle de gestion utilise ces données pour analyser les performances, identifier les écarts par rapport aux objectifs et orienter les décisions futures.",
      },
      {
        question: "Le contrôle de gestion est-il utile pour une TPE ?",
        answer: "Oui — dès que votre entreprise dépasse le stade de l'activité simple avec quelques clients. Le contrôle de gestion vous permet de piloter votre rentabilité, d'anticiper les problèmes et de prendre de meilleures décisions sans attendre le bilan de fin d'année.",
      },
      {
        question: "Comment mettre en place un contrôle de gestion simplement ?",
        answer: "Commencez par un budget annuel simple et un suivi mensuel des écarts entre budget et réalisé. Ajoutez ensuite une analyse de rentabilité par activité ou par client. Ces trois outils suffisent pour transformer votre pilotage.",
      },
    ],
    ctaText: "Besoin de structurer votre pilotage ?",
    ctaDescription: "Premier échange gratuit — nous analysons votre situation.",
    ctaLink: "/services/controle-de-gestion/",
    ctaLabel: "Découvrir notre service contrôle de gestion",
  },
  "kpis-tpe-dirigeant": {
    sections: [
      {
        paragraphs: [
          "Vous n'avez pas besoin de 50 indicateurs. Vous avez besoin de 5 KPIs bien choisis, suivis chaque mois dans un vrai [contrôle de gestion pour TPE](/services/controle-de-gestion/), qui vous disent l'essentiel sur la santé financière de votre entreprise. Pour interpréter vos chiffres ensemble, utilisez la [méthode de calcul de rentabilité d’une TPE belge](/blog/controle-de-gestion/suis-je-rentable-tpe/).",
        ],
      },
      {
        heading: "KPI 1 — Marge brute",
        paragraphs: [
          "Formule : (CA - coût des ventes) / CA × 100. La marge brute mesure la rentabilité directe de votre activité avant les charges de structure. Seuil d'alerte : si elle baisse de plus de 2 points sur un trimestre sans explication, il faut investiguer — pression prix, hausse des coûts d'achat, ou changement de mix produit.",
        ],
      },
      {
        heading: "KPI 2 — Besoin en fonds de roulement (BFR)",
        paragraphs: [
          "Formule : stocks + créances clients - dettes fournisseurs. Le BFR mesure le cash immobilisé dans votre cycle d'exploitation. Seuil d'alerte : si le BFR augmente plus vite que le CA, votre croissance consomme plus de cash qu'elle n'en génère.",
          "Pour appliquer cette formule à votre activité, voyez [comment calculer son besoin en fonds de roulement](/blog/tresorerie/bfr-definition-formule-tpe/).",
        ],
      },
      {
        heading: "KPI 3 — DSO (délai moyen de paiement clients)",
        paragraphs: [
          "Formule : créances clients / CA × 30. Le DSO mesure le nombre de jours moyen entre l'émission d'une facture et son encaissement. Seuil d'alerte : au-delà de 45 jours pour la plupart des secteurs. Un DSO qui augmente signifie que vos clients paient de plus en plus tard.",
        ],
      },
      {
        heading: "KPI 4 — Taux d'endettement",
        paragraphs: [
          "Formule : dettes financières / capitaux propres. Ce ratio mesure votre levier financier. Seuil d'alerte : au-delà de 1 (dettes supérieures aux fonds propres), votre banquier commencera à s'inquiéter et vos conditions de financement se durciront.",
        ],
      },
      {
        heading: "KPI 5 — Point mort mensuel",
        paragraphs: [
          "Formule : charges fixes / (1 - taux de charges variables). C'est le CA minimum à réaliser chaque mois pour ne pas perdre d'argent. Connaître ce chiffre change votre perspective — vous savez exactement à partir de quel moment du mois vous commencez à gagner de l'argent.",
        ],
        relatedLinks: [
          { text: "Découvrir notre contrôle de gestion pour TPE", link: "/services/controle-de-gestion/" },
          { text: "À lire aussi : le contrôle de gestion, c'est quoi ?", link: "/blog/controle-de-gestion/controle-gestion-tpe-definition/" },
          { text: "Diagnostic financier gratuit", link: "/diagnostic/" },
        ],
      },
    ],
    ctaText: "Besoin d'un tableau de bord sur mesure ?",
    ctaDescription: "Nous construisons vos KPIs dans Odoo pour un suivi automatisé.",
    ctaLink: "/services/controle-de-gestion/",
    ctaLabel: "Découvrir notre service contrôle de gestion",
  },
  "budget-annuel-tpe": {
    sections: [
      {
        paragraphs: [
          "Un budget annuel n'est pas un exercice académique — c'est le socle de votre [contrôle de gestion](/services/controle-de-gestion/) et votre GPS financier. Sans lui, vous pilotez à vue. Avec lui, vous savez à chaque instant si vous êtes sur la bonne trajectoire.",
        ],
      },
      {
        heading: "Étape 1 — Partir de l'historique réel",
        paragraphs: [
          "Analysez les 2 dernières années. Identifiez les tendances : croissance du CA, évolution des charges, saisonnalité. Neutralisez les éléments exceptionnels (un gros contrat ponctuel, une dépense unique). Votre budget doit refléter la réalité probable — pas vos rêves.",
        ],
      },
      {
        heading: "Étape 2 — Budgétiser les charges fixes en premier",
        paragraphs: [
          "Loyers, salaires, abonnements, cotisations — ces charges arrivent quoi qu'il se passe commercialement. Commencez par elles : vous savez immédiatement quel montant de CA vous devez générer juste pour couvrir vos frais fixes.",
        ],
      },
      {
        heading: "Étape 3 — Estimer les revenus par scénario",
        paragraphs: [
          "Construisez 3 scénarios : base (continuité de l'historique), optimiste (+15 %), pessimiste (-15 %). Travaillez avec le scénario base pour les décisions courantes. Le scénario pessimiste vous dit ce qui se passe si les choses tournent mal — et si vous pouvez y survivre.",
        ],
      },
      {
        heading: "Étape 4 — Calculer le point mort et valider la viabilité",
        paragraphs: [
          "Votre budget est-il viable dans le scénario pessimiste ? Si non, identifiez les leviers : quelles charges peuvent être réduites ? Quels revenus peuvent être sécurisés ? Le budget n'est pas qu'un objectif — c'est aussi un test de résistance.",
        ],
      },
      {
        heading: "Étape 5 — Planifier les révisions trimestrielles",
        paragraphs: [
          "Le budget n'est pas un document figé — il est comparé aux réalisés et ajusté chaque trimestre. C'est cette comparaison régulière qui transforme un exercice comptable en outil de pilotage vivant.",
        ],
      },
      {
        heading: "Les erreurs les plus courantes",
        paragraphs: ["Voici les pièges à éviter :"],
        relatedLinks: [
          { text: "Découvrir notre contrôle de gestion pour TPE", link: "/services/controle-de-gestion/" },
          { text: "À lire aussi : le contrôle de gestion, c'est quoi ?", link: "/blog/controle-de-gestion/controle-gestion-tpe-definition/" },
          { text: "Diagnostic financier gratuit", link: "/diagnostic/" },
        ],
        list: [
          "Surestimer les revenus par optimisme commercial",
          "Oublier les charges sociales et fiscales dans les décaissements",
          "Ne pas budgétiser les investissements prévisibles",
          "Construire un budget et ne jamais le comparer aux réalisés",
        ],
      },
    ],
    ctaText: "Besoin d'aide pour construire votre budget ?",
    ctaDescription: "Nous construisons votre budget annuel et assurons le suivi trimestriel.",
    ctaLink: "/services/controle-de-gestion/",
    ctaLabel: "Découvrir notre service contrôle de gestion",
  },
  "analyse-ecarts-budgetaires": {
    sections: [
      {
        paragraphs: [
          "Avoir un budget, c'est bien. Le comparer à la réalité chaque mois et en tirer des actions, c'est le [contrôle de gestion](/services/controle-de-gestion/). L'analyse des écarts est l'outil qui transforme vos chiffres en décisions.",
        ],
      },
      {
        heading: "Les 4 types d'écarts et ce qu'ils signalent",
        paragraphs: [
          "Écart de volume — Vous avez vendu plus ou moins que prévu. Cause : commerciale ou marché. Action : ajuster la prévision de CA et le budget des charges variables.",
          "Écart de prix — Vos prix réels diffèrent du budget. Cause : négociation, concurrence, inflation. Action : revoir la politique tarifaire ou les conditions commerciales.",
          "Écart de coût — Vos charges sont différentes du budget. Cause : dérive opérationnelle ou changement de structure. Action : identifier la source de la dérive et corriger.",
          "Écart de mix — La composition de vos ventes a changé. Cause : évolution du portefeuille client ou produit. Action : analyser la rentabilité par segment et réorienter l'effort commercial.",
        ],
      },
      {
        heading: "La méthode d'analyse en 3 questions",
        paragraphs: ["Pour chaque écart significatif, posez-vous ces 3 questions :"],
        list: [
          "L'écart est-il significatif ? (plus de 5 % du budget sur ce poste)",
          "L'écart est-il structurel (il va se répéter) ou ponctuel (événement exceptionnel) ?",
          "L'écart nécessite-t-il une action correctrice sur le budget ou sur les opérations ?",
        ],
      },
      {
        heading: "Ce que l'analyse des écarts change pour vous",
        paragraphs: [
          "Sans analyse des écarts, vous découvrez vos problèmes en fin d'année — quand il est trop tard pour agir. Avec une analyse mensuelle, vous voyez les dérives dès le premier mois et vous avez 11 mois pour corriger la trajectoire.",
        ],
        relatedLinks: [
          { text: "Découvrir notre contrôle de gestion pour TPE", link: "/services/controle-de-gestion/" },
          { text: "À lire aussi : le contrôle de gestion, c'est quoi ?", link: "/blog/controle-de-gestion/controle-gestion-tpe-definition/" },
          { text: "Diagnostic financier gratuit", link: "/diagnostic/" },
        ],
      },
    ],
    ctaText: "Besoin d'un suivi budgétaire structuré ?",
    ctaDescription: "Nous mettons en place l'analyse des écarts dans votre pilotage mensuel.",
    ctaLink: "/services/controle-de-gestion/",
    ctaLabel: "Découvrir notre service contrôle de gestion",
  },
  "vvprbis-belgique": {
    conversionCta: {
      line: "Vos parts remplissent-elles bien les conditions du VVPRbis ?",
      question: "Pouvez-vous distribuer vos dividendes au taux réduit ?",
      answer: "Date de constitution, apport en numéraire, parts nominatives : une seule condition manquante fait perdre le régime. En 30 minutes, nous vérifions vos parts avec vous.",
      secondary: { text: "Voir les forfaits", link: "/tarifs/" },
    },
    heroCta: { text: "Vérifier mon éligibilité", link: BOOKING_URL },
    inlineCta: {
      title: "Chaque société est différente",
      text: "Un échange de 30 minutes suffit pour savoir si le VVPRbis s'applique à vos actions.",
      label: "Réserver un appel",
    },
    showStickyCta: true,
    sections: [
      {
        heading: "Définition en bref",
        paragraphs: [
          "Le VVPRbis (Verlaagde Voorheffing / Précompte Réduit bis) est un régime fiscal belge qui permet aux PME de distribuer des dividendes à un taux de précompte mobilier réduit — 18 % au lieu de 30 % standard (taux relevé de 15 % à 18 % par la réforme fiscale de 2026) — sous certaines conditions. Régime transitoire selon la date de l'apport : pour les apports antérieurs à 2026, un taux intermédiaire de 20 % s'applique au 2ᵉ exercice, puis 18 % ; pour les apports réalisés à partir de 2026, ce taux intermédiaire de 20 % disparaît (30 % au 2ᵉ exercice) et le taux réduit de 18 % s'applique dès le 3ᵉ exercice suivant l'apport. C'est l'un des leviers d'[optimisation fiscale](/services/fiscalite/) les plus efficaces pour les dirigeants de PME belges qui souhaitent se rémunérer via dividendes.",
          "Pour détailler les conditions et le régime transitoire, consultez [le guide complet du VVPRbis en 2026](/blog/fiscalite-belgique/vvprbis-guide-complet-2026/).",
        ],
        relatedLinks: [
          { text: "Réserve de liquidation : le mécanisme fiscal à connaître", link: "/blog/fiscalite-belgique/reserve-liquidation-belgique/" },
          { text: "Requalification du loyer : comment l'éviter", link: "/blog/fiscalite-belgique/requalification-loyer-remuneration/" },
          { text: "Nos services fiscalité", link: "/services/fiscalite/" },
        ],
      },
      {
        heading: "Conditions pour en bénéficier",
        paragraphs: ["Pour bénéficier du régime VVPRbis, toutes ces conditions doivent être réunies :"],
        list: [
          "La société doit être une PME au sens du Code des sociétés",
          "Les actions doivent avoir été émises à partir du 1er juillet 2013",
          "Les actions doivent être nominatives (inscrites dans le registre des actionnaires)",
          "Les actions doivent être souscrites en numéraire — pas par apport en nature",
          "Les apports doivent être entièrement libérés",
          "Un délai par exercice comptable s'applique : dividende à 20 % au 2ᵉ exercice (pour les apports antérieurs à 2026), puis taux réduit de 18 % à partir du 3ᵉ exercice suivant l'apport",
        ],
      },
      {
        heading: "Les pièges à éviter",
        paragraphs: ["Attention à ces erreurs fréquentes :"],
        relatedLinks: [
          { text: "Notre accompagnement en optimisation fiscale", link: "/services/fiscalite/" },
          { text: "À lire aussi : bien gérer votre ISOC", link: "/blog/fiscalite-belgique/declaration-isoc-belgique/" },
          { text: "Diagnostic financier gratuit", link: "/diagnostic/" },
        ],
        list: [
          "Confondre VVPRbis et réserve de liquidation — ce sont deux mécanismes distincts",
          "Ne pas respecter les conditions de libération du capital",
          "Distribuer avant le délai d'attente et perdre l'avantage",
        ],
      },
    ],
    faq: [
      {
        question: "C'est quoi le VVPRbis en Belgique ?",
        answer: "Le VVPRbis est un régime fiscal qui permet aux PME belges de distribuer des dividendes à un taux de précompte mobilier réduit — 18 % depuis la réforme 2026, au lieu de 15 % auparavant (contre 30 % en régime normal) — sous certaines conditions liées à l'ancienneté et à la nature des actions.",
      },
      {
        question: "Quelle différence entre VVPRbis et réserve de liquidation ?",
        answer: "Le VVPRbis s'applique aux dividendes courants et dépend de l'ancienneté des actions. La réserve de liquidation est constituée à partir des bénéfices mis en réserve, avec une taxe de 10 % payée immédiatement, en vue d'une distribution future à taux réduit. Les deux mécanismes sont complémentaires selon votre situation.",
      },
    ],
    ctaText: "Vos prochains dividendes peuvent-ils profiter du VVPRbis ?",
    ctaDescription: "En 30 minutes, nous vérifions avec vous si votre société remplit les conditions et ce qu'il faut préparer.",
    ctaLink: BOOKING_URL,
    ctaLabel: "Réserver un appel",
  },
  "vvprbis-guide-complet-2026": {
    heroCta: { text: "Verifier mon eligibilite VVPRbis", link: BOOKING_URL },
    inlineCta: {
      title: "Votre societe est-elle eligible ?",
      text: "En 30 minutes, nous verifions vos statuts, la date de vos apports et le calendrier optimal de distribution.",
      label: "Reserver un appel gratuit",
    },
    showStickyCta: true,
    sections: [
      {
        heading: "VVPRbis : de quoi parle-t-on ?",
        paragraphs: [
          "Le VVPRbis (Verlaagde Voorheffing / Precompte Reduit bis) est un regime fiscal belge qui permet aux petites societes de distribuer des dividendes a un taux de precompte mobilier de 18 %, contre 30 % en regime ordinaire (art. 269, par. 2, CIR 1992, modifie par la loi-programme du 30 mai 2026).",
          "Ce regime existe depuis 2013, mais la reforme fiscale de 2026 a releve le taux de 15 % a 18 %, applicable a toute distribution effectuee a partir du 1er juillet 2026, quelle que soit la date de l'apport. Pour un dirigeant de PME qui distribue 50 000 euros de dividendes, la difference entre 30 % et 18 % represente 6 000 euros d'economie nette.",
        ],
        relatedLinks: [
          { text: "Reserve de liquidation : l'autre levier fiscal pour les PME", link: "/blog/fiscalite-belgique/reserve-liquidation-belgique/" },
          { text: "Remuneration du dirigeant : salaire ou dividendes ?", link: "/blog/fiscalite-belgique/remuneration-dirigeant-belgique/" },
        ],
      },
      {
        heading: "Les 6 conditions a remplir",
        paragraphs: [
          "Toutes ces conditions doivent etre reunies simultanement au moment de la distribution :",
        ],
        list: [
          "La societe est une petite societe au sens de l'article 1:24 du Code des societes et des associations (CSA) : moins de 50 ETP en moyenne annuelle, chiffre d'affaires annuel hors TVA inferieur a 9 000 000 euros, total du bilan inferieur a 4 500 000 euros (deux criteres sur trois suffisent)",
          "Les actions ont ete emises a partir du 1er juillet 2013, lors de la constitution ou d'une augmentation de capital en numeraire",
          "L'apport a ete realise en numeraire, pas en nature ni par incorporation de reserves",
          "Les actions sont nominatives et inscrites dans le registre des actionnaires",
          "Le capital souscrit est entierement libere au moment de la distribution du dividende",
          "Le dividende est distribue a partir du 3e exercice comptable suivant celui de l'apport (condition de delai)",
        ],
      },
      {
        heading: "Regime transitoire : apport avant ou apres 2026",
        paragraphs: [
          "La reforme de 2026 a modifie la grille de taux. Le regime transitoire depend de la date a laquelle l'apport en numeraire a ete realise :",
        ],
        table: {
          headers: ["", "Apport avant le 1er janvier 2026", "Apport a partir du 1er janvier 2026"],
          rows: [
            ["1er et 2e exercice", "30 % (precompte standard)", "30 % (precompte standard)"],
            ["2e exercice (intermediaire)", "20 %", "Supprime (reste a 30 %)"],
            ["3e exercice et suivants", "18 %", "18 %"],
            ["En cas de liquidation", "18 %", "18 %"],
          ],
        },
      },
      {
        heading: "Exemple chiffre : 80 000 euros de benefice distribue",
        paragraphs: [
          "Votre SRL degage un benefice net apres ISOC de 80 000 euros. Vous decidez de distribuer l'integralite en dividendes. Comparons trois scenarios :",
        ],
        table: {
          headers: ["", "Dividende classique", "VVPRbis (18 %)", "Reserve de liquidation"],
          rows: [
            ["Cotisation distincte (10 %)", "0 euros", "0 euros", "8 000 euros"],
            ["Base imposable dividende", "80 000 euros", "80 000 euros", "72 000 euros"],
            ["Precompte mobilier retenu", "24 000 euros (30 %)", "14 400 euros (18 %)", "7 056 euros (9,8 %)"],
            ["Net en poche", "56 000 euros", "65 600 euros", "64 944 euros"],
            ["Gain par rapport au classique", "-", "+ 9 600 euros", "+ 8 944 euros"],
          ],
        },
      },
      {
        heading: "VVPRbis ou reserve de liquidation ?",
        paragraphs: [
          "Les deux mecanismes ne s'excluent pas. En pratique, beaucoup de PME belges les combinent pour optimiser la sortie de benefices sur plusieurs exercices.",
          "Le VVPRbis est plus simple : pas de cotisation prealable, pas de compte de passif separe. Il convient aux dirigeants qui veulent distribuer rapidement apres le delai de 3 exercices. La reserve de liquidation offre un taux final plus bas (environ 19 % tout compris contre 18 % pour le VVPRbis), mais exige de la patience et une cotisation de 10 % payee d'avance.",
          "Si vous envisagez de liquider votre societe a moyen terme, la reserve de liquidation est fiscalement plus avantageuse : le precompte tombe a 0 % lors de la liquidation. Le VVPRbis reste a 18 % meme en cas de liquidation.",
        ],
        relatedLinks: [
          { text: "Reserve de liquidation : mecanisme detaille et exemple chiffre", link: "/blog/fiscalite-belgique/reserve-liquidation-belgique/" },
          { text: "Nos services d'optimisation fiscale", link: "/services/fiscalite/" },
        ],
      },
      {
        heading: "5 erreurs qui font perdre le benefice du VVPRbis",
        paragraphs: [],
        list: [
          "Distribuer trop tot : le dividende doit etre attribue a partir du 3e exercice suivant l'apport. Une distribution au 2e exercice est taxee a 30 % (ou 20 % pour les apports anterieurs a 2026)",
          "Capital non entierement libere : si le capital souscrit n'est pas integralement verse au moment de la distribution, le taux reduit est refuse. Verifiez votre situation avant l'assemblee generale",
          "Actions issues d'un apport en nature : le VVPRbis exige un apport en numeraire. Les actions emises par incorporation de reserves ou apport en nature sont exclues, meme si elles sont nominatives",
          "Ne pas verifier le critere PME chaque annee : la societe doit rester petite au sens de l'article 1:24 CSA au moment de la distribution, pas seulement lors de l'emission des actions",
          "Confondre avec la reserve de liquidation : les deux mecanismes ont des regles differentes. Mixer les calculs ou croire qu'ils se substituent l'un a l'autre peut mener a une mauvaise surprise fiscale",
        ],
      },
      {
        heading: "Comment mettre en place le VVPRbis dans votre societe",
        paragraphs: [
          "Etape 1 : verifiez que votre societe repond aux criteres PME (article 1:24 CSA). Consultez votre dernier bilan depose a la BNB.",
          "Etape 2 : identifiez dans le registre des actionnaires quelles actions sont eligibles (emises en numeraire, a partir du 1er juillet 2013, nominatives).",
          "Etape 3 : assurez-vous que le capital souscrit est entierement libere. Si ce n'est pas le cas, procedez a la liberation avant toute distribution.",
          "Etape 4 : comptez les exercices depuis l'apport. Le dividende VVPRbis est distribue au plus tot lors de l'assemblee generale approuvant les comptes du 3e exercice suivant l'apport.",
          "Etape 5 : lors de la distribution, le precompte mobilier de 18 % est retenu a la source par la societe et verse au SPF Finances via la declaration 273A.",
        ],
        relatedLinks: [
          { text: "Prendre rendez-vous pour verifier votre eligibilite", link: "/contact/?besoin=Optimisation+fiscale&service=fiscalite#form" },
        ],
      },
    ],
    faq: [
      {
        question: "Quel est le taux VVPRbis en 2026 ?",
        answer: "Depuis le 1er juillet 2026, le taux de precompte mobilier VVPRbis est de 18 %, contre 15 % auparavant. Ce nouveau taux s'applique a toute distribution effectuee apres cette date, quelle que soit la date de l'apport (loi-programme du 30 mai 2026, art. 269, par. 2, CIR 1992).",
      },
      {
        question: "Quelles sont les conditions pour beneficier du VVPRbis ?",
        answer: "Six conditions cumulatives : la societe doit etre une petite societe (art. 1:24 CSA), les actions doivent avoir ete emises en numeraire a partir du 1er juillet 2013, elles doivent etre nominatives, le capital souscrit doit etre entierement libere, et le dividende doit etre distribue a partir du 3e exercice suivant l'apport.",
      },
      {
        question: "Peut-on combiner le VVPRbis et la reserve de liquidation ?",
        answer: "Oui. Les deux mecanismes portent sur des benefices differents et sont complementaires. Le VVPRbis s'applique aux dividendes distribues sur des actions eligibles. La reserve de liquidation porte sur les benefices mis en reserve avec paiement d'une cotisation de 10 %. Un expert-comptable peut vous aider a definir la repartition optimale.",
      },
      {
        question: "Le VVPRbis s'applique-t-il en cas de liquidation de la societe ?",
        answer: "Oui, mais le taux reste a 18 %. C'est une difference importante avec la reserve de liquidation, ou le precompte tombe a 0 % lors de la liquidation. Si vous prevoyez de liquider a moyen terme, la reserve de liquidation est generalement plus avantageuse.",
      },
      {
        question: "Que se passe-t-il si je distribue avant le delai de 3 exercices ?",
        answer: "Le dividende est taxe au taux standard de 30 % (ou 20 % au 2e exercice pour les apports anterieurs a 2026). Le benefice du taux reduit est perdu pour cette distribution. Le delai se calcule en exercices comptables, pas en annees calendrier.",
      },
    ],
    ctaText: "Vos dividendes pourraient etre taxes a 18 % au lieu de 30 %",
    ctaDescription: "En 30 minutes, nous verifions si votre societe remplit les conditions VVPRbis et quel est le calendrier optimal.",
    ctaLink: BOOKING_URL,
    ctaLabel: "Reserver un appel gratuit",
  },
  "reserve-liquidation-belgique": {
    conversionCta: {
      line: "Votre société a-t-elle intérêt à constituer une réserve de liquidation cette année ? Cela dépend de votre bénéfice et de votre horizon.",
      question: "Faut-il constituer une réserve de liquidation dans votre cas ?",
      answer: "La réponse dépend de votre bénéfice, de votre rémunération et de la date à laquelle vous voulez sortir les fonds. En 30 minutes, Mika fait le point avec vous.",
      secondary: { text: "Diagnostic gratuit", link: "/diagnostic/" },
    },
    heroCta: { text: "Faire le point sur ma situation", link: BOOKING_URL },
    inlineCta: {
      title: "Chaque société est différente",
      text: "Un échange de 30 minutes suffit pour savoir comment la réserve de liquidation s'applique à la vôtre.",
      label: "Réserver un appel",
    },
    showStickyCta: true,
    sections: [
      {
        paragraphs: [
          "La réserve de liquidation est un régime fiscal belge qui permet à une PME de distribuer ses bénéfices à un coût d'environ 19 %, contre 30 % pour un dividende classique. La société met en réserve tout ou partie de son bénéfice après ISOC, paie une cotisation distincte de 10 %, puis distribue après un délai de 3 ans avec un précompte mobilier réduit de 9,8 % (art. 184quater CIR 1992, modifié par la loi-programme du 30 mai 2026).",
          "Ce mécanisme s'adresse aux dirigeants de SRL, SC ou SA dont la société remplit les critères PME et qui peuvent attendre avant de distribuer. Il se combine souvent avec le [VVPRbis](/blog/fiscalite-belgique/vvprbis-belgique/) pour [optimiser la sortie de bénéfices](/services/fiscalite/) sur plusieurs exercices.",
        ],
        relatedLinks: [
          { text: "VVPRbis : dividendes à taux réduit pour les PME", link: "/blog/fiscalite-belgique/vvprbis-belgique/" },
          { text: "Requalification du loyer : comment l'éviter", link: "/blog/fiscalite-belgique/requalification-loyer-remuneration/" },
          { text: "Nos services fiscalité", link: "/services/fiscalite/" },
        ],
      },
      {
        heading: "Comment ça marche, étape par étape",
        paragraphs: [
          "Étape 1 : l'assemblée générale affecte tout ou partie du bénéfice comptable après ISOC à un compte de passif distinct intitulé « réserve de liquidation ». La société paie une cotisation distincte de 10 % sur le montant réservé (art. 219quater CIR 1992). Cette cotisation n'est pas déductible à l'ISOC.",
          "Étape 2 : un relevé 275A est annexé à la déclaration fiscale de l'exercice de constitution. La réserve reste bloquée sur son compte séparé. Les réserves les plus anciennes sont réputées distribuées en premier (règle FIFO).",
          "Étape 3 : après le délai de 3 ans, la société distribue la réserve. Le précompte mobilier retenu est de 9,8 %. En cas de liquidation de la société, le précompte tombe à 0 %. Une distribution avant le délai entraîne un précompte de 30 %, et l'avantage fiscal disparaît.",
        ],
      },
      {
        heading: "Exemple chiffré : 50 000 € de bénéfice net",
        paragraphs: [
          "Votre SRL dégage un bénéfice net de 50 000 € après ISOC.",
        ],
        table: {
          headers: ["", "Réserve de liquidation", "Dividende classique"],
          rows: [
            ["Cotisation distincte (10 %)", "5 000 €", "0 €"],
            ["PM retenu à la distribution", "9,8 % = 4 900 €", "30 % = 15 000 €"],
            ["Vous recevez", "45 100 €", "35 000 €"],
            ["Coût fiscal total", "9 900 €", "15 000 €"],
          ],
        },
      },
      {
        paragraphs: [
          "En choisissant la réserve de liquidation, vous recevez 10 100 € de plus qu'avec un dividende classique. Le coût fiscal total (cotisation + précompte) est de 9 900 €, contre 15 000 €. La contrepartie : un délai d'attente de 3 ans et 5 000 € de cotisation payée par la société.",
        ],
      },
      {
        heading: "Dividende ordinaire, VVPRbis ou réserve de liquidation ?",
        paragraphs: [
          "Trois régimes coexistent pour sortir des bénéfices de votre société. Le tableau ci-dessous les compare sur les critères essentiels.",
        ],
        table: {
          headers: ["Critère", "Dividende ordinaire", "VVPRbis", "Réserve de liquidation"],
          rows: [
            ["Précompte mobilier", "30 %", "18 %", "9,8 % (+ cotisation 10 %)"],
            ["Charge totale nette", "30 %", "18 %", "~19 %"],
            ["Délai", "Aucun", "3e exercice après l'apport", "3 ans après constitution"],
            ["Condition PME", "Non", "Non", "Oui (art. 1:24 CSA)"],
            ["Condition sur les actions", "Non", "Actions nouvelles requises", "Non"],
          ],
        },
      },
      {
        paragraphs: [
          "Le [VVPRbis](/blog/fiscalite-belgique/vvprbis-belgique/) permet une distribution plus rapide, sans cotisation préalable, mais exige des actions nouvelles émises dans certaines conditions. La réserve de liquidation est accessible à toute PME, sans condition sur le capital, mais demande patience et rigueur comptable. Les deux mécanismes ne s'excluent pas : beaucoup de PME les combinent.",
          "Avant de comparer ces deux mécanismes, retrouvez leurs conditions dans [le guide complet du VVPRbis en 2026](/blog/fiscalite-belgique/vvprbis-guide-complet-2026/).",
        ],
      },
      {
        heading: "Ce qui change en 2026",
        paragraphs: [
          "Deux lois successives ont modifié le régime en moins de douze mois. Les deux sont publiées au Moniteur belge et en vigueur.",
        ],
        list: [
          "Loi du 18 juillet 2025 (MB 29/07/2025) : le délai d'attente passe de 5 à 3 ans. Le précompte mobilier pour les nouvelles réserves est fixé à 6,5 % après 3 ans.",
          "Loi-programme du 30 mai 2026 (MB 01/06/2026) : le précompte passe de 6,5 % à 9,8 % pour les réserves constituées à partir d'exercices clôturés au 31 décembre 2025 ou après. Ce taux s'applique aux distributions depuis le 11 juin 2026. Une clause anti-abus est entrée en vigueur le 1er juillet 2026.",
        ],
      },
      {
        paragraphs: [
          "Les réserves constituées avant le 31 décembre 2025 conservent le choix entre deux options : 5 % de précompte après 5 ans (régime d'origine) ou 6,5 % de précompte après 3 ans (option introduite par la loi de juillet 2025). Toute modification de date de clôture d'exercice postérieure au 24 novembre 2025 est ignorée pour la détermination du régime applicable.",
          "Au 9 novembre 2026, aucune nouvelle modification du régime n'est officiellement annoncée.",
        ],
      },
      {
        heading: "Les 4 erreurs les plus fréquentes",
        paragraphs: [
          "Quatre points de vigilance lors de la constitution ou de la distribution d'une réserve de liquidation.",
        ],
        list: [
          "Distribuer avant le délai de 3 ans. Le précompte mobilier passe à 30 %. L'économie fiscale disparaît, et la cotisation de 10 % déjà payée n'est pas remboursée.",
          "Oublier le relevé 275A. Sans ce formulaire annexé à la déclaration ISOC de l'exercice de constitution, l'administration peut contester le régime préférentiel.",
          "Ne pas vérifier le statut PME au moment de la distribution. Les critères de l'art. 1:24 CSA doivent être remplis à la date de distribution, pas uniquement à la date de constitution de la réserve.",
          "Confondre réserve de liquidation et réserve légale. La réserve de liquidation est un compte de passif distinct. Elle ne remplace pas l'obligation de constituer une réserve légale (5 % du bénéfice net annuel jusqu'à 10 % du capital).",
        ],
      },
      {
        heading: "Quand la réserve de liquidation n'est pas la bonne solution",
        paragraphs: [
          "La réserve de liquidation est un outil puissant d'[optimisation fiscale](/services/fiscalite/), mais pas universel.",
        ],
        list: [
          "Besoin immédiat de liquidités : si vous devez sortir l'argent maintenant, le VVPRbis (18 % de PM) reste plus rapide.",
          "Grande entreprise : seules les petites sociétés au sens de l'art. 1:24 CSA y ont accès.",
          "Bénéfices irréguliers : la réserve se constitue exercice par exercice, sur le bénéfice de l'année. Pas de bénéfice, pas de réserve.",
          "Liquidation imminente : si vous prévoyez de fermer la société dans les 3 ans, la distribution en liquidation est exonérée de précompte. La réserve n'apporte alors aucun avantage supplémentaire.",
        ],
      },
      {
        paragraphs: [
          "Votre situation est unique. Pour savoir quel mécanisme convient le mieux à votre SRL, un premier échange avec un expert-comptable permet d'y voir clair.",
        ],
        relatedLinks: [
          { text: "Notre accompagnement en optimisation fiscale", link: "/services/fiscalite/" },
          { text: "À lire aussi : bien gérer votre ISOC", link: "/blog/fiscalite-belgique/declaration-isoc-belgique/" },
          { text: "Diagnostic financier gratuit", link: "/diagnostic/" },
        ],
      },
    ],
    faq: [
      {
        question: "C'est quoi la réserve de liquidation pour une PME belge ?",
        answer: "La réserve de liquidation permet à une PME belge de mettre en réserve ses bénéfices après ISOC, moyennant une cotisation de 10 %, pour les distribuer plus tard avec un précompte mobilier réduit de 9,8 % (après 3 ans) au lieu de 30 %. C'est un outil de planification fiscale à moyen terme pour les dirigeants qui n'ont pas besoin de distribuer immédiatement.",
      },
      {
        question: "Réserve de liquidation ou VVPRbis : lequel choisir ?",
        answer: "Les deux mécanismes sont complémentaires. Le VVPRbis convient aux sociétés qui distribuent régulièrement et disposent d'actions éligibles. La réserve de liquidation convient aux sociétés qui veulent capitaliser et distribuer plus tard. La charge totale est comparable (environ 19 % pour la réserve, 18 % pour le VVPRbis), mais les conditions et les délais diffèrent. Beaucoup de PME combinent les deux.",
      },
      {
        question: "Que se passe-t-il si je distribue la réserve avant 3 ans ?",
        answer: "Le précompte mobilier passe à 30 %, comme pour un dividende classique. La cotisation distincte de 10 % déjà payée n'est pas remboursée. Le coût total dépasse alors celui d'un simple dividende ordinaire.",
      },
      {
        question: "Ma société est-elle éligible à la reserve de liquidation ?",
        answer: "La réserve de liquidation est réservée aux petites sociétés au sens de l'art. 1:24 du Code des sociétés et des associations (CSA). Votre société ne doit pas dépasser plus d'un des trois seuils suivants : 50 travailleurs en moyenne annuelle, 11 250 000 € de chiffre d'affaires annuel HTVA, 6 000 000 € de total du bilan (seuils relevés par la directive européenne 2023/2775). Ce statut doit être vérifié à la date de distribution, pas uniquement à la constitution.",
      },
      {
        question: "La réserve de liquidation existe-t-elle encore après la réforme 2026 ?",
        answer: "Oui. Le mécanisme a été modifié, pas supprimé. Depuis la loi-programme du 30 mai 2026, le précompte mobilier après le délai de 3 ans est passé de 6,5 % à 9,8 %. La cotisation distincte de 10 % reste inchangée. Le coût total est plus élevé qu'avant (environ 19 % au lieu de 14 %), mais reste nettement inférieur aux 30 % d'un dividende classique.",
      },
    ],
    ctaText: "Votre réserve de liquidation est-elle bien utilisée ?",
    ctaDescription: "En 30 minutes, Mika fait le point avec vous sur ce que votre société peut distribuer, et quand.",
    ctaLink: BOOKING_URL,
    ctaLabel: "Réserver un appel",
  },
  "remuneration-dirigeant-belgique": {
    conversionCta: {
      line: "Salaire, dividendes ou les deux : la bonne combinaison dépend de vos chiffres.",
      question: "Vous rémunérez-vous de la façon la plus efficace ?",
      answer: "Le bon équilibre entre salaire et dividendes dépend de votre bénéfice, de vos cotisations et de votre pension. Il se calcule, il ne se devine pas.",
      secondary: { text: "Diagnostic gratuit", link: "/diagnostic/" },
    },
    sections: [
      {
        paragraphs: [
          "Salaire, dividendes, avantages en nature — la rémunération d'un dirigeant de société belge est un arbitrage fiscal et social complexe, au cœur de toute [optimisation fiscale](/services/fiscalite/) réussie. Voici les clés pour comprendre et optimiser.",
        ],
      },
      {
        heading: "Les trois modes de rémunération d'un dirigeant belge",
        paragraphs: [
          "Le salaire — Soumis à l'IPP (jusqu'à 50 %) et aux cotisations sociales. Déductible comme charge pour la société. Ouvre des droits sociaux (maladie, pension). C'est la base obligatoire de toute rémunération de dirigeant.",
          "Les dividendes — Soumis au précompte mobilier (30 % standard ; 18 % avec le VVPRbis depuis la réforme 2026, un taux transitoire de 20 % subsistant pour certains apports antérieurs à 2026). Distribués sur bénéfice après ISOC. Pas de cotisations sociales. Intéressant au-delà du salaire minimum obligatoire.",
          "Pour vérifier les conditions applicables à vos dividendes, consultez [le guide complet du VVPRbis en 2026](/blog/fiscalite-belgique/vvprbis-guide-complet-2026/).",
          "Les avantages en nature — Voiture de société, GSM, ordinateur — soumis à l'IPP sur la valeur ATN forfaitaire. Souvent plus avantageux que l'équivalent en salaire net.",
        ],
      },
      {
        heading: "La question centrale : quel est le bon équilibre ?",
        paragraphs: [
          "La loi belge impose une rémunération minimale au dirigeant pour que la société bénéficie du taux réduit ISOC PME (20 % sur la première tranche de 100 000 € de bénéfice, au lieu de 25 %). Une réforme adoptée par la Chambre le 9 juillet 2026 prévoit de relever ce minimum de 45 000 € à 50 000 € bruts par an à partir de l'exercice d'imposition 2027 (revenus 2026 ; exercices comptables clôturés au 31 décembre 2026 ou après) — son entrée en vigueur définitive sera confirmée à la publication au Moniteur belge —, ou une rémunération au moins égale au bénéfice imposable lorsque celui-ci est inférieur. Nouveauté importante : les avantages de toute nature (voiture, logement…) ne pourront plus représenter plus de 20 % de la rémunération brute annuelle ; le solde doit être une rémunération effective. Au-delà de ce minimum, l'arbitrage salaire/dividendes dépend de votre situation patrimoniale, de vos besoins de liquidités et de vos objectifs à long terme.",
        ],
        relatedLinks: [
          { text: "Notre accompagnement en optimisation fiscale", link: "/services/fiscalite/" },
          { text: "À lire aussi : bien gérer votre ISOC", link: "/blog/fiscalite-belgique/declaration-isoc-belgique/" },
          { text: "Diagnostic financier gratuit", link: "/diagnostic/" },
        ],
      },
    ],
    faq: [
      {
        question: "Est-il mieux de se payer en salaire ou en dividendes en Belgique ?",
        answer: "Il n'existe pas de réponse universelle. Un salaire crée des droits sociaux et est déductible pour la société. Les dividendes évitent les cotisations sociales mais sont distribués sur bénéfice après ISOC. L'optimum dépend de votre taux marginal IPP, de vos besoins sociaux, et des mécanismes disponibles (VVPRbis, réserve de liquidation). Une analyse personnalisée est indispensable.",
      },
    ],
    ctaText: "Envie d'optimiser votre rémunération ?",
    ctaDescription: "Nous simulons la combinaison optimale pour votre situation.",
    ctaLink: "/services/fiscalite/",
    ctaLabel: "Découvrir notre service fiscalité",
  },
  "voiture-societe-belgique": {
    sections: [
      {
        paragraphs: [
          "La voiture de société reste l'un des avantages les plus utilisés par les dirigeants belges — mais aussi l'un des plus complexes en matière d'[optimisation fiscale](/services/fiscalite/). Voici ce que vous devez savoir en 2026.",
        ],
      },
      {
        heading: "Les 4 composantes fiscales d'une voiture de société",
        paragraphs: [
          "L'ATN (Avantage de Toute Nature) — Calculé sur la valeur catalogue × 6/7 × pourcentage CO2 × coefficient d'âge (le pourcentage CO2 est compris entre 4 % minimum et 18 % maximum ; émissions de référence pour les revenus 2026 : 70 g/km essence/LPG/gaz naturel, 58 g/km diesel). Soumis à l'IPP du dirigeant comme revenu professionnel.",
          "La déductibilité des frais — Dépend de la date d'acquisition et de la motorisation. Pour les véhicules thermiques acquis à partir du 1er janvier 2026, la déductibilité est nulle (0 %) ; pour ceux acquis entre le 1er juillet 2023 et fin 2025, elle décroît (50 % pour les revenus 2026, 25 % en 2027, 0 % en 2028).",
          "La cotisation de solidarité CO2 — Charge pour la société, dépend des émissions du véhicule.",
          "La TVA récupérable — Limitée à 50 % maximum pour les véhicules mixtes usage professionnel / privé.",
        ],
      },
      {
        heading: "Voiture électrique — l'avantage fiscal en 2026",
        paragraphs: [
          "Les véhicules électriques bénéficient d'un ATN réduit : le pourcentage CO2 est ramené à son minimum légal de 4 % (une voiture zéro émission n'annule pas le calcul — elle bénéficie du plancher de 4 %), d'une déductibilité des frais favorable, et d'une cotisation de solidarité CO2 minimale. Dans le cadre de la réforme fiscale belge en cours, les avantages des véhicules électriques sont progressivement renforcés — à vérifier selon la date d'acquisition.",
        ],
        relatedLinks: [
          { text: "Notre accompagnement en optimisation fiscale", link: "/services/fiscalite/" },
          { text: "À lire aussi : bien gérer votre ISOC", link: "/blog/fiscalite-belgique/declaration-isoc-belgique/" },
          { text: "Diagnostic financier gratuit", link: "/diagnostic/" },
        ],
      },
    ],
    faq: [
      {
        question: "Comment est calculé l'ATN d'une voiture de société en Belgique ?",
        answer: "L'ATN est calculé selon la formule : valeur catalogue (TVA comprise, options incluses) × 6/7 × pourcentage CO2 (min 4 %, max 18 %). Le résultat est l'avantage imposable annuel à l'IPP. Des coefficients correcteurs s'appliquent selon l'âge du véhicule. Le calcul est complexe — MFinances l'effectue pour chaque véhicule lors de l'optimisation de la rémunération.",
      },
    ],
    ctaText: "Besoin d'un calcul précis ?",
    ctaDescription: "Nous simulons l'impact fiscal de votre véhicule de société.",
    ctaLink: "/services/fiscalite/",
    ctaLabel: "Découvrir notre service fiscalité",
  },
  "declaration-isoc-belgique": {
    conversionCta: {
      line: "Votre déclaration est-elle prête, ou faut-il encore demander un délai ?",
      question: "Votre déclaration ISOC est-elle sous contrôle ?",
      answer: "Délais, annexes, erreurs qui déclenchent un contrôle : un expert-comptable ITAA vérifie votre situation avant le dépôt.",
      secondary: { text: "Diagnostic gratuit", link: "/diagnostic/" },
    },
    sections: [
      {
        paragraphs: [
          "La déclaration ISOC est un exercice annuel incontournable pour toute société belge, et un moment clé de votre [optimisation fiscale](/services/fiscalite/). Bien préparée, elle est une formalité. Mal anticipée, elle peut coûter cher.",
        ],
      },
      {
        heading: "Les délais et échéances ISOC",
        paragraphs: ["Voici les échéances clés à respecter :"],
        list: [
          "Clôture d'exercice : date variable selon vos statuts (souvent 31/12 ou 30/06)",
          "Dépôt des comptes annuels à la BNB : dans les 7 mois suivant la clôture",
          "Dépôt de la déclaration ISOC : dans les 7 mois suivant la clôture (délai standard)",
          "Paiement des acomptes : 4 acomptes trimestriels recommandés pour éviter la majoration",
        ],
      },
      {
        heading: "Les acomptes d'impôt — pourquoi ils sont indispensables",
        paragraphs: [
          "Sans acomptes, votre société est soumise à une majoration d'impôt de 6,75 % (taux applicable aux sociétés pour les revenus 2026 — exercice d'imposition 2027 ; le taux applicable aux personnes physiques est de 4,50 %). Pour une ISOC de 20 000 €, c'est 1 350 € de majoration évitable. Les acomptes sont versés les 10 avril, 10 juillet, 12 octobre et 21 décembre 2026 (pour les revenus 2026).",
        ],
      },
      {
        heading: "ISOC taux normal vs taux réduit PME",
        paragraphs: [
          "Le taux ISOC normal est de 25 %. Les PME bénéficient d'un taux réduit de 20 % sur la première tranche de 100 000 € de bénéfice imposable — sous conditions (notamment : rémunération du dirigeant d'au moins 50 000 € bruts à partir de l'exercice d'imposition 2027 — revenus 2026, selon la réforme votée en juillet 2026 et sous réserve de sa publication — les avantages de toute nature ne pouvant excéder 20 % de cette rémunération — ou au moins égale au bénéfice imposable).",
        ],
        relatedLinks: [
          { text: "Notre accompagnement en optimisation fiscale", link: "/services/fiscalite/" },
          { text: "À lire aussi : le régime VVPRbis", link: "/blog/fiscalite-belgique/vvprbis-belgique/" },
          { text: "Diagnostic financier gratuit", link: "/diagnostic/" },
        ],
      },
    ],
    faq: [
      {
        question: "Quel est le taux de l'impôt des sociétés en Belgique ?",
        answer: "Le taux ISOC standard est de 25 % en Belgique. Les PME bénéficient d'un taux réduit de 20 % sur la première tranche de 100 000 € de bénéfice imposable, sous conditions notamment relatives au salaire minimum du dirigeant.",
      },
    ],
    ctaText: "Besoin de préparer votre déclaration ISOC ?",
    ctaDescription: "Nous prenons en charge votre déclaration et optimisons votre charge fiscale.",
    ctaLink: "/services/fiscalite/",
    ctaLabel: "Découvrir notre service fiscalité",
  },
  "srl-vs-independant-belgique": {
    sections: [
      {
        paragraphs: [
          "SRL ou indépendant en personne physique ? C'est la première question que se pose tout entrepreneur belge au moment de la [création d'entreprise](/services/creation-entreprise/) — et la réponse a des conséquences fiscales et juridiques pendant des années. Une fois le statut choisi, suivez les [étapes de création d’une SRL en Belgique en 2026](/blog/creation-societe/creer-srl-belgique-2026/).",
        ],
      },
      {
        heading: "Comparatif détaillé",
        paragraphs: [],
        table: {
          headers: ["", "Indépendant PP", "SRL"],
          rows: [
            ["Responsabilité", "Illimitée sur patrimoine personnel", "Limitée au capital apporté"],
            ["Fiscalité bénéfices", "IPP — jusqu'à 50 %", "ISOC — 20 ou 25 %"],
            ["Cotisations sociales", "Sur revenus nets", "Sur salaire dirigeant"],
            ["Frais de création", "Quasi nuls", "1 500 à 3 000 €"],
            ["Comptabilité", "Simplifiée possible", "En partie double obligatoire"],
            ["Crédibilité bancaire", "Limitée", "Meilleure"],
          ],
        },
      },
      {
        heading: "À quel niveau de revenus la SRL devient avantageuse ?",
        paragraphs: [
          "En règle générale, la SRL devient fiscalement avantageuse lorsque le bénéfice net dépasse 40 000 à 60 000 € par an — seuil variable selon la situation personnelle, les charges de famille et les objectifs patrimoniaux. En dessous, les frais de structure peuvent dépasser les économies fiscales. Si vous restez en personne physique, un [comptable pour indépendant](/qui-nous-accompagnons/independants-et-startups/) vous aide à poser les bonnes bases dès le départ. " + LEGAL_FIGURE_NOTE,
        ],
        relatedLinks: [
          { text: "Notre accompagnement en optimisation fiscale", link: "/services/fiscalite/" },
          { text: "À lire aussi : bien gérer votre ISOC", link: "/blog/fiscalite-belgique/declaration-isoc-belgique/" },
          { text: "Diagnostic financier gratuit", link: "/diagnostic/" },
        ],
      },
    ],
    faq: [
      {
        question: "Vaut-il mieux être indépendant ou créer une société en Belgique ?",
        answer: "Cela dépend de votre niveau de revenus, de votre tolérance au risque personnel et de vos objectifs patrimoniaux. L'indépendant en personne physique est plus simple et moins coûteux à gérer. La SRL offre une protection du patrimoine personnel et devient fiscalement avantageuse à partir d'un certain niveau de bénéfices. Une analyse personnalisée est indispensable avant de décider.",
      },
    ],
    ctaText: "Besoin d'un avis personnalisé ?",
    ctaDescription: "Nous analysons votre situation pour déterminer la structure optimale.",
    ctaLink: "/services/creation-entreprise/",
    ctaLabel: "Découvrir notre service création d'entreprise",
  },
  "creer-srl-belgique-2026": {
    "hideGeoFaqs": true,
    "singleToc": true,
    "sections": [
      {
        "heading": "Avant le notaire : valider le projet et les moyens de départ",
        "paragraphs": [
          "Créer une SRL en Belgique en 2026 demande plus qu'un numéro d'entreprise. Il faut vérifier la viabilité économique du projet, choisir les associés et organiser les obligations qui suivent la constitution. Ce guide suit l'ordre pratique du dossier : financement, acte, inscriptions puis préparation de l'exploitation. Il ne promet pas un délai identique pour tous. La disponibilité du notaire, le traitement bancaire, la nature des apports et les autorisations propres au secteur peuvent modifier le calendrier. Les exemples budgétaires sont pédagogiques et ne remplacent pas des devis.",
          "La SRL n'a pas de capital minimum légal, mais les fondateurs doivent prévoir des capitaux propres de départ suffisants pour l'activité envisagée. « Sans capital minimum » ne signifie donc pas « sans financement ». Un indépendant qui passe en société doit aussi vérifier quels contrats, actifs et engagements seront transférés. Un projet comportant des stocks ou des paiements clients différés consomme davantage de liquidités qu'une activité payée à la commande. Le [choix entre SRL et activité en personne physique](/blog/creation-societe/srl-vs-independant-belgique/) doit précéder les formalités, pas être décidé uniquement sur une simulation d'impôt.",
          "Le plan financier est remis au notaire avant la constitution et porte sur les deux premiers exercices. Il décrit notamment l'activité, les sources de financement, les bilans et comptes de résultats projetés ainsi que les hypothèses retenues. En cas de faillite dans les trois ans, la responsabilité des fondateurs peut être engagée si les moyens initiaux étaient manifestement insuffisants pour l'exercice normal de l'activité pendant au moins deux ans. Ce n'est pas une responsabilité automatique pour toute faillite. Le [guide notarial de la SRL](https://www.notaire.be/entreprendre/les-differentes-formes-juridiques-de-societe/la-srl-societe-responsabilite-limitee) explique cette distinction."
        ]
      },
      {
        "heading": "Construire un plan financier qui résiste aux hypothèses",
        "paragraphs": [
          "Le premier travail consiste à documenter le chiffre d'affaires : nombre de clients, prix hors TVA, fréquence des ventes et capacité de production. Une prévision de 120 000 € annuels doit pouvoir être traduite en commandes ou en journées facturables. Il faut ensuite distinguer dépenses variables, charges fixes, investissements et rémunération. Le [plan financier obligatoire en Belgique](/blog/creation-societe/plan-financier-obligatoire-belgique/) sert à justifier ces moyens, et non à produire une courbe optimiste destinée uniquement au rendez-vous chez le notaire.",
          "Exemple fictif d'une SRL de conseil à Namur : frais de lancement et équipement estimés à 6 000 €, dépenses mensuelles de 5 000 € et premières recettes seulement après deux mois. Une enveloppe initiale de 10 000 € serait déjà consommée avant ces premières recettes, sans compter les 6 000 € de départ. Dans ce scénario volontairement simplifié, 16 000 € couvrent uniquement lancement et deux mois d'exploitation. Une marge de sécurité et les échéances fiscales doivent encore être examinées. Ce montant n'est pas une exigence légale ni une recommandation applicable à toutes les SRL.",
          "Un scénario prudent teste les ventes plus lentes et les règlements tardifs. Si les premières recettes sont décalées d'un mois, les mêmes hypothèses ajoutent 5 000 € de besoin de financement. Une réduction de dépenses peut compenser une partie du décalage, mais il faut identifier laquelle et quand elle devient possible. Les apports des associés, un crédit et un compte courant n'ont pas les mêmes conditions ni les mêmes conséquences. Notre [accompagnement à la création d'entreprise](/services/creation-entreprise/) permet d'articuler ces choix avec le fonctionnement futur de la société."
        ]
      },
      {
        "heading": "Constituer la société et organiser les inscriptions",
        "paragraphs": [
          "La SRL est constituée par acte authentique. Le notaire prépare les statuts, vérifie les informations du dossier et organise les démarches liées à l'acte et à sa publication. Les statuts définissent notamment gouvernance, droits des associés et règles de cession. Avant la signature, clarifiez ce qui se passe en cas de désaccord, de départ d'un associé ou de besoin d'apport supplémentaire. Pour un apport en numéraire, organisez avec la banque et le notaire le compte et l'attestation nécessaires. Les apports en nature nécessitent des vérifications particulières.",
          "La Banque-Carrefour des Entreprises identifie ensuite la société et ses activités. Il faut distinguer l'inscription de la personne morale et l'enregistrement des activités ou unités d'établissement par le guichet compétent. Ne demandez pas un second numéro parce que plusieurs interlocuteurs interviennent. Le numéro d'entreprise devient aussi le numéro de TVA lorsqu'il est activé comme tel. Les [étapes officielles de création d'entreprise du SPF Économie](https://economie.fgov.be/fr/themes/entreprises/creer-une-entreprise) permettent de vérifier les formalités correspondant à la forme juridique et au secteur choisi.",
          "Le régime TVA doit être examiné avant la première facturation. Selon l'activité, l'entreprise peut relever du régime normal, d'une exemption ou d'un régime particulier. Le régime de franchise des petites entreprises repose, sous ses conditions et exclusions, sur un seuil annuel de 25 000 € hors TVA ; ce n'est pas une dispense générale de toutes les obligations. Le [SPF Finances détaille le régime de franchise](https://finances.belgium.be/fr/entreprises/tva/assujettissement-tva/regime-franchise-taxe). Il faut également examiner l'affiliation sociale du dirigeant indépendant et les obligations de la société avec la caisse d'assurances sociales. " + LEGAL_FIGURE_NOTE
        ]
      },
      {
        "heading": "Prévoir le budget et les obligations de 2026",
        "paragraphs": [
          "Le budget de création distingue frais définitivement consommés et argent restant dans la société. Les honoraires du notaire, la publication, les prestations du guichet, le conseil et certains frais bancaires doivent être chiffrés par devis actualisés. Les moyens de départ servent, eux, à financer l'exploitation. Pour comparer deux budgets, vérifiez que les mêmes postes sont inclus et que les montants sont exprimés avec ou sans TVA. La [décomposition des frais de création d'une société](/blog/creation-societe/cout-creation-societe-belgique/) aide à poser ces questions ; ses estimations doivent être confirmées par les prestataires.",
          "Depuis le 1er janvier 2026, la facturation électronique structurée est obligatoire pour les opérations entrant dans le champ belge B2B entre entreprises assujetties concernées, avec exceptions. Un simple PDF envoyé par e-mail n'est pas une facture structurée. Une jeune SRL doit vérifier dès le départ si elle est concernée, comment elle émet et reçoit ces factures et comment les pièces rejoignent la comptabilité. Le [portail officiel de la facturation électronique](https://efacture.belgium.be/fr) présente le champ d'application. Le choix du logiciel doit suivre les besoins et obligations, pas seulement la présentation des factures.",
          "Il faut aussi organiser le registre UBO lorsque la société y est soumise : identification des bénéficiaires effectifs, documents justificatifs, suivi des changements et confirmation annuelle. Le [SPF Finances explique les obligations UBO](https://finances.belgium.be/fr/E-services/ubo-register). Dès qu'une personne est engagée, des formalités d'employeur s'ajoutent ; elles ne sont pas couvertes par la seule constitution. Assurances, permis ou accès réglementés doivent être vérifiés selon l'activité. Cette liste de points à examiner ne signifie pas que chaque SRL est soumise à toutes les mêmes autorisations."
        ]
      },
      {
        "heading": "Préparer les trois premiers mois d'exploitation",
        "paragraphs": [
          "Avant la première vente, testez un cycle complet : devis, commande, facture, encaissement et classement de la pièce. Définissez qui suit les retards de paiement et comment les dépenses privées sont séparées des dépenses de société. Programmez un premier examen de la situation après un mois réel d'activité, puis comparez les résultats aux hypothèses du plan financier. Un écart commercial ne devient utile que s'il entraîne une décision : ajustement de prix, réduction d'une dépense, nouvelle date d'investissement ou financement complémentaire documenté.",
          "La dernière vérification porte sur les liquidités. Une entreprise peut avoir des contrats signés et manquer d'argent avant leur règlement. Construisez donc une [prévision des encaissements et décaissements](/blog/tresorerie/anticiper-flux-tresorerie/) avec les échéances effectives, y compris celles de TVA lorsque vous y êtes soumis. Le dossier de constitution est une étape ; le pilotage après démarrage lui donne sa valeur. Conservez les hypothèses initiales afin de comprendre les écarts plutôt que de remplacer silencieusement le budget dès que la réalité devient différente."
        ]
      }
    ],
    "ctaText": "Faites le point sur votre situation",
    "ctaDescription": "Un premier échange pour identifier vos priorités financières.",
    "ctaLink": "/contact/#form",
    "ctaLabel": "Parler à un expert"
  },
  "cout-creation-societe-belgique": {
    sections: [
      {
        paragraphs: [
          "Combien coûte réellement la [création d'une société](/services/creation-entreprise/) en Belgique ? Voici tous les frais, poste par poste, sans surprise.",
        ],
      },
      {
        heading: "Tableau récapitulatif des coûts",
        paragraphs: [],
        table: {
          headers: ["Poste de coût", "Montant estimé"],
          rows: [
            ["Honoraires notaire (acte constitutif)", "1 000 à 1 500 €"],
            ["Publication au Moniteur belge", "200 à 350 €"],
            ["Inscription à la BCE", "environ 90 €"],
            ["Ouverture compte bancaire professionnel", "0 à 150 € selon banque"],
            ["Honoraires MFinances (plan financier + conseil + mise en place Odoo)", "800 € HTVA"],
            ["Capital de départ SRL", "Aucun capital minimum légal (CSA) — moyens de départ suffisants selon le plan financier"],
            ["TOTAL frais de création (hors capital)", "2 000 à 3 000 € environ"],
          ],
        },
      },
      {
        heading: "Les frais récurrents après création",
        paragraphs: [
          "Comptabilité (forfait MFinances à partir de 275 € HTVA/mois), cotisations sociales dirigeant (environ 700 à 900 €/trimestre en début d'activité), assurance responsabilité professionnelle selon secteur.",
        ],
        relatedLinks: [
          { text: "Notre accompagnement à la création d'entreprise", link: "/services/creation-entreprise/" },
          { text: "À lire aussi : créer sa SRL en 2026", link: "/blog/creation-societe/creer-srl-belgique-2026/" },
          { text: "Diagnostic financier gratuit", link: "/diagnostic/" },
        ],
      },
    ],
    ctaText: "Prêt à vous lancer ?",
    ctaDescription: "Nous vous accompagnons de A à Z dans la création de votre société.",
    ctaLink: "/services/creation-entreprise/",
    ctaLabel: "Découvrir notre service création d'entreprise",
  },
  "plan-financier-obligatoire-belgique": {
    sections: [
      {
        heading: "Pourquoi le plan financier est obligatoire — le cadre légal",
        paragraphs: [
          "Depuis la réforme du Code des sociétés et des associations (CSA) en 2019, le [plan financier](/services/creation-entreprise/) est obligatoire pour la constitution d'une SRL ou d'une SA. Il est remis au notaire lors de la constitution et conservé pendant 3 ans après la date de constitution.",
        ],
      },
      {
        heading: "La responsabilité du fondateur",
        paragraphs: [
          "Si la société est déclarée en faillite dans les 3 ans suivant la constitution, et si le tribunal estime que les capitaux propres de départ étaient manifestement insuffisants au regard du plan financier, les fondateurs peuvent être tenus personnellement responsables des dettes. C'est la principale raison pour laquelle un plan financier solide et réaliste est indispensable.",
        ],
      },
      {
        heading: "Ce que le plan financier doit contenir",
        paragraphs: ["Le plan financier doit inclure les éléments suivants :"],
        relatedLinks: [
          { text: "Notre accompagnement à la création d'entreprise", link: "/services/creation-entreprise/" },
          { text: "À lire aussi : créer sa SRL en 2026", link: "/blog/creation-societe/creer-srl-belgique-2026/" },
          { text: "Diagnostic financier gratuit", link: "/diagnostic/" },
        ],
        list: [
          "Description de l'activité projetée",
          "Présentation de l'actionnariat et du capital",
          "Compte de résultats prévisionnel sur 2 ans minimum",
          "Bilan prévisionnel sur 2 ans minimum",
          "Plan de trésorerie sur 2 ans",
          "Description des hypothèses et des sources de financement",
        ],
      },
    ],
    faq: [
      {
        question: "Le plan financier est-il obligatoire pour créer une société en Belgique ?",
        answer: "Oui — depuis la réforme CSA de 2019, le plan financier est obligatoire pour la constitution d'une SRL ou SA en Belgique. Il doit être remis au notaire et démontre la viabilité financière de la société sur 2 ans minimum. Un plan financier insuffisant peut engager la responsabilité personnelle des fondateurs en cas de faillite dans les 3 ans.",
      },
    ],
    ctaText: "Besoin d'un plan financier solide ?",
    ctaDescription: "Nous construisons votre plan financier conforme aux exigences légales.",
    ctaLink: "/services/creation-entreprise/",
    ctaLabel: "Découvrir notre service création d'entreprise",
  },
  "erreurs-creation-societe-belgique": {
    sections: [
      {
        paragraphs: [
          "La [création d'une société](/services/creation-entreprise/) en Belgique n'est pas compliquée — mais les erreurs commises au départ peuvent coûter cher pendant des années. Voici les 5 plus fréquentes.",
        ],
      },
      {
        heading: "Erreur 1 — Choisir sa structure juridique sans analyse fiscale",
        paragraphs: [
          "Coût réel : des milliers d'euros de surcharge fiscale pendant plusieurs années, et une restructuration coûteuse quand l'erreur est réalisée. Un indépendant qui aurait dû créer une SRL dès le départ peut perdre 5 000 à 15 000 € d'avantage fiscal annuel.",
        ],
      },
      {
        heading: "Erreur 2 — Sous-estimer le capital de départ",
        paragraphs: [
          "Coût réel : difficultés de trésorerie dès le premier trimestre, crédibilité bancaire fragilisée, risque de responsabilité personnelle en cas de faillite. La SRL n'a plus de capital minimum légal depuis le CSA (2019) : ce sont des moyens de départ (patrimoine initial) suffisants au regard du plan financier qui comptent. Des moyens manifestement insuffisants fragilisent la trésorerie et peuvent engager la responsabilité des fondateurs — prévoyez un apport de départ réaliste selon l'activité.",
        ],
      },
      {
        heading: "Erreur 3 — Négliger le plan financier obligatoire",
        paragraphs: [
          "Coût réel : refus du notaire de constituer la société, ou pire : responsabilité personnelle engagée en cas de faillite dans les 3 ans si le plan est jugé insuffisant.",
        ],
      },
      {
        heading: "Erreur 4 — Mal configurer la TVA dès le départ",
        paragraphs: [
          "Coût réel : pénalités de retard, TVA non récupérable sur les premiers investissements, déclarations rectificatives coûteuses. Le régime TVA (normal, franchise, mixte) doit être choisi en connaissance de cause dès la création.",
        ],
      },
      {
        heading: "Erreur 5 — Ne pas anticiper sa rémunération de dirigeant",
        paragraphs: [
          "Coût réel : perte du taux réduit ISOC PME (20 % vs 25 %), cotisations sociales calculées sur une base incorrecte, surprises fiscales en fin d'année. Selon la réforme adoptée le 9 juillet 2026 (entrée en vigueur à confirmer à la publication au Moniteur belge), la rémunération minimale du dirigeant pour bénéficier du taux réduit ISOC serait portée à 50 000 € bruts à partir de l'exercice d'imposition 2027 (revenus 2026), les avantages de toute nature ne pouvant excéder 20 % de cette rémunération.",
        ],
        relatedLinks: [
          { text: "Notre accompagnement à la création d'entreprise", link: "/services/creation-entreprise/" },
          { text: "À lire aussi : créer sa SRL en 2026", link: "/blog/creation-societe/creer-srl-belgique-2026/" },
          { text: "Diagnostic financier gratuit", link: "/diagnostic/" },
        ],
      },
    ],
    ctaText: "Évitez les erreurs dès le départ",
    ctaDescription: "Nous vous accompagnons pour une création de société sans faux pas.",
    ctaLink: "/services/creation-entreprise/",
    ctaLabel: "Découvrir notre service création d'entreprise",
  },

  // ══════════════════════════════════════════════
  // ARTICLES FROIDS
  // ══════════════════════════════════════════════

  "pourquoi-pas-argent-sur-compte": {
    sections: [
      {
        heading: "Vous n'êtes pas seul",
        paragraphs: [
          "C'est l'une des questions les plus fréquentes que nous posent les dirigeants de TPE. Vous travaillez. Vous facturez. Vos clients payent. Et pourtant, en fin de mois — votre compte bancaire est dans le rouge ou dangereusement bas.",
          "La première chose à savoir : ce n'est pas un signe d'échec. C'est souvent un problème de timing et de structure — pas de rentabilité.",
        ],
      },
      {
        heading: "Les 5 vraies raisons",
        paragraphs: [],
      },
      {
        heading: "Raison 1 — Vos clients paient trop tard",
        paragraphs: [
          "Si vos clients paient à 60 ou 90 jours et que vos charges sont à payer ce mois-ci, votre argent existe — mais il n'est pas encore là. Vous avez des bénéfices sur le papier et un compte vide en pratique. C'est le décalage de trésorerie le plus courant.",
        ],
      },
      {
        heading: "Raison 2 — Vous ne provisionnez pas vos impôts et charges sociales",
        paragraphs: [
          "TVA, cotisations sociales, acomptes d'impôt — ces montants sont prévisibles mais arrivent en bloc. Si vous n'avez pas mis de côté chaque mois, leur arrivée vide votre compte d'un coup.",
        ],
      },
      {
        heading: "Raison 3 — Votre croissance consomme plus qu'elle ne rapporte (pour l'instant)",
        paragraphs: [
          "Recruter, investir, stocker — tout ça coûte de l'argent maintenant. Les recettes supplémentaires arrivent plus tard. Plus vous grandissez vite, plus ce décalage est important.",
        ],
      },
      {
        heading: "Raison 4 — Vous payez comptant ce qui devrait être financé",
        paragraphs: [
          "Un équipement à 20 000 € payé cash, c'est 20 000 € qui quittent votre compte en une fois. Financé sur 3 ans, c'est 550 €/mois. Votre trésorerie respire.",
        ],
      },
      {
        heading: "Raison 5 — Vous n'avez pas de visibilité sur ce qui arrive",
        paragraphs: [
          "Sans [prévisionnel de trésorerie](/services/tresorerie/), vous ne voyez pas venir les tensions. Vous les découvrez quand elles arrivent — et il est souvent trop tard pour agir autrement qu'en urgence.",
        ],
      },
      {
        heading: "Ce que vous pouvez faire cette semaine",
        paragraphs: [],
        list: [
          "Action 1 — Ouvrez un compte épargne dédié aux charges fiscales. Virez automatiquement 20-25% de votre CA chaque mois. Ne touchez pas à cet argent.",
          "Action 2 — Listez tous vos encaissements attendus ce mois et le suivant. Confrontez-les à vos dépenses prévues. Vision immédiate à 30-60 jours.",
          "Action 3 — Relancez vos factures impayées. Pour chaque facture en retard, envoyez un email de relance aujourd'hui.",
        ],
      },
      {
        heading: "Quand le problème est plus structurel",
        paragraphs: [
          "Si malgré ces actions votre trésorerie reste chroniquement tendue, le problème est probablement structurel. Même si vous débutez. Même si vous ne comprenez pas encore tous vos chiffres. Le diagnostic trésorerie gratuit prend 5 minutes et vous dit exactement où vous en êtes.",
        ],
        relatedLinks: [
          { text: "Notre accompagnement en trésorerie prévisionnelle", link: "/services/tresorerie/" },
          { text: "À lire aussi : anticiper vos flux de trésorerie", link: "/blog/tresorerie/anticiper-flux-tresorerie/" },
          { text: "Diagnostic financier gratuit", link: "/diagnostic/" },
        ],
      },
    ],
    faq: [
      {
        question: "Pourquoi mon compte bancaire est-il toujours vide même si j'ai des clients ?",
        answer: "La cause la plus fréquente est le décalage entre le moment où vous facturez et le moment où vous encaissez. Si vos clients paient à 60 jours et vos charges sont dues ce mois-ci, votre argent existe comptablement — mais il n'est pas encore sur votre compte. S'y ajoutent souvent des provisions fiscales insuffisantes et des investissements mal financés.",
      },
      {
        question: "Comment savoir si mon entreprise est vraiment rentable ?",
        answer: "La rentabilité se mesure sur le compte de résultats — revenus moins charges. La trésorerie se mesure sur vos relevés bancaires. Une entreprise peut être rentable et avoir une trésorerie tendue. Pour avoir une vision claire des deux, un tableau de bord financier simple suffit.",
      },
      {
        question: "Que faire quand on n'a plus d'argent sur son compte professionnel ?",
        answer: "En urgence : relancer les factures impayées, négocier un délai avec vos fournisseurs, contacter votre banque pour un crédit de trésorerie temporaire. À moyen terme : mettre en place un prévisionnel pour que ça ne se reproduise plus.",
      },
    ],
    ctaText: "Découvrir pourquoi je manque de cash",
    ctaDescription: "Le diagnostic trésorerie gratuit vous dit exactement où votre argent disparaît.",
    ctaLink: "/diagnostic/",
    ctaLabel: "Découvrir pourquoi mon compte est vide",
  },

  "argent-disparait-fin-mois": {
    sections: [
      {
        heading: "Le paradoxe que personne ne vous explique clairement",
        paragraphs: [
          "Votre comptable vous dit que vous êtes rentable. Votre banquier voit des bénéfices. Et vous, vous vérifiez votre compte bancaire avec appréhension à chaque fin de mois.",
          "Ce n'est pas une contradiction. C'est une mécanique financière que 60% des dirigeants de TPE ne comprennent pas — parce que personne ne la leur a jamais expliquée simplement.",
          "Le bénéfice est ce que vous avez gagné sur le papier. La trésorerie est l'argent disponible sur votre compte maintenant. Les deux ne sont jamais identiques. Et l'écart entre les deux peut vous coûter très cher.",
          "Pour identifier les causes de ce décalage dans votre activité, voyez [pourquoi il n'y a jamais d'argent sur le compte](/blog/tresorerie/pourquoi-pas-argent-sur-compte/).",
        ],
      },
      {
        heading: "Trois raisons concrètes pour lesquelles votre argent disparaît",
        paragraphs: [],
      },
      {
        heading: "1. Vos clients vous paient trop tard",
        paragraphs: [
          "Vous avez facturé 30 000 € ce mois-ci. Vos clients paient à 60 jours. Cet argent n'existera sur votre compte que dans 2 mois. D'ici là, vous payez vos salariés, votre loyer, vos fournisseurs. Résultat : bénéfice positif, compte négatif.",
        ],
      },
      {
        heading: "2. La TVA et les impôts ne sont pas votre argent",
        paragraphs: [
          "Sur chaque facture à 1 000 €, 174 € appartiennent à l'État (TVA à 21%). Si vous dépensez cet argent, vous devrez le rembourser. C'est l'une des erreurs les plus fréquentes — et les plus coûteuses.",
        ],
      },
      {
        heading: "3. Vous grandissez — et grandir coûte de l'argent avant d'en rapporter",
        paragraphs: [
          "Chaque recrutement, chaque investissement, chaque nouveau stock — tout ça sort de votre compte maintenant. Les recettes supplémentaires arrivent dans 3, 6, 12 mois. C'est le piège de la croissance rapide.",
        ],
      },
      {
        heading: "Ce que vous pouvez faire cette semaine — 3 actions",
        paragraphs: [],
        relatedLinks: [
          { text: "Notre accompagnement en trésorerie prévisionnelle", link: "/services/tresorerie/" },
          { text: "À lire aussi : anticiper vos flux de trésorerie", link: "/blog/tresorerie/anticiper-flux-tresorerie/" },
          { text: "Diagnostic financier gratuit", link: "/diagnostic/" },
        ],
        list: [
          "Action 1 : Ouvrez un compte épargne dédié TVA + impôts. Virez-y 25% de chaque encaissement automatiquement. Ne touchez jamais à cet argent.",
          "Action 2 : Listez toutes les factures impayées de plus de 30 jours. Envoyez une relance aujourd'hui. Chaque jour de retard est de l'argent immobilisé.",
          "Action 3 : Faites le diagnostic trésorerie gratuit — 8 questions pour savoir exactement où votre argent disparaît.",
        ],
      },
    ],
    faq: [
      {
        question: "Pourquoi une entreprise rentable peut-elle manquer de cash ?",
        answer: "Parce que la rentabilité et la liquidité sont deux concepts différents. La rentabilité mesure si vos revenus dépassent vos charges sur une période donnée. La liquidité mesure si vous avez de l'argent disponible maintenant. Les décalages de paiement, les investissements et la croissance créent systématiquement un écart entre les deux.",
      },
      {
        question: "Comment savoir si mon problème de trésorerie est structurel ou passager ?",
        answer: "C'est structurel si ça se reproduit chaque mois malgré une activité correcte. C'est passager si ça coïncide avec un événement précis (gros investissement, perte d'un client, retard exceptionnel). Le diagnostic trésorerie gratuit vous aide à faire cette distinction en 8 questions.",
      },
    ],
    ctaText: "Découvrir pourquoi je manque de cash",
    ctaDescription: "Le diagnostic trésorerie gratuit vous dit exactement où votre argent disparaît.",
    ctaLink: "/diagnostic/",
    ctaLabel: "Voir si je commets ces erreurs",
  },

  "stress-fin-mois-dirigeant-tpe": {
    sections: [
      {
        heading: "Ce que personne ne dit à voix haute",
        paragraphs: [
          "Chaque fin de mois, vous vérifiez votre compte bancaire professionnel avec une légère appréhension. Parfois plusieurs fois par jour. Vous calculez mentalement si vous pouvez payer vos charges, vos salariés, vos fournisseurs. Vous attendez que les clients paient.",
          "Si vous vous reconnaissez dans cette description, sachez une chose : vous n'êtes pas seul. C'est l'une des réalités les moins avouées de la vie des dirigeants de TPE — parce qu'on ne parle pas de ses difficultés financières, même à ses proches.",
          "Mais c'est aussi l'une des plus corrigeables.",
        ],
      },
      {
        heading: "Pourquoi ce stress arrive",
        paragraphs: [
          "Le stress de fin de mois vient presque toujours de la même source : l'absence de visibilité. Vous ne savez pas avec certitude ce que sera votre solde dans 15 jours. Vous réagissez à ce qui se passe plutôt que d'anticiper.",
          "Ce n'est pas un problème de revenus. Des dirigeants avec d'excellents chiffres vivent ce stress — parce que leurs clients paient tard, parce qu'ils n'ont pas de prévisionnel, parce que leurs charges fiscales arrivent en surprise.",
          "Comprendre [pourquoi il n'y a jamais d'argent sur le compte](/blog/tresorerie/pourquoi-pas-argent-sur-compte/) permet de mettre des causes concrètes derrière cette inquiétude.",
        ],
      },
      {
        heading: "Ce que font différemment les dirigeants qui dorment bien",
        paragraphs: [],
      },
      {
        heading: "Ils savent ce qui arrive avant que ça arrive",
        paragraphs: [
          "Un [prévisionnel de trésorerie](/services/tresorerie/) mis à jour chaque mois leur montre leur solde estimé semaine par semaine sur les 3 prochains mois. Ils ne découvrent pas les tensions — ils les voient venir et agissent avant.",
        ],
      },
      {
        heading: "Ils ont un compte dédié aux charges fiscales",
        paragraphs: [
          "TVA, cotisations sociales, acomptes d'impôt — tout est provisionné chaque mois sur un compte séparé. Quand l'échéance arrive, l'argent est là. Pas de surprise.",
        ],
      },
      {
        heading: "Ils ont une réserve de sécurité",
        paragraphs: [
          "Trois mois de charges fixes disponibles en permanence. Ce coussin transforme chaque imprévu en inconvénient gérable — pas en urgence financière.",
        ],
      },
      {
        heading: "Ils ont un interlocuteur qui surveille",
        paragraphs: [
          "Ils ne sont pas seuls face à leurs chiffres. Quelqu'un regarde leurs finances régulièrement, les prévient quand quelque chose dérive, et les aide à décider avant que la situation ne se dégrade.",
        ],
      },
      {
        heading: "Par où commencer si vous partez de loin",
        paragraphs: [
          "Vous n'avez pas besoin de tout mettre en place en même temps. Commencez par une seule chose : le diagnostic trésorerie gratuit. 8 questions, 3 minutes, et vous saurez précisément quel est votre point de fragilité principal.",
          "Même si vous débutez. Même si vos finances sont dans un état que vous n'osez pas montrer. Le premier échange avec MFinances est gratuit, confidentiel, et sans engagement.",
        ],
        relatedLinks: [
          { text: "Notre accompagnement en trésorerie prévisionnelle", link: "/services/tresorerie/" },
          { text: "À lire aussi : anticiper vos flux de trésorerie", link: "/blog/tresorerie/anticiper-flux-tresorerie/" },
          { text: "Diagnostic financier gratuit", link: "/diagnostic/" },
        ],
      },
    ],
    faq: [
      {
        question: "Est-il normal d'avoir du stress financier quand on dirige une TPE ?",
        answer: "C'est courant — mais ce n'est pas inévitable. Le stress financier des dirigeants de TPE vient dans la grande majorité des cas d'un manque de visibilité, pas d'une situation objectivement catastrophique. Mettre en place les bons outils de suivi transforme cette anxiété en maîtrise.",
      },
      {
        question: "Comment réduire le stress financier quand on est chef d'entreprise ?",
        answer: "Les trois leviers les plus efficaces : un prévisionnel de trésorerie mensuel (vous savez ce qui vient), un compte dédié aux provisions fiscales (les échéances ne sont plus des surprises), et une réserve de sécurité de 3 mois de charges fixes (les imprévus cessent d'être des urgences).",
      },
    ],
    ctaText: "Voir si mon entreprise est en danger",
    ctaDescription: "Le diagnostic trésorerie gratuit vous dit exactement où vous en êtes.",
    ctaLink: "/diagnostic/",
    ctaLabel: "Parler à un expert — c'est gratuit",
  },

  "combien-reserve-securite-tpe": {
    sections: [
      {
        heading: "La règle des 3 mois — pourquoi ce chiffre",
        paragraphs: [
          "Trois mois de charges fixes couverts en réserve, c'est le seuil minimum recommandé. Voici ce que ça couvre :",
        ],
        list: [
          "Un client important qui paie avec 2 mois de retard",
          "Une panne d'équipement imprévue",
          "Un mois de faible activité (vacances, maladie, crise sectorielle)",
          "Une régularisation de cotisations sociales plus élevée que prévu",
        ],
      },
      {
        paragraphs: [
          "En dessous de 3 mois, le moindre imprévu devient une urgence financière. Au-dessus, vous avez la sérénité de décider — pas de réagir.",
        ],
      },
      {
        heading: "Comment calculer votre seuil de sécurité",
        paragraphs: [
          "Listez toutes vos charges fixes mensuelles : loyer professionnel, salaires et charges, cotisations sociales du dirigeant, abonnements et frais fixes, remboursements d'emprunts. Multipliez par 3. C'est votre réserve de sécurité minimum.",
          "Exemple : charges fixes mensuelles de 8 000 € → réserve minimum de 24 000 €.",
        ],
      },
      {
        heading: "Comment constituer cette réserve si vous partez de zéro",
        paragraphs: [],
      },
      {
        heading: "Méthode simple",
        paragraphs: [
          "Automatiser un virement de 10% de chaque encaissement sur un compte épargne dédié. Ne touchez pas à ce compte sauf urgence réelle. En 12 à 18 mois, vous avez votre réserve.",
        ],
      },
      {
        heading: "Méthode accélérée",
        paragraphs: [
          "Identifier et liquider les postes de dépenses non essentiels, négocier des délais fournisseurs plus longs, encaisser vos créances en retard. Chaque euro récupéré va sur ce compte.",
        ],
      },
      {
        heading: "Ce que ça change quand vous avez cette réserve",
        paragraphs: [
          "Vous pouvez dire non à un mauvais client. Vous pouvez attendre le bon moment pour signer un contrat. Vous pouvez traverser un mois difficile sans paniquer. La réserve de sécurité n'est pas une épargne passive — c'est un outil de liberté décisionnelle.",
        ],
        relatedLinks: [
          { text: "Notre accompagnement en trésorerie prévisionnelle", link: "/services/tresorerie/" },
          { text: "À lire aussi : anticiper vos flux de trésorerie", link: "/blog/tresorerie/anticiper-flux-tresorerie/" },
          { text: "Diagnostic financier gratuit", link: "/diagnostic/" },
        ],
      },
    ],
    ctaText: "Faire le diagnostic trésorerie gratuit",
    ctaDescription: "Découvrez exactement où en est votre réserve de sécurité.",
    ctaLink: "/diagnostic/",
    ctaLabel: "Faire le diagnostic gratuit",
  },

  "combien-me-payer-independant-belgique": {
    sections: [
      {
        heading: "La question que tout le monde se pose et que personne ne pose à son comptable",
        paragraphs: [
          "C'est souvent la première vraie question d'un indépendant — et l'une des moins bien répondues. Voici la réponse simple.",
        ],
      },
      {
        heading: "Ce qui part avant que vous puissiez vous payer",
        paragraphs: [],
        list: [
          "Cotisations sociales : environ 20,5% de votre revenu net imposable. Facturées trimestriellement. " + LEGAL_FIGURE_NOTE,
          "TVA : si vous êtes assujetti, la TVA collectée appartient à l'État. Ne la dépensez pas.",
          "Impôts (IPP) : selon votre niveau de revenus, entre 25% et 50% de votre bénéfice imposable. À provisionner chaque mois.",
        ],
      },
      {
        heading: "Ce qu'il reste — un exemple concret",
        paragraphs: [
          "Indépendant avec 60 000 € de CA annuel et 15 000 € de charges professionnelles. Bénéfice : 45 000 €.",
        ],
        list: [
          "Cotisations sociales : environ 9 000 €",
          "Impôt IPP (taux moyen estimé) : environ 14 000 €",
          "Reste disponible : environ 22 000 € net — soit 1 833 € par mois",
        ],
      },
      {
        paragraphs: [
          "Ce chiffre est indicatif. Il varie selon votre situation familiale, vos déductions, votre région et votre structure. Un [comptable pour indépendant](/qui-nous-accompagnons/independants-et-startups/) refait ce calcul avec vos chiffres réels.",
        ],
      },
      {
        heading: "Comment augmenter ce qu'il vous reste",
        paragraphs: [],
        list: [
          "1. Déduire tous vos frais professionnels réels — bureau, voiture, téléphone, formation, abonnements",
          "2. Envisager le passage en société — avantageux généralement à partir de 40 000 à 60 000 € de bénéfice net " + LEGAL_FIGURE_NOTE,
          "3. Optimiser vos cotisations sociales — demander une réduction des cotisations provisoires si vos revenus réels sont inférieurs",
        ],
        ctaInline: {
          text: "Vérifiez lesquels de vos frais sont vraiment défendables avec notre outil gratuit",
          link: "/frais-defendables/",
        },
      },
      {
        heading: "La règle simple à retenir",
        paragraphs: [
          "Sur chaque euro que vous encaissez, provisionnez immédiatement 40 à 45% pour les charges fiscales et sociales. Ce qui reste, vous pouvez vous le payer.",
        ],
        relatedLinks: [
          { text: "Notre accompagnement en optimisation fiscale", link: "/services/fiscalite/" },
          { text: "À lire aussi : bien gérer votre ISOC", link: "/blog/fiscalite-belgique/declaration-isoc-belgique/" },
          { text: "Diagnostic financier gratuit", link: "/diagnostic/" },
        ],
      },
    ],
    faq: [
      {
        question: "Combien de charges sociales paie un indépendant en Belgique ?",
        answer: "Les cotisations sociales d'un indépendant à titre principal représentent environ 20,5% du revenu net imposable, avec un minimum d'environ 890 € par trimestre en 2026 pour un débutant. Elles sont facturées trimestriellement et régularisées l'année suivante. " + LEGAL_FIGURE_NOTE,
      },
      {
        question: "Comment calculer son salaire net quand on est indépendant en Belgique ?",
        answer: "Partez de votre CA, déduisez vos charges professionnelles pour obtenir votre bénéfice brut. Déduisez ensuite les cotisations sociales (environ 20,5%) puis l'IPP selon votre tranche marginale. Ce qui reste est votre revenu net disponible. " + LEGAL_FIGURE_NOTE,
      },
    ],
    ctaText: "Prendre rendez-vous",
    ctaDescription: "Premier échange gratuit pour analyser votre situation.",
    ctaLink: "/contact/#form",
    ctaLabel: "Parler à un expert",
  },

  "je-paye-trop-impots-belgique": {
    sections: [
      {
        heading: "La réponse courte : probablement oui",
        paragraphs: [
          "La Belgique est l'un des pays où la pression fiscale sur les revenus professionnels est la plus élevée d'Europe. Un dirigeant de TPE qui se rémunère classiquement — salaire + dividendes standards — peut supporter une charge fiscale et sociale de 45 à 55% sur ses revenus.",
          "Mais voici ce que beaucoup de dirigeants ne savent pas : une grande partie de cette charge est légalement réductible. Pas par de l'optimisation agressive. Par l'utilisation correcte des dispositifs fiscaux belges existants — que votre comptable connaît peut-être, mais n'applique pas toujours proactivement.",
        ],
      },
      {
        heading: "Combien payez-vous vraiment ? Un calcul concret",
        paragraphs: [
          "Prenons un dirigeant avec une société qui génère 100 000 € de bénéfice avant impôt :",
        ],
        list: [
          "ISOC sur le bénéfice : 20 000 à 25 000 € (taux 20% PME ou 25% standard)",
          "Précompte mobilier sur dividendes : 15 à 30% selon le dispositif utilisé",
          "Cotisations sociales sur salaire dirigeant : environ 20,5% du revenu net",
          "IPP sur le salaire : selon tranche marginale, entre 25% et 50%",
        ],
      },
      {
        paragraphs: [
          "En optimisant correctement la combinaison de ces éléments, la charge fiscale globale peut être réduite de 20 à 30% sans aucune zone grise.",
        ],
      },
      {
        heading: "Les 5 leviers sous-utilisés par les dirigeants belges",
        paragraphs: [],
        list: [
          "1. Le VVPRbis — dividendes à 18% (taux 2026) au lieu de 30% pour les PME éligibles",
          "2. La réserve de liquidation — 10% à la constitution, puis un précompte réduit à la distribution après le délai d'attente : 9,8% pour les réserves constituées depuis 2026 (après 3 ans), 5% pour les réserves antérieures (après 5 ans)",
          "3. La déduction pour investissement — dont le taux, réformé pour les investissements réalisés depuis le 1er janvier 2025, dépend du type d'investissement, du contribuable et du régime (base, majoré thématique ou technologique) et se vérifie pour l'année de l'investissement",
          "4. L'optimisation salaire/dividendes — trouver l'équilibre qui minimise la charge globale",
          "5. La société de management — facturer vos prestations via une structure séparée pour optimiser la remontée de revenus",
        ],
        ctaInline: { text: "Vérifiez lesquels de vos frais sont vraiment défendables avec notre outil gratuit", link: "/frais-defendables/" },
      },
      {
        heading: "Ce que ça change concrètement",
        paragraphs: [
          "Un dirigeant avec 100 000 € de bénéfice qui optimise correctement sa situation peut économiser 15 000 à 25 000 € de charges fiscales annuelles — légalement, durablement, en utilisant uniquement les dispositifs prévus par le législateur belge.",
          "La question n'est pas de savoir si vous payez trop d'impôts. La question est de savoir si quelqu'un s'occupe activement de les réduire tout au long de l'année — pas juste au moment de la déclaration.",
        ],
        relatedLinks: [
          { text: "Notre accompagnement en optimisation fiscale", link: "/services/fiscalite/" },
          { text: "À lire aussi : bien gérer votre ISOC", link: "/blog/fiscalite-belgique/declaration-isoc-belgique/" },
          { text: "Diagnostic financier gratuit", link: "/diagnostic/" },
        ],
      },
    ],
    faq: [
      {
        question: "Quel est le taux d'imposition réel d'un dirigeant de TPE en Belgique ?",
        answer: "La charge fiscale et sociale effective d'un dirigeant de TPE belge varie entre 40% et 55% selon le mode de rémunération choisi et les dispositifs utilisés. Sans optimisation, elle se situe généralement autour de 45-50%. Avec une structuration correcte, elle peut descendre à 30-35% sans aucune zone grise.",
      },
      {
        question: "Est-il légal de réduire ses impôts en Belgique ?",
        answer: "Oui — absolument. La loi fiscale belge prévoit de nombreux dispositifs d'optimisation légaux : VVPRbis, réserve de liquidation, déduction pour investissement, frais professionnels déductibles, optimisation salaire/dividendes. Ces dispositifs existent précisément pour être utilisés. Les utiliser n'est pas de l'évasion fiscale — c'est de la planification fiscale responsable.",
      },
      {
        question: "Mon comptable devrait-il s'occuper de mon optimisation fiscale ?",
        answer: "Un bon expert-comptable ne se limite pas à déclarer vos revenus — il devrait vous informer proactivement des dispositifs applicables à votre situation et les mettre en place. Si vous découvrez votre charge fiscale en fin d'année sans avoir eu de conseil en cours d'année, vous n'avez peut-être pas le bon niveau de service.",
      },
    ],
    ctaText: "Parler à un expert — c'est gratuit",
    ctaDescription: "Découvrez combien vous pourriez économiser légalement.",
    ctaLink: "/services/fiscalite/",
    ctaLabel: "Découvrir nos leviers d'optimisation fiscale",
  },

  "pourquoi-comptable-aide-pas": {
    sections: [
      {
        heading: "Une question légitime que beaucoup n'osent pas poser",
        paragraphs: [
          "Vous avez un comptable. Il fait vos déclarations. Et pourtant, quand vous avez une décision importante à prendre, vous ne savez pas vraiment quoi faire. Ce n'est pas forcément la faute de votre comptable. Mais ce n'est pas normal non plus.",
        ],
      },
      {
        heading: "Ce que fait un comptable classique — et ce qu'il ne fait pas",
        paragraphs: [
          "Un comptable traditionnel est formé pour produire des chiffres conformes et les déclarer dans les délais. Ce qu'il ne fait généralement pas :",
        ],
        list: [
          "Il ne vous explique pas ce que vos chiffres signifient pour vos décisions à venir",
          "Il ne vous prévient pas quand une tension de trésorerie arrive dans 2 mois",
          "Il ne vous aide pas à décider si vous pouvez vous payer plus ce mois-ci",
          "Il ne modélise pas l'impact financier de votre prochain recrutement",
          "Il ne vous appelle pas quand quelque chose ne va pas dans vos comptes",
        ],
      },
      {
        heading: "Ce que vous méritez en plus",
        paragraphs: [
          "Un dirigeant de TPE en croissance a besoin de deux choses : un expert-comptable rigoureux qui produit des chiffres fiables et optimise votre fiscalité, ET un partenaire de pilotage qui utilise ces chiffres pour vous aider à décider. Chez MFinances, vous avez les deux — intégrés dans le même service.",
        ],
      },
      {
        heading: "Les signes que vous avez besoin de plus qu'un comptable",
        paragraphs: [],
        list: [
          "Vous recevez vos comptes annuels 6 mois après la clôture et vous ne les comprenez pas vraiment",
          "Vous ne savez pas ce que sera votre trésorerie dans 60 jours",
          "Vous prenez vos décisions d'investissement à l'intuition",
          "Vous découvrez votre charge fiscale en fin d'année — toujours trop tard pour agir",
          "Vous avez l'impression que votre comptable travaille pour l'administration fiscale, pas pour vous",
        ],
      },
      {
        paragraphs: [
          "Si vous vous reconnaissez dans au moins deux de ces situations, un premier échange avec MFinances vous donnera une vision claire de ce qui manque. Même si vous ne voulez pas changer de comptable. Même si vous ne comprenez pas encore tous vos chiffres.",
        ],
        relatedLinks: [
          { text: "En savoir plus sur le DAF externalisé", link: "/services/daf-externalise/" },
          { text: "À lire aussi : le DAF externalisé, c'est quoi ?", link: "/blog/daf-externalise/daf-externalise-definition/" },
          { text: "Diagnostic financier gratuit", link: "/diagnostic/" },
        ],
      },
    ],
    faq: [
      {
        question: "Mon comptable doit-il m'expliquer mes chiffres ?",
        answer: "Oui — un bon expert-comptable ne se contente pas de produire vos déclarations. Il devrait vous expliquer ce que vos résultats signifient, vous alerter sur les anomalies et vous aider à anticiper votre situation fiscale.",
      },
      {
        question: "Quelle différence entre un comptable et un expert-comptable en Belgique ?",
        answer: "En Belgique, l'expert-comptable est un titre protégé, réglementé par l'ITAA. Il est habilité à certifier les comptes, donner des conseils fiscaux et représenter ses clients. Un comptable sans ce titre peut tenir la comptabilité mais n'a pas les mêmes responsabilités légales ni le même champ d'intervention.",
      },
    ],
    ctaText: "Prendre rendez-vous — premier échange gratuit",
    ctaDescription: "Découvrez ce qu'un vrai partenaire financier fait différemment.",
    ctaLink: "/diagnostic/",
    ctaLabel: "Faire le diagnostic gratuit",
  },

  "suis-je-rentable-tpe": {
    "hideGeoFaqs": true,
    "singleToc": true,
    "sections": [
      {
        "heading": "Mesurer la rentabilité sans confondre ventes et revenu personnel",
        "paragraphs": [
          "Pour savoir si votre TPE est rentable, partez d'une période définie et comparez les revenus de l'activité à toutes les charges correspondantes. Le solde du compte bancaire et le montant des factures émises ne répondent pas seuls à la question. Ce guide propose un diagnostic de gestion mensuel : calculer la contribution des ventes, couvrir les charges fixes, puis vérifier ce qui reste. Les montants sont des exemples fictifs en euros, hors TVA sauf indication contraire ; ils ne constituent pas des moyennes du marché belge.",
          "La rentabilité comptable et la rentabilité économique du travail du dirigeant doivent être distinguées. Dans une société, sa rémunération est une charge selon les règles applicables. En personne physique, les prélèvements personnels ne sont pas un salaire déductible de la même manière. Pour apprécier le modèle économique, vous pouvez néanmoins fixer une rémunération cible de gestion et tester si l'activité la finance. Ce retraitement doit rester identifié : il ne faut pas le confondre avec le bénéfice fiscal ni l'envoyer comme une écriture comptable fictive.",
          "Le travail commence par des données cohérentes. Choisissez un mois ou un trimestre, identifiez les prestations réalisées et rattachez les coûts à cette même période. Ajoutez les dépenses encore non facturées lorsque vous les connaissez et traitez les éléments exceptionnels séparément. Une rentabilité de décembre calculée avant les derniers frais de l'année peut être trompeuse. Le [pilotage de votre rentabilité](/services/controle-de-gestion/) rend cette lecture régulière et permet de comparer des périodes préparées selon la même méthode."
        ]
      },
      {
        "heading": "Premier calcul : la marge qui finance la structure",
        "paragraphs": [
          "La contribution sur coûts variables correspond au chiffre d'affaires moins les coûts qui évoluent avec les ventes. Elle ne se confond pas toujours avec la marge brute : les conventions de calcul diffèrent selon l'activité et le tableau utilisé. Dans une société de services, sous-traitance et déplacements facturables peuvent être variables ; un salaire mensuel peut rester fixe à court terme. Dans un commerce, coût d'achat, commissions et certaines pertes suivent davantage les volumes. Notez votre convention pour conserver une comparaison valable d'un mois à l'autre.",
          "Exemple d'un atelier fictif à Liège : 30 000 € de ventes mensuelles, 9 000 € de matières et 3 000 € de sous-traitance variable. La contribution est de 18 000 €, soit 60 % des ventes. Si les charges fixes atteignent 16 000 €, le résultat opérationnel simplifié vaut 2 000 €, avant les éléments financiers et fiscaux qui ne figurent pas dans l'exemple. Une baisse des ventes de 5 000 € à structure identique enlève 3 000 € de contribution et fait passer ce résultat à moins 1 000 €.",
          "Le diagnostic doit également regarder les heures nécessaires. Si un contrat de 5 000 € exige 2 000 € de sous-traitance et mobilise longtemps votre équipe fixe, sa contribution directe de 3 000 € paraît attractive mais peut saturer la capacité. Comparez contribution et heures réellement consommées pour arbitrer les prochains contrats. Les [indicateurs de gestion utiles au dirigeant de TPE](/blog/controle-de-gestion/kpis-tpe-dirigeant/) complètent cette lecture. Aucun taux de marge universel ne permet de conclure qu'une entreprise belge est saine sans tenir compte de son secteur et de sa structure."
        ]
      },
      {
        "heading": "Deuxième calcul : le seuil de rentabilité et sa sensibilité",
        "paragraphs": [
          "Dans un modèle simple, le seuil de rentabilité en chiffre d'affaires égale les charges fixes divisées par le taux de contribution sur coûts variables. Avec 16 000 € de charges fixes et un taux de 60 %, l'atelier doit vendre environ 26 667 € pour atteindre un résultat opérationnel nul : 16 000 ÷ 0,60. Ce seuil ne représente pas encore la trésorerie nécessaire, le remboursement du principal des emprunts ou le revenu net personnel après impôts. Il répond à une question précise, avec les hypothèses du modèle.",
          "Si le prix des matières augmente et que le taux tombe à 55 %, le seuil passe à environ 29 091 €, sans augmentation de charges fixes. Les ventes de 30 000 € ne laissent alors que 500 € dans le résultat simplifié. Cet exemple montre pourquoi surveiller uniquement le chiffre d'affaires peut masquer une fragilité. Avant de choisir une hausse de prix, vérifiez également les remises, les pertes, les heures non prévues et les prestations non facturées. Une correction opérationnelle peut protéger la marge sans modifier tous les tarifs.",
          "Si plusieurs activités coexistent, utilisez une contribution pondérée par leur poids dans les ventes. Une croissance concentrée sur l'activité la moins contributive peut faire monter le seuil global. L'article sur le [seuil de rentabilité d'une entreprise multiservices](/blog/controle-de-gestion/seuil-de-rentabilite-multi-services/) explique ce phénomène et propose un outil de simulation. Répartissez les coûts communs avec prudence : une allocation arbitraire peut faire paraître un service déficitaire alors qu'il apporte une contribution utile à une structure déjà financée."
        ]
      },
      {
        "heading": "Troisième calcul : bénéfice, TVA et argent disponible en Belgique",
        "paragraphs": [
          "Le taux normal de TVA belge est de 21 %, mais d'autres taux et exemptions existent. Dans une hypothèse d'activité soumise au taux normal, une vente de 1 000 € HTVA est facturée 1 210 € TVAC. Les 210 € supplémentaires ne constituent pas une marge. Le [SPF Finances présente les taux de TVA](https://finances.belgium.be/fr/entreprises/tva/assujettissement-tva/taux-et-calcul). Travaillez hors TVA pour le résultat lorsque la taxe est récupérable, puis toutes taxes comprises pour les flux bancaires, en ajoutant le paiement ou remboursement de TVA effectivement attendu.",
          "Une TVA non récupérable peut au contraire devenir un coût selon la situation. Les opérations exemptées, les usages mixtes et les limitations particulières demandent donc un traitement adapté. La même prudence s'applique aux frais de voiture et aux dépenses du dirigeant : un coût économique n'est pas nécessairement déductible intégralement pour l'impôt. Le [guide de la déclaration à l'impôt des sociétés](/blog/fiscalite-belgique/declaration-isoc-belgique/) permet de comprendre pourquoi résultat de gestion et base imposable ne sont pas identiques. Ne calculez pas votre revenu net personnel à partir d'un taux unique d'impôt appliqué au chiffre d'affaires.",
          "Reprenons l'atelier : il réalise 2 000 € de résultat opérationnel simplifié, mais 8 000 € de factures restent impayées et un équipement de 6 000 € a été acheté comptant. Le compte bancaire peut diminuer malgré le bénéfice. L'amortissement comptable étale le coût de l'équipement ; le paiement, lui, est immédiat. La différence entre [trésorerie et bénéfice](/blog/tresorerie/tresorerie-vs-benefices/) doit donc être examinée séparément. Retarder des fournisseurs améliore temporairement la banque sans réparer une activité structurellement déficitaire."
        ]
      },
      {
        "heading": "Passer du diagnostic à une décision chiffrée",
        "paragraphs": [
          "Préparez un tableau mensuel avec ventes, coûts variables, contribution, charges fixes, résultat simplifié et éléments exclus. Ajoutez une colonne budget et une colonne écart. Pour chaque variation importante, indiquez volume, prix, coût unitaire ou changement de composition des ventes. La phrase « les frais ont augmenté » ne suffit pas : identifier la cause permet de choisir une action. Vérifiez aussi si la variation est récurrente. Une réparation exceptionnelle et un abonnement durable ne doivent pas conduire à la même décision.",
          "Si votre entreprise ne couvre pas sa rémunération économique cible, calculez l'écart plutôt que de travailler davantage sans mesure. Un manque de 1 500 € de contribution, avec un taux de 60 %, représente 2 500 € de ventes supplémentaires dans le modèle simple. Mais ces ventes supposent une capacité disponible et des clients prêts à acheter. Le rôle d'un DAF externalisé dans ces arbitrages consiste à tester les options et leurs limites, pas à promettre qu'une hausse de chiffre d'affaires résoudra tout.",
          "Enfin, fixez une date de revue et un responsable pour chaque action. Mesurez les heures consommées, les remises et les retards de règlement sur la période suivante. Une TPE rentable doit pouvoir expliquer d'où vient son résultat et ce qui le fragilise. Cette lecture devient plus fiable quand vous disposez de plusieurs mois comparables, sans transformer un mois exceptionnel en nouvelle norme. Vous obtenez alors une réponse exploitable : le modèle couvre-t-il ses charges, finance-t-il votre travail et laisse-t-il suffisamment de ressources pour la suite ?"
        ]
      }
    ],
    "ctaText": "Faites le point sur votre situation",
    "ctaDescription": "Un premier échange pour identifier vos priorités financières.",
    "ctaLink": "/contact/#form",
    "ctaLabel": "Parler à un expert"
  },
  "bfr-dossier-bancaire-credit-tpe": {
    sections: [
      {
        paragraphs: [
          "Vous avez décroché un rendez-vous avec votre conseiller bancaire. Crédit d'investissement, ligne de crédit, leasing — peu importe. La première chose qu'il va analyser, c'est votre BFR. Et si vous n'êtes pas préparé à cette question, vous perdez votre crédibilité avant même d'avoir parlé de votre projet.",
          "Ce guide vous explique ce que votre banquier cherche vraiment derrière ce chiffre, comment interpréter votre propre BFR, et les 3 leviers pour améliorer votre position avant de vous asseoir en face de lui.",
          "Avant de préparer vos chiffres, voyez [comment calculer son besoin en fonds de roulement](/blog/tresorerie/bfr-definition-formule-tpe/).",
        ],
      },
      {
        heading: "Ce que votre banquier lit dans votre BFR avant même de vous écouter",
        paragraphs: [
          "Pour une banque, votre BFR est un indicateur de risque opérationnel. Un BFR élevé et non maîtrisé lui dit que votre entreprise a besoin de financement juste pour faire tourner son activité quotidienne — avant même de rembourser un crédit supplémentaire.",
          "Beaucoup de dirigeants arrivent en rendez-vous bancaire avec leurs bilans comptables sous le bras. La banque, elle, regarde surtout l'évolution du BFR sur 3 ans — pas le solde d'une année. Une tendance à la hausse sans explication, c'est le signal qui bloque les dossiers.",
          "Concrètement, le banquier se pose trois questions :",
        ],
        list: [
          "Votre BFR est-il cohérent avec votre secteur et votre taille ? Un BFR de 60 jours de CA est normal dans le bâtiment. Il serait inquiétant dans la restauration.",
          "Votre BFR est-il stable, en baisse ou en hausse ? Un BFR qui augmente plus vite que le CA signale une perte de contrôle.",
          "Comment votre BFR est-il financé ? Fonds propres, ligne de crédit court terme, découvert ? La structure du financement dit beaucoup sur la santé réelle.",
        ],
      },
      {
        heading: "Mini-cas — Société de services B2B, 12 employés, Liège",
        paragraphs: [
          "Situation : demande de crédit d'investissement de 120 000 € pour acquérir un outil de production. Problème : BFR passé de 35 000 € à 78 000 € en 18 mois — sans explication préparée.",
          "Réaction de la banque : dossier mis en attente. « Expliquez-nous d'abord pourquoi votre BFR a doublé. »",
          "Ce que MFinances a fait : reconstitution de l'historique BFR, narration sectorielle (croissance CA +40 %), plan de réduction sur 6 mois. Dossier accepté 3 semaines après.",
          "Leçon : ce n'est pas le BFR qui a bloqué le crédit. C'est l'absence d'explication.",
        ],
      },
      {
        heading: "Ce que votre BFR dit à votre banquier — la lecture derrière les chiffres",
        paragraphs: [],
        table: {
          headers: ["Ce que voit le banquier", "Ce qu'il en déduit"],
          rows: [
            ["BFR stable, bien financé, cohérent avec le secteur", "Entreprise bien gérée. Risque modéré. Crédit envisageable."],
            ["BFR en hausse rapide sans explication claire", "Perte de contrôle opérationnel. Risque d'impayés clients. Prudence."],
            ["BFR négatif", "Modèle favorable — encaissements avant décaissements. Bon signal."],
            ["BFR financé principalement par découvert", "Signal d'alarme : la tréso courante dépend du crédit. Risque systémique."],
            ["BFR présenté sans contexte sectoriel", "Dirigeant peu au fait de sa situation financière. Perte de confiance."],
          ],
        },
      },
      {
        heading: "3 erreurs fréquentes qui font échouer un dossier de crédit",
        paragraphs: [
          "Erreur 1 — Présenter un BFR brut sans contexte sectoriel. Votre banquier ne connaît pas forcément les spécificités de votre secteur. Si votre BFR de 60 jours est la norme dans votre activité, dites-le explicitement — avec des références si possible.",
          "Erreur 2 — Arriver avec un BFR en hausse sans plan d'action. Une tendance à la hausse est acceptable si elle est expliquée (croissance du CA) et accompagnée d'un plan de stabilisation. Sans ce plan, c'est un facteur de refus.",
          "Erreur 3 — Confondre BFR et trésorerie disponible. Plusieurs dirigeants présentent leur solde bancaire comme preuve de bonne santé. La banque sait que trésorerie et BFR sont deux choses différentes — et elle notera que vous confondez les deux.",
          "Chez les dirigeants que nous accompagnons, la troisième erreur est la plus fréquente. Un compte bien approvisionné peut coexister avec un BFR structurellement problématique — c'est précisément ce que la banque cherche à détecter.",
        ],
      },
      {
        heading: "Les 3 leviers pour améliorer votre BFR avant un dossier de crédit",
        paragraphs: [
          "Si vous avez 2 à 3 mois avant votre rendez-vous bancaire, ces trois actions peuvent améliorer significativement votre BFR :",
        ],
        list: [
          "Accélérer les encaissements clients : facturer immédiatement à la livraison, relancer à J+30 sans exception, proposer un escompte de 1 à 2 % pour paiement sous 10 jours. Réduire le DSO de 45 à 30 jours sur un CA de 600 000 € libère 25 000 € de trésorerie.",
          "Solder les stocks dormants : identifier les références à faible rotation et les liquider avant la clôture présentée à la banque. Chaque euro de stock vendu améliore directement le BFR.",
          "Allonger les délais fournisseurs : renégocier de 30 à 45 jours là où vos relations le permettent. C'est le levier le plus rapide — et il n'a aucun impact sur votre activité.",
        ],
      },
      {
        heading: "Vu chez nos clients MFinances",
        paragraphs: [
          "Un client commerce Bruxelles a réduit son DSO de 52 à 34 jours en 2 mois via une procédure de relance systématique — libérant 31 000 € de trésorerie visible dans son bilan avant son dossier bancaire.",
          "Un client services B2B Liège a négocié ses délais fournisseurs de 30 à 45 jours avec ses 4 principaux prestataires — améliorant son BFR de 18 000 € sans toucher à son activité commerciale.",
          "Un client Horeca Anvers a soldé 22 références à rotation inférieure à 3 fois par an, récupérant 14 000 € de stocks immobilisés avant sa demande de ligne de crédit.",
        ],
      },
      {
        heading: "Ce qu'un DAF externalisé apporte dans la préparation d'un dossier bancaire",
        paragraphs: [
          "Préparer un dossier bancaire solide ne se résume pas à imprimer vos bilans. Le banquier attend une narration financière cohérente : voici d'où vous venez, voici où vous en êtes, voici où vous allez, et voici comment vous allez y arriver sans risquer votre structure.",
          "C'est exactement ce que construit un DAF à temps partiel. Il modélise votre BFR prévisionnel, construit vos projections à 18 mois, identifie les angles faibles de votre dossier avant que le banquier ne les pointe — et vous prépare aux questions difficiles.",
          "« Arrêtez de vous présenter en demandeur de crédit. Présentez-vous en chef d'entreprise qui pilote. La banque prête à ceux qui prouvent qu'ils maîtrisent leurs chiffres. » — Mika Musungayi, fondateur MFinances",
        ],
        relatedLinks: [
          { text: "Notre accompagnement en trésorerie prévisionnelle", link: "/services/tresorerie/" },
          { text: "À lire aussi : anticiper vos flux de trésorerie", link: "/blog/tresorerie/anticiper-flux-tresorerie/" },
          { text: "Diagnostic financier gratuit", link: "/diagnostic/" },
        ],
      },
    ],
    faq: [
      {
        question: "Pourquoi la banque regarde mon BFR avant de m'accorder un crédit ?",
        answer: "Votre BFR indique à la banque comment vous financez votre cycle d'activité quotidien. Un BFR élevé et non maîtrisé signale que votre entreprise a besoin de financement avant même d'absorber une nouvelle dette. La banque analyse la stabilité, la tendance sur 2 à 3 ans, et le mode de financement du BFR pour évaluer votre risque opérationnel réel.",
      },
      {
        question: "Quel BFR est acceptable pour obtenir un crédit en Belgique ?",
        answer: "Il n'existe pas de seuil universel — la banque compare votre BFR à votre secteur. Ce qui importe : que votre BFR soit stable, documenté et cohérent avec votre activité. Un BFR élevé mais maîtrisé et en baisse est meilleur qu'un BFR modéré mais croissant sans explication. En Belgique, les banques regardent particulièrement le ratio BFR/CA mensuel et son évolution sur 3 exercices.",
      },
      {
        question: "Comment améliorer son BFR rapidement avant un dossier bancaire ?",
        answer: "Trois leviers rapides et cumulables : (1) accélérer les encaissements clients en facturant immédiatement et en relançant à J+30 — réduire le DSO de 45 à 30 jours sur 600K€ de CA libère 25 000 € ; (2) solder les stocks à faible rotation avant la clôture présentée ; (3) négocier un allongement des délais fournisseurs de 30 à 45 jours. Avec 2 à 3 mois de préparation, ces actions combinées peuvent transformer significativement votre dossier.",
      },
      {
        question: "Un DAF externalisé peut-il m'aider à préparer mon dossier de crédit ?",
        answer: "Oui — c'est l'une de ses missions les plus courantes chez MFinances. Le DAF externalisé construit la narration financière attendue par la banque : modélisation du BFR prévisionnel, projections à 18 mois, identification des points faibles, préparation aux questions du banquier. Il transforme un dossier comptable en dossier financier stratégique — celui d'un dirigeant qui pilote.",
      },
    ],
    ctaText: "Mon dossier bancaire mérite mieux qu'un bilan",
    ctaDescription: "En discuter avec MFinances — premier échange offert, sans engagement.",
    ctaLink: "/contact/#form",
    ctaLabel: "Parler à un expert",
  },
  "bfr-definition-formule-tpe": {
    showCalculator: true,
    sections: [
      {
        paragraphs: [
          "Vous avez peut-être entendu ce mot chez votre comptable, dans un article financier, ou lors d'un rendez-vous bancaire. Le BFR — [besoin en fonds de roulement](/services/tresorerie/) — est l'un des indicateurs les plus importants pour la santé de votre entreprise. Et pourtant, il reste mystérieux pour la plupart des dirigeants de TPE. Avant une embauche, distinguez [coût du recrutement, BFR et besoin de trésorerie](/blog/tresorerie/bfr-recrutement-impact-tresorerie/).",
          "Cet article vous donne une définition claire, la formule exacte, et un exemple chiffré tiré de la réalité d'une TPE belge. À la fin, vous pourrez calculer votre propre BFR en deux minutes.",
        ],
      },
      {
        heading: "C'est quoi le BFR — la définition en trois phrases",
        paragraphs: [
          "Le besoin en fonds de roulement (BFR) représente le montant d'argent que votre entreprise doit mobiliser pour financer son cycle d'exploitation — c'est-à-dire la période entre le moment où vous payez vos charges (fournisseurs, salaires, stocks) et le moment où vous encaissez vos clients.",
          "En clair : c'est le décalage entre ce que vous devez payer et ce que vous avez déjà reçu. Plus ce décalage est important, plus votre trésorerie est sous pression — même si votre entreprise est rentable.",
          "Un BFR positif signifie que vous devez avancer de l'argent pour faire tourner votre activité. Un BFR négatif signifie que vous êtes payé avant de payer — un avantage de trésorerie précieux.",
          "La question que posent le plus souvent les dirigeants que nous rencontrons : « Comment mon entreprise peut-elle faire des bénéfices et avoir un compte bancaire aussi serré ? » La réponse, presque toujours, commence par le BFR.",
        ],
      },
      {
        heading: "La formule du BFR — simple et directe",
        paragraphs: [
          "BFR = Stocks + Créances clients − Dettes fournisseurs",
        ],
        list: [
          "Stocks : la valeur de tout ce que vous avez acheté et pas encore vendu.",
          "Créances clients : le montant des factures émises mais pas encore encaissées.",
          "Dettes fournisseurs : le montant des factures reçues mais pas encore payées.",
        ],
      },
      {
        heading: "Un exemple chiffré — la TPE de Sophie à Liège",
        paragraphs: [
          "Sophie dirige une agence de communication B2B à Liège, 7 collaborateurs, CA annuel de 780 000 €. Voici sa situation au 31 mars :",
        ],
        table: {
          headers: ["Élément", "Montant"],
          rows: [
            ["Stocks (fournitures et matériel non facturé)", "5 200 €"],
            ["Créances clients (factures émises non payées)", "68 000 €"],
            ["Dettes fournisseurs (factures reçues non payées)", "11 500 €"],
            ["BFR = 5 200 + 68 000 − 11 500", "= 61 700 €"],
          ],
        },
      },
      {
        paragraphs: [
          "Sophie doit disposer de 61 700 € en permanence pour financer son cycle d'exploitation. Ce montant représente près de 0,95 mois de CA mensuel moyen (environ 29 jours) — une charge de trésorerie significative. La principale cause : ses clients paient en moyenne à 52 jours, alors que ses fournisseurs sont réglés à 30 jours.",
          "Action MFinances : mise en place d'une procédure de relance systématique à J+30 + J+45. Résultat 3 mois plus tard : DSO réduit à 38 jours, BFR allégé de 28 000 €. Impact concret : Sophie a pu financer le recrutement d'un chef de projet sans avoir recours à une ligne de crédit supplémentaire.",
        ],
      },
      {
        heading: "BFR positif ou négatif — lequel est dangereux ?",
        paragraphs: [],
        table: {
          headers: ["Situation", "Ce que ça signifie"],
          rows: [
            ["BFR positif modéré", "Vous financez votre cycle d'activité — normal. Surveiller que le BFR ne croît pas plus vite que le CA."],
            ["BFR positif élevé (> 2 mois de CA)", "Signal d'attention : vos clients paient trop tard, vos stocks sont trop lourds, ou votre croissance consomme plus de cash qu'elle n'en génère."],
            ["BFR négatif", "Avantage de trésorerie — typique du commerce ou des abonnements prépayés. À préserver."],
            ["BFR en hausse rapide", "Urgence : chaque mois sans action alourdit la structure. C'est ce qui précède les crises de trésorerie."],
          ],
        },
      },
      {
        heading: "Pourquoi le BFR augmente quand votre entreprise grandit",
        paragraphs: [
          "C'est le paradoxe que beaucoup de dirigeants découvrent trop tard : plus votre activité croît, plus votre BFR augmente mécaniquement. Vous décrochez un nouveau contrat important ? Vous devez acheter des fournitures, recruter, livrer — avant d'être payé.",
          "L'entreprise est rentable sur le papier. Le compte en banque, lui, flirte avec le rouge. C'est précisément à ce stade que le pilotage financier devient indispensable — pas quand la crise arrive, mais trois mois avant.",
          "Parmi nos clients en phase de croissance active (CA > 500K€), 7 sur 10 ont un BFR qui croît plus vite que leur CA au moment où ils nous contactent. L'entreprise type qui nous appelle : rentable, bien gérée opérationnellement, mais pilotée à l'intuition sur la trésorerie. Le BFR non maîtrisé est presque toujours l'angle mort.",
        ],
      },
      {
        heading: "Les 3 leviers pour réduire votre BFR",
        paragraphs: [],
        list: [
          "Réduire les délais de paiement clients : facturer dès la livraison, relancer à J+30, proposer des escomptes pour paiement rapide. Chaque semaine gagnée libère de la trésorerie.",
          "Optimiser vos stocks : identifier les articles à faible rotation, négocier des livraisons plus fréquentes en plus petites quantités, mettre en place un suivi des rotations par référence.",
          "Négocier des délais fournisseurs : allonger vos délais de paiement de 30 à 45 jours là où c'est possible réduit directement votre BFR sans toucher à votre activité.",
        ],
      },
      {
        heading: "BFR, trésorerie nette et fonds de roulement — les 3 notions à ne pas confondre",
        paragraphs: [],
        table: {
          headers: ["Notion", "Définition", "Ce que ça mesure"],
          rows: [
            ["Fonds de roulement (FR)", "Capitaux permanents − Actif immobilisé", "Capacité de financement à long terme"],
            ["BFR", "Stocks + Créances − Dettes fournisseurs", "Besoin de financement du cycle d'activité"],
            ["Trésorerie nette", "FR − BFR", "Ce qu'il vous reste réellement disponible"],
          ],
        },
      },
      {
        paragraphs: [
          "La trésorerie nette est la résultante des deux : si votre FR est inférieur à votre BFR, votre trésorerie est en déficit structurel — quelle que soit votre rentabilité. C'est le diagnostic que pose MFinances dès le premier rendez-vous.",
        ],
        relatedLinks: [
          { text: "Notre accompagnement en trésorerie prévisionnelle", link: "/services/tresorerie/" },
          { text: "À lire aussi : anticiper vos flux de trésorerie", link: "/blog/tresorerie/anticiper-flux-tresorerie/" },
          { text: "Diagnostic financier gratuit", link: "/diagnostic/" },
        ],
      },
    ],
    faq: [
      {
        question: "C'est quoi le BFR (besoin en fonds de roulement) ?",
        answer: "Le BFR est le montant d'argent qu'une entreprise doit mobiliser en permanence pour financer le décalage entre ses dépenses (stocks, salaires, fournisseurs) et ses encaissements clients. Formule : BFR = Stocks + Créances clients − Dettes fournisseurs. Un BFR positif signifie que votre trésorerie finance votre activité avant d'être remboursée.",
      },
      {
        question: "Comment calculer son BFR ?",
        answer: "Additionnez vos stocks et vos créances clients, puis soustrayez vos dettes fournisseurs. Exemple belge : une agence de communication à Liège avec 5 200 € de stocks, 68 000 € de créances et 11 500 € de dettes fournisseurs obtient un BFR de 61 700 €.",
      },
      {
        question: "Un BFR négatif est-il bon ou mauvais ?",
        answer: "Un BFR négatif est généralement un avantage : vous encaissez vos clients avant de payer vos fournisseurs. C'est typique des commerces à paiement comptant et des abonnements prépayés. Attention : un BFR négatif artificiel peut signaler une pression excessive sur les fournisseurs.",
      },
      {
        question: "Pourquoi mon BFR augmente quand mon chiffre d'affaires croît ?",
        answer: "La croissance consomme mécaniquement plus de trésorerie : plus de stocks à financer, plus de créances en attente. C'est le « cash trap » de la croissance. Une TPE qui double son CA sans anticiper l'augmentation de son BFR peut se retrouver en tension de trésorerie malgré une activité florissante.",
      },
      {
        question: "Quelle différence entre BFR et trésorerie ?",
        answer: "Le BFR mesure le besoin de financement du cycle d'exploitation. La trésorerie nette est la différence entre le fonds de roulement (capacité de financement structurelle) et le BFR. Une entreprise peut avoir un BFR élevé mais une bonne trésorerie si ses capitaux permanents sont suffisants — et inversement.",
      },
    ],
    ctaText: "Un expert MFinances analyse votre BFR avec vous — gratuitement",
    ctaDescription: "Premier échange offert, sans engagement.",
    ctaLink: "/contact/#form",
    ctaLabel: "Parler à un expert",
  },
  "bfr-recrutement-impact-tresorerie": {
    "hideGeoFaqs": true,
    "singleToc": true,
    "sections": [
      {
        "heading": "Recrutement : distinguer coût, BFR et besoin de trésorerie",
        "paragraphs": [
          "Avant d'engager un salarié dans une TPE belge, il faut tester deux questions différentes : la contribution attendue couvre-t-elle son coût et l'entreprise peut-elle financer le délai avant les premiers encaissements ? Un salaire supplémentaire augmente les sorties de trésorerie, mais ne fait pas automatiquement augmenter le BFR comptable du même montant. Le BFR simplifié correspond aux stocks plus créances clients moins dettes fournisseurs. Une embauche peut accroître ces postes si elle accompagne davantage d'activité ; équipement et pertes de démarrage relèvent aussi d'autres besoins de financement.",
          "Cette distinction évite d'additionner un budget salarial et des créances déjà prises en compte sans expliquer le modèle. Un poste administratif peut améliorer la facturation et réduire les retards clients ; son effet sur le BFR peut alors être favorable tout en ajoutant un coût fixe. Un commercial peut générer des ventes nouvelles mais des recettes différées. Un technicien peut débloquer la production avec un besoin supplémentaire de stocks. Pour poser les repères comptables avant l'embauche, voyez [comment calculer son besoin en fonds de roulement](/blog/tresorerie/bfr-definition-formule-tpe/).",
          "L'objectif n'est pas de rendre le recrutement impossible, mais de choisir une date et un financement cohérents. La décision doit préciser salaire, calendrier de montée en charge, capacité disponible et hypothèses de règlement clients. Les exemples ci-dessous sont fictifs ; ce ne sont ni des cas MFinances vérifiés ni des barèmes belges. Le [DAF externalisé et ses missions de décision](/blog/daf-externalise/daf-externalise-definition/) peut aider à comparer les scénarios et à documenter les raisons d'une embauche immédiate, progressive ou différée."
        ]
      },
      {
        "heading": "Évaluer le coût employeur belge sans coefficient universel",
        "paragraphs": [
          "Demandez au secrétariat social une estimation propre au poste : salaire brut, statut, commission paritaire, temps de travail, cotisations, avantages, assurances et obligations sectorielles. Le net versé au salarié n'est pas le coût total de l'employeur. À l'inverse, un multiplicateur unique de 1,33 ne décrit pas tous les dossiers. Les réductions éventuelles de cotisations ne doivent être intégrées que si leurs conditions sont vérifiées. Les [instructions administratives de l'ONSS](https://www.socialsecurity.be/employer/instructions/dmfa/fr/latest/instructions.html) permettent de retrouver les règles applicables, à compléter avec une simulation professionnelle.",
          "Le pécule de vacances, une éventuelle prime de fin d'année et certains avantages peuvent créer des échéances concentrées. Il faut distinguer budget annualisé et dates effectives de paiement, pour ne pas compter deux fois une provision et sa sortie bancaire. Ajoutez équipement, recrutement, formation et temps de supervision. Une partie de ces coûts se présente une seule fois ; une autre revient mensuellement. Le coût du temps du dirigeant peut être important économiquement sans produire une nouvelle facture bancaire : conservez cette différence dans l'analyse.",
          "Dans notre cas pédagogique, le salaire brut proposé est de 3 000 € et le budget employeur mensuel complet retenu est de 4 500 €, sur hypothèse à valider. Ce montant n'est pas obtenu en appliquant un taux officiel uniforme. On retient aussi 3 000 € d'équipement initial. Si certaines charges annuelles sont incluses dans les 4 500 € moyens, on les redistribue à leur calendrier réel pour le prévisionnel. Cette vérification transforme une estimation salariale en plan de paiement utilisable, plutôt qu'en approximation rassurante."
        ]
      },
      {
        "heading": "Exemple : quatre mois entre embauche et recettes stabilisées",
        "paragraphs": [
          "Imaginons une société de services à Namur qui emploie un technicien supplémentaire. Sa contribution attendue, après coûts variables mais avant coût du nouveau poste, est de 1 500 € au premier mois, 3 000 € au deuxième, puis 6 000 € aux troisième et quatrième mois. Le coût du poste reste 4 500 € par mois. Les résultats additionnels simplifiés sont donc moins 3 000 €, moins 1 500 €, plus 1 500 € et plus 1 500 €. Leur cumul à quatre mois est moins 1 500 €, avant amortissement éventuel de l'équipement et autres éléments exclus.",
          "Pour illustrer le financement, supposons que les flux nets liés aux prestations arrivent deux mois après les dépenses variables correspondantes. C'est une hypothèse simplifiée de calendrier, pas une assimilation automatique entre marge et encaissement. Les contributions nettes encaissées des quatre premiers mois sont alors 0 €, 0 €, 1 500 € et 3 000 €. En déduisant chaque mois les 4 500 € du poste et les 3 000 € d'équipement au premier mois, les flux additionnels valent moins 7 500 €, moins 4 500 €, moins 3 000 € et moins 1 500 €.",
          "Le besoin cumulé atteint ainsi 16 500 € à la fin du quatrième mois dans ce modèle. Au cinquième mois, 6 000 € de flux contributifs encaissés face à 4 500 € de coût laissent 1 500 € ; le déficit cumulé commence à diminuer. Pour prendre une décision réelle, remplacez cette simplification par les factures, paiements variables, flux de paie et taxes datés. Notre [accompagnement en trésorerie prévisionnelle](/services/tresorerie/) aide à intégrer le recrutement à l'ensemble de l'entreprise, plutôt qu'à une simulation isolée du seul poste."
        ]
      },
      {
        "heading": "Tester retard client, activité plus lente et financement",
        "paragraphs": [
          "Le scénario de base n'est pas suffisant. Si la montée en charge prend un mois supplémentaire, les sorties salariales restent présentes tandis que les recettes attendues sont plus faibles ou plus tardives. Si un client important retarde son paiement, l'entreprise supporte aussi ce décalage. Construisez une [prévision de trésorerie glissante sur treize semaines](/blog/tresorerie/anticiper-flux-tresorerie/) avec le point bas bancaire, puis prolongez l'analyse si le délai de récupération dépasse l'horizon. Les nouveaux encaissements ne doivent pas faire oublier les fournisseurs, échéances fiscales et salaires de l'équipe existante.",
          "Avec 20 000 € disponibles et un besoin additionnel simplifié de 16 500 €, il reste seulement 3 500 € avant les autres variations de trésorerie. Cela ne constitue pas automatiquement un feu vert. Si une échéance existante de 8 000 € arrive au même moment, la réserve est insuffisante. À l'inverse, des acomptes clients réellement acceptés peuvent réduire le besoin. La décision dépend donc d'engagements datés et de marges de sécurité explicites. Un ratio « deux fois le coût de recrutement » n'offre aucune garantie universelle de sécurité.",
          "Les pistes de financement peuvent inclure un apport, une ligne de crédit confirmée ou un décalage de l'achat d'équipement. Elles comportent conditions, coûts et contraintes. Les aides ou réductions liées au recrutement doivent être vérifiées pour la région, le profil et la période concernés ; ne les traitez pas comme acquises avant confirmation. Le [BFR présenté dans un dossier de crédit bancaire](/blog/tresorerie/bfr-dossier-bancaire-credit-tpe/) permet d'expliquer le besoin, sa durée et sa résorption sans masquer les hypothèses défavorables."
        ]
      },
      {
        "heading": "Mesurer le retour et décider après l'embauche",
        "paragraphs": [
          "Le point mort du poste correspond à la contribution mensuelle nécessaire pour couvrir son coût récurrent. Ici, 4 500 € de contribution couvrent 4 500 € de coût. Avec un taux de contribution de 60 %, il faut 7 500 € de chiffre d'affaires additionnel dans un modèle constant : 4 500 ÷ 0,60. Le montant ne constitue pas un objectif commercial valable pour tous les secteurs. Il suppose notamment que les capacités, tarifs et coûts variables utilisés dans le calcul correspondent bien aux prestations réellement vendues.",
          "Le délai de récupération ne se calcule pas en divisant les dépenses de démarrage par le chiffre d'affaires futur. Il faut une contribution nette après le coût du poste et tenir compte de la montée en charge. Si le déficit bancaire additionnel atteint 16 500 € puis se réduit de 1 500 € mensuels constants, il faudrait onze mois supplémentaires pour le résorber dans cette hypothèse très simple. Une variation des recettes, un impayé ou un coût additionnel modifie immédiatement ce délai. Il ne s'agit donc pas d'une promesse de rentabilisation à une date fixe.",
          "Après l'embauche, comparez chaque mois contribution prévue, contribution réelle, heures facturables et encaissements. Repérez les causes des écarts : formation, absence de commandes, tarifs insuffisants ou délais clients. Le [pilotage de votre rentabilité](/services/controle-de-gestion/) complète le suivi bancaire pour comprendre si le poste crée la valeur espérée. Une simulation utile reste un document vivant : elle permet d'ajuster la facturation, l'organisation et les décisions suivantes avec des éléments mesurables, sans attribuer au salarié seul un problème provenant du modèle commercial."
        ]
      }
    ],
    "ctaText": "Faites le point sur votre situation",
    "ctaDescription": "Un premier échange pour identifier vos priorités financières.",
    "ctaLink": "/contact/#form",
    "ctaLabel": "Parler à un expert"
  },
  "seuil-de-rentabilite-multi-services": {
    showCockpit: true,
    sections: [
      {
        paragraphs: [
          "Vous avez calculé votre seuil de rentabilité. Vous atteignez le chiffre. Vous pensez être dans le vert.",
          "Pourtant, quelque chose cloche. La trésorerie reste tendue. Certains mois sont difficiles sans que vous compreniez pourquoi. Et cette sensation persistante que vous travaillez beaucoup — pour un résultat qui ne reflète pas l'effort fourni.",
          "Voici ce que personne ne vous dit : le seuil de rentabilité global d'une entreprise multi-services est une moyenne. Et comme toute moyenne, il peut masquer des réalités très différentes selon les lignes qui le composent.",
          "Un service ultra-rentable peut compenser un autre qui, lui, ne couvre même pas ses coûts directs. Résultat : votre chiffre global semble sain — mais une partie de votre activité vous coûte de l'argent en silence. C'est ce qu'on appelle l'angle mort de rentabilité.",
          "Dans cet article, vous allez comprendre pourquoi le calcul classique ne suffit pas dès que vous avez plusieurs offres — et comment utiliser notre Cockpit de Rentabilité pour voir, en moins de 60 secondes, quelle ligne porte votre business et laquelle le pèse.",
        ],
      },
      {
        heading: "Pourquoi le seuil de rentabilité classique ne fonctionne plus avec plusieurs services",
        paragraphs: [
          "Le seuil de rentabilité classique repose sur une formule simple : Charges fixes / Taux de marge sur coûts variables. Résultat : le chiffre d'affaires minimum à atteindre pour ne pas perdre d'argent.",
          "Cette formule est parfaite quand vous vendez un seul produit ou service à prix fixe. Elle devient trompeuse dès que votre offre se diversifie. Pourquoi ? Parce qu'elle suppose que chaque euro de CA contribue de la même façon à couvrir vos charges fixes — ce qui est rarement vrai.",
          "Exemple : un cabinet de conseil qui vend à la fois des formations (marge 70 %) et des audits ponctuels (marge 30 %) ne peut pas utiliser le même taux pour l'ensemble de son activité sans fausser le calcul.",
        ],
      },
      {
        heading: "L'effet de mix : la variable que personne ne surveille",
        paragraphs: [
          "L'effet de mix, c'est l'impact du changement de composition de vos ventes sur votre rentabilité globale. Si vous vendez davantage de votre service à faible marge ce mois-ci, votre seuil de rentabilité réel monte — même si votre CA est identique.",
          "Concrètement : vous pouvez atteindre votre point mort théorique et pourtant terminer le mois avec moins de cash qu'attendu. C'est l'effet de mix en action. Pour un dirigeant de TPE, ne pas comprendre cet effet, c'est naviguer avec un tableau de bord qui affiche une vitesse moyenne — sans voir que deux roues tournent à 200 km/h et deux autres à 40 km/h.",
        ],
      },
      {
        heading: "La méthode MSCV : calculer votre point mort quand vous avez plusieurs offres",
        paragraphs: [
          "La Marge Sur Coûts Variables (MSCV) est la part de chaque euro encaissé qui reste disponible pour couvrir vos charges fixes, après déduction des coûts directement liés à la production ou à la livraison du service.",
          "Quand vous avez plusieurs services, vous calculez cette marge pour chacun — puis vous pondérez par le poids de chaque service dans votre CA total. Vous obtenez un taux de marge pondéré, qui reflète la réalité de votre mix actuel.",
          "La formule du seuil de rentabilité devient alors : Charges fixes totales / Taux de marge pondéré = CA minimum à atteindre, compte tenu de votre mix actuel.",
        ],
      },
      {
        heading: "Exemple concret — 3 services",
        paragraphs: [],
        table: {
          headers: ["Service", "CA mensuel", "Marge", "Poids"],
          rows: [
            ["Service A (Formations)", "4 000 €", "70 %", "40 %"],
            ["Service B (Conseil)", "4 000 €", "55 %", "40 %"],
            ["Service C (Audits ponctuels)", "2 000 €", "30 %", "20 %"],
          ],
        },
      },
      {
        paragraphs: [
          "Taux pondéré = (70 % × 0,40) + (55 % × 0,40) + (30 % × 0,20) = 28 % + 22 % + 6 % = 56 %. Charges fixes : 5 000 €/mois. Seuil de rentabilité = 5 000 € / 56 % = 8 929 €/mois.",
          "⚠ Si le mix change (moins de formations, plus d'audits) : Nouveau taux pondéré = 48 % → Nouveau seuil = 10 417 €/mois. Le même CA peut ne plus suffire — simplement parce que le mix a évolué.",
        ],
      },
      {
        heading: "La contribution par service : identifier qui porte le business",
        paragraphs: [
          "Au-delà du seuil global, la vraie question est : quelle part de vos charges fixes chaque service contribue-t-il à couvrir ? Calculez, pour chaque service : Marge dégagée / Total des marges × 100. Vous obtenez le taux de contribution de chaque ligne.",
          "Un service qui représente 40 % de votre CA mais seulement 15 % de votre marge totale est un signal d'alerte. Il génère du volume mais pas de valeur. C'est l'angle mort qui pèse sur votre rentabilité — et qui est souvent invisible sans cet outil.",
        ],
      },
      {
        heading: "Ce que votre angle mort révèle sur votre pilotage",
        paragraphs: [
          "Découvrir un angle mort de rentabilité n'est pas une mauvaise nouvelle. C'est une information stratégique que la plupart de vos concurrents n'ont pas.",
          "Elle vous permet de prendre trois types de décisions concrètes : repriser ce service pour le rendre contributif, en réduire le volume pour concentrer votre énergie sur les lignes qui portent, ou l'éliminer si sa contribution nette est négative ou nulle.",
          "Ces décisions ont un impact direct sur votre trésorerie, votre capacité d'investissement et votre tranquillité d'esprit. Un dirigeant qui connaît ses marges par service ne pilote plus à l'aveugle — il pilote avec confiance.",
          "C'est précisément ce que nous construisons avec chaque client MFinances dans le cadre de nos forfaits [contrôle de gestion](/services/controle-de-gestion/) : un tableau de bord de pilotage de votre rentabilité visible, compréhensible et actionnable — chaque mois.",
        ],
        relatedLinks: [
          { text: "Découvrir notre contrôle de gestion pour TPE", link: "/services/controle-de-gestion/" },
          { text: "À lire aussi : le contrôle de gestion, c'est quoi ?", link: "/blog/controle-de-gestion/controle-gestion-tpe-definition/" },
          { text: "Diagnostic financier gratuit", link: "/diagnostic/" },
        ],
      },
    ],
    faq: [
      {
        question: "Comment calculer le seuil de rentabilité quand on a plusieurs produits ?",
        answer: "Calculez la marge sur coûts variables de chaque service séparément, puis pondérez par le poids de chaque service dans votre CA total. Divisez vos charges fixes totales par ce taux pondéré. Résultat : votre point mort réel, tenant compte de votre mix commercial actuel. Notre Cockpit de Rentabilité réalise ce calcul automatiquement.",
      },
      {
        question: "Qu'est-ce que la marge sur coûts variables pondérée ?",
        answer: "C'est la moyenne pondérée des marges de chaque service, où chaque marge est multipliée par le poids de ce service dans le CA total. Elle reflète la rentabilité réelle de votre mix d'activité — contrairement à une simple moyenne arithmétique qui ignorerait la composition de vos ventes.",
      },
      {
        question: "Mon seuil de rentabilité change-t-il si je vends plus d'un service que d'un autre ?",
        answer: "Oui — c'est l'effet de mix. Si vous vendez davantage d'un service à faible marge, votre taux pondéré baisse et votre seuil monte. Vous pouvez atteindre le même CA qu'un bon mois et pourtant être moins rentable. C'est pourquoi surveiller son mix est aussi important que surveiller son chiffre d'affaires.",
      },
      {
        question: "Comment savoir si un de mes services pèse sur ma rentabilité ?",
        answer: "Calculez sa marge contributive (CA du service × taux de marge) et divisez-la par la marge totale de l'entreprise. Si ce ratio est très inférieur à son poids dans le CA, c'est un signal d'alerte. Un service qui représente 35 % du CA mais seulement 12 % de la marge est un angle mort à corriger en priorité.",
      },
      {
        question: "Un expert-comptable peut-il m'aider à analyser ma rentabilité par service ?",
        answer: "Oui — c'est précisément le rôle du contrôle de gestion, l'un des services différenciants de MFinances. Nous construisons avec chaque client un tableau de bord de pilotage qui rend visible la rentabilité par ligne d'activité, chaque mois. C'est intégré dans nos forfaits dès l'offre Premium.",
      },
    ],
    ctaText: "Un expert MFinances analyse votre rentabilité avec vous",
    ctaDescription: "Premier échange offert — sans engagement.",
    ctaLink: "/contact/#form",
    ctaLabel: "Prendre rendez-vous",
  },

  "frais-professionnels-deductibles-belgique": {
    conversionCta: {
      line: "Vos frais tiendraient-ils face à un contrôle ? Testez-les en trois minutes.",
      question: "Vos frais professionnels sont-ils défendables ?",
      answer: "Trente postes analysés, verdict immédiat sur ce qui passe et ce qui ne passe pas en charges.",
      secondary: { text: "Frais défendables", link: "/frais-defendables/" },
    },
    heroCta: { text: "Vérifier si ce frais est défendable", link: "/frais-defendables/" },
    sections: [
      {
        heading: "La vraie question n'est pas « qu'est-ce qui est déductible ? »",
        paragraphs: [
          "Quels frais sont réellement défendables en Belgique — et lesquels peuvent fragiliser votre dossier ? La vraie question n'est pas « qu'est-ce qui est déductible ? » C'est : ce frais est-il cohérent, justifiable et défendable en cas de contrôle ?",
          "En Belgique, un frais professionnel peut être légalement déductible et pourtant difficile à défendre sans la bonne documentation. L'administration fiscale ne vérifie pas seulement la loi — elle vérifie la cohérence globale de votre dossier : usage réel, justificatifs, proportionnalité, logique d'ensemble.",
          "Ce guide couvre les 30 catégories de frais les plus fréquentes pour les indépendants (IPP) et les dirigeants de société (ISOC). Pour chaque frais, nous précisons le régime légal, ce que le fisc vérifie concrètement, et comment défendre votre déduction.",
        ],
        relatedLinks: [
          { text: "Comment défendre un frais mixte", link: "/blog/fiscalite-belgique/frais-mixtes-belgique/" },
        ],
      },
      {
        heading: "Les trois niveaux de lecture d'un frais professionnel",
        paragraphs: [
          "Avant d'analyser frais par frais, comprendre la logique globale du contrôle fiscal belge.",
          "🟢 Défendable — cohérent, bien justifié, solide en cas de contrôle. La déduction peut être maintenue sans risque si la documentation est en ordre.",
          "🟡 À encadrer — des éléments manquent pour déduire sereinement. Avec la bonne méthode de ventilation et les justificatifs appropriés, la déduction peut être sécurisée.",
          "🔴 Zone sensible — ce frais peut fragiliser l'ensemble de votre dossier fiscal. Ne pas déduire sans analyse experte préalable.",
        ],
        ctaInline: { text: "Vérifier où se situe votre frais avec l'outil Frais Défendables", link: "/frais-defendables/" },
      },
      {
        heading: "Les principales catégories de frais professionnels — avec leur niveau de sensibilité fiscale",
        paragraphs: [],
      },
      {
        subheading: "Frais de mobilité",
        paragraphs: [
          "La voiture de société est le poste le plus complexe et le plus surveillé du dossier fiscal d'un dirigeant belge. Sa déductibilité dépend des émissions CO₂ du véhicule et de la date d'acquisition — le taux n'est pas fixe et évolue dans le temps. Si le véhicule est mis à disposition du dirigeant à des fins privées, un Avantage de Toute Nature (ATN) doit être calculé et déclaré à l'IPP. Un véhicule sans ATN déclaré constitue un risque fiscal majeur.",
          "Le carburant est déductible en corrélation directe avec le taux de déductibilité du véhicule. Le parking professionnel est déductible à 100% si le lien avec un déplacement professionnel est documenté. Le vélo électrique bénéficie d'un régime fiscal généralement favorable — à vérifier selon les modalités exactes de mise à disposition.",
        ],
      },
      {
        subheading: "Frais de représentation",
        paragraphs: [
          "Les repas d'affaires sont déductibles à 69% (art. 53, 7° CIR). Ce taux s'applique à la totalité de la dépense, y compris les boissons alcoolisées. Pour que la déduction soit défendable, la note du repas doit mentionner l'identité des convives et l'objet professionnel de la rencontre. Sans cette note, la déduction est fragile même si la souche TVA est disponible.",
          "Les cadeaux clients sont déductibles à 50% (art. 53, 1° CIR). La TVA n'est pas récupérable si le cadeau dépasse 50 EUR HTVA par bénéficiaire et par an. Un cadeau à la famille du dirigeant sans lien professionnel constitue un Avantage de Toute Nature.",
        ],
      },
      {
        subheading: "Frais de bureau",
        paragraphs: [
          "Le bureau à domicile est déductible si une pièce est réellement dédiée à l'activité professionnelle. Méthode standard : m² bureau ÷ m² total logement × charges éligibles (loyer ou valeur locative, énergie, assurance, entretien). Cette méthode doit être documentée et appliquée de manière cohérente d'un exercice à l'autre.",
          "Pour une société, le dirigeant propriétaire peut sous-louer une partie de son logement à la société. Ce loyer est déductible dans la limite de 5/3 du revenu cadastral indexé net imposable — au-delà, requalification en rémunération.",
        ],
      },
      {
        subheading: "Frais d'équipement et de téléphonie",
        paragraphs: [
          "Il n'existe pas de taux légal fixe pour la déduction du téléphone en Belgique. Un taux de 100% sur une ligne personnelle est statistiquement incompatible avec un usage privé réel. Si vous utilisez une ligne sociétaire dédiée, la déductibilité est totale et la discussion disparaît — c'est la solution la plus simple et la plus protectrice.",
          "L'ordinateur est déductible à 100% si l'usage est exclusivement professionnel. En cas d'usage mixte, une ventilation justifiée est nécessaire.",
        ],
      },
      {
        heading: "Les 6 erreurs les plus fréquentes en matière de frais professionnels",
        paragraphs: [],
        list: [
          "Déduire les amendes et pénalités — exclusion absolue par l'art. 53, 2° CIR, sans exception possible.",
          "Passer des frais de sport ou fitness en frais professionnels — systématiquement rejeté par l'administration belge.",
          "Déduire des vêtements classiques (costume, tailleur, chaussures de ville) — non déductibles selon la jurisprudence constante.",
          "Omettre la fiche 281.50 pour les sous-traitants — risque de cotisation spéciale de 100% sur le montant.",
          "Passer un véhicule privé en charges sociétaires sans structure adaptée — DNA quasi certaine.",
          "Croire qu'un pourcentage « habituel » suffit à justifier un frais — un repère pratique n'est pas une norme légale. Ce qui compte, c'est la cohérence entre le pourcentage revendiqué et l'usage réel.",
        ],
      },
      {
        heading: "Vérifiez si vos frais sont défendables",
        paragraphs: [
          "Utilisez l'outil gratuit Frais Défendables pour analyser votre dépense en 3 questions et obtenir un premier niveau de lecture : défendable, à encadrer, ou zone sensible.",
        ],
        ctaInline: { text: "Vérifier si ce frais est défendable", link: "/frais-defendables/" },
      },
    ],
    faq: [
      { question: "Dans quelles conditions un repas au restaurant est-il réellement défendable ?", answer: "Un repas d'affaires est défendable si vous conservez la souche TVA et rédigez une note mentionnant l'identité des convives et l'objet professionnel de la rencontre. La déductibilité est plafonnée à 69% (art. 53, 7° CIR). Sans note rédigée, la déduction peut être rejetée intégralement même avec la souche TVA." },
      { question: "Quel niveau de déduction est défendable pour un téléphone professionnel en Belgique ?", answer: "Il n'existe pas de pourcentage légal fixé pour la déduction du téléphone en Belgique. La part professionnelle déductible dépend de l'usage réel et doit pouvoir être justifiée au regard de la nature de l'activité." },
      { question: "Une voiture de société est-elle toujours défendable fiscalement ?", answer: "Non. La déductibilité dépend des émissions CO₂ et de la date d'acquisition. Si le dirigeant utilise le véhicule à des fins privées, un ATN doit être calculé et déclaré à l'IPP. Un véhicule sans ATN déclaré constitue un risque fiscal majeur." },
      { question: "Comment défendre un frais mixte en Belgique ?", answer: "Pour défendre un frais mixte, vous devez établir une méthode de ventilation documentée et cohérente avec la nature réelle de votre activité, appliquée de manière constante d'un exercice à l'autre." },
      { question: "Quels frais sont refusés systématiquement par le fisc belge ?", answer: "Amendes et pénalités (art. 53, 2° CIR, jamais déductibles), frais de sport personnels, vêtements classiques (costumes, tailleurs), repas de midi sans déplacement professionnel avéré." },
      { question: "Qu'est-ce que la fiche 281.50 et quand est-elle obligatoire ?", answer: "Obligatoire pour toute rémunération versée à des tiers indépendants dépassant 250 EUR par bénéficiaire et par an. Absence = cotisation spéciale de 100% sur le montant versé." },
    ],
    ctaText: "Besoin d'un avis clair sur vos frais ?",
    ctaDescription: "MFinances vous aide à sécuriser vos dépenses professionnelles — premier échange gratuit.",
    ctaLink: "/contact/#form",
    ctaLabel: "Parler à un expert",
  },

  "frais-mixtes-belgique": {
    heroCta: { text: "Vérifier si ce frais est défendable", link: "/frais-defendables/" },
    sections: [
      {
        heading: "La vraie question sur les frais mixtes",
        paragraphs: [
          "La question n'est pas de savoir si vous pouvez déduire ces frais. La vraie question est : ce frais est-il défendable — et votre justification tiendrait-elle face à un contrôleur qui ne connaît pas votre activité ?",
          "En Belgique, les frais mixtes — ceux qui ont à la fois un usage professionnel et un usage privé — sont légaux et courants. Ce qui crée des problèmes, c'est l'absence de méthode documentée pour établir la part professionnelle. Le fisc belge vérifie la cohérence globale du dossier, pas chaque frais isolément. Une méthode de ventilation cohérente et appliquée de manière constante est votre meilleure protection.",
        ],
        relatedLinks: [
          { text: "Guide complet des frais professionnels", link: "/blog/fiscalite-belgique/frais-professionnels-deductibles-belgique/" },
        ],
      },
      {
        heading: "Les quatre frais mixtes les plus contrôlés en Belgique",
        paragraphs: [],
      },
      {
        subheading: "Le téléphone — pas de taux légal fixe",
        paragraphs: [
          "Il n'existe pas de pourcentage universel pour le téléphone en Belgique. La déduction dépend de l'usage réel et de la cohérence de la ventilation. Un repère peut exister en pratique — mais il doit être défendable au regard de votre activité concrète.",
          "Un taux de 100% sur une ligne personnelle est statistiquement incompatible avec un usage mixte réel. Si vous utilisez une ligne sociétaire dédiée, la déductibilité est totale et la discussion disparaît — c'est la solution la plus simple et la plus protectrice.",
        ],
      },
      {
        subheading: "Le bureau à domicile — une méthode, pas un taux standard",
        paragraphs: [
          "La ventilation au prorata de superficie est une base possible, mais elle doit correspondre à un espace réellement dédié et identifiable. Un espace partagé ou occasionnel est beaucoup plus difficile à défendre.",
          "Méthode recommandée : m² bureau ÷ m² total du logement × charges éligibles (loyer ou valeur locative + énergie + assurance + entretien). Exemple : bureau de 15 m² dans un appartement de 100 m² = 15% des charges. Ce pourcentage doit être appliqué de manière constante d'un exercice à l'autre et documenté dans votre dossier fiscal.",
        ],
        ctaInline: { text: "Calculez précisément votre déduction avec notre outil Bureau à domicile", link: "/ressources/calculateur-bureau/" },
      },
      {
        subheading: "L'ordinateur — la part professionnelle doit refléter l'usage réel",
        paragraphs: [
          "La part professionnelle doit refléter l'usage réel. Plus l'usage privé est significatif, plus la justification doit être solide. Un ordinateur familial passé en charges sans documentation constitue un DNA (Dépense Non Admise) dans le chef du dirigeant.",
          "Pour les sociétés, l'achat direct au nom de la société simplifie la déductibilité et peut ouvrir droit à la déduction pour investissement numérique — à vérifier selon les conditions applicables.",
        ],
      },
      {
        subheading: "La voiture — le suivi structuré comme protection principale",
        paragraphs: [
          "La justification de l'usage professionnel est centrale. Un suivi structuré — comme un carnet de route — renforce fortement la défendabilité du frais. Sans suivi, le pourcentage revendiqué doit rester cohérent avec la réalité de l'activité — pas avec ce que « tout le monde fait ».",
          "Un carnet de route numérique (application mobile, relevé GPS) est aujourd'hui la méthode la plus robuste. Sans lui, le fisc peut remettre en cause l'intégralité du pourcentage professionnel revendiqué.",
        ],
      },
      {
        heading: "Ce que le fisc vérifie vraiment sur les frais mixtes",
        paragraphs: [
          "L'administration fiscale belge ne cherche pas un pourcentage parfait. Elle cherche une cohérence entre le pourcentage revendiqué et la nature réelle de l'activité déclarée. Un commercial qui déclare 95% d'usage professionnel pour son téléphone sera moins questionné qu'un administratif qui déclare le même taux.",
          "Le deuxième point de contrôle est la constance : un contribuable qui applique la même méthode chaque année est moins suspect que celui qui change de taux selon l'exercice.",
          "Le troisième point est la proportionnalité globale : si le total des frais mixtes représente une proportion anormalement élevée du chiffre d'affaires, cela déclenche systématiquement un examen plus approfondi de l'ensemble du dossier.",
        ],
      },
      {
        heading: "Conclusion — un frais mixte mal encadré fragilise tout le dossier",
        paragraphs: [
          "Un frais mixte mal encadré ne pose pas seulement un problème isolé. Il peut fragiliser la crédibilité de l'ensemble de votre dossier fiscal — notamment si le contrôleur détecte une tendance à la surdéduction systématique.",
        ],
        ctaInline: { text: "Vérifier la défendabilité de vos frais mixtes", link: "/frais-defendables/" },
      },
    ],
    faq: [
      { question: "Comment justifier la part professionnelle d'un frais mixte en Belgique ?", answer: "Pour un frais mixte, vous devez établir une méthode de ventilation documentée et cohérente avec la nature réelle de votre activité. Voiture : carnet de route ou ventilation justifiée par la nature de l'activité. Téléphone : part professionnelle cohérente avec l'usage réel — il n'existe pas de taux universel. La méthode doit être appliquée de manière constante." },
      { question: "Quel niveau de déduction est défendable pour un téléphone professionnel en Belgique ?", answer: "Il n'existe pas de pourcentage légal fixé. La part professionnelle déductible dépend de l'usage réel et doit pouvoir être justifiée au regard de la nature de l'activité concrète. Un taux de 100% sur une ligne personnelle est statistiquement difficile à défendre." },
      { question: "Comment déduire son bureau à domicile en Belgique ?", answer: "Méthode standard : m² du bureau ÷ m² total du logement × charges éligibles. Une pièce réellement dédiée à l'activité est requise. Un espace partagé ou occasionnel est beaucoup plus difficile à défendre." },
      { question: "Peut-on déduire 100% de l'ordinateur si on l'utilise aussi en privé ?", answer: "Non. En cas d'usage mixte, seule la part professionnelle est déductible. Cette ventilation doit être documentée. Un ordinateur familial passé en charges sans documentation constitue une dépense non admise." },
      { question: "Qu'est-ce qu'un frais mixte mal encadré peut provoquer lors d'un contrôle fiscal ?", answer: "Un frais mixte mal documenté peut fragiliser l'ensemble du dossier fiscal. Si le contrôleur détecte une tendance à la surdéduction systématique, il peut remettre en cause plusieurs exercices simultanément." },
      { question: "La méthode de ventilation peut-elle changer d'une année à l'autre ?", answer: "Non, ou très rarement avec justification. Le fisc vérifie la constance de la méthode. Un contribuable qui change de taux d'une année à l'autre est plus suspect que celui qui applique une méthode cohérente." },
    ],
    ctaText: "Besoin de sécuriser vos frais mixtes ?",
    ctaDescription: "MFinances vous aide à sécuriser vos frais mixtes — premier échange gratuit.",
    ctaLink: "/contact/#form",
    ctaLabel: "Parler à un expert →",
  },

  "calcul-bureau-a-domicile": {
    "hideGeoFaqs": true,
    "singleToc": true,
    "sections": [
      {
        "heading": "Part professionnelle : calcul de gestion et déduction fiscale",
        "paragraphs": [
          "Calculer la part professionnelle d'un bureau à domicile en Belgique consiste à mesurer l'usage réellement lié à l'activité, puis à déterminer quelles dépenses peuvent recevoir cette clé de répartition. Le pourcentage de surface n'est pas une autorisation fiscale automatique. Il doit rester cohérent avec la configuration du logement, l'utilisation des pièces et la nature de chaque facture. Ce guide traite le calcul et sa documentation ; il ne présente pas la location à votre société comme équivalente à une simple déduction de frais personnels.",
          "Le principe des frais professionnels est posé notamment par l'article 49 du CIR 92 : lien avec l'acquisition ou la conservation des revenus imposables et justification de la réalité et du montant des dépenses, selon les conditions légales. Le texte peut être consulté dans le [Code des impôts sur les revenus sur Justel](https://www.ejustice.just.fgov.be/eli/loi/1992/04/10/1992003045/justel). Une pièce clairement dédiée facilite l'explication, mais ne dispense pas des factures. À l'inverse, travailler occasionnellement dans tout le logement ne justifie pas d'en traiter automatiquement toute la surface comme professionnelle.",
          "La bonne démarche sépare trois questions : quelle surface contribue à l'activité, à quelle intensité et quelles dépenses sont concernées ? Le [guide du bureau à domicile pour dirigeants belges](/blog/fiscalite-belgique/bureau-a-domicile/) replace ces questions dans leur contexte. Les exemples suivants sont fictifs et n'ont pas valeur de position administrative. Ils montrent un raisonnement reproductible, pas un pourcentage accepté d'avance par le fisc. Si votre activité, votre bail ou votre situation immobilière présente une particularité, faites valider la méthode avant d'appliquer les montants."
        ]
      },
      {
        "heading": "Mesurer les surfaces et justifier les pondérations",
        "paragraphs": [
          "Commencez par un plan daté et des mesures cohérentes. Notez la surface de chaque pièce et son affectation : bureau dédié, chambre privée, séjour mixte, rangement ou circulation. Ne changez pas le dénominateur uniquement pour obtenir un résultat plus favorable. Si vous excluez certaines surfaces ou appliquez une pondération, expliquez pourquoi et employez la même convention pour la partie professionnelle et l'ensemble du logement. Les photos doivent montrer l'utilisation réelle sans exposer inutilement les informations personnelles des habitants ou des clients.",
          "Le calculateur MFinances utilise des pondérations de 100 % pour les pièces de vie ou de bureau, 80 % pour les pièces mansardées et 20 % pour les caves ou greniers non aménagés. Ce sont des paramètres de la méthode du calculateur, pas des coefficients fiscaux officiels ni une garantie d'acceptation. Les appliquer mécaniquement à une cave aménagée en véritable atelier serait discutable. Il faut d'abord qualifier l'espace réel. Les pièces de circulation, les surfaces difficilement mesurables et les usages partagés exigent également une justification propre au dossier.",
          "La formule est : somme des surfaces multipliées par leur pondération et leur usage professionnel, divisée par la somme des surfaces pondérées. Un bureau de 12 m² utilisé exclusivement pour l'activité contribue pour 12 m² si sa pondération est de 100 %. Un séjour de 25 m² retenu à 10 % professionnel contribue pour 2,5 m². Le [calculateur de part professionnelle du logement](/ressources/calculateur-bureau/) facilite cette opération ; le rapport constitue une pièce de méthode à conserver, sans remplacer les justificatifs ni une appréciation fiscale."
        ]
      },
      {
        "heading": "Exemple complet : appartement de 90 m² à Bruxelles",
        "paragraphs": [
          "Prenons un appartement fictif de 90 m² dont toutes les surfaces sont pondérées à 100 %. Le bureau dédié mesure 12 m² ; le séjour mesure 25 m² et son usage professionnel documenté est estimé à 10 % ; les 53 m² restants sont privés. La surface professionnelle retenue vaut 12 + 25 × 0,10 = 14,5 m². Le pourcentage exact est 14,5 ÷ 90 × 100 = 16,111… %. Arrondissez à la fin du calcul, et conservez les valeurs détaillées pour rendre le résultat contrôlable.",
          "Supposons ensuite 1 200 € de dépenses annuelles d'assurance habitation et 2 400 € d'énergie, auxquelles la même clé serait pertinente après examen. Leur total de 3 600 € donne une allocation de 580 € : 3 600 × 14,5 ÷ 90. Ce calcul est une estimation de répartition, pas encore une déduction validée. Une activité très énergivore ou une pièce presque jamais chauffée peut nécessiter une autre méthode pour l'énergie. Les factures concernées, leur période et l'identité de la personne qui les supporte doivent être vérifiées.",
          "Internet illustre la limite de la surface. Un abonnement de 600 € annuels peut être utilisé professionnellement bien davantage que 16,111 % tout en servant aussi à la famille. Il faut apprécier un usage distinct et défendable ; le rapport des mètres carrés n'est pas nécessairement la clé adaptée. De même, une dépense dédiée exclusivement au bureau peut relever d'une analyse différente d'une charge générale du logement. Ne cumulez pas une prise en charge intégrale et une quote-part de la même facture : cela créerait un double compte."
        ]
      },
      {
        "heading": "Pièce mixte, locataire et dirigeant de société",
        "paragraphs": [
          "Dans une pièce mixte, documentez l'organisation réelle : horaires de travail, espace dédié, équipements, rendez-vous et usage privé. Un rapport « heures professionnelles divisées par heures totales » peut éclairer le dossier, mais il ne suffit pas toujours à établir la part de la pièce effectivement réservée à l'activité. Une table utilisée pour une tâche ponctuelle ne transforme pas le séjour entier en bureau. L'article sur [la part professionnelle d'une pièce à usage mixte](/blog/fiscalite-belgique/piece-usage-mixte-bureau/) aide à formuler les hypothèses et à éviter les pourcentages présentés comme automatiques.",
          "Pour un locataire, le bail et l'accord du propriétaire sont essentiels avant d'envisager un usage professionnel ou une sous-location. Les conséquences pour le bailleur et les restrictions contractuelles ne disparaissent pas parce qu'un calcul de surface est correct. Pour un dirigeant de société, distinguez ses dépenses personnelles, une éventuelle prise en charge justifiée et un véritable loyer. La société et la personne physique sont deux contribuables différents. Le [guide de la sous-location professionnelle à une société](/blog/fiscalite-belgique/locataire-societe-sous-location-loyer/) traite ce montage séparément du simple calcul de quote-part.",
          "Un propriétaire dirigeant qui loue un espace à sa société doit aussi examiner les règles applicables aux revenus immobiliers et la requalification éventuelle d'une partie du loyer. Ce mécanisme ne se résume pas à « surface multipliée par loyer de marché ». Les taxes et charges ne reçoivent pas toutes nécessairement le même traitement. Notre [accompagnement en fiscalité](/services/fiscalite/) permet de vérifier la qualification avant de chiffrer une économie. Le présent exemple ne recommande ni une indemnité forfaitaire ni un bail sans examen des conditions du dossier."
        ]
      },
      {
        "heading": "Constituer un dossier et actualiser le calcul",
        "paragraphs": [
          "Conservez le plan, les mesures, les pondérations expliquées, les photographies utiles et les factures. Ajoutez une note qui décrit votre activité, l'utilisation de chaque espace et la raison des clés appliquées. Les paiements prouvent que la dépense a été supportée ; ils ne prouvent pas, à eux seuls, son lien professionnel. Si le logement est partagé, vérifiez qui paie réellement les charges et évitez de déduire une facture déjà remboursée. Une méthode lisible et proportionnée est plus utile qu'un résultat maximal impossible à expliquer.",
          "Actualisez le calcul après un déménagement, un changement de pièce ou une modification importante de l'activité. Pour un changement en cours d'année, examinez les périodes concernées au lieu d'appliquer le nouveau pourcentage à douze mois complets. Exemple : une dépense annuelle de 1 200 € répartie à 10 % pendant six mois et 20 % pendant six mois donne 180 € dans un prorata temporel simple, sous réserve que la dépense se répartisse effectivement de cette façon. Des relevés réels sont préférables lorsqu'ils permettent une allocation plus précise.",
          "Enfin, ne présentez pas la quote-part comme une économie d'impôt certaine. Une dépense professionnellement allouée de 580 € n'est pas un remboursement de 580 €. L'effet fiscal dépend de la déductibilité, du contribuable, de sa base imposable et de son taux applicable. Une simulation théorique à 25 % donnerait 145 €, mais ce n'est pas une promesse et elle ne tient pas compte des particularités individuelles. Le résultat utile du calcul est d'abord une allocation expliquée, documentée et susceptible d'être revue avec votre conseiller."
        ]
      }
    ],
    "ctaText": "Faites le point sur votre situation",
    "ctaDescription": "Un premier échange pour identifier vos priorités financières.",
    "ctaLink": "/contact/#form",
    "ctaLabel": "Parler à un expert"
  },
  "piece-usage-mixte-bureau": {
    sections: [
      {
        paragraphs: [
          "Votre table de cuisine devient bureau le matin. Votre salon se transforme en salle de réunion le jeudi. Vous n'avez pas de pièce dédiée exclusivement à votre activité — et vous pensez que vous ne pouvez rien déduire. C'est faux. Le [calcul détaillé de la part professionnelle du bureau à domicile](/blog/fiscalite-belgique/calcul-bureau-a-domicile/) complète cette analyse des usages mixtes.",
          "L'administration fiscale belge accepte les déductions basées sur un usage mixte, à condition que cet usage soit réel, habituel et documentable. Une pièce utilisée 4 heures sur 8 à des fins professionnelles contribue à hauteur de 50 % de sa surface pondérée à votre part professionnelle.",
        ],
        relatedLinks: [
          { text: "Guide complet bureau à domicile", link: "/blog/fiscalite-belgique/bureau-a-domicile/" },
          { text: "méthode de calcul de la part professionnelle", link: "/blog/fiscalite-belgique/calcul-bureau-a-domicile/" },
        ],
      },
      {
        heading: "Qu'est-ce qu'un usage mixte reconnu ?",
        paragraphs: [
          "Une pièce est considérée à usage mixte lorsqu'elle est utilisée à la fois à des fins professionnelles et privées. L'administration l'accepte si l'usage professionnel est régulier (pas seulement occasionnel), effectif (réel et proportionné à votre activité) et justifiable (vous pouvez l'expliquer et le documenter).",
          "Un salon où vous recevez des clients trois fois par semaine répond à ces critères. Un salon où vous consultez vos emails depuis le canapé le soir, non.",
        ],
      },
      {
        heading: "La méthode temporelle : comment estimer le pourcentage",
        paragraphs: [
          "La méthode la plus défendable : vous estimez le rapport entre heures d'usage professionnel et heures totales d'occupation de la pièce.",
        ],
      },
      {
        subheading: "Exemples chiffrés par type de pièce",
        paragraphs: [],
        list: [
          "Salon : 8h de présence quotidienne en semaine, dont 3h de travail → 37,5 % d'usage pro",
          "Cuisine : 1h30 de travail le matin sur 4h d'occupation → environ 37,5 %",
          "Chambre principale : aucun usage professionnel → 0 %",
        ],
      },
      {
        subheading: "La règle de prudence",
        paragraphs: [
          "Pour les pièces mixtes, retenez un pourcentage conservateur — généralement entre 10 % et 30 %. Une déduction modeste et solide vaut mieux qu'une déduction agressive et fragile.",
          "En cas de contrôle, le contrôleur vérifiera la cohérence entre votre usage déclaré et la réalité de votre activité (agenda, factures clients, réunions documentées).",
        ],
        relatedLinks: [
          { text: "Calculer ma part professionnelle", link: "/ressources/calculateur-bureau/" },
        ],
      },
      {
        heading: "Comment documenter une pièce mixte ?",
        paragraphs: [
          "Conservez ces éléments pendant 7 ans — durée légale de conservation des pièces comptables en Belgique.",
        ],
        list: [
          "Relevé hebdomadaire des heures de travail par espace (agenda, outil de time-tracking)",
          "Photos de l'espace montrant l'aménagement professionnel (bureau, écran, matériel)",
          "Factures d'achat du mobilier professionnel installé dans l'espace",
          "Contrats ou factures clients mentionnant des réunions tenues à votre domicile",
        ],
      },
    ],
    faq: [
      { question: "Puis-je déduire le même espace à la fois dans mon IPP et dans ma société ?", answer: "Non. Une même dépense ne peut pas être déduite deux fois. Si votre société vous rembourse les frais de bureau via un bail de sous-location, vous ne pouvez pas déduire les mêmes charges dans votre déclaration personnelle. Choisissez le mécanisme le plus avantageux selon votre situation globale." },
      { question: "Mon conjoint travaille aussi depuis la maison. Peut-on cumuler nos part professionnelles ?", answer: "Chaque pièce ne peut être comptabilisée qu'une seule fois. Si votre conjoint exerce une activité distincte, il peut calculer sa propre part professionnelle — mais sans chevaucher les espaces déjà comptabilisés dans votre part professionnelle personnelle." },
      { question: "Y a-t-il un minimum de surface pour prétendre à la déduction ?", answer: "Aucun minimum légal. Ce qui compte : la réalité et la régularité de l'usage professionnel. Un bureau de 6 m² utilisé quotidiennement est plus défendable qu'un salon de 30 m² utilisé une fois par semaine pour un email." },
    ],
    ctaText: "Une pièce mixte, ça ne se calcule pas au hasard",
    ctaDescription: "Votre estimation, vérifiée par un expert avant de la déclarer.",
    ctaLink: "/contact/#form",
    ctaLabel: "Parler à un expert",
  },

  "locataire-societe-sous-location-loyer": {
    heroCta: { text: "Générer mon bail de sous-location", link: "/ressources/generateur-bail/" },
    sections: [
      {
        paragraphs: [
          "Vous êtes locataire. Vous dirigez une société. Chaque mois, vous payez un loyer à votre propriétaire — et votre société rembourse vos frais de bureau sur note de frais, ou paie ses propres locaux. Mais avez-vous envisagé la sous-location professionnelle ?",
          "Ce mécanisme légal permet à un dirigeant locataire de louer une partie de son domicile à sa propre société. La société déduit le loyer comme charge professionnelle. Vous percevez un revenu de sous-location moins lourdement imposé qu'une rémunération. Légal, fréquent, et souvent mal connu des dirigeants belges.",
        ],
        relatedLinks: [
          { text: "Guide complet bureau à domicile", link: "/blog/fiscalite-belgique/bureau-a-domicile/" },
        ],
      },
      {
        heading: "Comment fonctionne la sous-location professionnelle ?",
        paragraphs: [
          "Vous payez 1 500 €/mois à votre propriétaire. Vous sous-louez à votre société une pièce représentant 20 % de la surface totale. Vous lui facturez 300 €/mois.",
          "La sous-location est structurellement plus avantageuse que la rémunération pour rémunérer le dirigeant via l'usage de son logement, dans les limites légales.",
        ],
        list: [
          "Côté société : elle déduit 300 €/mois comme charge → économie ISOC 25 % : 75 €/mois (900 €/an)",
          "Côté vous (IPP) : vous percevez 300 €/mois → imposé sur 180 € après abattement 40 % → environ 81 €/mois au taux marginal de 45 %",
          "Comparaison : si vous perceviez ces 300 € en rémunération brute, charges sociales + IPP représenteraient environ 180 €/mois — soit 2,2× plus cher",
        ],
        ctaInline: { text: "Générer mon bail de sous-location", link: "/ressources/generateur-bail/" },
      },
      {
        heading: "La condition d'autorisation préalable",
        paragraphs: [
          "⚠️ POINT CRITIQUE — sans l'autorisation de votre propriétaire, la sous-location est nulle. L'absence d'autorisation expose à la résiliation du bail principal et à l'invalidation fiscale.",
          "L'autorisation doit être :",
        ],
        list: [
          "Expresse : clause dans le bail ou accord écrit du propriétaire",
          "Préalable : avant la signature du bail de sous-location avec votre société",
          "Documentée : conservez une trace écrite de cet accord",
        ],
      },
      {
        heading: "Les conditions de validité fiscale du bail",
        paragraphs: [
          "L'absence de bail écrit est la première cause de redressement fiscal sur la sous-location. Notre générateur produit un bail conforme au contexte belge en 6 étapes — PDF envoyé par email.",
        ],
        list: [
          "Bail écrit signé entre vous et votre société, avant le premier paiement de loyer",
          "Loyer correspondant à la réalité économique de l'espace loué — pas fictif, pas excessif",
          "Paiement effectif par virement bancaire mensuel (traçabilité obligatoire en cas de contrôle)",
          "Enregistrement du bail recommandé pour lui conférer date certaine",
          "Déclaration du loyer perçu dans votre IPP (rubrique revenus immobiliers)",
        ],
      },
      {
        heading: "Le plafond légal anti-requalification",
        paragraphs: [
          "Le loyer ne peut pas dépasser 5/3 du revenu cadastral revalorisé annuel de la partie du bien concernée. Au-delà, l'excédent est automatiquement requalifié en rémunération de dirigeant — soumise aux cotisations sociales et imposée différemment.",
          "En pratique, pour un bureau de 15 m² à Bruxelles, un loyer de 200 à 400 €/mois est généralement défendable. Votre expert-comptable peut calculer ce plafond sur base du revenu cadastral de votre bien.",
        ],
        relatedLinks: [
          { text: "requalification du loyer", link: "/blog/fiscalite-belgique/requalification-loyer-remuneration/" },
        ],
      },
    ],
    faq: [
      { question: "Mon propriétaire refuse l'autorisation. Quelles alternatives ?", answer: "Vous pouvez utiliser le remboursement de frais : votre société vous rembourse la part professionnelle de vos charges sur note de frais justifiée. Pas d'accord propriétaire requis. Moins avantageux fiscalement que la sous-location, mais parfaitement légal et sans contrainte juridique." },
      { question: "Le loyer perçu de ma société est-il soumis aux cotisations sociales ?", answer: "Non. Le loyer immobilier est un revenu immobilier, pas un revenu professionnel. Il n'est pas soumis aux cotisations sociales INASTI — c'est l'un de ses avantages structurels par rapport à la rémunération." },
      { question: "Puis-je établir un bail de location même si je suis propriétaire de mon logement ?", answer: "Oui. Si vous êtes propriétaire, le mécanisme s'appelle bail de location (et non sous-location). Il fonctionne de façon identique : vous louez à votre société. La condition d'autorisation d'un tiers ne s'applique pas — vous êtes libre de louer votre bien. Notre générateur de bail couvre les deux situations." },
    ],
    ctaText: "Générer mon bail de sous-location",
    ctaDescription: "Bail conforme au contexte belge en 6 étapes. PDF envoyé par email. Gratuit.",
    ctaLink: "/ressources/generateur-bail/",
    ctaLabel: "Générer mon bail de sous-location",
  },

  "louer-meubles-bureau-societe": {
    heroCta: { text: "Générer mon bail meublé 60/40", link: "/ressources/generateur-bail/" },
    sections: [
      {
        paragraphs: [
          "Vous avez un bureau, une chaise ergonomique, des étagères dans votre pièce professionnelle. Ces meubles ont une valeur. Et en Belgique, vous pouvez les louer à votre société — en plus du loyer de l'espace lui-même. Résultat : une déduction supplémentaire pour votre société, et un revenu mobilier taxé, pour la part mobilière, à un taux effectif d'environ 15 %.",
          "C'est le mécanisme du bail meublé avec répartition 60/40. Peu connu des dirigeants, il peut générer plusieurs centaines d'euros d'économie fiscale supplémentaire par an — entièrement légale et documentable.",
        ],
        relatedLinks: [
          { text: "Guide complet bureau à domicile", link: "/blog/fiscalite-belgique/bureau-a-domicile/" },
          { text: "sous-location professionnelle", link: "/blog/fiscalite-belgique/locataire-societe-sous-location-loyer/" },
        ],
      },
      {
        heading: "Le principe du bail meublé 60/40",
        paragraphs: [
          "Quand un bien est loué avec son mobilier, la réglementation fiscale (AR/CIR 92) prévoit par défaut une répartition du loyer total : 60 % pour l'immeuble, 40 % pour les meubles (présomption réfragable). Les deux parties sont fiscalement traitées différemment :",
        ],
        list: [
          "Part immeuble (60 %) : revenu immobilier — imposé sur 60 % du montant brut (abattement forfaitaire 40 %), à votre taux marginal IPP",
          "Part meubles (40 %) : revenu mobilier — imposé à ~15 % effectif (base 50 % × précompte mobilier 30 %)",
          "Côté société : elle déduit l'intégralité du loyer (immeuble + meubles) comme charge professionnelle déductible",
        ],
      },
      {
        heading: "Exemple chiffré : l'impact du bail meublé",
        paragraphs: [],
      },
      {
        subheading: "Sans bail meublé — loyer 300 €/mois (3 600 €/an)",
        paragraphs: [],
        list: [
          "Imposé sur 2 160 € (après abattement 40 %) → à 45 % → charge IPP ≈ 972 €/an",
          "Économie ISOC 25 % : 900 €/an",
        ],
      },
      {
        subheading: "Avec bail meublé 60/40 — même loyer 300 €/mois",
        paragraphs: [
          "Le bail meublé génère ici 281 € d'économie fiscale supplémentaire par an sans modifier le montant du loyer — uniquement en ajoutant un inventaire de meubles.",
        ],
        list: [
          "Part immeuble (60 %, 2 160 €) → imposé sur 1 296 € → à 45 % → ≈ 583 €/an",
          "Part meubles (40 %, 1 440 €) → taxé à ~15 % effectif → ≈ 216 €/an",
          "Total charge IPP : ≈ 691 € (vs 972 € sans meubles) → économie : +281 €/an",
          "Économie ISOC inchangée : 900 €/an",
        ],
        ctaInline: { text: "Générer mon bail meublé", link: "/ressources/generateur-bail/" },
      },
      {
        heading: "Quels meubles inclure dans l'inventaire ?",
        paragraphs: [
          "Les appareils nomades (ordinateur portable, smartphone) ne font pas partie de l'inventaire — ils ne sont pas attachés à l'espace loué.",
        ],
        list: [
          "Bureau et chaises de bureau",
          "Armoires, bibliothèques, étagères",
          "Luminaires spécifiques à l'espace professionnel",
          "Écrans et périphériques informatiques fixés à l'espace (non nomades)",
          "Mobilier de réunion si la pièce sert à des réunions clients",
        ],
      },
      {
        heading: "La répartition 60/40 est-elle obligatoire ?",
        paragraphs: [
          "Non. C'est la présomption par défaut prévue par la réglementation fiscale (AR/CIR 92). Les parties peuvent l'ajuster si la réalité économique le justifie : si vos meubles représentent 50 % de la valeur totale du bien meublé, vous pouvez retenir 50/50 — à condition de le documenter avec des factures d'achat ou une estimation. En pratique, la répartition 60/40 est la plus simple à défendre et la plus utilisée en cabinet.",
        ],
        relatedLinks: [
          { text: "stratégie de combinaison optimale", link: "/blog/fiscalite-belgique/combinaison-bureau-a-domicile/" },
        ],
      },
    ],
    faq: [
      { question: "Les meubles que je loue à ma société peuvent-ils être amortis par elle ?", answer: "Non. Si votre société loue les meubles (bail meublé), ils ne lui appartiennent pas : elle déduit les loyers comme charges. C'est différent si elle les achète — dans ce cas, elle les amortit mais en est propriétaire et ne peut plus les louer." },
      { question: "Faut-il faire évaluer les meubles par un expert ?", answer: "Pour une répartition 60/40 standard, une liste descriptive avec valeurs estimées (ou prix d'achat) est suffisante. Pour une répartition personnalisée différente du 60/40, une justification plus solide est recommandée." },
      { question: "Le bail meublé doit-il être enregistré comme le bail immeuble ?", answer: "L'enregistrement n'est pas légalement obligatoire pour un bail à usage professionnel, mais il est fortement recommandé pour lui conférer date certaine. Sans date certaine, l'administration peut contester la réalité d'un bail présenté a posteriori lors d'un contrôle." },
    ],
    ctaText: "Générer mon bail meublé",
    ctaDescription: "Bail meublé 60/40 conforme au contexte belge. PDF généré en 6 étapes.",
    ctaLink: "/ressources/generateur-bail/",
    ctaLabel: "Générer mon bail meublé →",
  },

  "comparatif-bureau-a-domicile-statut": {
    heroCta: { text: "Faire le diagnostic de ma situation", link: "/contact/#form" },
    sections: [
      {
        paragraphs: [
          "\"Mes charges de bureau, je peux les déduire dans mon IPP ou dans ma société ?\" Cette question revient dans tous les premiers rendez-vous chez MFinances. La réponse dépend entièrement de votre statut — et si vous cumulez les deux, les règles diffèrent selon de quel côté la dépense est traitée.",
          "Ce comparatif vous donne une vue claire des mécanismes disponibles selon votre situation. Chaque statut a ses avantages — et ses contraintes spécifiques.",
        ],
        relatedLinks: [
          { text: "Guide complet bureau à domicile", link: "/blog/fiscalite-belgique/bureau-a-domicile/" },
        ],
      },
      {
        heading: "Vue d'ensemble : tableau comparatif des 3 statuts",
        paragraphs: [],
        table: {
          headers: ["Critère", "Indépendant (IPP)", "Dirigeant de société (ISOC)", "Double statut"],
          rows: [
            ["Mécanisme principal", "Part professionnelle directe sur charges réelles", "Remboursement de frais OU bail de sous-location/location", "Combiner selon l'affectation réelle"],
            ["Déduction dans", "Déclaration IPP", "Comptabilité société", "IPP et/ou société (sans doublon)"],
            ["Bail requis", "Non", "Oui (option B)", "Selon mécanisme choisi"],
            ["Taux effectif le plus bas", "Taux marginal IPP (jusqu'à 50 %+)", "~15 % sur part meubles (bail meublé)", "Dépend de la répartition"],
          ],
        },
        ctaInline: { text: "Faire le diagnostic de ma situation", link: "/contact/#form" },
      },
      {
        heading: "L'indépendant en personne physique",
        paragraphs: [
          "Vous déduisez vos frais professionnels directement dans votre déclaration IPP. La déduction du bureau à domicile est permise à condition que l'usage soit réel, régulier et documentable.",
          "Avantage : simple à mettre en œuvre, aucun bail requis, pas d'interlocuteur tiers. Limite : avec un taux marginal IPP élevé (50 % + additionnels communaux), l'économie nette est proportionnellement plafonnée.",
        ],
        relatedLinks: [
          { text: "méthode de calcul de la part professionnelle", link: "/blog/fiscalite-belgique/calcul-bureau-a-domicile/" },
        ],
      },
      {
        heading: "Le dirigeant de société",
        paragraphs: [],
      },
      {
        subheading: "Option A — Remboursement de frais",
        paragraphs: [
          "Vous payez les charges de votre logement personnellement. Votre société vous rembourse la part professionnelle sur base de la part professionnelle, via une note de frais justifiée. Ce remboursement est une charge déductible pour la société. Pour vous, il est non imposable à condition d'être documenté et justifié.",
        ],
      },
      {
        subheading: "Option B — Bail de sous-location ou location",
        paragraphs: [
          "Vous louez formellement une partie de votre domicile à votre société. La société paie un loyer mensuel déductible comme charge. Vous déclarez ce loyer dans votre IPP comme revenu immobilier. Cette option est fiscalement plus avantageuse pour des montants significatifs, car une partie du loyer (la part meubles si bail meublé) est taxée à un taux très favorable.",
        ],
        relatedLinks: [
          { text: "sous-location professionnelle", link: "/blog/fiscalite-belgique/locataire-societe-sous-location-loyer/" },
        ],
        ctaInline: { text: "Faire le diagnostic de ma situation", link: "/contact/#form" },
      },
      {
        heading: "Le double statut : indépendant ET dirigeant",
        paragraphs: [
          "De nombreux dirigeants belges cumulent les deux statuts. Dans ce cas, la règle absolue est de ne pas déduire deux fois la même charge.",
          "Règle fondamentale : si votre société rembourse ou loue votre bureau, vous ne pouvez pas déduire les mêmes charges dans votre IPP indépendant. Répartissez les charges selon leur affectation réelle à chaque activité, ou choisissez le mécanisme le plus avantageux selon votre structure globale.",
        ],
        relatedLinks: [
          { text: "stratégie optimale de combinaison", link: "/blog/fiscalite-belgique/combinaison-bureau-a-domicile/" },
        ],
        ctaInline: { text: "Faire le diagnostic de ma situation", link: "/contact/#form" },
      },
    ],
    faq: [
      { question: "Quel statut bénéficie du meilleur traitement fiscal pour le bureau à domicile ?", answer: "En règle générale, le dirigeant de société avec un bail meublé bénéficie du traitement le plus favorable : une partie du loyer est taxée à ~15 % effectif. Un indépendant IPP à taux marginal élevé paiera davantage sur la même base déductible — mais n'a pas de société à alimenter avec son argent pour y accéder." },
      { question: "Mon comptable ne m'a jamais parlé de sous-location. Est-ce normal ?", answer: "La sous-location est légale et courante, mais nécessite un bail rédigé, un suivi fiscal rigoureux et la connaissance des règles de requalification. Certains cabinets préfèrent la part professionnelle directe par simplicité. C'est exactement le type d'optimisation qu'un cabinet de pilotage financier comme MFinances analyse dans le cadre d'un diagnostic complet." },
    ],
    ctaText: "Faire le diagnostic de ma situation",
    ctaDescription: "Premier échange gratuit — nous analysons votre structure et vos mécanismes de déduction.",
    ctaLink: "/contact/#form",
    ctaLabel: "Faire le diagnostic de ma situation",
  },

  "erreurs-bureau-a-domicile-controle-fiscal": {
    heroCta: { text: "Checklist de contrôle de bureau", link: "/ressources/checklist-controle-bureau/" },
    sections: [
      {
        paragraphs: [
          "Le contrôle fiscal sur le bureau à domicile est rarissime s'il est bien géré. Mais quand il survient, il ne porte jamais sur une seule année — il remonte souvent sur 3 à 5 exercices, avec amendes et intérêts de retard. La bonne nouvelle : les 5 erreurs qui déclenchent ces contrôles sont toutes évitables.",
        ],
        relatedLinks: [
          { text: "Guide complet bureau à domicile", link: "/blog/fiscalite-belgique/bureau-a-domicile/" },
        ],
      },
      {
        heading: "Erreur 1 — Une part professionnelle disproportionnée par rapport à la surface réelle",
        paragraphs: [
          "C'est la première vérification d'un contrôleur fiscal : la cohérence entre la part professionnelle déclarée et la réalité du logement. Une part professionnelle de 40 % dans un appartement de 80 m² avec 3 chambres et 2 enfants sera questionnée. La même part professionnelle dans un loft de 200 m² avec un bureau de 80 m² sera défendable.",
          "Documentation recommandée : relevé de surface par pièce avec le pourcentage d'usage pro. Notre rapport PDF inclut ce détail — conservez-le dans vos archives fiscales par exercice.",
        ],
        relatedLinks: [{ text: "calculer votre part professionnelle exacte", link: "/ressources/calculateur-bureau/" }],
      },
      {
        heading: "Erreur 2 — Aucun bail écrit pour la sous-location",
        paragraphs: [
          "Si votre société vous verse un loyer mensuel sans bail écrit, l'administration requalifie ces paiements en rémunération de dirigeant — soumise aux cotisations sociales et imposée différemment. Le bail est la pièce maîtresse du dossier de sous-location.",
          "Un bail sous seing privé est suffisant — pas besoin de notaire. Il doit être signé avant le premier paiement de loyer. Notre générateur de bail produit un document conforme en 6 étapes.",
        ],
        relatedLinks: [{ text: "générer un bail conforme", link: "/ressources/generateur-bail/" }],
      },
      {
        heading: "Erreur 3 — Un loyer supérieur au plafond légal",
        paragraphs: [
          "⚠️ Plafond légal (CIR 1992, art. 32) : le loyer versé par une société à son dirigeant ne peut pas dépasser 5/3 du revenu cadastral revalorisé annuel de la partie du bien concernée. Au-delà de ce seuil → requalification automatique en rémunération de dirigeant.",
          "Le revenu cadastral revalorisé est souvent bien inférieur à la valeur locative de marché. Ce plafond est plus contraignant que les dirigeants ne l'imaginent. Faites calculer ce seuil par votre expert-comptable avant de fixer votre loyer.",
        ],
        relatedLinks: [{ text: "requalification du loyer en rémunération", link: "/blog/fiscalite-belgique/requalification-loyer-remuneration/" }],
      },
      {
        heading: "Erreur 4 — Des paiements sans trace bancaire",
        paragraphs: [
          "Un loyer payé en espèces ou par compensation interne sans virement bancaire ne laisse aucune trace opposable. Le contrôleur peut simplement nier la réalité du paiement et requalifier l'ensemble.",
          "Chaque loyer doit être payé par virement bancaire, avec référence claire. Exemple : 'Loyer bureau juin 2026 — Bail du 01/01/2026'. Ce réflexe évite de nombreux redressements.",
        ],
      },
      {
        heading: "Erreur 5 — Ne pas déclarer le loyer perçu dans l'IPP",
        paragraphs: [
          "Votre société déduit le loyer. Vous devez le déclarer dans votre IPP. Cette symétrie est contrôlée par recoupement automatique entre les déclarations. Si votre société déclare une charge de loyer versé à son dirigeant et que ce dernier ne déclare rien dans son IPP, le système le détecte.",
          "Le loyer doit être déclaré comme revenu immobilier (part immeuble) et revenu mobilier (part meubles si bail meublé). Votre expert-comptable doit s'assurer de la cohérence entre vos deux déclarations.",
        ],
        ctaInline: { text: "Checklist de contrôle de bureau", link: "/ressources/checklist-controle-bureau/" },
      },
    ],
    faq: [
      { question: "Combien d'années en arrière peut remonter un contrôle fiscal belge ?", answer: "Délai ordinaire : 3 ans à partir du 1er janvier de l'exercice d'imposition. En cas de fraude avérée : 7 ans. Pour des revenus mobiliers non déclarés : jusqu'à 10 ans. La régularisation spontanée avant contrôle est toujours préférable et moins coûteuse." },
      { question: "Si je commets une erreur de bonne foi, quelle est la sanction ?", answer: "Erreur de bonne foi sans intention frauduleuse : redressement + intérêts de retard (actuellement 4 %/an). L'amende administrative est réduite ou supprimée si la bonne foi est démontrée. Déclarer spontanément une erreur passée est fortement conseillé." },
      { question: "Est-ce que télécharger la checklist m'expose davantage à un contrôle ?", answer: "Non. La checklist est un outil de mise en conformité. Se documenter sur ses droits et obligations ne constitue aucun signal pour l'administration fiscale. Au contraire, avoir ses dossiers en ordre est la meilleure protection en cas de contrôle." },
    ],
    ctaText: "Checklist de contrôle de bureau",
    ctaDescription: "5 points à vérifier avant chaque exercice. PDF gratuit et immédiat.",
    ctaLink: "/ressources/checklist-controle-bureau/",
    ctaLabel: "Télécharger la checklist",
  },

  "combinaison-bureau-a-domicile": {
    heroCta: { text: "Calculer ma part professionnelle — première étape", link: "/ressources/calculateur-bureau/" },
    sections: [
      {
        paragraphs: [
          "Trois mécanismes légaux. Une seule pièce. Une économie fiscale qui peut dépasser 1 500 € par an pour un dirigeant avec un loyer mensuel de 1 200 €. C'est ce que permet la combinaison optimale — celle que votre expert-comptable devrait déjà avoir mise en place si vous avez une société.",
        ],
        relatedLinks: [{ text: "Guide complet bureau à domicile", link: "/blog/fiscalite-belgique/bureau-a-domicile/" }],
      },
      {
        heading: "Pourquoi combiner les 3 mécanismes ?",
        paragraphs: [],
        list: [
          "La part professionnelle couvre les charges d'occupation du logement — base de tout calcul",
          "La sous-location crée un loyer déductible pour la société, moins imposé que la rémunération",
          "Le bail meublé ajoute un revenu mobilier taxé à ~15 % effectif — un niveau souvent favorable",
        ],
      },
      { heading: "La stratégie en 4 étapes", paragraphs: [] },
      {
        subheading: "Étape 1 — Calculer la part professionnelle exacte",
        paragraphs: ["C'est la fondation de tout le reste. Notre calculateur gratuit vous donne le résultat en 2 minutes avec un rapport PDF documenté — conservez-le pour chaque exercice fiscal."],
        relatedLinks: [{ text: "Calculer ma part professionnelle", link: "/ressources/calculateur-bureau/" }],
      },
      {
        subheading: "Étape 2 — Établir un bail de sous-location",
        paragraphs: ["Sur base de la part professionnelle, déterminez le loyer mensuel correspondant à la réalité économique de l'espace. Vérifiez qu'il respecte le plafond légal (5/3 du revenu cadastral revalorisé). Établissez le bail avec notre générateur et enregistrez-le pour lui conférer date certaine."],
        relatedLinks: [
          { text: "sous-location professionnelle", link: "/blog/fiscalite-belgique/locataire-societe-sous-location-loyer/" },
          { text: "Générer mon bail meublé", link: "/ressources/generateur-bail/" },
        ],
      },
      {
        subheading: "Étape 3 — Ajouter un inventaire de meubles",
        paragraphs: ["Si vous avez du mobilier professionnel dans l'espace loué (bureau, chaises, armoires, matériel fixe), transformez le bail en bail meublé avec répartition 60/40. La part meubles sera taxée à ~15 % effectif dans votre IPP."],
        relatedLinks: [{ text: "bail meublé 60/40", link: "/blog/fiscalite-belgique/louer-meubles-bureau-societe/" }],
      },
      {
        subheading: "Étape 4 — Documenter et déclarer",
        paragraphs: ["Paiement mensuel par virement bancaire. Déclaration du loyer dans votre IPP (revenus immobiliers + mobiliers). Coordination avec votre expert-comptable pour assurer la cohérence entre la déclaration ISOC de votre société et votre IPP."],
      },
      {
        heading: "Exemple chiffré complet",
        paragraphs: [
          "Dirigeant de SRL, locataire à Bruxelles, loyer 1 500 €/mois. Bureau 20 m² à 100 % pro, salon 30 m² à 15 % pro, appartement 100 m² total.",
          "Gain net combiné : 1 104 € (économie ISOC) − 847 € (charge IPP) = +257 € net annuel. Vs rémunération équivalente (charges sociales + IPP ≈ 2 800 €) : gain réel >1 500 €/an. Ce gain augmente mécaniquement avec le montant du loyer et le taux marginal IPP.",
        ],
        list: [
          "Part professionnelle calculée : (20 × 100 % + 30 × 15 %) / 100 = 24,5 %",
          "Loyer de sous-location à la société : 1 500 × 24,5 % = 368 €/mois (4 416 €/an)",
          "Part immeuble (2 650 €/an) → imposé sur 1 590 € → à 45 % → ≈ 715 €",
          "Part meubles (1 766 €/an) → taxé à ~15 % effectif → ≈ 265 €",
          "Total charge IPP : ≈ 847 €",
          "Économie ISOC : 4 416 € × 25 % = 1 104 €",
        ],
      },
    ],
    faq: [
      { question: "Faut-il être comptable pour mettre en place cette stratégie ?", answer: "Les outils (calculateur + générateur de bail) vous permettent de calculer et de documenter votre situation. Mais pour la mise en place complète — choix du montant du loyer, vérification du plafond légal, coordination des déclarations IPP et ISOC — l'accompagnement d'un expert-comptable est fortement recommandé. C'est ce que MFinances propose dans ses forfaits de pilotage financier." },
      { question: "Cette stratégie est-elle réservée aux grandes structures ?", answer: "Non. Elle est pertinente dès que vous avez un espace de travail à domicile et une société, quelle que soit sa taille. Même pour une micro-société à 100 000 € de CA, l'économie annuelle peut dépasser 1 000 € — ce qui couvre largement le coût d'un accompagnement comptable annuel." },
    ],
    ctaText: "Envie de mettre en place cette stratégie sans risque ?",
    ctaDescription: "Votre situation, vérifiée par un expert avant de vous lancer.",
    ctaLink: "/contact/#form",
    ctaLabel: "Parler à un expert",
  },

  "requalification-loyer-remuneration": {
    conversionCta: {
      line: "Le loyer que vous facturez à votre société dépasse-t-il la limite ? Le calcul prend deux minutes.",
      question: "Votre loyer risque-t-il d'être requalifié ?",
      answer: "Au-delà d'un certain montant, l'administration le traite comme une rémunération. En 30 minutes, nous vérifions votre loyer et la limite applicable avec vous.",
      secondary: { text: "Calculateur bureau à domicile", link: "/ressources/calculateur-bureau/" },
    },
    heroCta: { text: "Faire le diagnostic de ma situation", link: BOOKING_URL },
    inlineCta: {
      title: "Chaque situation est différente",
      text: "Un échange de 30 minutes suffit pour vérifier votre bail et votre loyer.",
      label: "Réserver un appel",
    },
    showStickyCta: true,
    sections: [
      {
        paragraphs: [
          "Votre expert-comptable vous en a peut-être déjà parlé. La requalification du loyer en rémunération de dirigeant : un risque réel, mais entièrement maîtrisable si vous connaissez les règles exactes. Voici comment ce mécanisme fonctionne, quand il s'applique — et comment l'éviter définitivement.",
        ],
        relatedLinks: [
          { text: "Guide complet bureau à domicile", link: "/blog/fiscalite-belgique/bureau-a-domicile/" },
          { text: "VVPRbis : dividendes à taux réduit pour les PME", link: "/blog/fiscalite-belgique/vvprbis-belgique/" },
          { text: "Réserve de liquidation : le mécanisme fiscal à connaître", link: "/blog/fiscalite-belgique/reserve-liquidation-belgique/" },
          { text: "Nos services fiscalité", link: "/services/fiscalite/" },
        ],
      },
      {
        heading: "Le principe de la requalification",
        paragraphs: [
          "En Belgique, l'administration fiscale dispose du pouvoir de requalifier un loyer versé par une société à son dirigeant en rémunération de dirigeant — si ce loyer dépasse un plafond légal défini par le Code des impôts sur les revenus 1992 (art. 32).",
          "Conséquences d'une requalification :",
        ],
        list: [
          "Pour le dirigeant (IPP) : l'excédent est imposé comme rémunération, à son taux marginal, avec cotisations sociales INASTI",
          "Pour la société (ISOC) : la déductibilité de l'excédent peut être remise en cause",
          "Rétroactivité possible sur 3 à 7 exercices selon la nature de l'erreur",
        ],
      },
      {
        heading: "Le plafond légal anti-requalification",
        paragraphs: [
          "Règle CIR 1992, art. 32 : le loyer versé par une société à son dirigeant est requalifié en rémunération professionnelle pour la part excédant 5/3 du revenu cadastral revalorisé annuel de la partie du bien effectivement donnée en location.",
        ],
      },
      {
        subheading: "La formule de calcul du plafond",
        paragraphs: [
          "Plafond annuel = RC du bien × coefficient de revalorisation × fraction louée × 5/3",
          "Le coefficient de revalorisation est réévalué annuellement. Pour les revenus 2025 (exercice d'imposition 2026), il s'établit à 5,63 ; pour les revenus 2026 (exercice d'imposition 2027), à 5,75. Le revenu cadastral (RC) est une valeur administrative, généralement bien inférieure à la valeur locative réelle du marché.",
        ],
      },
      {
        subheading: "Exemple chiffré",
        paragraphs: [
          "⚠️ Dans cet exemple, un loyer de 150 €/mois (1 800 €/an) dépasse déjà le plafond. L'excédent de 298 €/an serait automatiquement requalifié en rémunération de dirigeant. Le plafond légal est souvent plus bas que ce que les dirigeants imaginent.",
        ],
        list: [
          "RC du bien total : 800 €",
          "RC revalorisé : 800 × 5,63 = 4 504 €/an",
          "Fraction louée (bureau = 20 % du bien) : 4 504 × 20 % = 901 €/an",
          "Plafond légal : 901 × 5/3 = 1 502 €/an → 125 €/mois",
        ],
      },
      {
        heading: "Les principales causes de requalification",
        paragraphs: [],
        list: [
          "Loyer fixé sans référence au revenu cadastral revalorisé de la partie louée",
          "Loyer calqué sur la valeur locative de marché — souvent supérieure au plafond légal",
          "Bail absent ou non daté — l'administration ne peut pas vérifier le moment où le montant a été fixé",
          "Absence de lien documenté entre le loyer et la surface réellement allouée à la société",
        ],
        relatedLinks: [{ text: "5 erreurs à éviter", link: "/blog/fiscalite-belgique/erreurs-bureau-a-domicile-controle-fiscal/" }],
      },
      {
        heading: "Comment éviter la requalification",
        paragraphs: [],
      },
      {
        subheading: "1. Calculer le plafond légal avant de fixer le loyer",
        paragraphs: [
          "Demandez à votre expert-comptable de calculer le plafond sur base du RC de votre bien (disponible sur MyMinfin), du coefficient de revalorisation en vigueur, et de la proportion du bien louée à votre société.",
        ],
      },
      {
        subheading: "2. Fixer un loyer inférieur au plafond",
        paragraphs: [
          "Même si le marché justifierait un loyer plus élevé, rester sous le plafond légal sécurise entièrement votre déduction. La différence peut souvent être compensée par le mécanisme du bail meublé : la part meubles n'entre pas dans le calcul de la requalification.",
        ],
      },
      {
        subheading: "3. Établir un bail écrit et daté avant le premier paiement",
        paragraphs: [
          "Le bail formalise le montant du loyer et sa justification. En cas de contrôle, il démontre que le loyer a été fixé de bonne foi selon des critères objectifs et conformes. Notre générateur produit un bail incluant tous les éléments requis.",
        ],
        relatedLinks: [
          { text: "bail conforme avec loyer sécurisé", link: "/ressources/generateur-bail/" },
          { text: "sous-location professionnelle", link: "/blog/fiscalite-belgique/locataire-societe-sous-location-loyer/" },
        ],
      },
      {
        subheading: "4. Payer par virement bancaire et déclarer dans l'IPP",
        paragraphs: [
          "Paiement mensuel par virement tracé avec référence claire. Déclaration du loyer dans votre IPP (revenus immobiliers pour la part immeuble, revenus mobiliers pour la part meubles). Cohérence assurée entre la déclaration ISOC de votre société et votre IPP personnel.",
        ],
      },
    ],
    faq: [
      { question: "La requalification s'applique-t-elle aussi aux indépendants ?", answer: "Non. La règle de requalification de l'art. 32 CIR 1992 vise spécifiquement les loyers versés par une société à son dirigeant. Un indépendant en personne physique qui déduit un bureau à domicile directement dans son IPP n'est pas soumis à ce mécanisme de requalification." },
      { question: "Le bail meublé modifie-t-il le calcul du plafond de requalification ?", answer: "Oui, avantageusement. Le plafond s'applique à la part immeuble du loyer. La part meubles est traitée séparément comme revenu mobilier divers — elle n'entre pas dans le calcul de la requalification. C'est l'un des avantages structurels du bail meublé : il permet d'allouer une partie du loyer total hors du plafond RC." },
      { question: "Mon loyer actuel dépasse le plafond légal. Que faire ?", answer: "Si aucun contrôle n'est en cours, une régularisation volontaire est possible : réduisez le loyer au niveau du plafond pour les exercices futurs et discutez avec votre expert-comptable des options pour les exercices passés. MFinances réalise ce type d'audit de mise en conformité dans le cadre d'un diagnostic financier — sans jugement, avec un plan d'action concret." },
    ],
    ctaText: "Votre loyer risque-t-il d'être requalifié ?",
    ctaDescription: "En 30 minutes, nous comparons votre loyer au plafond applicable et vous disons quoi ajuster.",
    ctaLink: BOOKING_URL,
    ctaLabel: "Réserver un appel",
  },
  "fin-deduction-interets-immobilier-2026": {
    sections: [
      {
        paragraphs: [
          "Vous avez un crédit sur un investissement immobilier — une résidence secondaire, un immeuble de rapport, un appartement mis en location.",
          "Jusqu'ici, vous déduisiez les intérêts de ce crédit de vos revenus immobiliers. Ça réduisait votre base imposable. C'était acquis.",
          "À partir de l'exercice d'imposition 2026 — c'est-à-dire pour vos revenus 2025 — cet avantage disparaît. Complètement.",
        ],
      },
      {
        heading: "La fin de la déduction des intérêts sur l'immobilier secondaire",
        paragraphs: [
          "Jusqu'à l'exercice 2025, vous pouviez déduire les intérêts d'un emprunt hypothécaire sur une habitation autre que votre habitation propre de vos revenus immobiliers. Cet avantage s'appliquait au taux marginal — soit la tranche la plus haute de votre imposition. Souvent 45 % ou 50 %.",
          "Dès 2026, c'est terminé. Même si votre crédit date d'avant 2024.",
          "Ce que ça signifie concrètement : vos revenus immobiliers locatifs sont désormais imposés sans aucune déduction des charges de financement. La rentabilité nette après impôt de votre investissement chute mécaniquement.",
          "Pour un investisseur avec 15 000 € d'intérêts annuels et un taux marginal de 50 %, c'est 7 500 € d'impôt supplémentaire par an. Sur 10 ans, la différence est considérable.",
        ],
      },
      {
        heading: "Ce n'est pas le seul changement. Voici le reste.",
        paragraphs: [
          "La suppression de la déduction des intérêts n'est pas isolée. Elle s'inscrit dans une réforme plus large qui touche tous les indépendants et dirigeants belges à partir de 2026.",
        ],
      },
      {
        subheading: "Ce qui disparaît",
        paragraphs: [
          "La réduction pour assurance protection juridique : supprimée à partir de l'exercice d'imposition 2026. La réduction pour l'installation d'une borne de recharge à domicile : supprimée (elle ne visait que les dépenses effectuées jusqu'au 31 août 2024). La réduction fédérale pour travaux économiseurs d'énergie a disparu ; une réduction régionale pour l'isolation du toit subsiste toutefois, sous conditions, pour les contribuables domiciliés en Wallonie (elle ne s'applique pas à Bruxelles ni en Flandre).",
        ],
      },
      {
        subheading: "Et si vous êtes indépendant en personne physique",
        paragraphs: [
          "Votre carburant — essence, diesel, gaz — n'est plus déductible à partir du 1er janvier 2026. Quelle que soit la date d'achat de votre voiture. Sans transition.",
        ],
      },
      {
        subheading: "Les rentes alimentaires : une trajectoire en trois paliers",
        paragraphs: [
          "70 % déductibles en 2025. 60 % en 2026. 50 % à partir de 2027. Le coût net augmente à chaque palier si votre taux marginal est élevé.",
        ],
      },
      {
        heading: "Les deux mesures qui jouent en votre faveur",
        paragraphs: [],
      },
      {
        subheading: "Enfants à charge : le plafond de ressources nettes fortement relevé",
        paragraphs: [
          "Un enfant reste fiscalement à charge tant que ses ressources nettes ne dépassent pas le plafond légal, fortement relevé et désormais unifié quelle que soit la situation du parent : environ 12 000 € pour les revenus 2025 (exercice d'imposition 2026) et 12 300 € pour les revenus 2026 (exercice d'imposition 2027). Le calcul de ces ressources nettes tient compte d'exclusions et de déductions spécifiques. Un étudiant qui travaille reste ainsi plus facilement à charge — et vous conservez la majoration de quotité exemptée.",
        ],
      },
      {
        subheading: "Fonds propres : le crédit d'impôt passe à 20 %, remboursable",
        paragraphs: [
          "Pour les indépendants en personne physique qui laissent des bénéfices dans leur activité, le crédit d'impôt pour l'accroissement des fonds propres est doublé : il passe de 10 % à 20 %, avec un plafond de 7 500 €/an, et le solde non imputé est remboursable. La base n'est pas une simple hausse comptable des capitaux propres : c'est l'accroissement des fonds propres déterminé fiscalement selon le régime (relevé 276 J), par rapport au montant de référence des périodes antérieures.",
        ],
        list: [
          "15 000 € d'accroissement des fonds propres pris en compte fiscalement (base du relevé 276 J) → 3 000 € de crédit (20 %)",
          "37 500 € d'accroissement pris en compte → 7 500 € (plafond atteint)",
        ],
      },
      {
        heading: "Ce que tout cela dit de la direction prise",
        paragraphs: [
          "L'État supprime progressivement tous les leviers d'optimisation disponibles en personne physique. L'immobilier vient d'en perdre un majeur.",
          "La logique est claire : quand les outils individuels disparaissent, la structure juridique devient le seul terrain sérieux qui reste.",
        ],
      },
      {
        subheading: "Acheter via une société de management — pourquoi ça change tout",
        paragraphs: [
          "Quand vous achetez un bien immobilier en tant que particulier, les intérêts de votre crédit ne sont plus déductibles depuis 2026. Vos revenus locatifs sont imposés dans leur quasi-totalité.",
          "Quand ce même bien est détenu par une société de management patrimoniale, les intérêts du financement sont des charges professionnelles déductibles. Ils viennent en déduction du résultat de la société — soumis à l'impôt des sociétés, pas à votre taux marginal personnel.",
          "Ce n'est pas le seul avantage.",
        ],
        list: [
          "Vos revenus de direction transitent via la société à 20 % d'IS avant d'être réinvestis dans l'immobilier. Pas à 50 %.",
          "La gestion du patrimoine immobilier s'intègre dans une stratégie de succession planifiée — donation de parts, clause d'accroissement, assurance dirigeant.",
          "La documentation est structurée pour résister à un contrôle fiscal.",
        ],
        relatedLinks: [
          { text: "Découvrir la société de management patrimoniale", link: "/qui-nous-accompagnons/societe-de-management/" },
        ],
      },
      {
        paragraphs: [
          "La société de management n'est pas une niche réservée aux grandes fortunes. C'est une structure accessible dès 150 000 € de revenus professionnels, pour les dirigeants qui pensent patrimoine sur 5 à 10 ans.",
        ],
      },
      {
        heading: "Faut-il en avoir une pour vous ?",
        paragraphs: [
          "La réponse dépend de votre situation — revenus, projets, horizon temporel. Ce que nous savons avec certitude : avec la suppression de la déduction des intérêts, la question mérite d'être posée maintenant. Pas dans six mois.",
          "Le premier échange est gratuit et confidentiel. Nous analysons votre situation et nous vous disons clairement si la structure a du sens pour vous.",
        ],
        ctaInline: { text: "Analyser ma situation", link: "/contact/#form" },
      },
    ],
    faq: [
      {
        question: "La fin de la déduction des intérêts concerne-t-elle aussi mon habitation propre ?",
        answer: "Non. La suppression vise uniquement les emprunts hypothécaires sur une habitation autre que votre habitation propre (résidence secondaire, immeuble de rapport, bien mis en location). Les règles relatives à l'habitation propre relèvent des Régions et suivent leur propre logique.",
      },
      {
        question: "Mon crédit a été signé avant 2024 — suis-je protégé ?",
        answer: "Non. La mesure s'applique sans clause de grand-père : tous les emprunts en cours, quelle que soit leur date de signature, perdent le bénéfice de la déduction à partir de l'exercice d'imposition 2026.",
      },
      {
        question: "Détenir le bien via une société est-il toujours plus avantageux ?",
        answer: "Pas systématiquement. La société de management est pertinente quand vos revenus professionnels, votre horizon patrimonial et votre projet immobilier justifient sa création et son coût de gestion. C'est précisément l'objet du diagnostic — éviter de créer une structure qui ne serait pas rentabilisée.",
      },
    ],
    ctaText: "Analyser ma situation",
    ctaDescription: "Premier échange gratuit et confidentiel — nous vous disons clairement si une société de management a du sens pour vous.",
    ctaLink: "/contact/#form",
    ctaLabel: "Analyser ma situation",
  },
  ...contenusAjoutes2026,
};
