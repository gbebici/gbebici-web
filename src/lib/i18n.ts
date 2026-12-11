// Idiomas do site: português no endereço principal e cópia completa em inglês em /en.
// O proxy (src/proxy.ts) usa este mapa para mandar cada visitante para a versão certa.
import { SITE_URL } from "@/lib/site";

export type Locale = "pt" | "en";
export type PageKey = "home" | "shows" | "bebici" | "ia" | "producao" | "sobre";

// Endereço de cada página nos dois idiomas.
export const PAGES: Record<PageKey, Record<Locale, string>> = {
  home: { pt: "/", en: "/en" },
  shows: { pt: "/shows", en: "/en/shows" },
  bebici: { pt: "/bebici", en: "/en/bebici" },
  ia: { pt: "/ia", en: "/en/ai" },
  producao: { pt: "/producao", en: "/en/production" },
  sobre: { pt: "/sobre", en: "/en/about" },
};

export const pathFor = (page: PageKey, locale: Locale) => PAGES[page][locale];

// hreflang: avisa ao Google que as duas páginas são a mesma em idiomas diferentes.
export const alternatesFor = (page: PageKey, locale: Locale) => ({
  canonical: `${SITE_URL}${PAGES[page][locale] === "/" ? "/" : PAGES[page][locale]}`,
  languages: {
    "pt-BR": `${SITE_URL}${PAGES[page].pt}`,
    en: `${SITE_URL}${PAGES[page].en}`,
    "x-default": `${SITE_URL}${PAGES[page].pt}`,
  },
});

export const ogLocale = (locale: Locale) => (locale === "pt" ? "pt_BR" : "en_US");
