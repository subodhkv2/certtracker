import type { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/dashboard', '/employees', '/certifications', '/reports', '/settings', '/api/'],
    },
    sitemap: 'https://getcerttracker.com/sitemap.xml',
  }
}
