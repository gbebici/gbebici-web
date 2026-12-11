// Home nos dois idiomas: / (português) e /en (inglês).
// Porta de entrada neutra com o nome e quatro caminhos (cartões com foto), cada um com página própria.
// /shows fala só de eventos; /bebici, da carreira autoral; /ia, de inteligência artificial; /producao, do estúdio.
import type { Metadata } from "next";
import Link from "next/link";
import { Instagram } from "lucide-react";
import { SITE_URL } from "@/lib/site";
import LangSwitch from "@/components/LangSwitch";
import { PAGES, pathFor, alternatesFor, ogLocale, type Locale } from "@/lib/i18n";

const META = {
  pt: {
    title: "Gabriel Bebici | Música ao vivo, produção musical e IA em Vitória (ES)",
    description: "Gabriel Bebici, de Vitória (ES): música ao vivo para eventos, projetos com inteligência artificial e produção musical.",
  },
  en: {
    title: "Gabriel Bebici | Live music, music production and AI in Vitória, Brazil",
    description: "Gabriel Bebici, from Vitória, Brazil: live music for events, artificial intelligence projects and music production.",
  },
};

export const homeMetadata = (locale: Locale): Metadata => ({
  title: META[locale].title,
  description: META[locale].description,
  alternates: alternatesFor("home", locale),
  openGraph: {
    title: META[locale].title,
    description: META[locale].description,
    url: PAGES.home[locale],
    siteName: "Gabriel Bebici",
    locale: ogLocale(locale),
    type: "website",
    images: [{ url: "/artist-portrait.jpg", alt: "Gabriel Bebici" }],
  },
});

// Dados estruturados da pessoa (só informações já publicadas no site).
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Gabriel Bebici",
  url: `${SITE_URL}/`,
  image: `${SITE_URL}/artist-portrait.jpg`,
  sameAs: ["https://www.instagram.com/gbebici/"],
  address: { "@type": "PostalAddress", addressLocality: "Vitória", addressRegion: "ES", addressCountry: "BR" },
};

// Os quatro caminhos, cada um num cartão fechado: foto, rótulo, título, uma linha e o botão, tudo dentro da borda.
// No computador os quatro ficam lado a lado e aparecem inteiros ao abrir a página; no celular, dois por linha.
// Os textos repetem o que cada página já diz. Ordem: shows (renda principal), artista, IA, produção.
type PathCard = {
  page: "shows" | "bebici" | "ia" | "producao";
  kicker: string;
  title: string;
  text: string;
  cta: string;
  image: { src: string; alt: string; position: string };
};

const IMG = {
  shows: { src: "/hero-bg.jpg", position: "62% 12%" },
  bebici: { src: "/pessoa-fisica-capa.jpg", position: "50% 50%" },
  ia: { src: "/artist-portrait.jpg", position: "50% 25%" },
  producao: { src: "/studio-image2.jpeg", position: "50% 40%" },
};

const PATHS: Record<Locale, PathCard[]> = {
  pt: [
    { page: "shows", kicker: "Ao vivo", title: "Shows para eventos", text: "Música ao vivo para casamentos, aniversários, eventos particulares e corporativos.", cta: "Entrar", image: { ...IMG.shows, alt: "Gabriel Bebici em apresentação ao vivo" } },
    { page: "bebici", kicker: "Carreira autoral", title: "Bebici", text: "Cantor e compositor de MPB. Ouça o álbum Pessoa Física.", cta: "Entrar", image: { ...IMG.bebici, alt: "Capa do álbum Pessoa Física" } },
    { page: "ia", kicker: "Inteligência artificial", title: "Projetos com IA", text: "Projetos com inteligência artificial em Vitória (ES).", cta: "Entrar", image: { ...IMG.ia, alt: "Gabriel Bebici" } },
    { page: "producao", kicker: "Estúdio", title: "Produção musical", text: "Produção a distância. Sua música finalizada.", cta: "Entrar", image: { ...IMG.producao, alt: "Gabriel Bebici no estúdio" } },
  ],
  en: [
    { page: "shows", kicker: "Live", title: "Shows for events", text: "Live music for weddings, birthdays, private and corporate events.", cta: "Enter", image: { ...IMG.shows, alt: "Gabriel Bebici performing live" } },
    { page: "bebici", kicker: "Original music", title: "Bebici", text: "MPB singer and songwriter. Listen to the album Pessoa Física.", cta: "Enter", image: { ...IMG.bebici, alt: "Cover of the album Pessoa Física" } },
    { page: "ia", kicker: "Artificial intelligence", title: "AI projects", text: "Artificial intelligence projects in Vitória, Brazil.", cta: "Enter", image: { ...IMG.ia, alt: "Gabriel Bebici" } },
    { page: "producao", kicker: "Studio", title: "Music Production", text: "Remote production. Get your song finished.", cta: "Enter", image: { ...IMG.producao, alt: "Gabriel Bebici in the studio" } },
  ],
};

