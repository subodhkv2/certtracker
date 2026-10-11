import { notFound } from 'next/navigation'
import Link from 'next/link'
import type { Metadata } from 'next'
import { Navbar } from '@/components/marketing/navbar'
import { Footer } from '@/components/marketing/footer'
import { PageCTA, SoftCard, Pill } from '@/components/marketing/soft'
import { blogPosts, getPostBySlug, getRelatedPosts, categoryToIndustryPath } from '@/lib/blog-data'
import { Clock, ArrowRight, CalendarDays, ChevronRight } from 'lucide-react'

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

const categoryPills: Record<string, 'blue' | 'violet' | 'emerald' | 'amber' | 'rose'> = {
  Trucking: 'blue',
  Construction: 'amber',
  Healthcare: 'emerald',
  'Food Service': 'violet',
  General: 'blue',
  International: 'violet',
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
      <header className="mesh-hero relative overflow-hidden pt-32 pb-14 sm:pt-40 sm:pb-16">
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-white dark:to-slate-950" />
        <div className="relative mx-auto max-w-3xl px-4 sm:px-6">
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex items-center gap-1.5 text-sm font-medium text-slate-400 dark:text-slate-500">
              <li><Link href="/" className="transition-colors hover:text-indigo-600 dark:hover:text-indigo-400">Home</Link></li>
              <li><ChevronRight className="h-3.5 w-3.5" /></li>
              <li><Link href="/blog" className="transition-colors hover:text-indigo-600 dark:hover:text-indigo-400">Blog</Link></li>
              <li><ChevronRight className="h-3.5 w-3.5" /></li>
              <li className="truncate font-semibold text-slate-700 dark:text-slate-200 max-w-[220px]">{post.title}</li>
            </ol>
          </nav>

          <Pill color={categoryPills[post.category] || 'blue'}>{post.category}</Pill>

          <h1 className="mt-5 text-4xl font-black leading-[1.08] tracking-tight text-slate-900 text-balance sm:text-5xl dark:text-white">
            {post.title}
          </h1>

          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-400 dark:text-slate-500">
            <span className="flex items-center gap-1.5 font-medium">
              <Clock className="h-4 w-4" />
              {post.readTime}
            </span>
            <span className="flex items-center gap-1.5 font-medium">
              <CalendarDays className="h-4 w-4" />
              {post.date}
            </span>
          </div>
        </div>
      </header>

      <main className="bg-white pb-24 dark:bg-slate-950">
        <article className="mx-auto max-w-3xl px-4 sm:px-6">
          <div>
            {post.content.map((section, i) => (
              <div key={i} className="mb-10">
                {section.heading && (
                  <h2 className="mt-12 mb-5 text-2xl font-extrabold tracking-tight text-slate-900 first:mt-0 dark:text-white">
                    {section.heading}
                  </h2>
                )}
                {section.paragraphs.map((paragraph, j) => (
                  <p key={j} className="mb-5 text-[17px] leading-relaxed text-slate-600 dark:text-slate-300">{paragraph}</p>
                ))}
              </div>
            ))}
          </div>

          {post.relatedLinks && post.relatedLinks.length > 0 && (
            <div className="mt-12 rounded-[1.75rem] border border-slate-100 bg-slate-50/70 p-6 shadow-soft sm:p-8 dark:border-white/10 dark:bg-slate-900/60">
              <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">Related Resources</h3>
              <div className="mt-4 flex flex-wrap gap-3">
                {post.relatedLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="rounded-full border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-indigo-700 shadow-soft transition-all hover:-translate-y-0.5 hover:border-indigo-200 dark:border-white/15 dark:bg-slate-800 dark:text-indigo-300 dark:hover:border-indigo-400/40"
                  >
                    {link.label} →
                  </Link>
                ))}
              </div>
            </div>
          )}

          {industryLink && industryLink.path !== '/' && (
            <div className="mt-6">
              <Link
                href={industryLink.path}
                className="group inline-flex items-center gap-2 rounded-full bg-indigo-50 px-5 py-3 text-sm font-bold text-indigo-700 transition-colors hover:bg-indigo-100 dark:bg-indigo-500/15 dark:text-indigo-300 dark:hover:bg-indigo-500/25"
              >
                Learn more about CertTracker for {industryLink.label}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          )}
        </article>
      </main>

      <PageCTA
        title="Stop tracking certifications in spreadsheets."
        copy="CertTracker automates expiration reminders, stores documents, and generates audit-ready reports. Start your free 14-day trial today."
      />

      {relatedPosts.length > 0 && (
        <section className="bg-white pb-24 dark:bg-slate-950">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <h3 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">Related Articles</h3>
            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              {relatedPosts.map(related => (
                <Link key={related.slug} href={`/blog/${related.slug}`} className="group block h-full">
                  <SoftCard className="flex h-full flex-col p-7">
                    <Pill color={categoryPills[related.category] || 'blue'}>{related.category}</Pill>
                    <h4 className="mt-4 text-lg font-extrabold tracking-tight text-slate-900 transition-colors group-hover:text-indigo-700 dark:text-white dark:group-hover:text-indigo-400">
                      {related.title}
                    </h4>
                    <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-500 line-clamp-2 dark:text-slate-400">
                      {related.description}
                    </p>
                  </SoftCard>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <Footer />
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
    </>
  )
}
