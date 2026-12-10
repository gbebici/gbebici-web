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

// Os quatro caminhos, cada um num cartão fechado: foto, rótulo, título, uma linha e o botão, tudo dentro da borda.
// No computador os quatro ficam lado a lado e aparecem inteiros ao abrir a página; no celular, dois por linha.
// Os textos repetem o que cada página já diz. Ordem: shows (renda principal), artista, IA, produção.
type PathCard = {
  href: string;
  kicker: string;
  title: string;
  text: string;
  cta: string;
  lang: string;
  image: { src: string; alt: string; position: string };
};

const paths: PathCard[] = [
  {
    href: "/shows",
    kicker: "Ao vivo",
    title: "Shows para eventos",
    text: "Música ao vivo para casamentos, aniversários, eventos particulares e corporativos.",
    cta: "Entrar",
    lang: "pt-BR",
    image: { src: "/hero-bg.jpg", alt: "Gabriel Bebici em apresentação ao vivo", position: "62% 12%" },
  },
  {
    href: "/bebici",
    kicker: "Carreira autoral",
    title: "Bebici",
    text: "Cantor e compositor de MPB. Ouça o álbum Pessoa Física.",
    cta: "Entrar",
    lang: "pt-BR",
    image: { src: "/artist-portrait.jpg", alt: "Bebici", position: "50% 25%" },
  },
  {
    href: "/ia",
    kicker: "Inteligência artificial",
    title: "Projetos com IA",
    text: "Projetos com inteligência artificial em Vitória (ES).",
    cta: "Entrar",
    lang: "pt-BR",
    image: { src: "/ia-trabalho.jpg", alt: "Gabriel Bebici trabalhando", position: "30% 30%" },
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
    <main className="flex-1 container mx-auto px-5 pt-10 pb-14 md:px-6 md:pt-14 md:pb-16">
      <div className="max-w-6xl mx-auto w-full">
        <p className="text-gold-light text-[11px] md:text-xs tracking-[0.35em] uppercase mb-3">Vitória · ES · Brasil</p>
        <h1 className="font-serif-display text-4xl md:text-5xl font-medium leading-[1.05] mb-8 md:mb-10 tracking-tight">
          Gabriel <span className="italic text-gold">Bebici</span>
        </h1>

        {/* Cartões: foto em cima e todo o texto dentro do cartão, nunca sobre a foto */}
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:gap-5">
          {paths.map((p) => (
            <Link
              key={p.href}
              href={p.href}
              lang={p.lang}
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

export default Home;
