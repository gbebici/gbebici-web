import { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/site'
import { type BlogArea, getAllPosts, isLive } from '@/lib/blog'
import { PAGES, type PageKey } from '@/lib/i18n'

// Atualiza a cada hora, para os posts agendados entrarem no horário marcado.
export const revalidate = 3600

// Sitemap lido pelo Google. Cada página entra nos dois idiomas, ligadas entre si (hreflang).
export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_URL
  const hasIaPosts = getAllPosts('ia').some((p) => isLive(p))

  const main: { page: PageKey; freq: 'weekly' | 'monthly'; priority: number }[] = [
    { page: 'home', freq: 'monthly', priority: 1 },
    { page: 'shows', freq: 'weekly', priority: 1 },
    { page: 'bebici', freq: 'monthly', priority: 0.9 },
    { page: 'producao', freq: 'monthly', priority: 0.7 },
    { page: 'sobre', freq: 'monthly', priority: 0.7 },
  ]
  // /ia só vai para o Google junto com o primeiro post de IA.
  if (hasIaPosts) main.push({ page: 'ia', freq: 'monthly', priority: 0.7 })

  const pages: MetadataRoute.Sitemap = []
  for (const { page, freq, priority } of main) {
    const languages = { 'pt-BR': `${baseUrl}${PAGES[page].pt}`, en: `${baseUrl}${PAGES[page].en}` }
    for (const lang of ['pt', 'en'] as const) {
      pages.push({
        url: `${baseUrl}${PAGES[page][lang]}`,
        lastModified: new Date(),
        changeFrequency: freq,
        priority: lang === 'pt' ? priority : Math.max(0.5, priority - 0.1),
        alternates: { languages },
      })
    }
  }

  // Cada área do blog (só em português) entra quando já tem post publicado (agendado não conta).
  const areas: { area: BlogArea; base: string }[] = [
    { area: 'shows', base: '/blog' },
    { area: 'bebici', base: '/bebici/blog' },
    { area: 'ia', base: '/ia/blog' },
  ]
  for (const { area, base } of areas) {
    const posts = getAllPosts(area).filter((p) => isLive(p))
    if (posts.length === 0) continue
    const when = (p: (typeof posts)[number]) => new Date(p.publishAt ?? `${p.date}T12:00:00Z`)
    pages.push({ url: `${baseUrl}${base}`, lastModified: when(posts[0]), changeFrequency: 'daily', priority: 0.8 })
    for (const post of posts) {
      pages.push({ url: `${baseUrl}${base}/${post.slug}`, lastModified: when(post), changeFrequency: 'monthly', priority: 0.6 })
    }
  }

  return pages
}
