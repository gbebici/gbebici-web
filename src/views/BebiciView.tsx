// Página do artista Bebici (carreira autoral).
// Nome artístico daqui pra frente: "Bebici". "Gabriel Bebici" fica como nome alternativo,
// para Google e IAs ligarem o nome novo ao nome que a internet já conhece.
//
// Fontes de cada fato desta página (conferidas em 06/12/2026):
// - Spotify, página do artista (bio escrita pelo próprio artista): nome completo, paranaense,
//   vive em Vitória (ES), multi-instrumentista, produtor musical, engenheiro de áudio,
//   compositor e intérprete, começou aos 2 anos cantando em casamentos com a banda da família.
// - Spotify, página do álbum Pessoa Física: lançamento em 18/09/2026, 11 faixas, ordem,
//   durações e selo (Orangeira Music).
// - Tribuna Online, 13/10/2026 (Flávio Carvalho): primeiro álbum solo, mistura de MPB, groove
//   e jazz, ex-integrante do Chorou Bebel e do Zé Maholics, e a frase citada.
// - A Gazeta, 09/10/2024: finalista em Produção Musical no 3º Prêmio da Música Capixaba.
// Nada aqui foi deduzido: o que não tem fonte ficou de fora.
import Link from "next/link";
import { Instagram } from "lucide-react";
import { SITE_URL } from "@/lib/site";
import { hasLivePosts } from "@/lib/blog";
import PhotoOpening from "@/components/PhotoOpening";
import WorkSection from "@/components/WorkSection";
import LangSwitch from "@/components/LangSwitch";
import type { Metadata } from "next";
import { PAGES, pathFor, alternatesFor, ogLocale, type Locale } from "@/lib/i18n";
import { bebiciWork } from "@/lib/portfolio";

// Mesmo conteúdo em /bebici (português) e /en/bebici (inglês). A página em português é a principal.
const PAGE_URL = `${SITE_URL}${PAGES.bebici.pt}`;

export const BEBICI_META = {
  pt: {
    title: "Bebici | Cantor e compositor de MPB de Vitória (ES)",
    description:
      "Bebici (Gabriel Bebici) é cantor e compositor de MPB de Vitória, Espírito Santo. Ouça Pessoa Física, primeiro álbum solo, com 11 faixas entre MPB, groove e jazz.",
  },
  en: {
    title: "Bebici | Brazilian MPB singer and songwriter from Vitória, Brazil",
    description:
      "Bebici (Gabriel Bebici) is an MPB singer and songwriter from Vitória, Espírito Santo, Brazil. Listen to Pessoa Física, his first solo album, with 11 tracks blending MPB, groove and jazz.",
  },
};

export const bebiciMetadata = (locale: Locale): Metadata => {
  const m = BEBICI_META[locale];
  const url = `${SITE_URL}${PAGES.bebici[locale]}`;
  return {
    title: m.title,
    description: m.description,
    keywords: ["Bebici", "Gabriel Bebici", "MPB", locale === "pt" ? "cantor de MPB" : "MPB singer", locale === "pt" ? "compositor" : "songwriter", "Pessoa Física", "Vitória", "Espírito Santo"],
    alternates: alternatesFor("bebici", locale),
    robots: { index: true, follow: true },
    openGraph: {
      title: m.title,
      description: m.description,
      url,
      siteName: "Bebici",
      locale: ogLocale(locale),
      type: "profile",
      images: [{ url: `${SITE_URL}/artist-portrait.jpg`, alt: "Bebici" }],
    },
    twitter: { card: "summary_large_image", title: m.title, description: m.description, images: [`${SITE_URL}/artist-portrait.jpg`] },
  };
};


