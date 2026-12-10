"use client";

import { Instagram, Phone } from "lucide-react";
import { whatsappUrl, trackWhatsAppClick, WHATSAPP_NUMBER } from "@/lib/site";

// showBlogLink: só mostra o link do blog quando já existe post publicado.
const Footer = ({ showBlogLink = false }: { showBlogLink?: boolean }) => {
  return (
    <footer id="contato" className="gabriel-bebici scroll-mt-20 py-28 md:py-36 border-t border-border">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-gold text-xs tracking-[0.3em] uppercase mb-4">Contato</p>
          <h2 className="font-serif text-3xl md:text-4xl font-medium mb-4">
            Vamos criar algo <span className="italic text-gold">inesquecível</span>
          </h2>
          <p className="text-muted-foreground text-sm font-light mb-10 max-w-md mx-auto">
            Entre em contato para consultar a disponibilidade e descobrirmos qual a apresentação perfeita para seu evento.
          </p>

          <a
            href={whatsappUrl()}
            onClick={() => trackWhatsAppClick()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block gradient-gold text-primary-foreground font-sans font-medium text-sm tracking-widest uppercase px-10 py-4 rounded-sm hover:scale-105 hover:shadow-[0_0_30px_hsl(var(--gold)/0.3)] active:scale-100 transition-all duration-300 mb-12"
          >
            Falar pelo WhatsApp
          </a>

          {/* Social links */}
          <div className="flex justify-center gap-6 mb-12">
            <a
              href="https://www.instagram.com/gbebici/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-gold transition-colors duration-300"
              aria-label="Instagram"
            >
              <Instagram className="w-5 h-5" strokeWidth={1.5} />
            </a>
            <a
              href={`tel:+${WHATSAPP_NUMBER}`}
              className="text-muted-foreground hover:text-gold transition-colors duration-300"
              aria-label="Telefone"
            >
              <Phone className="w-5 h-5" strokeWidth={1.5} />
            </a>
          </div>

          {/* Location */}
          <p className="text-muted-foreground text-xs tracking-wide">
            Vitória · ES · Brasil
          </p>
          {showBlogLink && (
            <p className="text-muted-foreground text-xs tracking-wide mt-3">
              <a href="/blog" className="hover:text-gold transition-colors duration-300">
                Blog
              </a>
            </p>
          )}
          <p className="text-muted-foreground/50 text-[10px] mt-4 tracking-wide">
            © {new Date().getFullYear()} Gabriel Bebici. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
