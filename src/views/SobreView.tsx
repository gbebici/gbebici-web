// Página "Sobre" nos dois idiomas: /sobre (português) e /en/about (inglês).
// Junta a trajetória e leva para as quatro frentes. Só fatos do dossiê de 2025, dos cartões do
// Prêmio da Música Capixaba e do Spotify (álbum Pessoa Física). O parágrafo novo sobre IA e
// versatilidade espera a aprovação do Gabriel antes de entrar aqui.
import type { Metadata } from "next";
import Link from "next/link";
import { Instagram } from "lucide-react";
import PhotoOpening from "@/components/PhotoOpening";
import LangSwitch from "@/components/LangSwitch";
import { PAGES, pathFor, alternatesFor, ogLocale, type Locale, type PageKey } from "@/lib/i18n";
import { SITE_URL } from "@/lib/site";

const T = {
  pt: {
    title: "Sobre Gabriel Bebici | Músico e produtor musical em Vitória (ES)",
    description:
      "Gabriel Bebici é músico, cantor, compositor, multi-instrumentista e produtor musical. Nasceu no Paraná e vive em Vitória, no Espírito Santo.",
    kicker: "Sobre",
    lead: "Músico, cantor, compositor, multi-instrumentista e produtor musical. Nasceu no Paraná e vive em Vitória, no Espírito Santo.",
    alt: "Gabriel Bebici com violão e teclado",
    pathKicker: "Trajetória",
    path: [
      "Começou aos 2 anos e meio, tocando com a família de músicos em casamentos, festas, formaturas e eventos particulares no Paraná, em Santa Catarina, no Rio Grande do Sul e em São Paulo.",
      "Na adolescência passou a trabalhar também em estúdio, como editor contratado e produtor independente.",
      "É cofundador do Chorou Bebel, mantém desde 2014 a produtora DIV.co com VT, Mateus Tavares e Gabriel Tosi, trabalhou na equipe de produção musical do Bravo Estúdio e, na pandemia, dirigiu a engenharia de som de mais de 450 lives e podcasts.",
      "Foi finalista do Prêmio da Música Capixaba em Melhor Técnico de Áudio (1ª edição) e em Produtor Musical (3ª edição). Em 2026 lançou Pessoa Física, primeiro álbum solo, como Bebici.",
    ],
    nowKicker: "Hoje",
    now: [
      { page: "shows", title: "Shows para eventos", text: "Música ao vivo para casamentos, aniversários, eventos particulares e corporativos." },
      { page: "bebici", title: "Bebici", text: "Carreira autoral. Cantor e compositor de MPB." },
      { page: "producao", title: "Produção musical", text: "Produção a distância, da ideia à música pronta para lançar." },
      { page: "ia", title: "Projetos com IA", text: "Projetos com inteligência artificial." },
    ] as { page: PageKey; title: string; text: string }[],
  },
  en: {
    title: "About Gabriel Bebici | Musician and music producer from Vitória, Brazil",
    description:
      "Gabriel Bebici is a musician, singer, songwriter, multi-instrumentalist and music producer. Born in Paraná, Brazil, he lives in Vitória, Espírito Santo.",
    kicker: "About",
    lead: "Musician, singer, songwriter, multi-instrumentalist and music producer. Born in Paraná, Brazil, he lives in Vitória, Espírito Santo.",
    alt: "Gabriel Bebici with a guitar and a keyboard",
    pathKicker: "Background",
    path: [
      "He started at 2 and a half, playing with his family of musicians at weddings, parties, graduations and private events in the Brazilian states of Paraná, Santa Catarina, Rio Grande do Sul and São Paulo.",
      "As a teenager he also started working in studios, as a hired editor and independent producer.",
      "He co-founded the band Chorou Bebel, has run the production company DIV.co with VT, Mateus Tavares and Gabriel Tosi since 2014, worked on the music production team of Bravo Estúdio and, during the pandemic, led the sound engineering of more than 450 live streams and podcasts.",
      "He was a finalist at the Prêmio da Música Capixaba, the music award of Espírito Santo, for Best Audio Engineer (1st edition) and Music Producer (3rd edition). In 2026 he released Pessoa Física, his first solo album, as Bebici.",
    ],
    nowKicker: "Today",
    now: [
      { page: "shows", title: "Shows for events", text: "Live music for weddings, birthdays, private and corporate events." },
      { page: "bebici", title: "Bebici", text: "Original music. MPB singer and songwriter." },
      { page: "producao", title: "Music Production", text: "Remote production, from the idea to a release-ready song." },
      { page: "ia", title: "AI projects", text: "Artificial intelligence projects." },
    ] as { page: PageKey; title: string; text: string }[],
  },
};

