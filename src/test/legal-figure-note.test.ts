import { describe, expect, it } from "vitest";
import { independantsFaqs } from "@/data/profile-faqs";
import { articleContent } from "@/data/blog-articles-content";
import { splitLegalFigureNote } from "@/lib/legal-figure-note";

describe("Legal figures editorial opt-in", () => {
  it.each(["40 000 à 60 000 €", "20,5 %", "25 000 €"])("marks the answer containing %s without changing its figures", (figure) => {
    const answer = independantsFaqs.find((faq) => faq.a.includes(figure));
    expect(answer).toBeDefined();
    const result = splitLegalFigureNote(answer?.a ?? "");
    expect(result.hasNote).toBe(true);
    expect(result.text).toContain(figure);
  });

  it("does not mark commercial prices as legal figures", () => {
    const answer = independantsFaqs.find((faq) => faq.a.includes("350 €"));
    expect(answer).toBeDefined();
    expect(splitLegalFigureNote(answer?.a ?? "").hasNote).toBe(false);
  });

  it.each([
    ["srl-vs-independant-belgique", 1],
    ["creer-srl-belgique-2026", 1],
    ["combien-me-payer-independant-belgique", 4],
  ] as const)("marks only the corresponding passages in %s", (slug, count) => {
    const body = articleContent[slug];
    const passages = [...body.sections.flatMap((section) => [...section.paragraphs, ...(section.list ?? [])]), ...(body.faq ?? []).map((faq) => faq.answer)];
    expect(passages.filter((text) => splitLegalFigureNote(text).hasNote)).toHaveLength(count);
  });
});