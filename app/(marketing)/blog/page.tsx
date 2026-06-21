import Link from 'next/link'
import type { Metadata } from 'next'
import { Navbar } from '@/components/marketing/navbar'
import { Footer } from '@/components/marketing/footer'
import { blogPosts } from '@/lib/blog-data'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { Clock, ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Compliance Blog | CertTracker',
  description: 'Expert guides on CDL compliance, OSHA, NEBOSH, ISO 45001, and certification tracking for regulated industries worldwide. By getcerttracker.com.',
  alternates: {
    canonical: 'https://getcerttracker.com/blog',
  },
  openGraph: {
    title: 'Compliance Blog | CertTracker',
    description: 'Expert guides on CDL compliance, OSHA, NEBOSH, ISO 45001, and certification tracking for regulated industries.',
    url: 'https://getcerttracker.com/blog',
  },
  keywords: ['compliance blog', 'certification tracking guides', 'OSHA compliance articles', 'CDL compliance tips'],
}

const categoryColors: Record<string, string> = {
  Trucking: 'bg-blue-100 dark:bg-blue-900/50 text-blue-800 dark:text-blue-200',
  Construction: 'bg-orange-100 dark:bg-orange-900/50 text-orange-800 dark:text-orange-200',
  Healthcare: 'bg-green-100 dark:bg-green-900/50 text-green-800 dark:text-green-200',
  'Food Service': 'bg-purple-100 dark:bg-purple-900/50 text-purple-800 dark:text-purple-200',
  General: 'bg-gray-100 text-gray-800 dark:bg-slate-800 dark:text-gray-200',
  International: 'bg-cyan-100 dark:bg-cyan-900/50 text-cyan-800 dark:text-cyan-200',
}

export default function BlogPage() {
  return (
    <>
      <Navbar />
      <main className="py-16 bg-white dark:bg-slate-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white">Compliance Blog</h1>
            <p className="mt-4 text-lg text-gray-600 dark:text-gray-300">
              Expert guides to help you stay compliant and avoid costly fines.
            </p>
          </div>

          <div className="space-y-6">
            {blogPosts.map((post) => (
              <Link key={post.slug} href={`/blog/${post.slug}`}>
                <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <Badge className={categoryColors[post.category] || categoryColors.General}>
                        {post.category}
                      </Badge>
                      <span className="flex items-center gap-1 text-sm text-gray-500 dark:text-gray-400">
                        <Clock className="h-3.5 w-3.5" />
                        {post.readTime}
                      </span>
                      <span className="text-sm text-gray-400 dark:text-gray-500">{post.date}</span>
                    </div>
                    <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{post.title}</h2>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">{post.description}</p>
                    <span className="inline-flex items-center text-sm font-medium text-blue-600">
                      Read article <ArrowRight className="h-4 w-4 ml-1" />
                    </span>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'CollectionPage',
            name: 'Compliance Blog',
            description: 'Expert guides on certification tracking and compliance for regulated industries.',
            url: 'https://getcerttracker.com/blog',
            provider: { '@type': 'Organization', name: 'CertTracker', url: 'https://getcerttracker.com' },
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://getcerttracker.com' },
              { '@type': 'ListItem', position: 2, name: 'Compliance Blog' },
            ],
          }),
        }}
      />
      <Footer />
    </>
  )
}