export const sobreMetadata = (locale: Locale): Metadata => {
  const t = T[locale];
  return {
    title: t.title,
    description: t.description,
    alternates: alternatesFor("sobre", locale),
    openGraph: {
      title: t.title,
      description: t.description,
      url: PAGES.sobre[locale],
      siteName: "Gabriel Bebici",
      locale: ogLocale(locale),
      type: "profile",
      images: [{ url: "/portfolio/multi-instrumentista.jpg", alt: t.alt }],
    },
  };
};

const SobreView = ({ locale }: { locale: Locale }) => {
  const t = T[locale];
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: `${SITE_URL}${PAGES.sobre[locale]}`,
    inLanguage: locale === "en" ? "en" : "pt-BR",
    mainEntity: {
      "@type": "Person",
      name: "Gabriel Bebici",
      alternateName: ["Bebici", "Gabriel do Espírito Santo Bebici"],
      url: `${SITE_URL}/`,
      image: `${SITE_URL}/portfolio/multi-instrumentista.jpg`,
      sameAs: ["https://www.instagram.com/gbebici/", "https://open.spotify.com/artist/7Fh3AjRYL3X8SvyZqF2iaz"],
      address: { "@type": "PostalAddress", addressLocality: "Vitória", addressRegion: "ES", addressCountry: "BR" },
    },
  };
  return (
    <div className="gabriel-bebici min-h-screen" lang={locale === "en" ? "en" : undefined}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <header className="container mx-auto px-6">
        <div className="flex h-20 items-center justify-between">
          <Link href={pathFor("home", locale)} className="font-serif-display text-lg tracking-wide text-gold">GB</Link>
          <LangSwitch page="sobre" locale={locale} />
        </div>
      </header>
      <main>
        <PhotoOpening src="/portfolio/multi-instrumentista.jpg" alt={t.alt} objectPosition="50% 30%" photoSide="left" hint={locale === "en" ? "Scroll for more" : "Role para ver mais"}>
          <p className="text-gold text-xs tracking-[0.3em] uppercase mb-4">{t.kicker}</p>
          <h1 className="font-serif-display text-5xl md:text-7xl font-medium leading-[1] tracking-tight mb-8">
            Gabriel <span className="italic text-gold">Bebici</span>
          </h1>
          <p className="max-w-md text-foreground/85 font-light leading-[1.8] text-base md:text-lg">{t.lead}</p>
        </PhotoOpening>

        <section className="border-t border-border py-24 md:py-32">
          <div className="container mx-auto px-6">
            <div className="max-w-3xl mx-auto">
              <p className="text-gold text-xs tracking-[0.3em] uppercase mb-8">{t.pathKicker}</p>
              <div className="space-y-6 text-foreground/85 font-light leading-[1.8] text-base md:text-lg">
                {t.path.map((x) => <p key={x}>{x}</p>)}
              </div>
            </div>
          </div>
        </section>

        <section className="border-t border-border py-24 md:py-28">
          <div className="container mx-auto px-6">
            <div className="max-w-3xl mx-auto">
              <p className="text-gold text-xs tracking-[0.3em] uppercase mb-8">{t.nowKicker}</p>
              <ul className="divide-y divide-border border-y border-border">
                {t.now.map((n) => (
                  <li key={n.page}>
                    <Link href={pathFor(n.page, locale)} className="group flex items-center justify-between gap-6 py-6">
                      <span>
                        <span className="block font-serif-display text-2xl md:text-3xl group-hover:text-gold transition-colors duration-300">{n.title}</span>
                        <span className="block mt-1 text-muted-foreground text-sm font-light">{n.text}</span>
                      </span>
                      <span aria-hidden className="text-gold transition-transform duration-300 group-hover:translate-x-1">→</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </main>
      <footer className="container mx-auto px-6 py-10">
        <div className="max-w-3xl mx-auto flex items-center justify-between text-muted-foreground text-xs">
          <p>© {new Date().getFullYear()} Gabriel Bebici</p>
          <a href="https://www.instagram.com/gbebici/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="hover:text-gold transition-colors duration-300">
            <Instagram className="w-5 h-5" strokeWidth={1.5} />
          </a>
        </div>
      </footer>
    </div>
  );
};

export default SobreView;
