import type { Metadata } from "next";
import ShowsView, { SHOWS_META } from "@/views/ShowsView";
import { SITE_URL } from "@/lib/site";
import { alternatesFor } from "@/lib/i18n";

// Página de shows em português. A versão em inglês fica em /en/shows.
const m = SHOWS_META.pt;
const PAGE_URL = `${SITE_URL}/shows`;

export const metadata: Metadata = {
  title: m.title,
  description: m.description,
  keywords: m.keywords,
  alternates: alternatesFor("shows", "pt"),
  openGraph: {
    title: m.title,
    description: m.description,
    url: PAGE_URL,
    siteName: "Gabriel Bebici",
    locale: "pt_BR",
    type: "website",
    images: [{ url: `${SITE_URL}/hero-bg.jpg`, alt: m.ogAlt }],
  },
  twitter: { card: "summary_large_image", title: m.title, description: m.description, images: [`${SITE_URL}/hero-bg.jpg`] },
};

export default function ShowsPage() {
  return <ShowsView locale="pt" />;
}
