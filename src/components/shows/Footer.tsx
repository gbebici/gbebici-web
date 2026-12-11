"use client";

import { Instagram, Phone } from "lucide-react";
import { whatsappUrl, trackWhatsAppClick, WHATSAPP_NUMBER } from "@/lib/site";
import { pathFor, type Locale } from "@/lib/i18n";

const T = {
  pt: {
    kicker: "Contato", h2a: "Vamos criar algo ", h2b: "inesquecível",
    p: "Entre em contato para consultar a disponibilidade e descobrirmos qual a apresentação perfeita para seu evento.",
    cta: "Falar pelo WhatsApp", phone: "Telefone", place: "Vitória · ES · Brasil", blog: "Blog", about: "Sobre Gabriel Bebici",
    rights: "Todos os direitos reservados.", msg: undefined as string | undefined,
  },
  en: {
    kicker: "Contact", h2a: "Let's create something ", h2b: "unforgettable",
    p: "Get in touch to check availability and find the perfect performance for your event.",
    cta: "Message on WhatsApp", phone: "Phone", place: "Vitória · ES · Brazil", blog: "Blog (in Portuguese)", about: "About Gabriel Bebici",
    rights: "All rights reserved.", msg: "Hi Gabriel, I'd like a quote for a private event!",
  },
};

// showBlogLink: só mostra o link do blog quando já existe post publicado.
const Footer = ({ showBlogLink = false, locale = "pt" }: { showBlogLink?: boolean; locale?: Locale }) => {
  const t = T[locale];
  return (
    <footer id="contato" className="gabriel-bebici scroll-mt-20 py-28 md:py-36 border-t border-border">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-gold text-xs tracking-[0.3em] uppercase mb-4">{t.kicker}</p>
          <h2 className="font-serif text-3xl md:text-4xl font-medium mb-4">
            {t.h2a}<span className="italic text-gold">{t.h2b}</span>
          </h2>
          <p className="text-muted-foreground text-sm font-light mb-10 max-w-md mx-auto">
            {t.p}
          </p>

          <a
            href={whatsappUrl(t.msg)}
            onClick={() => trackWhatsAppClick()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block gradient-gold text-primary-foreground font-sans font-medium text-sm tracking-widest uppercase px-10 py-4 rounded-sm hover:scale-105 hover:shadow-[0_0_30px_hsl(var(--gold)/0.3)] active:scale-100 transition-all duration-300 mb-12"
          >
            {t.cta}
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
              aria-label={t.phone}
            >
              <Phone className="w-5 h-5" strokeWidth={1.5} />
            </a>
          </div>

          {/* Location */}
          <p className="text-muted-foreground text-xs tracking-wide">
            {t.place}
          </p>
          <p className="text-muted-foreground text-xs tracking-wide mt-3">
            <a href={pathFor("sobre", locale)} className="hover:text-gold transition-colors duration-300">
              {t.about}
            </a>
          </p>
          {showBlogLink && (
            <p className="text-muted-foreground text-xs tracking-wide mt-3">
              <a href="/blog" className="hover:text-gold transition-colors duration-300">
                {t.blog}
              </a>
            </p>
          )}
          <p className="text-muted-foreground/50 text-[10px] mt-4 tracking-wide">
            © {new Date().getFullYear()} Gabriel Bebici. {t.rights}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
