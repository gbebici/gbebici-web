// Lista e página de post, iguais nas três áreas do blog (shows, Bebici e IA).
// Cada rota em src/app só escolhe a área e chama estas funções.
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import InlineText from "@/components/blog/InlineText";
import { AreaHeader, AreaFooter, AreaPostCta } from "@/components/blog/AreaChrome";
import { AREAS } from "@/components/blog/areas";
import {
  type BlogArea,
  getAllPosts,
  getPostBySlug,
  hasLivePosts,
  isLive,
  formatDate,
  formatPublishAt,
} from "@/lib/blog";
import { SITE_URL } from "@/lib/site";

// ---------- Lista ----------

export const listMetadata = (area: BlogArea): Metadata => {
  const cfg = AREAS[area];
  const url = `${SITE_URL}${cfg.basePath}`;
  return {
    title: cfg.list.title,
    description: cfg.list.description,
    alternates: { canonical: url },
    // Sem post publicado, a lista fica fora do Google.
    robots: hasLivePosts(area) ? { index: true, follow: true } : { index: false, follow: true },
    openGraph: {
      title: cfg.list.title,
      description: cfg.list.description,
      url,
      siteName: cfg.siteName,
      locale: "pt_BR",
      type: "website",
    },
  };
};

const ScheduledNote = ({ publishAt }: { publishAt: string }) => (
  <span className="ml-2 inline-block border border-gold/50 text-gold px-2 py-0.5 rounded-sm normal-case tracking-normal">
    Prévia · agendado para {formatPublishAt(publishAt)}
  </span>
);

export const BlogList = ({ area }: { area: BlogArea }) => {
  const cfg = AREAS[area];
  const posts = getAllPosts(area);

  return (
    <div className="gabriel-bebici min-h-screen">
      <AreaHeader area={area} />
      <main className="container mx-auto px-6 py-20 md:py-28">
        <div className="max-w-3xl mx-auto">
          <p className="text-gold text-xs tracking-[0.3em] uppercase mb-4">{cfg.list.kicker}</p>
          <h1 className="font-serif-display text-3xl md:text-5xl font-medium mb-6 leading-tight">{cfg.list.heading}</h1>
          <p className="text-muted-foreground font-light leading-relaxed mb-16">{cfg.list.subline}</p>

          {posts.length === 0 ? (
            <p className="text-muted-foreground font-light">Nenhum texto publicado ainda.</p>
          ) : (
            <ul className="divide-y divide-border border-y border-border">
              {posts.map((post) => (
                <li key={post.slug} className="py-8">
                  <Link href={`${cfg.basePath}/${post.slug}`} className="group block">
                    <p className="text-muted-foreground text-xs tracking-wide uppercase mb-2">
                      <time dateTime={post.date}>{formatDate(post.date)}</time>
                      {post.publishAt && !isLive(post) && <ScheduledNote publishAt={post.publishAt} />}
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
      <AreaFooter area={area} />
    </div>
  );
};

// ---------- Post ----------

export const postStaticParams = (area: BlogArea) => getAllPosts(area).map((p) => ({ slug: p.slug }));

export const postMetadata = (area: BlogArea, slug: string): Metadata => {
  const post = getPostBySlug(area, slug);
  if (!post) return {};
  const cfg = AREAS[area];
  const url = `${SITE_URL}${cfg.basePath}/${post.slug}`;
  return {
    title: `${post.title} | ${cfg.titleSuffix}`,
    description: post.description,
    alternates: { canonical: url },
    // Post agendado aberto na prévia não deve ser indexado.
    robots: isLive(post) ? { index: true, follow: true } : { index: false, follow: false },
    openGraph: {
      title: post.title,
      description: post.description,
      url,
      siteName: cfg.siteName,
      locale: "pt_BR",
      type: "article",
      publishedTime: post.publishAt ?? post.date,
      ...(cfg.image ? { images: [{ url: `${SITE_URL}${cfg.image.path}`, alt: cfg.image.alt }] } : {}),
    },
  };
};

export const BlogPostView = ({ area, slug }: { area: BlogArea; slug: string }) => {
  const post = getPostBySlug(area, slug);
  if (!post) notFound();
  const cfg = AREAS[area];
  const url = `${SITE_URL}${cfg.basePath}/${post.slug}`;
  const authorUrl = `${SITE_URL}${cfg.author.path}`;

  // Dados estruturados de artigo para o Google.
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.publishAt ?? post.date,
    inLanguage: "pt-BR",
    mainEntityOfPage: url,
    url,
    ...(cfg.image ? { image: `${SITE_URL}${cfg.image.path}` } : {}),
    author: { "@type": "Person", name: cfg.author.name, url: authorUrl },
    publisher: { "@type": "Person", name: cfg.author.name, url: authorUrl },
  };

  return (
    <div className="gabriel-bebici min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <AreaHeader area={area} />
      <main className="container mx-auto px-6 py-20 md:py-28">
        <article className="max-w-2xl mx-auto">
          <p className="text-muted-foreground text-xs tracking-wide uppercase mb-4">
            <Link href={cfg.basePath} className="hover:text-gold transition-colors duration-300">
              Blog
            </Link>
            {" · "}
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            {post.publishAt && !isLive(post) && <ScheduledNote publishAt={post.publishAt} />}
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
              if (block.type === "youtube")
                return (
                  <div key={i} className="relative w-full aspect-video overflow-hidden rounded-sm">
                    <iframe
                      src={`https://www.youtube-nocookie.com/embed/${block.id}${block.start ? `?start=${block.start}` : ""}`}
                      title="Vídeo do YouTube"
                      className="absolute inset-0 h-full w-full"
                      loading="lazy"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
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

          <AreaPostCta area={area} />
        </article>
      </main>
      <AreaFooter area={area} />
    </div>
  );
};
