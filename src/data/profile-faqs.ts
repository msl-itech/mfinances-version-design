import { LEGAL_FIGURE_NOTE } from "@/lib/legal-figure-note";

/**
 * FAQ et bloc de conversion des pages de profil.
 * Règle : chaque réponse reprend uniquement du contenu déjà publié sur le site.
 * Une question sans réponse validée n'est pas publiée : ni dans la page, ni dans le FAQPage.
 * TO_COMPLETE ne sert qu'aux brouillons en relecture ; un test interdit sa mise en ligne.
 */
export const TO_COMPLETE = "À COMPLÉTER PAR MIKA";

export interface ProfileFaq {
  q: string;
  a: string;
}

export interface ProfileConversion {
  question: string;
  sentence: string;
  /** Bouton secondaire ; par défaut « Diagnostic gratuit » vers /diagnostic/. */
  secondary?: { label: string; href: string };
}

export const asblFaqs: ProfileFaq[] = [
  {
    q: "Une ASBL doit-elle tenir une comptabilité en partie double ?",
    a: "Cela dépend de la taille de l'association. Une petite ASBL peut tenir une comptabilité simplifiée. Pour une grande ASBL, la comptabilité en partie double est obligatoire.",
  },
  {
    q: "Où une ASBL dépose-t-elle ses comptes annuels ?",
    a: "Une grande ASBL dépose ses comptes annuels à la Banque nationale de Belgique (BNB).",
  },
  {
    q: "Comment comptabiliser un subside ?",
    a: "Chez MFinances, les subsides sont suivis en comptabilité analytique : chaque projet est comptabilisé séparément, avec un suivi des coûts par projet et une répartition des frais généraux. Un plan financier détaillé par projet permet ensuite de justifier l'utilisation des subsides.",
  },
  {
    q: "Combien coûte un comptable pour une ASBL ?",
    a: "Nos forfaits pour ASBL démarrent à 350 € HTVA/mois (Essentiel), 450 € HTVA/mois (Premium) et 650 € HTVA/mois (Excellence). Les ASBL non assujetties à la TVA bénéficient d'une réduction de 21 %, soit à partir de 277 €, 356 € et 514 € par mois.",
  },
];

export const asblConversion: ProfileConversion = {
  question: "Votre ASBL est-elle à jour dans ses obligations ?",
  sentence: "En 30 minutes, nous faisons le point sur votre comptabilité, vos subsides et vos obligations légales.",
};

export const independantsFaqs: ProfileFaq[] = [
  {
    q: "Quand faut-il passer d'indépendant en personne physique à une société ?",
    a: "En règle générale, la SRL devient fiscalement avantageuse lorsque le bénéfice net dépasse 40 000 à 60 000 € par an. Ce seuil varie selon la situation personnelle, les charges de famille et les objectifs patrimoniaux. En dessous, les frais de structure peuvent dépasser les économies fiscales. La SRL limite aussi la responsabilité au capital apporté, alors que l'indépendant en personne physique engage son patrimoine personnel. Une analyse personnalisée est indispensable avant de décider. " + LEGAL_FIGURE_NOTE,
  },
  {
    q: "Quelles cotisations sociales paie un indépendant en Belgique ?",
    a: "Les cotisations sociales d'un indépendant à titre principal représentent environ 20,5 % du revenu net imposable, avec un minimum d'environ 890 € par trimestre en 2026 pour un débutant. Elles sont facturées trimestriellement et régularisées l'année suivante. " + LEGAL_FIGURE_NOTE,
  },
  {
    q: "Quels frais un indépendant peut-il déduire ?",
    a: "Un indépendant peut déduire ses frais professionnels réels : bureau, voiture, téléphone, formation, abonnements. La vraie question est de savoir si le frais est cohérent, justifiable et défendable en cas de contrôle. Les amendes et pénalités, les frais de sport personnels et les vêtements classiques sont refusés par l'administration.",
  },
  {
    q: "Comment fonctionne la TVA quand on démarre son activité ?",
    a: "Le régime TVA doit être examiné avant la première facturation : selon l'activité, l'entreprise peut relever du régime normal, d'une exemption ou d'un régime particulier. L'activation du numéro de TVA fait partie des étapes de démarrage que nous coordonnons. Si vous êtes assujetti, la TVA collectée appartient à l'État : ne la dépensez pas.",
  },
  {
    q: "Qu'est-ce que la franchise de TVA pour les petites entreprises ?",
    a: "Le régime de franchise des petites entreprises repose, sous ses conditions et exclusions, sur un seuil annuel de 25 000 € hors TVA. Ce n'est pas une dispense générale de toutes les obligations. Franchise ou régime normal : le choix se fait en connaissance de cause dès le démarrage. " + LEGAL_FIGURE_NOTE,
  },
  {
    q: "Combien coûte un comptable pour un indépendant ?",
    a: "Pour un indépendant ou une startup, nous recommandons le forfait Essentiel, à partir de 350 € HTVA/mois : comptabilité, déclarations et conseil fiscal ponctuel. Le forfait Premium est disponible à partir de 450 € HTVA/mois. L'accompagnement complet à la création d'entreprise coûte 800 € HTVA, en mission ponctuelle.",
  },
];

