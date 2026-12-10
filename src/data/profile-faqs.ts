/**
 * FAQ et bloc de conversion des pages de profil.
 * Règle : chaque réponse reprend uniquement du contenu déjà publié sur le site.
 * Une réponse absente du site reste à TO_COMPLETE tant que Mika ne l'a pas fournie.
 */
export const TO_COMPLETE = "À COMPLÉTER PAR MIKA";

export interface ProfileFaq {
  q: string;
  a: string;
}

export interface ProfileConversion {
  question: string;
  sentence: string;
}

export const asblFaqs: ProfileFaq[] = [
  {
    q: "Une ASBL doit-elle tenir une comptabilité en partie double ?",
    a: "Cela dépend de la taille de l'association. Une petite ASBL peut tenir une comptabilité simplifiée. Pour une grande ASBL, la comptabilité en partie double est obligatoire.",
  },
  { q: "Quels seuils font passer une ASBL en grande association ?", a: TO_COMPLETE },
  {
    q: "Où une ASBL dépose-t-elle ses comptes annuels ?",
    a: "Une grande ASBL dépose ses comptes annuels à la Banque nationale de Belgique (BNB).",
  },
  { q: "Une ASBL doit-elle facturer la TVA ?", a: TO_COMPLETE },
  { q: "Une ASBL peut-elle avoir des activités commerciales ?", a: TO_COMPLETE },
  {
    q: "Comment comptabiliser un subside ?",
    a: "Chez MFinances, les subsides sont suivis en comptabilité analytique : chaque projet est comptabilisé séparément, avec un suivi des coûts par projet et une répartition des frais généraux. Un plan financier détaillé par projet permet ensuite de justifier l'utilisation des subsides.",
  },
  { q: "Que faut-il déclarer au registre UBO ?", a: TO_COMPLETE },
  {
    q: "Combien coûte un comptable pour une ASBL ?",
    a: "Nos forfaits pour ASBL démarrent à 350 € HTVA/mois (Essentiel), 450 € HTVA/mois (Premium) et 650 € HTVA/mois (Excellence). Les ASBL non assujetties à la TVA bénéficient d'une réduction de 21 %, soit à partir de 277 €, 356 € et 514 € par mois.",
  },
];

export const asblConversion: ProfileConversion = {
  question: "Votre ASBL est-elle à jour dans ses obligations ?",
  sentence: "En 30 minutes, nous faisons le point sur votre comptabilité, vos subsides et vos obligations légales.",
};