const T = {
  pt: {
    album: "Álbum", about: "Sobre", listen: "Ouvir",
    kicker: "Cantor e compositor · Vitória · ES",
    lead: "MPB de Vitória, no Espírito Santo.",
    sub: "Pessoa Física, o primeiro álbum solo, saiu em setembro de 2026.",
    spotify: "Ouvir no Spotify",
    albumKicker: "Álbum · 2026",
    albumText: "Primeiro álbum solo do Bebici, lançado em 18 de setembro de 2026 pela Orangeira Music. São 11 faixas que misturam MPB, groove e jazz.",
    quote: "“É a obra que melhor me descreveu até hoje.”",
    quoteBy: "Bebici, em entrevista à",
    tracks: "11 faixas · 29 min 56 s",
    playerTitle: "Pessoa Física no Spotify",
    whoA: "Quem é ",
    who: [
      "Bebici é o nome artístico de Gabriel do Espírito Santo Bebici, cantor, compositor e multi-instrumentista paranaense que vive em Vitória, no Espírito Santo.",
      "Começou aos 2 anos, cantando em casamentos com a banda da família. Também é produtor musical e engenheiro de áudio.",
      "Foi integrante do Chorou Bebel e do Zé Maholics. Em 2024, foi finalista em Produção Musical no 3º Prêmio da Música Capixaba.",
    ],
    follow: "Ouvir e seguir",
    blog: "Blog",
  },
  en: {
    album: "Album", about: "About", listen: "Listen",
    kicker: "Singer and songwriter · Vitória · Brazil",
    lead: "MPB from Vitória, Espírito Santo, Brazil.",
    sub: "Pessoa Física, his first solo album, came out in September 2026.",
    spotify: "Listen on Spotify",
    albumKicker: "Album · 2026",
    albumText: "Bebici's first solo album, released on September 18, 2026 by Orangeira Music. Its 11 tracks blend MPB, groove and jazz.",
    quote: "“It is the work that has described me best so far.” (translated)",
    quoteBy: "Bebici, in an interview with",
    tracks: "11 tracks · 29 min 56 s",
    playerTitle: "Pessoa Física on Spotify",
    whoA: "Who is ",
    who: [
      "Bebici is the stage name of Gabriel do Espírito Santo Bebici, a singer, songwriter and multi-instrumentalist from Paraná, Brazil, who lives in Vitória, Espírito Santo.",
      "He started at 2, singing at weddings with his family's band. He is also a music producer and audio engineer.",
      "He was a member of Chorou Bebel and Zé Maholics. In 2024 he was a finalist for Music Production at the 3rd Prêmio da Música Capixaba, the music award of Espírito Santo.",
    ],
    follow: "Listen and follow",
    blog: "Blog (in Portuguese)",
  },
};

// Perfis oficiais conferidos (todos ainda com o nome "Gabriel Bebici").
const LINKS = {
  spotifyArtist: "https://open.spotify.com/artist/7Fh3AjRYL3X8SvyZqF2iaz",
  spotifyAlbum: "https://open.spotify.com/album/3BvuucC0AgELaxepCNob1T",
  spotifyEmbed: "https://open.spotify.com/embed/album/3BvuucC0AgELaxepCNob1T?utm_source=generator&theme=0",
  appleMusic: "https://music.apple.com/br/artist/gabriel-bebici/1628933620",
  audiomack: "https://audiomack.com/gabriel-bebici",
  instagram: "https://www.instagram.com/gbebici/",
  tribuna:
    "https://tribunaonline.com.br/at2/musica/retrato-fiel-e-emotivo-de-gabriel-bebici-em-novo-disco-332691",
};

// Faixas na ordem e com a duração mostradas no Spotify.
const TRACKS: { title: string; duration: string }[] = [
  { title: "Coisas Estranhas", duration: "3:00" },
  { title: "Saudade", duration: "2:22" },
  { title: "Sofá Cama", duration: "2:17" },
  { title: "Tocando No Escuro", duration: "4:47" },
  { title: "Oceano da Preguiça", duration: "2:18" },
  { title: "Chove Nem Molha", duration: "2:36" },
  { title: "Gato do Mato", duration: "2:47" },
  { title: "Sonho", duration: "2:30" },
  { title: "Morrendo (De Amor)", duration: "2:08" },
  { title: "Pagodinho Pesadelo", duration: "3:04" },
  { title: "Samba Pra Eles", duration: "2:03" },
];

// "3:00" -> "PT3M0S" (formato de duração do schema.org).
const toIsoDuration = (d: string) => {
  const [m, s] = d.split(":").map(Number);
  return `PT${m}M${s}S`;
};

