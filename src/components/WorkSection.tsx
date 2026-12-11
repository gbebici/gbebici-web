// Bloco de portfólio ("Trabalhos e reconhecimento") usado dentro das páginas de shows, produção e Bebici.
// Só fatos do dossiê de 2025 e dos certificados do Prêmio da Música Capixaba enviados pelo Gabriel (11/12/2026).
// Regra de design: legenda sempre embaixo da foto, nunca por cima.
import type { ReactNode } from "react";

export type WorkPhoto = { src: string; alt: string; caption?: string; ratio?: "square" | "wide" | "tall" };
export type WorkGroup = { heading: string; text: ReactNode };

type WorkSectionProps = {
  id?: string;
  kicker: string;
  title: ReactNode;
  intro?: ReactNode;
  photos?: WorkPhoto[];
  groups: WorkGroup[];
  quote?: { text: string; author: string };
  // serif: páginas em tons terrosos (shows, Bebici); display: página de produção.
  variant?: "serif" | "display";
  className?: string;
};

const ratioClass = { square: "aspect-square", wide: "aspect-[4/3]", tall: "aspect-[4/5]" };

const WorkSection = ({ id = "trabalhos", kicker, title, intro, photos = [], groups, quote, variant = "serif", className = "" }: WorkSectionProps) => {
  const serif = variant === "serif";
  return (
    <section id={id} className={`scroll-mt-20 border-t border-border py-24 md:py-32 px-0 ${className}`}>
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto">
          <p className={`${serif ? "text-gold" : "font-mono text-primary"} text-xs tracking-[0.3em] uppercase mb-4`}>{kicker}</p>
          <h2
            className={
              serif
                ? "font-serif-display text-3xl md:text-5xl font-medium leading-tight mb-8"
                : "font-display text-3xl sm:text-4xl md:text-5xl font-extrabold leading-[1.05] mb-8 uppercase"
            }
          >
            {title}
          </h2>
          {intro && (
            <p className={`max-w-2xl text-foreground/85 leading-[1.8] mb-12 ${serif ? "font-light text-base md:text-lg" : "font-mono text-sm md:text-base text-muted-foreground"}`}>
              {intro}
            </p>
          )}

          {photos.length > 0 && (
            <div className={`grid gap-4 md:gap-5 mb-14 ${photos.length >= 4 ? "grid-cols-2 lg:grid-cols-4" : photos.length === 3 ? "grid-cols-2 md:grid-cols-3" : "grid-cols-1 sm:grid-cols-2"}`}>
              {photos.map((p) => (
                <figure key={p.src} className="flex flex-col">
                  <div className={`relative overflow-hidden rounded-sm bg-secondary ${ratioClass[p.ratio ?? "wide"]}`}>
                    <img src={p.src} alt={p.alt} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
                  </div>
                  {p.caption && <figcaption className="mt-2 text-muted-foreground text-xs tracking-wide">{p.caption}</figcaption>}
                </figure>
              ))}
            </div>
          )}

          <dl className="grid md:grid-cols-2 gap-x-14 gap-y-10">
            {groups.map((g) => (
              <div key={g.heading} className="border-t border-border pt-5">
                <dt className={`${serif ? "font-serif-display text-xl md:text-2xl" : "font-display text-lg md:text-xl uppercase"} mb-3`}>{g.heading}</dt>
                <dd className={`text-muted-foreground leading-[1.8] ${serif ? "font-light text-sm md:text-base" : "font-mono text-xs md:text-sm"}`}>{g.text}</dd>
              </div>
            ))}
          </dl>

          {quote && (
            <figure className="mt-14 border-l border-primary/40 pl-6 max-w-2xl">
              <blockquote className={`${serif ? "font-serif-display italic text-xl md:text-2xl" : "font-mono text-base md:text-lg"} leading-snug text-foreground/90`}>
                {quote.text}
              </blockquote>
              <figcaption className="mt-4 text-muted-foreground text-xs tracking-wide">{quote.author}</figcaption>
            </figure>
          )}
        </div>
      </div>
    </section>
  );
};

export default WorkSection;