const HomeView = ({ locale }: { locale: Locale }) => {
  const en = locale === "en";
  return (
  <div className="gabriel-bebici min-h-screen flex flex-col" lang={en ? "en" : undefined}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    <main className="flex-1 container mx-auto px-5 pt-10 pb-14 md:px-6 md:pt-14 md:pb-16">
      <div className="max-w-6xl mx-auto w-full">
        <div className="flex items-start justify-between gap-6 mb-3">
          <p className="text-gold-light text-[11px] md:text-xs tracking-[0.35em] uppercase">{en ? "Vitória · ES · Brazil" : "Vitória · ES · Brasil"}</p>
          <div className="flex items-center gap-6">
            <Link href={pathFor("sobre", locale)} className="text-muted-foreground hover:text-foreground text-xs tracking-[0.15em] uppercase transition-colors duration-300">
              {en ? "About" : "Sobre"}
            </Link>
            <LangSwitch page="home" locale={locale} />
          </div>
        </div>
        <h1 className="font-serif-display text-4xl md:text-5xl font-medium leading-[1.05] mb-8 md:mb-10 tracking-tight">
          Gabriel <span className="italic text-gold">Bebici</span>
        </h1>

        {/* Cartões: foto em cima e todo o texto dentro do cartão, nunca sobre a foto */}
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:gap-5">
          {PATHS[locale].map((p) => (
            <Link
              key={p.page}
              href={pathFor(p.page, locale)}
              className="group flex flex-col overflow-hidden rounded-md border border-border bg-card transition-colors duration-300 hover:border-[hsl(var(--gold)/0.7)]"
            >
              <div className="relative aspect-square overflow-hidden bg-secondary">
                <img
                  src={p.image.src}
                  alt={p.image.alt}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  style={{ objectPosition: p.image.position }}
                />
              </div>
              <div className="flex flex-1 flex-col p-4 md:p-5">
                <p className="text-gold text-[10px] md:text-[11px] tracking-[0.2em] uppercase mb-2">{p.kicker}</p>
                <h2 className="font-serif-display text-xl md:text-2xl font-medium leading-tight mb-2">{p.title}</h2>
                <p className="hidden sm:block text-muted-foreground text-sm font-light leading-snug mb-4">{p.text}</p>
                <span className="mt-auto flex w-full items-center justify-center gap-2 rounded-sm border border-[hsl(var(--gold)/0.7)] py-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[hsl(var(--gold))] transition-colors duration-300 group-hover:bg-[hsl(var(--gold))] group-hover:text-[hsl(var(--background))]">
                  {p.cta}
                  <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
    <footer className="container mx-auto px-5 py-8 md:px-6">
      <div className="max-w-6xl mx-auto flex items-center justify-between text-muted-foreground text-xs">
        <p>© {new Date().getFullYear()} Gabriel Bebici</p>
        <a
          href="https://www.instagram.com/gbebici/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram"
          className="hover:text-gold transition-colors duration-300"
        >
          <Instagram className="w-5 h-5" strokeWidth={1.5} />
        </a>
      </div>
    </footer>
  </div>
  );
};

export default HomeView;
