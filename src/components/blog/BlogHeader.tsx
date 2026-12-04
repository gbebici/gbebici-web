// Cabeçalho simples das páginas do blog (mesma identidade visual da página de shows).
import Link from "next/link";
import WhatsAppLink from "@/components/blog/WhatsAppLink";

const BlogHeader = () => (
  <header className="container mx-auto px-6 pt-6">
    <div className="flex h-14 items-center justify-between px-4 md:px-6">
      <Link href="/shows" className="font-serif-display text-lg tracking-wide text-gold">
        GB
      </Link>
      <nav className="flex items-center gap-8">
        <Link
          href="/shows"
          className="text-muted-foreground hover:text-foreground text-xs tracking-[0.15em] uppercase transition-colors duration-300"
        >
          Shows
        </Link>
        <Link
          href="/blog"
          className="text-muted-foreground hover:text-foreground text-xs tracking-[0.15em] uppercase transition-colors duration-300"
        >
          Blog
        </Link>
        <WhatsAppLink className="text-gold text-xs tracking-[0.15em] uppercase hover:text-gold-light transition-colors duration-300 font-semibold">
          Agendar
        </WhatsAppLink>
      </nav>
    </div>
  </header>
);

export default BlogHeader;
