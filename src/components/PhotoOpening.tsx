"use client";
// Abertura com foto (mesma ideia da página de produção): a página abre com a foto
// ocupando a tela e a foto já começa a encolher, liberando as informações.
// 11/12/2026, pedido do Gabriel: sem tempo parado antes de animar ("pode animar direto")
// e com um aviso discreto de que a página continua abaixo.
// No celular a foto fica em cima e as informações embaixo; no computador a foto
// vai para metade da tela e as informações ficam na outra metade.
// Regra de design: nenhum texto fica por cima da foto.
import { useEffect, useState, type ReactNode } from "react";

type PhotoOpeningProps = {
  src: string; // caminho da foto em /public
  alt: string;
  objectPosition?: string; // enquadramento da foto (ex.: "60% 25%"), para não cortar o rosto
  photoSide?: "left" | "right"; // lado da foto no computador
  children: ReactNode; // informações que aparecem ao lado (computador) ou embaixo (celular)
  hint?: string; // aviso de que a página continua abaixo, no idioma da página
};

const PhotoOpening = ({ src, alt, objectPosition = "50% 30%", photoSide = "left", children, hint = "Role para ver mais" }: PhotoOpeningProps) => {
  // open = foto já encolheu e as informações estão visíveis.
  const [open, setOpen] = useState(false);

  useEffect(() => {
    // Quem pediu menos movimento no aparelho já vê a página aberta.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setOpen(true);
      return;
    }
    // Começa a encolher no primeiro quadro desenhado, sem espera.
    const frame = requestAnimationFrame(() => setOpen(true));
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <section
      className={`gabriel-bebici relative overflow-hidden md:flex md:h-[calc(100svh-5rem)] md:min-h-[600px] ${
        photoSide === "right" ? "md:flex-row-reverse" : ""
      }`}
    >
      {/* Foto: começa ocupando tudo e encolhe */}
      <div
        className={`relative shrink-0 overflow-hidden transition-all duration-[900ms] ease-out md:h-full ${
          open ? "h-[64svh] md:basis-1/2" : "h-[calc(100svh-5rem)] md:basis-full"
        }`}
      >
        <img
          src={src}
          alt={alt}
          className="absolute inset-0 w-full h-full object-cover"
          style={{ objectPosition }}
          loading="eager"
        />
        {/* Só no celular: a parte de baixo da foto se mistura ao fundo, sem borda marcada */}
        <div
          aria-hidden
          className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[hsl(var(--background))] to-transparent md:hidden"
        />
      </div>

      {/* Informações: aparecem quando a foto termina de encolher */}
      <div
        className={`flex items-center md:basis-1/2 md:shrink-0 transition-opacity duration-700 ${
          open ? "opacity-100 delay-300" : "opacity-0"
        }`}
      >
        <div className="w-full px-6 pt-8 pb-16 md:px-12 md:py-12 lg:px-20">{children}</div>
      </div>

      {/* Aviso de que a página continua: texto pequeno e uma linha fina que desce, sem seta.
          Só no computador, onde a abertura ocupa a tela inteira; no celular o texto já aparece embaixo da foto. */}
      <div
        aria-hidden
        className={`pointer-events-none absolute bottom-6 hidden flex-col items-center gap-3 md:flex transition-opacity duration-700 ${
          photoSide === "right" ? "left-1/4 -translate-x-1/2" : "left-3/4 -translate-x-1/2"
        } ${open ? "opacity-100 delay-500" : "opacity-0"}`}
      >
        <span className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">{hint}</span>
        <span className="relative block h-10 w-px overflow-hidden bg-border">
          <span className="absolute inset-x-0 top-0 h-1/2 bg-[hsl(var(--gold))] animate-scroll-line motion-reduce:animate-none" />
        </span>
      </div>
    </section>
  );
};

export default PhotoOpening;
