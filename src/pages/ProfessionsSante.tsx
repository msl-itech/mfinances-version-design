import { useEffect, useRef, useState } from "react";
import SEOHead from "@/components/SEOHead";
import { Link } from "react-router-dom";
import imgHeroAsset from "@/assets/professions-sante-haute-qualite.webp.asset.json";
const imgHero = imgHeroAsset.url;
import imgMeeting from "@/assets/daf-meeting-team.webp";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import {
  ArrowRight,
  Check,
  Minus,
  Stethoscope,
  Percent,
  Building2,
  TrendingUp,
} from "lucide-react";
import Stamp from "@/components/ui/Stamp";
import { useGsapReveal } from "@/hooks/use-gsap-reveal";
import { useTilt } from "@/hooks/use-tilt";

const services = [
  {
    icon: Percent,
    title: "Gestion de la TVA en assujettissement mixte",
    desc: "Vos prestations médicales sont exonérées de TVA, mais certaines activités annexes ne le sont pas. Nous calculons votre prorata de déduction.",
  },
  {
    icon: TrendingUp,
    title: "Optimisation fiscale et choix du statut",
    desc: "Indépendant en personne physique ou en société ? Management fees, véhicule de société, optimisation.",
  },
  {
    icon: Building2,
    title: "Planification patrimoniale et préparation de la retraite",
    desc: "Structuration des investissements, préparation de la retraite, transmission de la patientèle.",
  },
];

const compareRows = [
  { label: "Tarif mensuel HTVA", values: ["À partir de 350 €", "À partir de 450 €", "À partir de 650 €"], isPrice: true },
  { label: "Comptabilité + TVA mixte", values: [true, true, true] },
  { label: "Conseil fiscal", values: ["Ponctuel", "Régulier", "Proactif"] },
  { label: "Trésorerie prévisionnelle", values: ["—", "—", true] },
];

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Accueil", item: "https://mfinances.be/" },
    { "@type": "ListItem", position: 2, name: "Qui nous accompagnons", item: "https://mfinances.be/qui-nous-accompagnons/" },
    { "@type": "ListItem", position: 3, name: "Professions de santé", item: "https://mfinances.be/qui-nous-accompagnons/professions-de-sante/" },
  ],
};



