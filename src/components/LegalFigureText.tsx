import type { ReactNode } from "react";
import { LEGAL_FIGURE_NOTE, splitLegalFigureNote } from "@/lib/legal-figure-note";

export default function LegalFigureText({ text, render }: { text: string; render?: (text: string) => ReactNode }) {
  const parts = splitLegalFigureNote(text);
  const content = render ? render(parts.text) : parts.text;
  if (!parts.hasNote) return <>{content}</>;
  return (
    <span>
      {content}{" "}
      <small className="block mt-2 text-xs text-foreground/70 font-body leading-relaxed">
        {LEGAL_FIGURE_NOTE}
      </small>
    </span>
  );
}