import type { MetadataRoute } from 'next'
import { blogPosts } from '@/lib/blog-data'
import { getAllCertifications } from '@/lib/certifications-data'
import { getAllTerms } from '@/lib/glossary-data'

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = 'https://getcerttracker.com'
  const releaseDate = new Date('2026-11-07')

  const blogUrls = blogPosts.map((post) => ({
    url: `${siteUrl}/blog/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }))

  const certUrls = getAllCertifications().map((cert) => ({
    url: `${siteUrl}/certification-types/${cert.slug}`,
    lastModified: releaseDate,
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }))

  const glossaryUrls = getAllTerms().map((term) => ({
    url: `${siteUrl}/glossary/${term.term}`,
    lastModified: releaseDate,
    changeFrequency: 'monthly' as const,
    priority: 0.5,
  }))

  return [
    { url: siteUrl, lastModified: releaseDate, changeFrequency: 'weekly', priority: 1 },
    { url: `${siteUrl}/pricing`, lastModified: releaseDate, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${siteUrl}/blog`, lastModified: releaseDate, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${siteUrl}/trucking`, lastModified: releaseDate, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${siteUrl}/construction`, lastModified: releaseDate, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${siteUrl}/healthcare`, lastModified: releaseDate, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${siteUrl}/food-service`, lastModified: releaseDate, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${siteUrl}/hospitality`, lastModified: releaseDate, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${siteUrl}/demo`, lastModified: releaseDate, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${siteUrl}/resources/hotel-training-matrix-template`, lastModified: releaseDate, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${siteUrl}/resources/employee-certification-tracker-template`, lastModified: releaseDate, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${siteUrl}/resources/free-certification-tracker-template`, lastModified: releaseDate, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${siteUrl}/resources/certification-tracking-software-buyers-guide`, lastModified: releaseDate, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${siteUrl}/certification-types`, lastModified: releaseDate, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${siteUrl}/guides`, lastModified: releaseDate, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${siteUrl}/guides/best-certification-tracking-software`, lastModified: releaseDate, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${siteUrl}/guides/dot-compliance-checklist`, lastModified: releaseDate, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${siteUrl}/guides/driver-qualification-file-checklist`, lastModified: releaseDate, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${siteUrl}/guides/new-entrant-safety-audit-guide`, lastModified: releaseDate, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${siteUrl}/guides/osha-certification-checklist-construction`, lastModified: releaseDate, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${siteUrl}/guides/dot-medical-card-tracking`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.9 },
    { url: `${siteUrl}/guides/hazmat-endorsement-tracking`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.9 },
    { url: `${siteUrl}/guides/osha-recordkeeping`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.9 },
    { url: `${siteUrl}/compare`, lastModified: releaseDate, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${siteUrl}/compare/spreadsheets`, lastModified: releaseDate, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${siteUrl}/compare/manual-tracking`, lastModified: releaseDate, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${siteUrl}/compare/paper-records`, lastModified: releaseDate, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${siteUrl}/compare/compliance-software`, lastModified: releaseDate, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${siteUrl}/compare/hr-software`, lastModified: releaseDate, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${siteUrl}/compare/expiration-reminder`, lastModified: releaseDate, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${siteUrl}/compare/remindax`, lastModified: releaseDate, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${siteUrl}/compare/trainual`, lastModified: releaseDate, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${siteUrl}/compare/certledge`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${siteUrl}/compare/certemy`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${siteUrl}/compare/jj-keller`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${siteUrl}/compare/tenstreet`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${siteUrl}/compare/fleetworthy`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${siteUrl}/compare/talentlms`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${siteUrl}/compare/bamboohr`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${siteUrl}/compare/talentguard`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${siteUrl}/compare/ag5`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${siteUrl}/compare/aptien`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${siteUrl}/compare/remindax-vs-expiration-reminder`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${siteUrl}/trucking/driver-qualification-file-tracking`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${siteUrl}/trucking/dot-medical-card-tracking`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${siteUrl}/construction/osha-10-card-tracking`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${siteUrl}/construction/forklift-certification-tracking`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${siteUrl}/healthcare/bls-acls-tracking`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${siteUrl}/why-certtracker`, lastModified: releaseDate, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${siteUrl}/faq`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${siteUrl}/tools`, lastModified: releaseDate, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${siteUrl}/tools/compliance-calculator`, lastModified: releaseDate, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${siteUrl}/tools/expiry-checker`, lastModified: releaseDate, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${siteUrl}/glossary`, lastModified: releaseDate, changeFrequency: 'monthly', priority: 0.6 },
    ...blogUrls,
    ...certUrls,
    ...glossaryUrls,
    { url: `${siteUrl}/about`, lastModified: releaseDate, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${siteUrl}/contact`, lastModified: releaseDate, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${siteUrl}/security`, lastModified: releaseDate, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${siteUrl}/privacy`, lastModified: releaseDate, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${siteUrl}/terms`, lastModified: releaseDate, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${siteUrl}/cookies`, lastModified: releaseDate, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${siteUrl}/refund-policy`, lastModified: releaseDate, changeFrequency: 'yearly', priority: 0.3 },
  ]
}
