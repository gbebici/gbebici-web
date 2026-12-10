// Página de inteligência artificial.
// Traz o que o Gabriel já disse publicamente sobre o trabalho com IA e a lista dos textos de IA já publicados.
// Fica fora do Google (noindex) e do sitemap até sair o primeiro post de IA (/ia/blog).
import type { Metadata } from "next";
import Link from "next/link";
import { whatsappUrl } from "@/lib/site";
import { getAllPosts, isLive } from "@/lib/blog";
import PhotoOpening from "@/components/PhotoOpening";

const TITLE = "Projetos com inteligência artificial | Gabriel Bebici, Vitória (ES)";
const DESCRIPTION = "Projetos com inteligência artificial de Gabriel Bebici, em Vitória (ES).";

export const revalidate = 3600;

export const generateMetadata = (): Metadata => ({
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/ia" },
  robots: getAllPosts("ia").some((p) => isLive(p)) ? { index: true, follow: true } : { index: false, follow: true },
  openGraph: { title: TITLE, description: DESCRIPTION, url: "/ia", siteName: "Gabriel Bebici", locale: "pt_BR", type: "website" },
});

const IaPage = () => {
  // Textos de IA já publicados (os agendados aparecem sozinhos na hora marcada).
  const posts = getAllPosts("ia").filter((p) => isLive(p));
  const hasBlog = posts.length > 0;
  return (
  <div className="gabriel-bebici min-h-screen">
    <header className="container mx-auto px-6">
      <div className="flex h-20 items-center">
        <Link href="/" className="font-serif-display text-lg tracking-wide text-gold">GB</Link>
      </div>
    </header>
    <main>
      {/* Abertura com foto, como /shows e /bebici. Foto cortada sem telas nem anotações (10/12/2026). */}
      <PhotoOpening src="/ia-trabalho.jpg" alt="Gabriel Bebici trabalhando" objectPosition="30% 30%" photoSide="right">
        <p className="text-gold text-xs tracking-[0.3em] uppercase mb-4">Inteligência artificial</p>
        <h1 className="font-serif-display text-4xl md:text-6xl font-medium mb-8 leading-tight">
          Projetos com <span className="italic text-gold">IA</span>
        </h1>
        <p className="max-w-md text-foreground/85 font-light leading-[1.8] text-base md:text-lg mb-10">
          Desenvolvo projetos com inteligência artificial em Vitória, no Espírito Santo.
        </p>
        <a
          href={whatsappUrl("Olá, gostaria de conversar sobre um projeto com IA.")}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block gradient-gold text-primary-foreground font-medium text-sm tracking-widest uppercase px-10 py-4 rounded-sm hover:scale-105 transition-all duration-300"
        >
          Falar pelo WhatsApp
        </a>
      </PhotoOpening>
      <div className="container mx-auto px-6">
      <div className="max-w-3xl mx-auto">
        {hasBlog && (
          <section className="my-20 border-t border-border pt-12">
            <p className="text-gold text-xs tracking-[0.3em] uppercase mb-8">Projetos, parte por parte</p>
            <ul className="divide-y divide-border border-y border-border">
              {posts.map((p) => (
                <li key={p.slug}>
                  <Link href={`/ia/blog/${p.slug}`} className="group flex items-center justify-between gap-6 py-6">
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
      </div>
      </div>
    </main>
  </div>
  );
};

export default IaPage;
