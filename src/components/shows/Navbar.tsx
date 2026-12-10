"use client";

// Barra de navegação de /shows: fundo fixo (o texto nunca fica sobre a foto) e ocupa espaço
// próprio no topo, para a foto de abertura começar logo abaixo dela.
import Link from "next/link";
import { whatsappUrl, trackWhatsAppClick } from "@/lib/site";

const Navbar = () => {
  const links = [
    // Mesma ordem das seções na página.
    { label: "Vídeos", href: "#video" },
    { label: "Formatos", href: "#formatos" },
    { label: "Repertório", href: "#repertorio" },
    { label: "Sobre", href: "#sobre" },
    { label: "Contato", href: "#contato" },
  ];

  return (

    <nav className="gabriel-bebici sticky top-0 z-50 border-b border-border bg-background">
      <div className="container mx-auto px-6">
        <div className="flex h-20 items-center justify-between">
          {/* GB volta para a página inicial do site */}
          <Link href="/" className="font-serif-display text-lg tracking-wide text-gold">
            GB
          </Link>
          <div className="hidden md:flex items-center gap-8">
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
          <a
            /* Link real para o WhatsApp (antes era "#" e abria uma aba extra) */
            href={whatsappUrl()}
            onClick={() => trackWhatsAppClick()}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gold text-xs tracking-[0.15em] uppercase hover:text-gold-light transition-colors duration-300 font-semibold"
          >
            Agendar
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;