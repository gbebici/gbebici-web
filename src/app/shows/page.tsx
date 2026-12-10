import type { Metadata } from "next";
import Navbar from "@/components/shows/Navbar";
import HeroSection from "@/components/shows/HeroSection";
import AboutSection from "@/components/shows/AboutSection";
import FormatsSection from "@/components/shows/FormatsSection";
import RepertoireSection from "@/components/shows/RepertoireSection";
import VideoSection from "@/components/shows/VideoSection";
// Rodapé da própria página de shows (com WhatsApp, telefone e cidade).
// Antes a página usava o rodapé do site de produção, sem nenhum contato.
import Footer from "@/components/shows/Footer";
import { SITE_URL, WHATSAPP_NUMBER } from "@/lib/site";
import { hasLivePosts } from "@/lib/blog";

// Título e descrição próprios da página de shows.
// Antes ela herdava os do site de produção (em inglês, sobre mixagem).
const TITLE = "Música ao vivo para casamentos e eventos em Vitória (ES) | Gabriel Bebici";
const DESCRIPTION =
  "Música ao vivo em formato solo, duo ou trio para casamentos, aniversários, eventos particulares e corporativos em Vitória e na Grande Vitória, Espírito Santo.";
const PAGE_URL = `${SITE_URL}/shows`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "música ao vivo",
    "música ao vivo para casamento",
    "música para eventos",
    "show para evento corporativo",
    "músico para festa",
    "Vitória",
    "Grande Vitória",
    "Espírito Santo",
  ],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: PAGE_URL,
    siteName: "Gabriel Bebici",
    locale: "pt_BR",
    type: "website",
    images: [{ url: `${SITE_URL}/hero-bg.jpg`, alt: "Gabriel Bebici em apresentação ao vivo" }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [`${SITE_URL}/hero-bg.jpg`],
  },
};

// Dados estruturados (schema.org) para o Google entender o serviço e a região.
// Só usa informações já publicadas na página.
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Música ao vivo para eventos",
  serviceType: "Música ao vivo para casamentos, aniversários, eventos particulares e corporativos",
  url: PAGE_URL,
  description: DESCRIPTION,
  provider: {
    "@type": "Person",
    name: "Gabriel Bebici",
    jobTitle: "Músico",
    url: PAGE_URL,
    telephone: `+${WHATSAPP_NUMBER}`,
    image: `${SITE_URL}/artist-portrait.jpg`,
    sameAs: ["https://www.instagram.com/gbebici/"],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Vitória",
      addressRegion: "ES",
      addressCountry: "BR",
    },
  },
  areaServed: [
    { "@type": "City", name: "Vitória" },
    { "@type": "AdministrativeArea", name: "Grande Vitória" },
    { "@type": "State", name: "Espírito Santo" },
  ],
};

const Index = () => {
    const hasPosts = hasLivePosts("shows");
    return (
        <div className="min-h-screen">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <Navbar />
            {/* Ordem: abertura com foto, vídeos (ver em ação), formatos, repertório, sobre, contato */}
            <HeroSection />
            <VideoSection />
            <FormatsSection />
            <RepertoireSection />
            <AboutSection />
            <Footer showBlogLink={hasPosts} />
        </div>
    );
};

export default Index;