export default function ProfessionsSante() {
  const [mounted, setMounted] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    setMounted(true);
  }, []);

  useGsapReveal(root, [mounted]);
  useTilt(root, [mounted]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div ref={root} className="min-h-screen">
      <SEOHead
        title="Comptable Professions de Santé Bruxelles | MFinances"
        description="Comptabilité, fiscalité et optimisation patrimoniale pour médecins, dentistes, kinés et paramédicaux en Belgique. Cabinet MFinances, Bruxelles."
        canonical="https://mfinances.be/qui-nous-accompagnons/professions-de-sante/"
        schemaJson={breadcrumbJsonLd}
      />
      <Header />

      <main id="contenu-principal">
        {/* ── HERO ── */}
        <section className="bg-primary py-6 md:py-12 relative overflow-hidden bg-precision-grid-light">
          {/* Watermark géant */}
          <div className="pointer-events-none absolute -top-10 -right-16 select-none hidden md:block">
            <span aria-hidden="true" data-anim="text-scrub" className="font-display italic text-[260px] leading-none text-primary-foreground/[0.04] tracking-tight">Soigner</span>
          </div>
          {/* Halo accent */}
          <div className="pointer-events-none absolute -bottom-32 -left-32 w-[500px] h-[500px] rounded-full bg-accent/10 blur-3xl" />

          <div className="mx-auto max-w-[1240px] px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">
            <div className="lg:col-span-7">
              <Breadcrumb>
                <BreadcrumbList>
                  <BreadcrumbItem>
                    <BreadcrumbLink asChild>
                      <Link to="/" className="text-primary-foreground/60 hover:text-primary-foreground text-[13px]">Accueil</Link>
                    </BreadcrumbLink>
                  </BreadcrumbItem>
                  <BreadcrumbSeparator className="text-primary-foreground/40" />
                  <BreadcrumbItem>
                    <BreadcrumbLink className="text-primary-foreground/60 text-[13px]">Qui nous accompagnons</BreadcrumbLink>
                  </BreadcrumbItem>
                  <BreadcrumbSeparator className="text-primary-foreground/40" />
                  <BreadcrumbItem>
                    <BreadcrumbPage className="text-primary-foreground text-[13px]">Professions de santé</BreadcrumbPage>
                  </BreadcrumbItem>
                </BreadcrumbList>
              </Breadcrumb>

              <div className="mt-8 text-center lg:text-left">
                <div className="flex items-center gap-3 justify-center lg:justify-start mb-5">
                  <span className="h-px w-10 bg-accent/60" />
                  <span className="text-accent text-[11px] font-bold tracking-[0.2em] uppercase font-body">N°02 / Santé</span>
                </div>
                <h1 className="font-display text-[28px] md:text-[56px] leading-[1.05] text-primary-foreground">
                  Concentrez-vous sur vos <span className="text-accent italic">patients</span>,<br className="hidden md:block" /> nous gérons vos chiffres.
                </h1>
                <p className="text-primary-foreground/75 text-[16px] leading-relaxed mt-6 font-body max-w-[540px] mx-auto lg:mx-0">
                  Médecin, dentiste, kinésithérapeute, vétérinaire : votre quotidien oscille entre la prise en charge de vos patients et la gestion de vos obligations comptables et fiscales.
                </p>
                <Button variant="accent" size="lg" className="rounded-full mt-8 whitespace-normal text-center group" asChild>
                  <Link to="/contact/">Consultation gratuite <ArrowRight size={16} className="ml-1 flex-shrink-0 transition-transform group-hover:translate-x-1" /></Link>
                </Button>
              </div>
            </div>

            <div className="lg:col-span-5 relative">
              <div className="rounded-2xl shadow-2xl overflow-hidden relative">
                <img src={imgHero} alt={"Médecin en blouse blanche, stéthoscope autour du cou, échangeant avec deux collègues"} className="w-full h-full object-cover" />
                <div className="absolute top-4 left-4 bg-primary-foreground/95 backdrop-blur-sm rounded-lg px-3 py-2 shadow-lg">
                  <p className="text-[10px] font-bold tracking-[0.15em] uppercase text-accent font-body">N°02</p>
                  <p className="text-[12px] font-display text-primary leading-tight">Santé / Patrimoine</p>
                </div>
              </div>
              <div className="hidden lg:block absolute -bottom-5 -left-5 bg-accent text-accent-foreground rounded-full px-5 py-3 shadow-xl rotate-[-4deg]">
                <p className="text-[11px] font-bold tracking-[0.15em] uppercase font-body">TVA mixte maîtrisée</p>
              </div>
            </div>
          </div>
        </section>

        {/* ── SERVICES ── */}
        <section className="bg-card py-6 md:py-12 relative overflow-hidden">
          <div className="pointer-events-none absolute top-10 left-1/2 -translate-x-1/2 select-none hidden md:block">
            <span aria-hidden="true" data-anim="text-scrub" data-scrub-dir="right" className="font-display italic text-[200px] leading-none text-foreground/[0.025] tracking-tight whitespace-nowrap">Expertise</span>
          </div>
          <div className="mx-auto max-w-[1200px] px-6 lg:px-12 relative z-10">
            <div data-anim="fade-up" className="mb-10 md:mb-16">
              <div className="flex items-center gap-3 mb-4">
                <span className="h-px w-12 bg-accent/60" />
                <span className="text-accent text-[11px] font-bold tracking-[0.2em] uppercase font-body">Notre méthode</span>
              </div>
              <h2 className="font-display text-[28px] md:text-[44px] text-foreground leading-[1.1] max-w-[800px]">
                Ce que MFinances fait <span className="text-accent italic">pour vous</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {services.map((s, i) => {
                const Icon = s.icon;
                return (
                  <div data-anim="fade-up" data-delay="0.08 + i * 0.06" key={s.title} >
                    <div className="group relative bg-secondary/60 rounded-2xl p-7 border border-border/50 hover:border-accent/40 hover:shadow-xl transition-all duration-500 overflow-hidden h-full">
                      <div className="pointer-events-none absolute -top-20 -right-20 w-48 h-48 rounded-full bg-accent/0 group-hover:bg-accent/10 blur-2xl transition-all duration-700" />
                      <div className="relative">
                        <div className="flex items-start justify-between mb-5">
                          <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center group-hover:bg-accent group-hover:scale-110 group-hover:-rotate-6 transition-all duration-500">
                            <Icon size={22} className="text-accent group-hover:text-accent-foreground transition-colors duration-500" strokeWidth={1.5} />
                          </div>
                          <span className="font-display text-[14px] text-accent group-hover:text-accent transition-colors">0{i + 1}</span>
                        </div>
                        <h3 className="text-[17px] font-bold font-body text-foreground mb-2">{s.title}</h3>
                        <p className="text-[14px] text-muted-foreground leading-[1.7] font-body">{s.desc}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── RÉSULTAT CONCRET ── */}
        <section className="bg-secondary py-10 md:py-10">
          <div className="mx-auto max-w-[800px] px-6 lg:px-12">
            <div data-anim="fade-up" className="text-center mb-10">
              <h2 className="font-display text-[24px] md:text-[36px] text-foreground leading-[1.15]">
                Résultat <span className="text-accent">concret</span>
              </h2>
            </div>

            <div data-anim="fade-up" data-delay="0.1" >
              <div className="bg-card rounded-2xl p-7 border border-border/50">
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-5">
                  <Stethoscope size={22} className="text-accent" strokeWidth={1.5} />
                </div>
                <h3 className="text-[17px] font-bold font-body text-foreground mb-3">Médecin généraliste : restructuration fiscale et patrimoniale</h3>
                <p className="text-[14px] text-muted-foreground leading-[1.7] font-body">
                  Un médecin généraliste avec un revenu annuel de 120 000 € a bénéficié d'une restructuration complète de sa situation fiscale et patrimoniale. Dans ce cas spécifique : passage en société, stratégie immobilière intégrée, optimisation de la rémunération : la charge fiscale annuelle a pu être réduite de façon significative, et un patrimoine immobilier substantiel a été constitué sur 10 ans.
                </p>
                <p className="text-[13px] text-foreground/70 italic font-body mt-3">
                  Les résultats varient selon la situation personnelle et professionnelle de chaque client.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ── FORFAITS ── */}
        <section className="bg-card py-10 md:py-10">
          <div className="mx-auto max-w-[900px] px-6 lg:px-12">
            <div data-anim="fade-up" className="text-center mb-10">
              <h2 className="font-display text-[24px] md:text-[36px] text-foreground leading-[1.15]">
                Forfaits <span className="text-accent">disponibles</span>
              </h2>
            </div>

            <div data-anim="fade-up" data-delay="0.1" >
              {/* Desktop table */}
              <div className="hidden sm:block bg-card rounded-2xl border border-border/50 overflow-hidden shadow-sm">
                <div className="overflow-x-auto">
                  <table className="w-full text-[14px]">
                    <thead>
                      <tr className="border-b border-border/30 bg-secondary/40">
                        <th className="text-left p-5 font-body font-normal text-muted-foreground w-[35%]"><span className="sr-only">Comparaison</span></th>
                        <th className="p-5 text-center"><span className="font-display font-bold text-[16px] text-primary">Essentiel</span></th>
                        <th className="p-5 text-center"><span className="font-display font-bold text-[16px] text-primary">Premium</span></th>
                        <th className="p-5 text-center"><span className="font-display font-bold text-[16px] text-accent">Excellence</span></th>
                      </tr>
                    </thead>
                    <tbody>
                      {compareRows.map((row, ri) => (
                        <tr key={row.label} className={`border-b border-border/20 last:border-0 ${ri === 0 ? "bg-primary/[0.03]" : ""}`}>
                          <td className="p-4 pl-5 font-medium text-foreground/80 font-body">{row.label}</td>
                          {row.values.map((v, ci) => (
                            <td key={ci} className="p-4 text-center">
                              {v === true ? (
                                <Check size={18} className="text-[hsl(145,63%,42%)] mx-auto" />
                              ) : v === "—" ? (
                                <Minus size={16} className="text-foreground/20 mx-auto" />
                              ) : (
                                <span className={`font-body ${row.isPrice ? "font-bold text-primary text-[15px]" : "text-foreground/70 text-[13px]"}`}>{v}</span>
                              )}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Mobile cards */}
              <div className="sm:hidden space-y-3">
                {compareRows.map((row, ri) => (
                  <div key={row.label} className={`bg-card rounded-xl border border-border/50 p-4 ${ri === 0 ? "bg-primary/[0.03]" : ""}`}>
                    <p className="text-[14px] font-semibold text-foreground font-body mb-3">{row.label}</p>
                    <div className="grid grid-cols-3 gap-2">
                      {["Essentiel", "Premium", "Excellence"].map((plan, ci) => (
                        <div key={plan} className="text-center">
                          <span className={`text-[10px] font-semibold uppercase tracking-wider font-body block mb-1 ${ci === 2 ? "text-accent" : "text-muted-foreground"}`}>{plan}</span>
                          {row.values[ci] === true ? (
                            <Check size={16} className="text-[hsl(145,63%,42%)] mx-auto" />
                          ) : row.values[ci] === "—" ? (
                            <Minus size={14} className="text-foreground/20 mx-auto" />
                          ) : (
                            <span className={`font-body text-[11px] ${row.isPrice ? "font-bold text-primary" : "text-foreground/70"}`}>{row.values[ci]}</span>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="text-center mt-8">
              <Button variant="accent" size="lg" className="rounded-full whitespace-normal text-center" asChild>
                <Link to="/tarifs/">Voir tous les tarifs <ArrowRight size={16} className="ml-1 flex-shrink-0" /></Link>
              </Button>
            </div>

            <div data-anim="fade-up" data-delay="0.2"  className="mt-10 text-center">
              <p className="text-[14px] text-muted-foreground font-body">
                Vous exercez en cabinet partagé ? Découvrez notre accompagnement dédié aux{" "}
                <Link to="/qui-nous-accompagnons/societe-de-moyens/" className="text-accent font-semibold hover:underline">
                  sociétés de moyens
                </Link>.
              </p>
            </div>
          </div>
        </section>

        {/* ── CTA FINAL ── */}
        <section className="bg-primary py-14 md:py-12 relative overflow-hidden">
          <img src={imgMeeting} alt="" className="absolute inset-0 w-full h-full object-cover opacity-15" />
          <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/85 to-primary/40" />
          <div className="pointer-events-none absolute -bottom-16 right-0 select-none hidden md:block">
            <span aria-hidden="true" data-anim="text-scrub" className="font-display italic text-[220px] leading-none text-primary-foreground/[0.05] tracking-tight">Discutons</span>
          </div>
          <div className="mx-auto max-w-[900px] px-6 lg:px-12 text-center relative z-10">
            <div data-anim="fade-up">
              <div className="flex items-center gap-3 mb-5 justify-center">
                <span className="h-px w-10 bg-accent/60" />
                <span className="text-accent text-[11px] font-bold tracking-[0.2em] uppercase font-body">Premier contact</span>
                <span className="h-px w-10 bg-accent/60" />
              </div>
              <h2 className="font-display text-[28px] md:text-[48px] text-primary-foreground leading-[1.1]">
                Prêt à <span className="text-accent italic">optimiser</span> votre situation ?
              </h2>
              <p className="text-primary-foreground/75 text-[16px] leading-relaxed mt-5 font-body max-w-[600px] mx-auto">
                Premier échange gratuit et confidentiel : nous analysons votre situation fiscale et patrimoniale.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-10">
                <Button variant="accent" size="lg" className="rounded-full whitespace-normal text-center group" asChild>
                  <Link to="/contact/">Consultation gratuite <ArrowRight size={16} className="ml-1 flex-shrink-0 transition-transform group-hover:translate-x-1" /></Link>
                </Button>
                <Button variant="outline-white" size="lg" className="rounded-full whitespace-normal text-center" asChild>
                  <Link to="/tarifs/">Voir les tarifs <ArrowRight size={16} className="ml-1 flex-shrink-0" /></Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