// Dados estruturados (schema.org): o artista e o álbum, ligados entre si.
// sameAs liga o nome novo aos perfis que já existem com o nome antigo.
const ARTIST_ID = `${PAGE_URL}#artista`;
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Person", "MusicGroup"],
      "@id": ARTIST_ID,
      name: "Bebici",
      alternateName: ["Gabriel Bebici", "Gabriel do Espírito Santo Bebici"],
      url: PAGE_URL,
      image: `${SITE_URL}/artist-portrait.jpg`,
      description: "Cantor e compositor de MPB de Vitória, Espírito Santo.",
      jobTitle: ["Cantor", "Compositor", "Multi-instrumentista", "Produtor musical"],
      genre: ["MPB", "Música popular brasileira"],
      homeLocation: {
        "@type": "Place",
        name: "Vitória, Espírito Santo",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Vitória",
          addressRegion: "ES",
          addressCountry: "BR",
        },
      },
      sameAs: [LINKS.spotifyArtist, LINKS.appleMusic, LINKS.audiomack, LINKS.instagram],
      subjectOf: {
        "@type": "NewsArticle",
        headline: "Retrato fiel e emotivo de Gabriel Bebici em novo disco",
        url: LINKS.tribuna,
        datePublished: "2026-10-13",
        publisher: { "@type": "Organization", name: "Tribuna Online" },
      },
      album: { "@id": `${PAGE_URL}#pessoa-fisica` },
    },
    {
      "@type": "MusicAlbum",
      "@id": `${PAGE_URL}#pessoa-fisica`,
      name: "Pessoa Física",
      byArtist: { "@id": ARTIST_ID },
      datePublished: "2026-09-18",
      albumReleaseType: "https://schema.org/AlbumRelease",
      genre: ["MPB", "Groove", "Jazz"],
      numTracks: TRACKS.length,
      recordLabel: { "@type": "Organization", name: "Orangeira Music" },
      sameAs: [LINKS.spotifyAlbum],
      track: {
        "@type": "ItemList",
        numberOfItems: TRACKS.length,
        itemListElement: TRACKS.map((t, i) => ({
          "@type": "ListItem",
          position: i + 1,
          item: {
            "@type": "MusicRecording",
            name: t.title,
            duration: toIsoDuration(t.duration),
            byArtist: { "@id": ARTIST_ID },
          },
        })),
      },
    },
  ],
};

const Kicker = ({ children }: { children: React.ReactNode }) => (
  <p className="text-gold text-xs tracking-[0.3em] uppercase mb-5">{children}</p>
);

