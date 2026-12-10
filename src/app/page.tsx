// Home: porta de entrada neutra com o nome e quatro caminhos (blocos com foto), cada um com página própria.
// /shows fala só de eventos; /bebici, da carreira autoral; /ia, de inteligência artificial;
// /musicproduction é o site de produção.
import type { Metadata } from "next";
import Link from "next/link";
import { Instagram } from "lucide-react";
import { SITE_URL } from "@/lib/site";

const TITLE = "Gabriel Bebici | Música ao vivo, produção musical e IA em Vitória (ES)";
const DESCRIPTION =
  "Gabriel Bebici, de Vitória (ES): música ao vivo para eventos, projetos com inteligência artificial e produção musical.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/",
    siteName: "Gabriel Bebici",
    locale: "pt_BR",
    type: "website",
    images: [{ url: "/artist-portrait.jpg", alt: "Gabriel Bebici" }],
  },
};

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

// Os quatro caminhos, cada um num bloco com foto e um botão claro.
// Os textos repetem o que cada página já diz. Ordem: shows (renda principal), artista, IA, produção.
// IA ainda não tem foto: o bloco mostra só as letras "IA" no lugar da foto.
type PathCard = {
  href: string;
  kicker: string;
  title: string;
  text: string;
  cta: string;
  lang: string;
  image?: { src: string; alt: string; position: string };
};

const paths: PathCard[] = [
  {
    href: "/shows",
    kicker: "Ao vivo",
    title: "Shows para eventos",
    text: "Música ao vivo para casamentos, aniversários, eventos particulares e corporativos.",
    cta: "Entrar",
    lang: "pt-BR",
    image: { src: "/hero-bg.jpg", alt: "Gabriel Bebici em apresentação ao vivo", position: "60% 22%" },
  },
  {
    href: "/bebici",
    kicker: "Carreira autoral",
    title: "Bebici",
    text: "Cantor e compositor de MPB. Ouça o álbum Pessoa Física.",
    cta: "Entrar",
    lang: "pt-BR",
    image: { src: "/artist-portrait.jpg", alt: "Bebici", position: "50% 28%" },
  },
  {
    href: "/ia",
    kicker: "Inteligência artificial",
    title: "Projetos com IA",
    text: "Projetos com inteligência artificial, entre eles para a Rádio Espírito Santo.",
    cta: "Entrar",
    lang: "pt-BR",
  },
  {
    href: "/musicproduction",
    kicker: "Studio",
    title: "Music Production",
    text: "Remote production. Get your song finished.",
    cta: "Enter",
    lang: "en",
    image: { src: "/studio-image2.jpeg", alt: "Gabriel Bebici no estúdio", position: "50% 40%" },
  },
];

const Home = () => (
  <div className="gabriel-bebici min-h-screen flex flex-col">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    <main className="flex-1 container mx-auto px-6 pt-16 pb-20 md:pt-24 md:pb-28">
      <div className="max-w-6xl mx-auto w-full">
        <p className="text-gold-light text-xs md:text-sm tracking-[0.35em] uppercase mb-5">Vitória · ES · Brasil</p>
        <h1 className="font-serif-display text-5xl md:text-7xl font-medium leading-[1.05] mb-12 md:mb-16 tracking-tight">
          Gabriel <span className="italic text-gold">Bebici</span>
        </h1>

        {/* Blocos: foto em cima, texto embaixo (nunca texto sobre a foto) e um botão em cada */}
        <div className="grid md:grid-cols-2 gap-6 md:gap-8">
          {paths.map((p) => (
            <Link
              key={p.href}
              href={p.href}
              lang={p.lang}
              className="group flex flex-col overflow-hidden rounded-sm border border-border bg-card transition-colors duration-300 hover:border-[hsl(var(--gold)/0.6)]"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-secondary">
                {p.image ? (
                  <img
                    src={p.image.src}
                    alt={p.image.alt}
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    style={{ objectPosition: p.image.position }}
                    loading="lazy"
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span aria-hidden className="font-serif-display italic text-gold text-8xl md:text-9xl">
                      IA
                    </span>
                  </div>
                )}
              </div>
              <div className="flex flex-1 flex-col p-7 md:p-9">
                <p className="text-gold text-xs tracking-[0.25em] uppercase mb-4">{p.kicker}</p>
                <h2 className="font-serif-display text-3xl font-medium mb-3">{p.title}</h2>
                <p className="text-muted-foreground text-base font-light leading-relaxed mb-8">{p.text}</p>
                <span className="mt-auto inline-flex w-fit items-center gap-3 rounded-sm border border-[hsl(var(--gold)/0.7)] px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-[hsl(var(--gold))] transition-colors duration-300 group-hover:bg-[hsl(var(--gold))] group-hover:text-[hsl(var(--background))]">
                  {p.cta}
                  <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
    <footer className="container mx-auto px-6 py-10">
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

export default Home;
