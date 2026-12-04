// Lista de posts do blog.
// Enquanto não houver post publicado, a página fica fora do Google (noindex) e fora do sitemap,
// para o Google não indexar uma página vazia.
import type { Metadata } from "next";
import Link from "next/link";
import BlogHeader from "@/components/blog/BlogHeader";
import Footer from "@/components/shows/Footer";
import { getAllPosts, formatDate } from "@/lib/blog";
import { SITE_URL } from "@/lib/site";

const TITLE = "Blog | Gabriel Bebici, música ao vivo em Vitória (ES)";
const DESCRIPTION =
  "Textos sobre música ao vivo para casamentos, aniversários, eventos particulares e corporativos em Vitória e na Grande Vitória, Espírito Santo.";

export const generateMetadata = (): Metadata => {
  const hasPosts = getAllPosts().length > 0;
  return {
    title: TITLE,
    description: DESCRIPTION,
    alternates: { canonical: `${SITE_URL}/blog` },
    robots: hasPosts ? { index: true, follow: true } : { index: false, follow: true },
    openGraph: {
      title: TITLE,
      description: DESCRIPTION,
      url: `${SITE_URL}/blog`,
      siteName: "Gabriel Bebici",
      locale: "pt_BR",
      type: "website",
    },
  };
};

const BlogIndex = () => {
  const posts = getAllPosts();

  return (
    <div className="gabriel-bebici min-h-screen">
      <BlogHeader />
      <main className="container mx-auto px-6 py-20 md:py-28">
        <div className="max-w-3xl mx-auto">
          <p className="text-gold text-xs tracking-[0.3em] uppercase mb-4">Blog</p>
          <h1 className="font-serif-display text-3xl md:text-5xl font-medium mb-6 leading-tight">
            Música ao vivo para <span className="italic text-gold">eventos</span>
          </h1>
          <p className="text-muted-foreground font-light leading-relaxed mb-16">
            Vitória · Grande Vitória · Espírito Santo
          </p>

          {posts.length === 0 ? (
            <p className="text-muted-foreground font-light">Nenhum texto publicado ainda.</p>
          ) : (
            <ul className="divide-y divide-border border-y border-border">
              {posts.map((post) => (
                <li key={post.slug} className="py-8">
                  <Link href={`/blog/${post.slug}`} className="group block">
                    <p className="text-muted-foreground text-xs tracking-wide uppercase mb-2">
                      <time dateTime={post.date}>{formatDate(post.date)}</time>
                    </p>
                    <h2 className="font-serif-display text-xl md:text-2xl font-medium mb-2 group-hover:text-gold transition-colors duration-300">
                      {post.title}
                    </h2>
                    <p className="text-muted-foreground text-sm font-light leading-relaxed">{post.description}</p>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </main>
      <Footer showBlogLink={false} />
    </div>
  );
};

export default BlogIndex;
