import { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/site'
import { type BlogArea, getAllPosts, isLive } from '@/lib/blog'

// Atualiza a cada hora, para os posts agendados entrarem no horário marcado.
export const revalidate = 3600

// Sitemap lido pelo Google.
// Antes apontava para gabrielmusic.com (domínio que não é o do site) e não listava /shows.
export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_URL
  const posts = getAllPosts()

  const pages: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 1,
    },
    {
      url: `${baseUrl}/shows`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      // Página do artista Bebici (carreira autoral).
      url: `${baseUrl}/bebici`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/musicproduction`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/thank-you`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.5,
    },
  ]

  // Cada área do blog só entra no sitemap quando já tem post publicado (agendado não conta).
  const areas: { area: BlogArea; base: string }[] = [
    { area: 'shows', base: '/blog' },
    { area: 'bebici', base: '/bebici/blog' },
    { area: 'ia', base: '/ia/blog' },
  ]
  for (const { area, base } of areas) {
    const posts = getAllPosts(area).filter((p) => isLive(p))
    if (posts.length === 0) continue
    // /ia só vai para o Google junto com o primeiro post de IA.
    if (area === 'ia') {
      pages.push({ url: `${baseUrl}/ia`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 })
    }
    const when = (p: (typeof posts)[number]) => new Date(p.publishAt ?? `${p.date}T12:00:00Z`)
    pages.push({ url: `${baseUrl}${base}`, lastModified: when(posts[0]), changeFrequency: 'daily', priority: 0.8 })
    for (const post of posts) {
      pages.push({ url: `${baseUrl}${base}/${post.slug}`, lastModified: when(post), changeFrequency: 'monthly', priority: 0.6 })
    }
  }

  return pages
}
