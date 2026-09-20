import type { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/dashboard', '/employees', '/certifications', '/training', '/compliance-matrix', '/reports', '/calendar', '/settings', '/admin', '/api/', '/upload'],
    },
    sitemap: 'https://getcerttracker.com/sitemap.xml',
  }
}
