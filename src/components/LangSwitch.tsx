// Botão PT / EN do topo. O link leva ?lang=, o proxy grava a escolha e abre a página no idioma pedido.
// Usa <a> comum (e não Link) para o pedido passar pelo proxy e a escolha ficar guardada.
import { PAGES, type Locale, type PageKey } from "@/lib/i18n";

const LangSwitch = ({ page, locale, className = "" }: { page: PageKey; locale: Locale; className?: string }) => (
  <span className={`flex items-center gap-1.5 text-xs tracking-[0.15em] uppercase ${className}`}>
    {(["pt", "en"] as Locale[]).map((l, i) => (
      <span key={l} className="flex items-center gap-1.5">
        {i > 0 && <span aria-hidden className="text-muted-foreground/50">/</span>}
        {l === locale ? (
          <span className="text-foreground font-semibold" aria-current="true">{l}</span>
        ) : (
          <a
            href={`${PAGES[page][l]}?lang=${l}`}
            hrefLang={l === "pt" ? "pt-BR" : "en"}
            lang={l === "pt" ? "pt-BR" : "en"}
            className="text-muted-foreground hover:text-foreground transition-colors duration-300"
            aria-label={l === "pt" ? "Ver em português" : "View in English"}
          >
            {l}
          </a>
        )}
      </span>
    ))}
  </span>
);

export default LangSwitch;
