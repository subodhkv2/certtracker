import type { MetadataRoute } from 'next'
import { blogPosts } from '@/lib/blog-data'

export default function sitemap(): MetadataRoute.Sitemap {
  const blogUrls = blogPosts.map((post) => ({
    url: `https://getcerttracker.com/blog/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }))

  return [
    { url: 'https://getcerttracker.com', lastModified: new Date(), changeFrequency: 'weekly', priority: 1 },
    { url: 'https://getcerttracker.com/signup', lastModified: new Date(), changeFrequency: 'monthly', priority: 0.9 },
    { url: 'https://getcerttracker.com/blog', lastModified: new Date(), changeFrequency: 'weekly', priority: 0.8 },
    { url: 'https://getcerttracker.com/trucking', lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: 'https://getcerttracker.com/construction', lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: 'https://getcerttracker.com/healthcare', lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: 'https://getcerttracker.com/food-service', lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    ...blogUrls,
    { url: 'https://getcerttracker.com/privacy', lastModified: new Date(), changeFrequency: 'yearly', priority: 0.3 },
    { url: 'https://getcerttracker.com/terms', lastModified: new Date(), changeFrequency: 'yearly', priority: 0.3 },
  ]
}
