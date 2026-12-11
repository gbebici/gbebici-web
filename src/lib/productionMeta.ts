// Metadados do site de produção musical nos dois idiomas.
import type { Metadata } from "next";
import { PAGES, alternatesFor, ogLocale, type Locale } from "@/lib/i18n";

const META = {
  en: {
    title: "Gabriel Bebici | Professional Music Producer & Mixing Engineer",
    description: "High-end music production, mixing, and mastering services for international artists worldwide.",
    keywords: ["Music Producer", "Mixing", "Mastering", "International"],
    ogTitle: "Gabriel | Professional Music Production",
    ogDescription: "Elevate your sound with world-class production.",
  },
  pt: {
    title: "Gabriel Bebici | Produção musical, mixagem e masterização",
    description: "Produção musical, mixagem e masterização a distância, para artistas do Brasil e do mundo todo.",
    keywords: ["produtor musical", "produção musical", "mixagem", "masterização", "Vitória", "Espírito Santo"],
    ogTitle: "Gabriel Bebici | Produção musical",
    ogDescription: "Produção musical a distância, do arranjo à música pronta para lançar.",
  },
};

export const productionMetadata = (locale: Locale): Metadata => {
  const m = META[locale];
  return {
    title: m.title,
    description: m.description,
    keywords: m.keywords,
    alternates: alternatesFor("producao", locale),
    openGraph: { title: m.ogTitle, description: m.ogDescription, url: PAGES.producao[locale], locale: ogLocale(locale), type: "website" },
  };
};
