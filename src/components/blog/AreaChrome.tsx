// Cabeçalho, fecho e rodapé de cada área do blog.
// Shows usa o cabeçalho e o rodapé que já existiam (com o botão de Agendar no WhatsApp).
import Link from "next/link";
import type { BlogArea } from "@/lib/blog";
import { whatsappUrl } from "@/lib/site";
import BlogHeader from "@/components/blog/BlogHeader";
import WhatsAppLink from "@/components/blog/WhatsAppLink";
import Footer from "@/components/shows/Footer";
import { AREAS, SPOTIFY_ALBUM_URL } from "@/components/blog/areas";

const navLink = "text-muted-foreground hover:text-foreground text-xs tracking-[0.15em] uppercase transition-colors duration-300";
const navCta = "text-gold text-xs tracking-[0.15em] uppercase hover:text-gold-light transition-colors duration-300 font-semibold";

const IA_WHATSAPP = whatsappUrl("Olá, gostaria de conversar sobre um projeto com IA.");

export const AreaHeader = ({ area }: { area: BlogArea }) => {
  if (area === "shows") return <BlogHeader />;
  const cfg = AREAS[area];
  return (
    <header className="container mx-auto px-6 pt-6">
      <div className="flex h-14 items-center justify-between px-4 md:px-6">
        <Link href="/" className="font-serif-display text-lg tracking-wide text-gold">
          GB
        </Link>
        <nav className="flex items-center gap-8">
          <Link href={cfg.homePath} className={navLink}>
            {cfg.homeLabel}
          </Link>
          <Link href={cfg.basePath} className={navLink}>
            Blog
          </Link>
          {area === "bebici" ? (
            <a href={SPOTIFY_ALBUM_URL} target="_blank" rel="noopener noreferrer" className={navCta}>
              Ouvir
            </a>
          ) : (
            <a href={IA_WHATSAPP} target="_blank" rel="noopener noreferrer" className={navCta}>
              Conversar
            </a>
          )}
        </nav>
      </div>
    </header>
  );
};

const ctaButton =
  "inline-block gradient-gold text-primary-foreground font-sans font-medium text-sm tracking-widest uppercase px-10 py-4 rounded-sm hover:scale-105 transition-all duration-300";
const ctaLink = "text-gold text-xs tracking-[0.2em] uppercase hover:text-gold-light";

// Fecho fixo de todo post: o pedido de cada área.
export const AreaPostCta = ({ area }: { area: BlogArea }) => {
  if (area === "bebici")
    return (
      <div className="mt-16 pt-10 border-t border-border text-center">
        <p className="text-muted-foreground text-sm font-light mb-8 max-w-md mx-auto">
          Pessoa Física, o primeiro álbum do Bebici, está em todas as plataformas de música.
        </p>
        <a href={SPOTIFY_ALBUM_URL} target="_blank" rel="noopener noreferrer" className={ctaButton}>
          Ouvir no Spotify
        </a>
        <p className="mt-6">
          <Link href="/bebici" className={ctaLink}>
            Conheça o Bebici
          </Link>
        </p>
      </div>
    );
  if (area === "ia")
    return (
      <div className="mt-16 pt-10 border-t border-border text-center">
        <p className="text-muted-foreground text-sm font-light mb-8 max-w-md mx-auto">
          Tem um processo que poderia ser automatizado com IA? Vamos conversar.
        </p>
        <a href={IA_WHATSAPP} target="_blank" rel="noopener noreferrer" className={ctaButton}>
          Falar pelo WhatsApp
        </a>
        <p className="mt-6">
          <Link href="/ia/blog" className={ctaLink}>
            Ver outros projetos
          </Link>
        </p>
      </div>
    );
  return (
    <div className="mt-16 pt-10 border-t border-border text-center">
      <p className="text-muted-foreground text-sm font-light mb-8 max-w-md mx-auto">
        Entre em contato para consultar a disponibilidade e descobrirmos qual a apresentação perfeita para seu evento.
      </p>
      <WhatsAppLink className={ctaButton}>Consultar Disponibilidade</WhatsAppLink>
      <p className="mt-6">
        <Link href="/shows" className={ctaLink}>
          Conheça os formatos de show
        </Link>
      </p>
    </div>
  );
};

export const AreaFooter = ({ area }: { area: BlogArea }) => {
  if (area === "shows") return <Footer showBlogLink />;
  const cfg = AREAS[area];
  return (
    <footer className="container mx-auto px-6 py-10 border-t border-border">
      <div className="max-w-3xl mx-auto flex items-center justify-between text-muted-foreground text-xs">
        <p>
          © {new Date().getFullYear()} {cfg.siteName} ·{" "}
          <Link href="/" className="hover:text-gold transition-colors duration-300">
            gabrielbebici.com
          </Link>
        </p>
        <Link href={cfg.homePath} className="hover:text-gold transition-colors duration-300">
          {cfg.homeLabel}
        </Link>
      </div>
    </footer>
  );
};
