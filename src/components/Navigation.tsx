import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import LangSwitch from "@/components/LangSwitch";
import type { Locale } from "@/lib/i18n";

// Itens do menu: rótulo em cada idioma e a seção da página para onde ele rola.
const ITEMS: { id: string; pt: string; en: string }[] = [
  { id: "about", pt: "Sobre", en: "About" },
  { id: "work", pt: "Portfólio", en: "Work" },
  { id: "trabalhos", pt: "Trajetória", en: "Background" },
  { id: "process", pt: "Processo", en: "Process" },
  { id: "references", pt: "Referências", en: "References" },
  { id: "contact", pt: "Contato", en: "Contact" },
];

const Navigation = ({ locale = "en" }: { locale?: Locale }) => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, delay: 0.7, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? "glass-nav py-3" : "py-5 bg-transparent"
        }`}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        <button
          onClick={() => scrollToSection("hero")}
          className="font-bold text-lg tracking-tight text-foreground cursor-pointer hover:text-primary transition-colors"
        >
          GABRIEL BEBICI
        </button>

        <div className="hidden lg:flex items-center gap-7">
          {ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className="font-mono text-xs tracking-wider text-muted-foreground cursor-pointer hover:text-foreground transition-colors uppercase"
            >
              {item[locale]}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-5">
        <LangSwitch page="producao" locale={locale} className="font-mono" />
        <button
          onClick={() => scrollToSection("contact")}
          className="hidden md:block font-mono text-xs tracking-wider cursor-pointer px-5 py-2.5 bg-[#E6C35C] hover:bg-[#D4B254] text-black font-bold text-xs md:text-sm  rounded-sm transition-colors uppercase tracking-widest w-full sm:w-auto shadow-lg"
        >
          {locale === "pt" ? "Começar projeto" : "Start Project"}
        </button>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navigation;
