import type { Metadata } from "next";

// Metadados do site de produção musical (em inglês), os mesmos que antes ficavam na home.
// Única correção: o endereço do Open Graph apontava para gabrielmusic.com.
export const metadata: Metadata = {
  title: "Gabriel Bebici | Professional Music Producer & Mixing Engineer",
  description: "High-end music production, mixing, and mastering services for international artists worldwide.",
  keywords: ["Music Producer", "Mixing", "Mastering", "International"],
  alternates: { canonical: "/musicproduction" },
  openGraph: {
    title: "Gabriel | Professional Music Production",
    description: "Elevate your sound with world-class production.",
    url: "/musicproduction",
    locale: "en_US",
    type: "website",
  },
};

export default function MusicProductionLayout({ children }: { children: React.ReactNode }) {
  return children;
}
