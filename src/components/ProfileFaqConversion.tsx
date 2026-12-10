import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { bookingUrlWithContent } from "@/lib/appointment";
import type { ProfileConversion, ProfileFaq } from "@/data/profile-faqs";
import LegalFigureText from "@/components/LegalFigureText";

interface Props {
  faqs: ProfileFaq[];
  conversion: ProfileConversion;
}

/** Fin des pages de profil : questions fréquentes (H2 + H3), puis appel à l'action. */
export default function ProfileFaqConversion({ faqs, conversion }: Props) {
  return (
    <>
      <section className="py-10 md:py-14 bg-secondary/50 relative overflow-hidden">
        <div className="mx-auto max-w-[800px] px-6 lg:px-12">
          <div className="text-center mb-10 md:mb-12">
            <h2 className="font-display text-[28px] md:text-[42px] text-foreground leading-[1.08]">
              Questions <span className="text-accent italic">fréquentes</span>
            </h2>
          </div>

          <Accordion type="multiple" defaultValue={faqs.map((_, i) => `faq-${i}`)} className="space-y-4">
            {faqs.map((f, i) => (
              <AccordionItem
                key={f.q}
                value={`faq-${i}`}
                className="bg-card rounded-2xl border border-border/50 px-5 sm:px-7 overflow-hidden data-[state=open]:border-accent/30 transition-colors"
              >
                <AccordionTrigger className="text-[15px] sm:text-[16px] font-semibold text-primary font-body hover:no-underline py-6 text-left min-h-12">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="text-[14.5px] text-muted-foreground leading-relaxed font-body pb-6">
                  <LegalFigureText text={f.a} />
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <section className="py-10 md:py-14 bg-card">
        <div className="mx-auto max-w-[800px] px-6 lg:px-12">
          <div data-cta-location="profil_fin" className="bg-primary rounded-3xl p-6 md:p-10 text-center">
            <h2 className="font-display text-[24px] md:text-[32px] text-primary-foreground leading-tight mb-3">
              {conversion.question}
            </h2>
            <p className="text-primary-foreground/80 text-[15px] md:text-[16px] font-body leading-relaxed mb-7 max-w-[520px] mx-auto">
              {conversion.sentence}
            </p>
            <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-3">
              <Button variant="accent" className="rounded-full min-h-12 h-auto py-3 px-6 whitespace-normal" asChild>
                <a href={bookingUrlWithContent("profil")} target="_blank" rel="noopener noreferrer" data-cta-location="profil_fin">
                  Réserver un appel <ArrowRight size={16} />
                </a>
              </Button>
              <Button variant="outline" className="rounded-full min-h-12 h-auto py-3 px-6 whitespace-normal bg-card" asChild>
                <Link to={conversion.secondary?.href ?? "/diagnostic/"} data-cta-location="profil_fin">
                  {conversion.secondary?.label ?? "Diagnostic gratuit"} <ArrowRight size={16} />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
