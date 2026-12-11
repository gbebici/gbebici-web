// Página de inteligência artificial nos dois idiomas: /ia (português) e /en/ai (inglês).
// Traz o que o Gabriel já disse publicamente sobre o trabalho com IA e a lista dos textos de IA já publicados.
// Fica fora do Google (noindex) até sair o primeiro post de IA (/ia/blog).
// O texto novo de posicionamento (versatilidade) espera a aprovação dele antes de entrar aqui.
import type { Metadata } from "next";
import Link from "next/link";
import { whatsappUrl } from "@/lib/site";
import { getAllPosts, isLive } from "@/lib/blog";
import PhotoOpening from "@/components/PhotoOpening";
import LangSwitch from "@/components/LangSwitch";
import { PAGES, pathFor, alternatesFor, ogLocale, type Locale } from "@/lib/i18n";

const T = {
  pt: {
    title: "Projetos com inteligência artificial | Gabriel Bebici, Vitória (ES)",
    description: "Projetos com inteligência artificial de Gabriel Bebici, em Vitória (ES).",
    alt: "Gabriel Bebici",
    kicker: "Inteligência artificial",
    h1a: "Projetos com ",
    h1b: "IA",
    p: "Desenvolvo projetos com inteligência artificial em Vitória, no Espírito Santo.",
    cta: "Falar pelo WhatsApp",
    msg: "Olá, gostaria de conversar sobre um projeto com IA.",
    posts: "Projetos, parte por parte",
  },
  en: {
    title: "Artificial intelligence projects | Gabriel Bebici, Vitória, Brazil",
    description: "Artificial intelligence projects by Gabriel Bebici, in Vitória, Espírito Santo, Brazil.",
    alt: "Gabriel Bebici",
    kicker: "Artificial intelligence",
    h1a: "Projects with ",
    h1b: "AI",
    p: "I develop artificial intelligence projects in Vitória, Espírito Santo, Brazil.",
    cta: "Message on WhatsApp",
    msg: "Hi Gabriel, I'd like to talk about an AI project.",
    posts: "Projects, part by part (in Portuguese)",
  },
};

export const iaMetadata = (locale: Locale): Metadata => {
  const t = T[locale];
  return {
    title: t.title,
    description: t.description,
    alternates: alternatesFor("ia", locale),
    robots: getAllPosts("ia").some((p) => isLive(p)) ? { index: true, follow: true } : { index: false, follow: true },
    openGraph: { title: t.title, description: t.description, url: PAGES.ia[locale], siteName: "Gabriel Bebici", locale: ogLocale(locale), type: "website" },
  };
};

const IaView = ({ locale }: { locale: Locale }) => {
  const t = T[locale];
  // Textos de IA já publicados (os agendados aparecem sozinhos na hora marcada).
  const posts = getAllPosts("ia").filter((p) => isLive(p));
  return (
    <div className="gabriel-bebici min-h-screen" lang={locale === "en" ? "en" : undefined}>
      <header className="container mx-auto px-6">
        <div className="flex h-20 items-center justify-between">
          <Link href={pathFor("home", locale)} className="font-serif-display text-lg tracking-wide text-gold">GB</Link>
          <LangSwitch page="ia" locale={locale} />
        </div>
      </header>
      <main>
        {/* Abertura com foto, como /shows e /bebici. Foto pedida por ele em 11/12/2026 (a que antes abria /bebici). */}
        <PhotoOpening src="/artist-portrait.jpg" alt={t.alt} objectPosition="50% 28%" photoSide="right" hint={locale === "en" ? "Scroll for more" : "Role para ver mais"}>
          <p className="text-gold text-xs tracking-[0.3em] uppercase mb-4">{t.kicker}</p>
          <h1 className="font-serif-display text-4xl md:text-6xl font-medium mb-8 leading-tight">
            {t.h1a}<span className="italic text-gold">{t.h1b}</span>
          </h1>
          <p className="max-w-md text-foreground/85 font-light leading-[1.8] text-base md:text-lg mb-10">{t.p}</p>
          <a
            href={whatsappUrl(t.msg)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block gradient-gold text-primary-foreground font-medium text-sm tracking-widest uppercase px-10 py-4 rounded-sm hover:scale-105 transition-all duration-300"
          >
            {t.cta}
          </a>
        </PhotoOpening>
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto">
            {posts.length > 0 && (
              <section className="my-20 border-t border-border pt-12">
                <p className="text-gold text-xs tracking-[0.3em] uppercase mb-8">{t.posts}</p>
                <ul className="divide-y divide-border border-y border-border">
                  {posts.map((p) => (
                    <li key={p.slug}>
                      <Link href={`/ia/blog/${p.slug}`} lang="pt-BR" className="group flex items-center justify-between gap-6 py-6">
                        <span className="font-serif-display text-xl md:text-2xl leading-snug group-hover:text-[hsl(var(--gold))] transition-colors duration-300">
                          {p.title}
                        </span>
                        <span aria-hidden className="text-gold transition-transform duration-300 group-hover:translate-x-1">→</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            )}
            <p className="mb-16 text-muted-foreground text-xs tracking-wide">
              <Link href={pathFor("sobre", locale)} className="hover:text-gold transition-colors duration-300">
                {locale === "en" ? "About Gabriel Bebici" : "Sobre Gabriel Bebici"}
              </Link>
            </p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default IaView;
