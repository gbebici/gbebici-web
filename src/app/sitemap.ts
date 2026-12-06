import { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/site'
import { getAllPosts } from '@/lib/blog'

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

  // O blog só entra no sitemap quando já tem post publicado.
  if (posts.length > 0) {
    pages.push({
      url: `${baseUrl}/blog`,
      lastModified: new Date(`${posts[0].date}T12:00:00Z`),
      changeFrequency: 'daily',
      priority: 0.8,
    })
    for (const post of posts) {
      pages.push({
        url: `${baseUrl}/blog/${post.slug}`,
        lastModified: new Date(`${post.date}T12:00:00Z`),
        changeFrequency: 'monthly',
        priority: 0.6,
      })
    }
  }

  return pages
}
