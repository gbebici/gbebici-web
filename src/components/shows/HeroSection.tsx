"use client";
// Abertura da página de shows: foto ao vivo ocupando a tela, que encolhe e libera as informações
// (mesma ideia da página de produção). Nenhum texto fica por cima da foto.
// Textos mantidos da versão anterior; a frase "A sofisticação da música brasileira em curadoria
// refinada." saiu a pedido do Gabriel (10/12/2026), por deixar confuso o que ele faz.
import PhotoOpening from "@/components/PhotoOpening";
import { whatsappUrl, trackWhatsAppClick } from "@/lib/site";

const HeroSection = () => (
  <div id="hero">
    <PhotoOpening
      src="/hero-bg.jpg"
      alt="Gabriel Bebici em apresentação ao vivo"
      objectPosition="62% 22%"
      photoSide="right"
    >
      <p className="text-gold-light text-xs md:text-sm tracking-[0.35em] uppercase mb-6">Gabriel Bebici</p>
      <h1 className="font-serif-display text-[2.4rem] leading-[1.1] md:text-5xl lg:text-6xl font-medium mb-6 tracking-tight">
        Música ao Vivo para
        <br />
        <span className="italic text-gold">Eventos Selecionados</span>
      </h1>
      <p className="max-w-md text-foreground/85 text-base md:text-lg mb-10 leading-[1.7] font-light">
        Formatos Solo, Duo ou Trio para jantares e celebrações exclusivas.
      </p>
      <div className="flex flex-wrap items-center gap-x-8 gap-y-5">
        <a
          href={whatsappUrl()}
          onClick={() => trackWhatsAppClick()}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-3 rounded-full bg-[hsl(var(--gold))] px-8 py-4 text-xs md:text-sm font-semibold uppercase tracking-[0.2em] text-[hsl(var(--background))] transition-all duration-300 hover:bg-[hsl(var(--gold-light))] hover:-translate-y-0.5"
        >
          Consultar Disponibilidade
          <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">→</span>
        </a>
        <a
          href="#video"
          className="text-foreground/80 hover:text-[hsl(var(--gold))] text-xs md:text-sm uppercase tracking-[0.2em] border-b border-border hover:border-[hsl(var(--gold))] pb-1 transition-colors duration-300"
        >
          Ver vídeos
        </a>
      </div>
    </PhotoOpening>
  </div>
);

export default HeroSection;
