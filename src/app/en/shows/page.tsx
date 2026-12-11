import type { Metadata } from "next";
import ShowsView, { SHOWS_META } from "@/views/ShowsView";
import { SITE_URL } from "@/lib/site";
import { alternatesFor } from "@/lib/i18n";

// Página de shows em inglês. A versão em português fica em /shows.
const m = SHOWS_META.en;
const PAGE_URL = `${SITE_URL}/en/shows`;

export const metadata: Metadata = {
  title: m.title,
  description: m.description,
  keywords: m.keywords,
  alternates: alternatesFor("shows", "en"),
  openGraph: {
    title: m.title,
    description: m.description,
    url: PAGE_URL,
    siteName: "Gabriel Bebici",
    locale: "en_US",
    type: "website",
    images: [{ url: `${SITE_URL}/hero-bg.jpg`, alt: m.ogAlt }],
  },
  twitter: { card: "summary_large_image", title: m.title, description: m.description, images: [`${SITE_URL}/hero-bg.jpg`] },
};

export default function ShowsPage() {
  return <ShowsView locale="en" />;
}
