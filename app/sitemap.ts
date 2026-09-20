import type { MetadataRoute } from 'next'
import { blogPosts } from '@/lib/blog-data'
import { getAllCertifications } from '@/lib/certifications-data'
import { getAllTerms } from '@/lib/glossary-data'

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = 'https://getcerttracker.com'

  const blogUrls = blogPosts.map((post) => ({
    url: `${siteUrl}/blog/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }))

  const certUrls = getAllCertifications().map((cert) => ({
    url: `${siteUrl}/certification-types/${cert.slug}`,
    lastModified: new Date('2026-06-21'),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }))

  const glossaryUrls = getAllTerms().map((term) => ({
    url: `${siteUrl}/glossary/${term.term}`,
    lastModified: new Date('2026-06-21'),
    changeFrequency: 'monthly' as const,
    priority: 0.5,
  }))

  return [
    { url: siteUrl, lastModified: new Date('2026-06-21'), changeFrequency: 'weekly', priority: 1 },
    { url: `${siteUrl}/signup`, lastModified: new Date('2026-06-21'), changeFrequency: 'monthly', priority: 0.9 },
    { url: `${siteUrl}/pricing`, lastModified: new Date('2026-06-21'), changeFrequency: 'monthly', priority: 0.9 },
    { url: `${siteUrl}/blog`, lastModified: new Date('2026-06-21'), changeFrequency: 'weekly', priority: 0.8 },
    { url: `${siteUrl}/trucking`, lastModified: new Date('2026-06-21'), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${siteUrl}/construction`, lastModified: new Date('2026-06-21'), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${siteUrl}/healthcare`, lastModified: new Date('2026-06-21'), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${siteUrl}/food-service`, lastModified: new Date('2026-06-21'), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${siteUrl}/hospitality`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.9 },
    { url: `${siteUrl}/demo`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.9 },
    { url: `${siteUrl}/certification-types`, lastModified: new Date('2026-06-21'), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${siteUrl}/compare`, lastModified: new Date('2026-06-21'), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${siteUrl}/compare/spreadsheets`, lastModified: new Date('2026-06-21'), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${siteUrl}/compare/manual-tracking`, lastModified: new Date('2026-06-21'), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${siteUrl}/compare/paper-records`, lastModified: new Date('2026-06-21'), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${siteUrl}/compare/compliance-software`, lastModified: new Date('2026-06-21'), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${siteUrl}/compare/hr-software`, lastModified: new Date('2026-06-21'), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${siteUrl}/why-certtracker`, lastModified: new Date('2026-06-21'), changeFrequency: 'monthly', priority: 0.9 },
    { url: `${siteUrl}/tools`, lastModified: new Date('2026-06-21'), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${siteUrl}/tools/compliance-calculator`, lastModified: new Date('2026-06-21'), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${siteUrl}/tools/expiry-checker`, lastModified: new Date('2026-06-21'), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${siteUrl}/glossary`, lastModified: new Date('2026-06-21'), changeFrequency: 'monthly', priority: 0.6 },
    ...blogUrls,
    ...certUrls,
    ...glossaryUrls,
    { url: `${siteUrl}/about`, lastModified: new Date('2026-06-21'), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${siteUrl}/contact`, lastModified: new Date('2026-06-21'), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${siteUrl}/privacy`, lastModified: new Date('2026-06-21'), changeFrequency: 'yearly', priority: 0.3 },
    { url: `${siteUrl}/terms`, lastModified: new Date('2026-06-21'), changeFrequency: 'yearly', priority: 0.3 },
    { url: `${siteUrl}/cookies`, lastModified: new Date('2026-06-21'), changeFrequency: 'yearly', priority: 0.3 },
    { url: `${siteUrl}/refund`, lastModified: new Date('2026-06-21'), changeFrequency: 'yearly', priority: 0.3 },
  ]
}
