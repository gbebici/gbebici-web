"use client";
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

// Site de produção musical (em inglês). Antes era a home (/); agora fica em /musicproduction.
export default function MusicProduction() {
  return (
    <div lang="en" className="min-h-screen bg-background overflow-x-hidden max-w-full">
      {/* Film grain overlay */}
      <div className="grain-overlay" />

      <Navigation />
      <main>
        <Intro />
        <Hero />
        <FeaturedProduction />
        <About />
        <PortfolioGrid />
        <References />
        <Process />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