export const independantsConversion: ProfileConversion = {
  question: "Votre activité démarre-t-elle sur de bonnes bases ?",
  sentence: "En 30 minutes, nous faisons le point sur votre statut, votre TVA et vos premières démarches.",
};

/**
 * Société en veille : les 4 questions historiques de la page gardent leur texte d'origine ;
 * les deux ajouts reprennent le contenu de la page (forfait, services, risques).
 * Ordre : du général (définition) au particulier (reprise d'activité).
 */
export const veilleFaqs: ProfileFaq[] = [
  {
    q: "Qu'est-ce qu'une société en veille ?",
    a: "Une société en veille (ou société dormante) est une société légalement constituée qui n'exerce plus d'activité commerciale et ne génère pas de chiffre d'affaires. Elle reste cependant soumise à des obligations comptables et fiscales.",
  },
  {
    q: "Pourquoi maintenir une comptabilité pour une société sans activité ?",
    a: "Même sans chiffre d'affaires, votre société doit déposer ses comptes annuels, remplir ses déclarations fiscales (TVA néant, impôt des sociétés) et respecter ses obligations légales. Le non-respect de ces obligations peut entraîner des amendes, voire la dissolution judiciaire de la société.",
  },
  {
    q: "Faut-il encore déposer des déclarations TVA ?",
    a: "Oui. Même sans chiffre d'affaires, votre société doit remplir ses déclarations fiscales, dont la déclaration TVA néant. Les déclarations TVA sont comprises dans le forfait Veille : nous les réalisons dans les délais.",
  },
  {
    q: "Faut-il encore déposer des comptes annuels ?",
    a: "Oui. Même sans activité, votre société doit déposer ses comptes annuels. Nous les établissons et effectuons leur dépôt auprès de la Banque nationale de Belgique. Rattraper plusieurs années de comptabilité en retard coûte bien plus cher que de maintenir la conformité au fil de l'eau.",
  },
  {
    q: "Que comprend le forfait Veille ?",
    a: "Le forfait Veille à 175 € HTVA/mois couvre la tenue de la comptabilité, les déclarations fiscales périodiques et les obligations de conformité comptable. Les consultations fiscales et prestations ponctuelles sont facturées sur demande à 150 € HTVA/heure.",
  },
  {
    q: "Puis-je passer à un forfait supérieur si je reprends mon activité ?",
    a: "Absolument. Dès que votre société reprend son activité, nous adaptons votre forfait à vos nouveaux besoins (Basic, Essentiel, Premium ou Excellence). La transition est fluide car votre comptabilité est déjà à jour.",
  },
];

export const veilleConversion: ProfileConversion = {
  question: "Votre société en veille est-elle en règle ?",
  sentence: "En 30 minutes, nous faisons le point sur ses obligations comptables et fiscales.",
  secondary: { label: "Voir les forfaits", href: "/tarifs/" },
};
