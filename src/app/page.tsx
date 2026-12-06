// Home: porta de entrada neutra com o nome e quatro caminhos, cada um com página própria.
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

// Os quatro caminhos. Os textos repetem o que cada página já diz.
const paths = [
  {
    href: "/shows",
    kicker: "Ao vivo",
    title: "Shows para eventos",
    text: "Música ao vivo para casamentos, aniversários, eventos particulares e corporativos.",
    lang: "pt-BR",
  },
  {
    href: "/bebici",
    kicker: "Carreira autoral",
    title: "Bebici",
    text: "Cantor e compositor de MPB. Ouça o álbum Pessoa Física.",
    lang: "pt-BR",
  },
  {
    href: "/ia",
    kicker: "Inteligência artificial",
    title: "Projetos com IA",
    text: "Projetos com inteligência artificial, entre eles para a Rádio Espírito Santo.",
    lang: "pt-BR",
  },
  {
    href: "/musicproduction",
    kicker: "Studio",
    title: "Music Production",
    text: "Remote production. Get your song finished.",
    lang: "en",
  },
];

const Home = () => (
  <div className="gabriel-bebici min-h-screen flex flex-col">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    <main className="flex-1 container mx-auto px-6 py-24 md:py-32 flex flex-col justify-center">
      <div className="max-w-5xl mx-auto w-full">
        <p className="text-gold-light text-xs md:text-sm tracking-[0.35em] uppercase mb-6">Vitória · ES · Brasil</p>
        <h1 className="font-serif-display text-5xl md:text-7xl font-medium leading-[1.05] mb-16 md:mb-20 tracking-tight">
          Gabriel <span className="italic text-gold">Bebici</span>
        </h1>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {paths.map((p) => (
            <Link
              key={p.href}
              href={p.href}
              lang={p.lang}
              className="group block bg-card border border-border rounded-sm p-8 hover:-translate-y-1 hover:shadow-lg transition-all duration-500"
            >
              <p className="text-gold text-xs tracking-[0.25em] uppercase mb-6">{p.kicker}</p>
              <h2 className="font-serif-display text-2xl font-medium mb-4 group-hover:text-gold transition-colors duration-300">
                {p.title}
              </h2>
              <p className="text-muted-foreground text-sm font-light leading-relaxed mb-8">{p.text}</p>
              <span className="text-gold text-xs tracking-[0.2em] uppercase inline-flex items-center gap-2">
                {p.lang === "en" ? "Enter" : "Entrar"}
                <span className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden>→</span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </main>
    <footer className="container mx-auto px-6 py-10">
      <div className="max-w-5xl mx-auto flex items-center justify-between text-muted-foreground text-xs">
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
