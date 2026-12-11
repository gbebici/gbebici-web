"use client";

// Barra de navegação de /shows: fundo fixo (o texto nunca fica sobre a foto) e ocupa espaço
// próprio no topo, para a foto de abertura começar logo abaixo dela.
import Link from "next/link";
import { whatsappUrl, trackWhatsAppClick } from "@/lib/site";
import { pathFor, type Locale } from "@/lib/i18n";
import LangSwitch from "@/components/LangSwitch";

const T = {
  pt: { links: ["Vídeos", "Formatos", "Repertório", "Trabalhos", "Sobre", "Contato"], cta: "Agendar", msg: undefined as string | undefined },
  en: { links: ["Videos", "Formats", "Repertoire", "Work", "About", "Contact"], cta: "Book", msg: "Hi Gabriel, I'd like a quote for a private event!" },
};
const HREFS = ["#video", "#formatos", "#repertorio", "#trabalhos", "#sobre", "#contato"];

const Navbar = ({ locale = "pt" }: { locale?: Locale }) => {
  const t = T[locale];
  // Mesma ordem das seções na página.
  const links = HREFS.map((href, i) => ({ href, label: t.links[i] }));

  return (

    <nav className="gabriel-bebici sticky top-0 z-50 border-b border-border">
      <div className="container mx-auto px-6">
        <div className="flex h-20 items-center justify-between">
          {/* GB volta para a página inicial do site */}
          <Link href={pathFor("home", locale)} className="font-serif-display text-lg tracking-wide text-gold">
            GB
          </Link>
          <div className="hidden lg:flex items-center gap-7">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-muted-foreground hover:text-foreground text-xs tracking-[0.15em] uppercase transition-colors duration-300 active:scale-95"
              >
                {link.label}
              </a>
            ))}
          </div>
          <div className="flex items-center gap-6">
          <LangSwitch page="shows" locale={locale} />
          <a
            /* Link real para o WhatsApp (antes era "#" e abria uma aba extra) */
            href={whatsappUrl(t.msg)}
            onClick={() => trackWhatsAppClick()}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gold text-xs tracking-[0.15em] uppercase hover:text-gold-light transition-colors duration-300 font-semibold"
          >
            {t.cta}
          </a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;