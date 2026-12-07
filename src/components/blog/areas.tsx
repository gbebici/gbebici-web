// Configuração de cada área do blog: endereço, textos da lista, autor e o fecho de cada post.
// Shows, Bebici e IA ficam em endereços separados de propósito, para o Google não misturar os assuntos.
import type { ReactNode } from "react";
import type { BlogArea } from "@/lib/blog";

export type AreaConfig = {
  basePath: string; // endereço da lista (os posts ficam em basePath/<slug>)
  homePath: string; // página principal da área
  homeLabel: string;
  siteName: string;
  titleSuffix: string;
  author: { name: string; path: string };
  image?: { path: string; alt: string };
  list: { title: string; description: string; kicker: string; heading: ReactNode; subline: string };
};

export const SPOTIFY_ALBUM_URL = "https://open.spotify.com/album/3BvuucC0AgELaxepCNob1T";

export const AREAS: Record<BlogArea, AreaConfig> = {
  shows: {
    basePath: "/blog",
    homePath: "/shows",
    homeLabel: "Shows",
    siteName: "Gabriel Bebici",
    titleSuffix: "Gabriel Bebici",
    author: { name: "Gabriel Bebici", path: "/shows" },
    image: { path: "/hero-bg.jpg", alt: "Gabriel Bebici em apresentação ao vivo" },
    list: {
      title: "Blog | Gabriel Bebici, música ao vivo em Vitória (ES)",
      description:
        "Textos sobre música ao vivo para casamentos, aniversários, eventos particulares e corporativos em Vitória e na Grande Vitória, Espírito Santo.",
      kicker: "Blog",
      heading: (
        <>
          Música ao vivo para <span className="italic text-gold">eventos</span>
        </>
      ),
      subline: "Vitória · Grande Vitória · Espírito Santo",
    },
  },
  bebici: {
    basePath: "/bebici/blog",
    homePath: "/bebici",
    homeLabel: "Bebici",
    siteName: "Bebici",
    titleSuffix: "Bebici",
    author: { name: "Bebici", path: "/bebici" },
    image: { path: "/artist-portrait.jpg", alt: "Bebici" },
    list: {
      title: "Blog do Bebici | MPB de Vitória (ES)",
      description:
        "Textos do Bebici, cantor e compositor de MPB de Vitória (ES), sobre o álbum Pessoa Física, as faixas e como cada música foi feita.",
      kicker: "Bebici · Blog",
      heading: (
        <>
          Histórias das <span className="italic text-gold">músicas</span>
        </>
      ),
      subline: "MPB · Vitória · Espírito Santo",
    },
  },
  ia: {
    basePath: "/ia/blog",
    homePath: "/ia",
    homeLabel: "IA",
    siteName: "Gabriel Bebici",
    titleSuffix: "Gabriel Bebici",
    author: { name: "Gabriel Bebici", path: "/ia" },
    list: {
      title: "Projetos com IA, parte por parte | Gabriel Bebici, Vitória (ES)",
      description:
        "Como Gabriel Bebici, de Vitória (ES), usa inteligência artificial em projetos reais de vídeo, áudio e design, contado projeto por projeto.",
      kicker: "IA · Blog",
      heading: (
        <>
          Projetos com <span className="italic text-gold">IA</span>, parte por parte
        </>
      ),
      subline: "Vitória · Espírito Santo",
    },
  },
};
