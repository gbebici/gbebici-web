"use client";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import type { Locale } from "@/lib/i18n";

const T = {
  pt: {
    kicker: "O Diferencial", h2a: "Versatilidade", h2b: "Refinada",
    p: [
      "Com um repertório de milhares de músicas e uma tradição familiar que atravessa gerações, Gabriel Bebici une autenticidade, sensibilidade e técnica apurada em cada apresentação.",
      "Um evento especial de verdade merece a música perfeita. E essa curadoria musical personalizada é feita em tempo real pelo artista, acompanhando o feeling dos convidados. Do MPB mais intimista ao axé retrô envolvente, sempre com a sensibilidade que ocasiões especiais exigem.",
      "Casamentos, aniversários, eventos particulares e corporativos em Vitória, na Grande Vitória e em todo o Espírito Santo.",
    ],
    stats: ["Anos de Palco", "Eventos", "Músicas"],
  },
  en: {
    kicker: "What Sets Him Apart", h2a: "Refined", h2b: "Versatility",
    p: [
      "With a repertoire of thousands of songs and a family tradition that spans generations, Gabriel Bebici brings authenticity, sensitivity and refined technique to every performance.",
      "A truly special event deserves the perfect music. The artist curates the setlist in real time, following the mood of the guests. From intimate MPB to lively retro axé, always with the sensitivity special occasions call for.",
      "Weddings, birthdays, private and corporate events in Vitória, Greater Vitória and across Espírito Santo, Brazil.",
    ],
    stats: ["Years on Stage", "Events", "Songs"],
  },
};

const AboutSection = ({ locale = "pt" }: { locale?: Locale }) => {
  const t = T[locale];
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="sobre" className="gabriel-bebici scroll-mt-20 py-28 md:py-36">
      <div className="container px-6">
        <div
          ref={ref}
          className={`grid md:grid-cols-2 gap-16 items-center max-w-5xl mx-auto transition-all duration-700 ease-out ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          {/* Image */}
          <div className="relative">
            <a href="https://www.instagram.com/gbebici/" target="_blank" rel="noopener noreferrer" className="block aspect-[3/4] overflow-hidden rounded-sm group">
              <img
                src="/artist-portrait.jpg"
                alt="Gabriel Bebici"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                loading="lazy"
              />
            </a>
            <div className="absolute -bottom-4 -right-4 w-24 h-24 border border-gold/20 rounded-sm" />
          </div>

          {/* Text */}
          <div>
            <p className="text-gold text-xs tracking-[0.3em] uppercase mb-4">{t.kicker}</p>
            <h2 className="font-serif-display text-3xl md:text-4xl font-medium mb-6 leading-tight">
              {t.h2a}
              <br />
              <span className="italic text-gold">{t.h2b}</span>
            </h2>
            <div className="space-y-4 text-muted-foreground font-light leading-relaxed text-sm md:text-base">
              {t.p.map((x) => <p key={x}>{x}</p>)}
            </div>
            <div className="mt-8 pt-8 border-t border-border">
              <div className="grid grid-cols-3 gap-6">
                <div className="text-center">
                  <p className="text-gold font-serif-display text-2xl">20+</p>
                  <p className="text-muted-foreground text-xs tracking-wide uppercase mt-1">{t.stats[0]}</p>
                </div>
                <div className="text-center">
                  <p className="text-gold font-serif-display text-2xl">700+</p>
                  <p className="text-muted-foreground text-xs tracking-wide uppercase mt-1">{t.stats[1]}</p>
                </div>
                <div className="text-center">
                  <p className="text-gold font-serif-display text-2xl">1000+</p>
                  <p className="text-muted-foreground text-xs tracking-wide uppercase mt-1">{t.stats[2]}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;