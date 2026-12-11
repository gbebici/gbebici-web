"use client";
// Abertura da página de shows: foto ao vivo ocupando a tela, que encolhe e libera as informações
// (mesma ideia da página de produção). Nenhum texto fica por cima da foto.
// Textos mantidos da versão anterior; a frase "A sofisticação da música brasileira em curadoria
// refinada." saiu a pedido do Gabriel (10/12/2026), por deixar confuso o que ele faz.
import PhotoOpening from "@/components/PhotoOpening";
import { whatsappUrl, trackWhatsAppClick } from "@/lib/site";
import type { Locale } from "@/lib/i18n";

const T = {
  pt: {
    alt: "Gabriel Bebici em apresentação ao vivo",
    h1a: "Música ao Vivo para",
    h1b: "Eventos Selecionados",
    p: "Formatos Solo, Duo ou Trio para jantares e celebrações exclusivas.",
    cta: "Consultar Disponibilidade",
    videos: "Ver vídeos",
    msg: undefined as string | undefined,
  },
  en: {
    alt: "Gabriel Bebici performing live",
    h1a: "Live Music for",
    h1b: "Selected Events",
    p: "Solo, Duo or Trio formats for dinners and exclusive celebrations.",
    cta: "Check Availability",
    videos: "Watch videos",
    msg: "Hi Gabriel, I'd like a quote for a private event!",
  },
};

const HeroSection = ({ locale = "pt" }: { locale?: Locale }) => {
  const t = T[locale];
  return (
  <div id="hero">
    <PhotoOpening
      src="/hero-bg.jpg"
      alt={t.alt}
      objectPosition="62% 22%"
      photoSide="right"
      hint={locale === "en" ? "Scroll for more" : "Role para ver mais"}
    >
      <p className="text-gold-light text-xs md:text-sm tracking-[0.35em] uppercase mb-6">Gabriel Bebici</p>
      <h1 className="font-serif-display text-[2.4rem] leading-[1.1] md:text-5xl lg:text-6xl font-medium mb-6 tracking-tight">
        {t.h1a}
        <br />
        <span className="italic text-gold">{t.h1b}</span>
      </h1>
      <p className="max-w-md text-foreground/85 text-base md:text-lg mb-10 leading-[1.7] font-light">
        {t.p}
      </p>
      <div className="flex flex-wrap items-center gap-x-8 gap-y-5">
        <a
          href={whatsappUrl(t.msg)}
          onClick={() => trackWhatsAppClick()}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-3 rounded-full bg-[hsl(var(--gold))] px-8 py-4 text-xs md:text-sm font-semibold uppercase tracking-[0.2em] text-[hsl(var(--background))] transition-all duration-300 hover:bg-[hsl(var(--gold-light))] hover:-translate-y-0.5"
        >
          {t.cta}
          <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">→</span>
        </a>
        <a
          href="#video"
          className="text-foreground/80 hover:text-[hsl(var(--gold))] text-xs md:text-sm uppercase tracking-[0.2em] border-b border-border hover:border-[hsl(var(--gold))] pb-1 transition-colors duration-300"
        >
          {t.videos}
        </a>
      </div>
    </PhotoOpening>
  </div>
  );
};

export default HeroSection;
