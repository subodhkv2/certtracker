import { notFound } from 'next/navigation'
import Link from 'next/link'
import type { Metadata } from 'next'
import { Navbar } from '@/components/marketing/navbar'
import { Footer } from '@/components/marketing/footer'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { blogPosts, getPostBySlug, getRelatedPosts, categoryToIndustryPath } from '@/lib/blog-data'
import { Clock, ArrowLeft, ArrowRight } from 'lucide-react'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = getPostBySlug(slug)
  if (!post) return { title: 'Post Not Found' }

  return {
    title: `${post.title} | CertTracker Blog`,
    description: post.description,
    keywords: [post.category, 'certification tracking', 'compliance', 'employee certifications'],
    alternates: {
      canonical: `https://getcerttracker.com/blog/${post.slug}`,
    },
    openGraph: {
      title: post.title,
      description: post.description,
      url: `https://getcerttracker.com/blog/${post.slug}`,
      type: 'article',
      publishedTime: post.date,
      modifiedTime: post.date,
      section: post.category,
      tags: [post.category, 'certification tracking', 'compliance'],
      authors: ['CertTracker'],
    },
  }
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params
  const post = getPostBySlug(slug)
  if (!post) notFound()

  const relatedPosts = getRelatedPosts(slug, post.category)
  const industryLink = categoryToIndustryPath[post.category]
  const wordCount = post.content.flatMap(s => s.paragraphs).join(' ').split(/\s+/).length

  return (
    <>
      <Navbar />
      <main className="py-16 bg-white dark:bg-slate-900">
        <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
              <li><Link href="/" className="hover:text-gray-900 dark:hover:text-white">Home</Link></li>
              <li>/</li>
              <li><Link href="/blog" className="hover:text-gray-900 dark:hover:text-white">Blog</Link></li>
              <li>/</li>
              <li className="text-gray-900 dark:text-white truncate max-w-[200px]">{post.title}</li>
            </ol>
          </nav>

          <div className="flex items-center gap-3 mb-4">
            <Badge className="bg-blue-100 dark:bg-blue-900/50 text-blue-800 dark:text-blue-200">{post.category}</Badge>
            <span className="flex items-center gap-1 text-sm text-gray-500 dark:text-gray-400">
              <Clock className="h-3.5 w-3.5" />
              {post.readTime}
            </span>
            <span className="text-sm text-gray-400 dark:text-gray-500">{post.date}</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-8">{post.title}</h1>

          <div className="prose prose-lg max-w-none">
            {post.content.map((section, i) => (
              <div key={i} className="mb-8">
                {section.heading && (
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-10 mb-4">{section.heading}</h2>
                )}
                {section.paragraphs.map((paragraph, j) => (
                  <p key={j} className="text-gray-700 dark:text-gray-200 leading-relaxed mb-4">{paragraph}</p>
                ))}
              </div>
            ))}
          </div>

          {post.relatedLinks && post.relatedLinks.length > 0 && (
            <div className="mt-10 p-6 bg-gray-50 dark:bg-slate-800/50 rounded-xl border dark:border-white/10">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Related Resources</h3>
              <div className="flex flex-wrap gap-3">
                {post.relatedLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="text-sm text-blue-600 bg-white dark:bg-slate-900 px-4 py-2 rounded-lg border border-gray-200 dark:border-white/10 hover:border-blue-300 hover:bg-blue-50 transition-colors"
                  >
                    {link.label} →
                  </Link>
                ))}
              </div>
            </div>
          )}

          {industryLink && industryLink.path !== '/' && (
            <div className="mt-8 p-4 bg-gray-50 dark:bg-slate-800/50 rounded-lg border dark:border-white/10">
              <Link href={industryLink.path} className="inline-flex items-center text-sm font-medium text-blue-600 hover:text-blue-800">
                Learn more about CertTracker for {industryLink.label} <ArrowRight className="h-4 w-4 ml-1" />
              </Link>
            </div>
          )}

          <div className="mt-12 p-8 bg-blue-50 dark:bg-blue-950/50 rounded-xl text-center border border-transparent dark:border-blue-900/30">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
              Stop Tracking Certifications in Spreadsheets
            </h3>
            <p className="text-gray-600 dark:text-gray-300 mb-6">
              CertTracker automates expiration reminders, stores documents, and generates audit-ready reports.
              Start your free 14-day trial today.
            </p>
            <Link href="/signup">
              <Button size="lg" className="text-lg px-8">Start Free Trial</Button>
            </Link>
          </div>

          {relatedPosts.length > 0 && (
            <div className="mt-12">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Related Articles</h3>
              <div className="grid sm:grid-cols-2 gap-6">
                {relatedPosts.map(related => (
                  <Link key={related.slug} href={`/blog/${related.slug}`} className="group block p-5 border dark:border-white/10 rounded-xl hover:shadow-md transition-shadow">
                    <Badge className="bg-blue-100 dark:bg-blue-900/50 text-blue-800 dark:text-blue-200 mb-2">{related.category}</Badge>
                    <h4 className="font-semibold text-gray-900 dark:text-white group-hover:text-blue-600 mb-2">{related.title}</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-300 line-clamp-2">{related.description}</p>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </article>
      </main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BlogPosting',
            headline: post.title,
            description: post.description,
            datePublished: post.date,
            dateModified: post.date,
            wordCount,
            articleSection: post.category,
            keywords: `${post.category}, certification tracking, compliance, employee certifications`,
            mainEntityOfPage: {
              '@type': 'WebPage',
              '@id': `https://getcerttracker.com/blog/${post.slug}`,
            },
            image: 'https://getcerttracker.com/opengraph-image',
            author: {
              '@type': 'Organization',
              name: 'CertTracker',
              url: 'https://getcerttracker.com',
            },
            publisher: {
              '@type': 'Organization',
              name: 'CertTracker',
              url: 'https://getcerttracker.com',
              logo: {
                '@type': 'ImageObject',
                url: 'https://getcerttracker.com/favicon.svg',
              },
            },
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
              { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://getcerttracker.com/blog' },
              { '@type': 'ListItem', position: 3, name: post.title },
            ],
          }),
        }}
      />
      {post.howToSteps && post.howToSteps.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'HowTo',
              name: post.title,
              description: post.description,
              step: post.howToSteps.map((step, i) => ({
                '@type': 'HowToStep',
                position: i + 1,
                name: step.name,
                text: step.text,
              })),
            }),
          }}
        />
      )}
      <Footer />
    </>
  )
}
