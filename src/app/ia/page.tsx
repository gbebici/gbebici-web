// Página de inteligência artificial.
// Por enquanto só traz o que o Gabriel já disse publicamente sobre o trabalho com IA.
// Fica fora do Google (noindex) e do sitemap até sair o primeiro post de IA (/ia/blog).
import type { Metadata } from "next";
import Link from "next/link";
import { whatsappUrl } from "@/lib/site";
import { hasLivePosts } from "@/lib/blog";

const TITLE = "Projetos com inteligência artificial | Gabriel Bebici, Vitória (ES)";
const DESCRIPTION = "Projetos com inteligência artificial de Gabriel Bebici, em Vitória (ES), entre eles para a Rádio Espírito Santo.";

export const revalidate = 3600;

export const generateMetadata = (): Metadata => ({
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/ia" },
  robots: hasLivePosts("ia") ? { index: true, follow: true } : { index: false, follow: true },
  openGraph: { title: TITLE, description: DESCRIPTION, url: "/ia", siteName: "Gabriel Bebici", locale: "pt_BR", type: "website" },
});

const IaPage = () => {
  const hasBlog = hasLivePosts("ia");
  return (
  <div className="gabriel-bebici min-h-screen">
    <header className="container mx-auto px-6 pt-6">
      <div className="flex h-14 items-center px-4 md:px-6">
        <Link href="/" className="font-serif-display text-lg tracking-wide text-gold">GB</Link>
      </div>
    </header>
    <main className="container mx-auto px-6 py-20 md:py-28">
      <div className="max-w-3xl mx-auto">
        <p className="text-gold text-xs tracking-[0.3em] uppercase mb-4">Inteligência artificial</p>
        <h1 className="font-serif-display text-4xl md:text-6xl font-medium mb-10 leading-tight">
          Projetos com <span className="italic text-gold">IA</span>
        </h1>
        <p className="text-foreground/85 font-light leading-[1.8] text-base md:text-lg mb-14">
          Desenvolvo projetos com inteligência artificial em Vitória, no Espírito Santo, entre eles para a Rádio Espírito Santo.
        </p>
        <a
          href={whatsappUrl("Olá, gostaria de conversar sobre um projeto com IA.")}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block gradient-gold text-primary-foreground font-medium text-sm tracking-widest uppercase px-10 py-4 rounded-sm hover:scale-105 transition-all duration-300"
        >
          Falar pelo WhatsApp
        </a>
        {hasBlog && (
          <p className="mt-10">
            <Link href="/ia/blog" className="text-gold text-xs tracking-[0.2em] uppercase hover:text-gold-light">
              Projetos, parte por parte
            </Link>
          </p>
        )}
      </div>
    </main>
  </div>
  );
};

export default IaPage;
