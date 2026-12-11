// Página de shows nos dois idiomas. /shows (português) e /en/shows (inglês) usam este mesmo conteúdo.
import Navbar from "@/components/shows/Navbar";
import HeroSection from "@/components/shows/HeroSection";
import AboutSection from "@/components/shows/AboutSection";
import FormatsSection from "@/components/shows/FormatsSection";
import RepertoireSection from "@/components/shows/RepertoireSection";
import VideoSection from "@/components/shows/VideoSection";
import Footer from "@/components/shows/Footer";
import WorkSection from "@/components/WorkSection";
import { SITE_URL, WHATSAPP_NUMBER } from "@/lib/site";
import { hasLivePosts } from "@/lib/blog";
import { PAGES, type Locale } from "@/lib/i18n";
import { showsWork } from "@/lib/portfolio";

export const SHOWS_META = {
  pt: {
    title: "Música ao vivo para casamentos e eventos em Vitória (ES) | Gabriel Bebici",
    description:
      "Música ao vivo em formato solo, duo ou trio para casamentos, aniversários, eventos particulares e corporativos em Vitória e na Grande Vitória, Espírito Santo.",
    keywords: ["música ao vivo", "música ao vivo para casamento", "música para eventos", "show para evento corporativo", "músico para festa", "Vitória", "Grande Vitória", "Espírito Santo"],
    ogAlt: "Gabriel Bebici em apresentação ao vivo",
  },
  en: {
    title: "Live music for weddings and events in Vitória, Brazil | Gabriel Bebici",
    description:
      "Live Brazilian music in solo, duo or trio formats for weddings, birthdays, private and corporate events in Vitória and Greater Vitória, Espírito Santo, Brazil.",
    keywords: ["live music", "wedding musician Brazil", "live Brazilian music for events", "bossa nova musician", "Vitória", "Espírito Santo", "Brazil"],
    ogAlt: "Gabriel Bebici performing live",
  },
};

const ShowsView = ({ locale }: { locale: Locale }) => {
  const hasPosts = hasLivePosts("shows");
  const pageUrl = `${SITE_URL}${PAGES.shows[locale]}`;
  const en = locale === "en";
  // Dados estruturados (schema.org): o serviço e a região. Só informações já publicadas na página.
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: en ? "Live music for events" : "Música ao vivo para eventos",
    serviceType: en
      ? "Live music for weddings, birthdays, private and corporate events"
      : "Música ao vivo para casamentos, aniversários, eventos particulares e corporativos",
    url: pageUrl,
    inLanguage: en ? "en" : "pt-BR",
    description: SHOWS_META[locale].description,
    provider: {
      "@type": "Person",
      name: "Gabriel Bebici",
      jobTitle: en ? "Musician" : "Músico",
      url: pageUrl,
      telephone: `+${WHATSAPP_NUMBER}`,
      image: `${SITE_URL}/artist-portrait.jpg`,
      sameAs: ["https://www.instagram.com/gbebici/"],
      address: { "@type": "PostalAddress", addressLocality: "Vitória", addressRegion: "ES", addressCountry: "BR" },
    },
    areaServed: [
      { "@type": "City", name: "Vitória" },
      { "@type": "AdministrativeArea", name: "Grande Vitória" },
      { "@type": "State", name: "Espírito Santo" },
    ],
  };
  const work = showsWork[locale];
  return (
    <div className="min-h-screen" lang={en ? "en" : undefined}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Navbar locale={locale} />
      {/* Ordem: abertura com foto, vídeos, formatos, repertório, trabalhos (portfólio), sobre, contato */}
      <HeroSection locale={locale} />
      <VideoSection locale={locale} />
      <FormatsSection locale={locale} />
      <RepertoireSection locale={locale} />
      <div className="gabriel-bebici">
        <WorkSection kicker={work.kicker} title={work.title} intro={work.intro} photos={work.photos} groups={work.groups} />
      </div>
      <AboutSection locale={locale} />
      <Footer showBlogLink={hasPosts} locale={locale} />
    </div>
  );
};

export default ShowsView;
