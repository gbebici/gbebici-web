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
import type { Metadata } from "next";
import Link from "next/link";
import { Instagram } from "lucide-react";
import { SITE_URL } from "@/lib/site";
import { hasLivePosts } from "@/lib/blog";

// Atualiza a cada hora: o link do blog aparece sozinho quando sai o primeiro texto.
export const revalidate = 3600;

const PAGE_PATH = "/bebici";
const PAGE_URL = `${SITE_URL}${PAGE_PATH}`;

const TITLE = "Bebici | Cantor e compositor de MPB de Vitória (ES)";
const DESCRIPTION =
  "Bebici (Gabriel Bebici) é cantor e compositor de MPB de Vitória, Espírito Santo. Ouça Pessoa Física, primeiro álbum solo, com 11 faixas entre MPB, groove e jazz.";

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

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "Bebici",
    "Gabriel Bebici",
    "MPB",
    "cantor de MPB",
    "compositor",
    "Pessoa Física",
    "MPB capixaba",
    "Vitória",
    "Espírito Santo",
  ],
  alternates: { canonical: PAGE_URL },
  robots: { index: true, follow: true },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: PAGE_URL,
    siteName: "Bebici",
    locale: "pt_BR",
    type: "profile",
    images: [{ url: `${SITE_URL}/artist-portrait.jpg`, alt: "Bebici" }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [`${SITE_URL}/artist-portrait.jpg`],
  },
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

const BebiciPage = () => (
  <div className="gabriel-bebici min-h-screen">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

    {/* Cabeçalho: volta para a home e atalho para ouvir */}
    <header className="container mx-auto px-6 pt-6">
      <div className="flex h-14 items-center justify-between px-4 md:px-6">
        <Link href="/" className="font-serif-display text-lg tracking-wide text-gold">
          GB
        </Link>
        <nav className="flex items-center gap-8">
          <a
            href="#pessoa-fisica"
            className="hidden sm:inline text-muted-foreground hover:text-foreground text-xs tracking-[0.15em] uppercase transition-colors duration-300"
          >
            Álbum
          </a>
          {hasLivePosts("bebici") && (
            <Link
              href="/bebici/blog"
              className="hidden sm:inline text-muted-foreground hover:text-foreground text-xs tracking-[0.15em] uppercase transition-colors duration-300"
            >
              Blog
            </Link>
          )}
          <a
            href="#sobre"
            className="hidden sm:inline text-muted-foreground hover:text-foreground text-xs tracking-[0.15em] uppercase transition-colors duration-300"
          >
            Sobre
          </a>
          <a
            href={LINKS.spotifyArtist}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gold text-xs tracking-[0.15em] uppercase hover:text-gold-light transition-colors duration-300 font-semibold"
          >
            Ouvir
          </a>
        </nav>
      </div>
    </header>

    <main>
      {/* Abertura */}
      <section className="container mx-auto px-6 pt-16 pb-24 md:pt-24 md:pb-36">
        <div className="max-w-5xl mx-auto grid md:grid-cols-[1.15fr_0.85fr] gap-14 md:gap-20 items-center">
          <div className="animate-fade-in-up">
            <p className="text-gold-light text-xs md:text-sm tracking-[0.35em] uppercase mb-6">
              Cantor e compositor · Vitória · ES
            </p>
            <h1 className="font-serif-display text-7xl md:text-9xl font-medium leading-[0.95] tracking-tight mb-8">
              <span className="italic text-gold">Bebici</span>
            </h1>
            <p className="text-foreground/85 font-light leading-[1.8] text-base md:text-lg max-w-md mb-3">
              MPB de Vitória, no Espírito Santo.
            </p>
            <p className="text-muted-foreground font-light leading-[1.8] text-sm md:text-base max-w-md mb-12">
              Pessoa Física, o primeiro álbum solo, saiu em setembro de 2026.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <a
                href={LINKS.spotifyAlbum}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block gradient-gold text-primary-foreground font-medium text-xs md:text-sm tracking-[0.2em] uppercase px-8 py-4 rounded-sm hover:scale-105 hover:shadow-[0_0_30px_hsl(var(--gold)/0.3)] active:scale-100 transition-all duration-300"
              >
                Ouvir no Spotify
              </a>
              <a
                href={LINKS.appleMusic}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block border border-border text-foreground/85 font-medium text-xs md:text-sm tracking-[0.2em] uppercase px-8 py-4 rounded-sm hover:border-gold hover:text-gold transition-colors duration-300"
              >
                Apple Music
              </a>
            </div>
          </div>

          <div className="relative animate-fade-in">
            <div className="aspect-[3/4] overflow-hidden rounded-sm">
              <img
                src="/artist-portrait.jpg"
                alt="Bebici"
                className="w-full h-full object-cover"
                loading="eager"
              />
            </div>
            <div aria-hidden className="absolute -bottom-4 -right-4 w-24 h-24 border border-gold/20 rounded-sm" />
          </div>
        </div>
      </section>

      {/* Álbum */}
      <section id="pessoa-fisica" className="border-t border-border py-24 md:py-32 scroll-mt-8">
        <div className="container mx-auto px-6">
          <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-14 md:gap-20">
            <div>
              <Kicker>Álbum · 2026</Kicker>
              <h2 className="font-serif-display text-4xl md:text-5xl font-medium leading-tight mb-8">
                Pessoa <span className="italic text-gold">Física</span>
              </h2>
              <p className="text-foreground/85 font-light leading-[1.8] mb-10">
                Primeiro álbum solo do Bebici, lançado em 18 de setembro de 2026 pela Orangeira Music. São
                11 faixas que misturam MPB, groove e jazz.
              </p>

              <figure className="border-l border-gold/40 pl-6 mb-12">
                <blockquote className="font-serif-display italic text-xl md:text-2xl leading-snug text-foreground/90">
                  “É a obra que melhor me descreveu até hoje.”
                </blockquote>
                <figcaption className="mt-4 text-muted-foreground text-xs tracking-wide">
                  Bebici, em entrevista à{" "}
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
              <p className="mt-4 text-muted-foreground text-xs tracking-wide">11 faixas · 29 min 56 s</p>
            </div>

            {/* Player do Spotify (carrega só quando chega na tela) */}
            <div className="md:pt-24">
              <iframe
                title="Pessoa Física no Spotify"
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
            <Kicker>Sobre</Kicker>
            <h2 className="font-serif-display text-4xl md:text-5xl font-medium leading-tight mb-10">
              Quem é <span className="italic text-gold">Bebici</span>
            </h2>
            <div className="space-y-6 text-foreground/85 font-light leading-[1.8] text-base md:text-lg">
              <p>
                Bebici é o nome artístico de Gabriel do Espírito Santo Bebici, cantor, compositor e
                multi-instrumentista paranaense que vive em Vitória, no Espírito Santo.
              </p>
              <p>
                Começou aos 2 anos, cantando em casamentos com a banda da família. Também é produtor
                musical e engenheiro de áudio.
              </p>
              <p>
                Foi integrante do Chorou Bebel e do Zé Maholics. Em 2024, foi finalista em Produção Musical
                no 3º Prêmio da Música Capixaba.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Onde ouvir e seguir */}
      <section className="border-t border-border py-24 md:py-28">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto">
            <Kicker>Ouvir e seguir</Kicker>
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
          <Link href="/" className="hover:text-gold transition-colors duration-300">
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

export default BebiciPage;