const BebiciView = ({ locale }: { locale: Locale }) => {
  const t = T[locale];
  const en = locale === "en";
  const work = bebiciWork[locale];
  return (
  <div className="gabriel-bebici min-h-screen" lang={en ? "en" : undefined}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

    {/* Cabeçalho: volta para a home e atalho para ouvir */}
    <header className="container mx-auto px-6">
      <div className="flex h-20 items-center justify-between">
        <Link href={pathFor("home", locale)} className="font-serif-display text-lg tracking-wide text-gold">
          GB
        </Link>
        <nav className="flex items-center gap-6 sm:gap-8">
          <a
            href="#pessoa-fisica"
            className="hidden sm:inline text-muted-foreground hover:text-foreground text-xs tracking-[0.15em] uppercase transition-colors duration-300"
          >
            {t.album}
          </a>
          {hasLivePosts("bebici") && (
            <Link
              href="/bebici/blog"
              className="hidden sm:inline text-muted-foreground hover:text-foreground text-xs tracking-[0.15em] uppercase transition-colors duration-300"
            >
              {t.blog}
            </Link>
          )}
          <a
            href="#sobre"
            className="hidden sm:inline text-muted-foreground hover:text-foreground text-xs tracking-[0.15em] uppercase transition-colors duration-300"
          >
            {t.about}
          </a>
          <a
            href={LINKS.spotifyArtist}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gold text-xs tracking-[0.15em] uppercase hover:text-gold-light transition-colors duration-300 font-semibold"
          >
            {t.listen}
          </a>
          <LangSwitch page="bebici" locale={locale} />
        </nav>
      </div>
    </header>

    <main>
      {/* Abertura: retrato ocupando a tela, que encolhe e libera as informações (nenhum texto sobre a foto) */}
      <PhotoOpening src="/pessoa-fisica-capa.jpg" alt={locale === "en" ? "Cover of the album Pessoa Física" : "Capa do álbum Pessoa Física"} objectPosition="50% 45%" photoSide="left" hint={locale === "en" ? "Scroll for more" : "Role para ver mais"}>
        <p className="text-gold-light text-xs md:text-sm tracking-[0.35em] uppercase mb-6">
          {t.kicker}
        </p>
        <h1 className="font-serif-display text-7xl md:text-8xl lg:text-9xl font-medium leading-[0.95] tracking-tight mb-8">
          <span className="italic text-gold">Bebici</span>
        </h1>
        <p className="text-foreground/85 font-light leading-[1.8] text-base md:text-lg max-w-md mb-3">
          {t.lead}
        </p>
        <p className="text-muted-foreground font-light leading-[1.8] text-sm md:text-base max-w-md mb-10">
          {t.sub}
        </p>
        <div className="flex flex-wrap items-center gap-4">
          <a
            href={LINKS.spotifyAlbum}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block gradient-gold text-primary-foreground font-medium text-xs md:text-sm tracking-[0.2em] uppercase px-8 py-4 rounded-sm hover:scale-105 active:scale-100 transition-all duration-300"
          >
            {t.spotify}
          </a>
          <a
            href={LINKS.appleMusic}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block border border-border text-foreground/85 font-medium text-xs md:text-sm tracking-[0.2em] uppercase px-8 py-4 rounded-sm hover:text-[hsl(var(--gold))] hover:border-[hsl(var(--gold))] transition-colors duration-300"
          >
            Apple Music
          </a>
        </div>
      </PhotoOpening>

      {/* Álbum */}
      <section id="pessoa-fisica" className="border-t border-border py-24 md:py-32 scroll-mt-8">
        <div className="container mx-auto px-6">
          <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-14 md:gap-20">
            <div>
              <Kicker>{t.albumKicker}</Kicker>
              <h2 className="font-serif-display text-4xl md:text-5xl font-medium leading-tight mb-8">
                Pessoa <span className="italic text-gold">Física</span>
              </h2>
              <p className="text-foreground/85 font-light leading-[1.8] mb-10">
                {t.albumText}
              </p>

              <figure className="border-l border-gold/40 pl-6 mb-12">
                <blockquote className="font-serif-display italic text-xl md:text-2xl leading-snug text-foreground/90">
                  {t.quote}
                </blockquote>
                <figcaption className="mt-4 text-muted-foreground text-xs tracking-wide">
                  {t.quoteBy}{" "}
                  <a
                    href={LINKS.tribuna}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-4 decoration-border hover:text-gold hover:decoration-gold transition-colors duration-300"
                  >
                    Tribuna Online
                  </a>
                </figcaption>
              </figure>

              <ol className="divide-y divide-border border-y border-border">
                {TRACKS.map((t, i) => (
                  <li key={t.title} className="flex items-baseline gap-5 py-3 text-sm">
                    <span className="text-gold/70 tabular-nums w-5 text-right">{i + 1}</span>
                    <span className="flex-1 font-light">{t.title}</span>
                    <span className="text-muted-foreground tabular-nums text-xs">{t.duration}</span>
                  </li>
                ))}
              </ol>
              <p className="mt-4 text-muted-foreground text-xs tracking-wide">{t.tracks}</p>
            </div>

            {/* Player do Spotify (carrega só quando chega na tela) */}
            <div className="md:pt-24">
              <iframe
                title={t.playerTitle}
                src={LINKS.spotifyEmbed}
                width="100%"
                height="460"
                loading="lazy"
                allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                className="rounded-xl border-0"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Sobre */}
      <section id="sobre" className="border-t border-border py-24 md:py-32 scroll-mt-8">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto">
            <Kicker>{t.about}</Kicker>
            <h2 className="font-serif-display text-4xl md:text-5xl font-medium leading-tight mb-10">
              {t.whoA}<span className="italic text-gold">Bebici</span>
            </h2>
            <div className="space-y-6 text-foreground/85 font-light leading-[1.8] text-base md:text-lg">
              {t.who.map((x) => <p key={x}>{x}</p>)}
            </div>
          </div>
        </div>
      </section>

      {/* Portfólio: Chorou Bebel */}
      <WorkSection
        id="chorou-bebel"
        kicker={work.kicker}
        title={work.title}
        intro={work.intro}
        photos={work.photos}
        groups={work.groups}
        quote={work.quote}
      />

      {/* Onde ouvir e seguir */}
      <section className="border-t border-border py-24 md:py-28">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto">
            <Kicker>{t.follow}</Kicker>
            <ul className="divide-y divide-border border-y border-border">
              {[
                { label: "Spotify", href: LINKS.spotifyArtist },
                { label: "Apple Music", href: LINKS.appleMusic },
                { label: "Instagram", href: LINKS.instagram, note: "@gbebici" },
              ].map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between py-6"
                  >
                    <span className="font-serif-display text-2xl md:text-3xl group-hover:text-gold transition-colors duration-300">
                      {l.label}
                    </span>
                    <span className="flex items-center gap-4 text-muted-foreground text-xs tracking-[0.2em] uppercase">
                      {l.note}
                      <span
                        aria-hidden
                        className="text-gold transition-transform duration-300 group-hover:translate-x-1"
                      >
                        →
                      </span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </main>

    <footer className="container mx-auto px-6 py-10">
      <div className="max-w-5xl mx-auto flex items-center justify-between text-muted-foreground text-xs">
        <p>
          © {new Date().getFullYear()} Bebici ·{" "}
          <Link href={pathFor("home", locale)} className="hover:text-gold transition-colors duration-300">
            gabrielbebici.com
          </Link>
        </p>
        <a
          href={LINKS.instagram}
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

export default BebiciView;
