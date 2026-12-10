export const LEGAL_FIGURE_NOTE = "Chiffre en vigueur au 1er janvier 2026, à vérifier pour votre situation.";

export function splitLegalFigureNote(text: string) {
  const hasNote = text.endsWith(LEGAL_FIGURE_NOTE);
  return { text: hasNote ? text.slice(0, -LEGAL_FIGURE_NOTE.length).trimEnd() : text, hasNote };
}