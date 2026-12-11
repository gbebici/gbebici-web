"use client";
// Site de produção musical nos dois idiomas: /producao (português) e /en/production (inglês).
// Antes ficava só em inglês em /musicproduction (que agora redireciona para /producao).
import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import FeaturedProduction from "@/components/FeaturedProduction";
import About from "@/components/About";
import PortfolioGrid from "@/components/PortfolioGrid";
import Process from "@/components/Process";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import References from "@/components/References";
import Intro from "@/components/Intro";
import WorkSection from "@/components/WorkSection";
import { producaoWork } from "@/lib/portfolio";
import type { Locale } from "@/lib/i18n";

export default function ProductionView({ locale }: { locale: Locale }) {
  const work = producaoWork[locale];
  return (
    <div lang={locale === "en" ? "en" : "pt-BR"} className="min-h-screen bg-background overflow-x-hidden max-w-full">
      {/* Film grain overlay */}
      <div className="grain-overlay" />

      <Navigation locale={locale} />
      <main>
        <Intro />
        <Hero locale={locale} />
        <FeaturedProduction locale={locale} />
        <About locale={locale} />
        <PortfolioGrid locale={locale} />
        <WorkSection
          variant="display"
          kicker={work.kicker}
          title={work.title}
          intro={work.intro}
          photos={work.photos}
          groups={work.groups}
        />
        <References locale={locale} />
        <Process locale={locale} />
        <Contact locale={locale} />
      </main>
      <Footer locale={locale} />
    </div>
  );
}
