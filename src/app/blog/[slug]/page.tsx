// Modelo de post do blog.
// Todo post termina no pedido (consultar disponibilidade pelo WhatsApp), como no método da coluna diária.
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import BlogHeader from "@/components/blog/BlogHeader";
import InlineText from "@/components/blog/InlineText";
import WhatsAppLink from "@/components/blog/WhatsAppLink";
import Footer from "@/components/shows/Footer";
import { getAllPosts, getPostBySlug, formatDate } from "@/lib/blog";
import { SITE_URL } from "@/lib/site";

type Params = { slug: string };

// Gera uma página estática para cada arquivo em content/blog/. Endereço inexistente vira 404.
export const dynamicParams = false;
export const generateStaticParams = (): Params[] => getAllPosts().map((p) => ({ slug: p.slug }));

export const generateMetadata = async ({ params }: { params: Promise<Params> }): Promise<Metadata> => {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};
  const url = `${SITE_URL}/blog/${post.slug}`;
  return {
    title: `${post.title} | Gabriel Bebici`,
    description: post.description,
    alternates: { canonical: url },
    openGraph: {
      title: post.title,
      description: post.description,
      url,
      siteName: "Gabriel Bebici",
      locale: "pt_BR",
      type: "article",
      publishedTime: post.date,
      images: [{ url: `${SITE_URL}/hero-bg.jpg`, alt: "Gabriel Bebici em apresentação ao vivo" }],
    },
  };
};

const BlogPostPage = async ({ params }: { params: Promise<Params> }) => {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const url = `${SITE_URL}/blog/${post.slug}`;
  // Dados estruturados de artigo para o Google.
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    inLanguage: "pt-BR",
    mainEntityOfPage: url,
    url,
    image: `${SITE_URL}/hero-bg.jpg`,
    author: { "@type": "Person", name: "Gabriel Bebici", url: `${SITE_URL}/shows` },
    publisher: { "@type": "Person", name: "Gabriel Bebici", url: `${SITE_URL}/shows` },
  };

  return (
    <div className="gabriel-bebici min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <BlogHeader />
      <main className="container mx-auto px-6 py-20 md:py-28">
        <article className="max-w-2xl mx-auto">
          <p className="text-muted-foreground text-xs tracking-wide uppercase mb-4">
            <Link href="/blog" className="hover:text-gold transition-colors duration-300">Blog</Link>
            {" · "}
            <time dateTime={post.date}>{formatDate(post.date)}</time>
          </p>
          <h1 className="font-serif-display text-3xl md:text-5xl font-medium mb-10 leading-tight">{post.title}</h1>

          <div className="space-y-6 text-foreground/85 font-light leading-[1.8] text-base md:text-lg">
            {post.blocks.map((block, i) => {
              if (block.type === "h2")
                return (
                  <h2 key={i} className="font-serif-display text-2xl md:text-3xl font-medium pt-6 text-foreground">
                    <InlineText text={block.text} />
                  </h2>
                );
              if (block.type === "h3")
                return (
                  <h3 key={i} className="font-serif-display text-xl font-medium pt-2 text-foreground">
                    <InlineText text={block.text} />
                  </h3>
                );
              if (block.type === "ul")
                return (
                  <ul key={i} className="list-disc pl-6 space-y-2 marker:text-gold">
                    {block.items.map((item, j) => (
                      <li key={j}>
                        <InlineText text={item} />
                      </li>
                    ))}
                  </ul>
                );
              return (
                <p key={i}>
                  <InlineText text={block.text} />
                </p>
              );
            })}
          </div>

          {/* Fecho fixo de todo post: o pedido (mesmo texto e botão da página de shows) */}
          <div className="mt-16 pt-10 border-t border-border text-center">
            <p className="text-muted-foreground text-sm font-light mb-8 max-w-md mx-auto">
              Entre em contato para consultar a disponibilidade e descobrirmos qual a apresentação perfeita para seu evento.
            </p>
            <WhatsAppLink className="inline-block gradient-gold text-primary-foreground font-sans font-medium text-sm tracking-widest uppercase px-10 py-4 rounded-sm hover:scale-105 transition-all duration-300">
              Consultar Disponibilidade
            </WhatsAppLink>
            <p className="mt-6">
              <Link href="/shows" className="text-gold text-xs tracking-[0.2em] uppercase hover:text-gold-light">
                Conheça os formatos de show
              </Link>
            </p>
          </div>
        </article>
      </main>
      <Footer showBlogLink />
    </div>
  );
};

export default BlogPostPage;
