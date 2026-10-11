import Link from 'next/link'
import type { Metadata } from 'next'
import { Navbar } from '@/components/marketing/navbar'
import { Footer } from '@/components/marketing/footer'
import { PageHero, PageCTA, SoftCard, Pill } from '@/components/marketing/soft'
import { blogPosts } from '@/lib/blog-data'
import { Clock, ArrowRight, CalendarDays } from 'lucide-react'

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

const categoryPills: Record<string, 'blue' | 'violet' | 'emerald' | 'amber' | 'rose'> = {
  Trucking: 'blue',
  Construction: 'amber',
  Healthcare: 'emerald',
  'Food Service': 'violet',
  General: 'blue',
  International: 'violet',
}

function PostMeta({ post }: { post: (typeof blogPosts)[number] }) {
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-slate-400 dark:text-slate-500">
      <span className="flex items-center gap-1.5 font-medium">
        <Clock className="h-4 w-4" />
        {post.readTime}
      </span>
      <span className="flex items-center gap-1.5 font-medium">
        <CalendarDays className="h-4 w-4" />
        {post.date}
      </span>
    </div>
  )
}

export default function BlogPage() {
  const [featured, ...rest] = blogPosts

  return (
    <>
      <Navbar />
      <PageHero
        pill="Blog"
        title="Compliance Blog"
        lede="Expert guides to help you stay compliant and avoid costly fines."
      />
      <main className="bg-white pb-24 dark:bg-slate-950">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          {featured && (
            <Link href={`/blog/${featured.slug}`} className="group block">
              <SoftCard className="relative overflow-hidden p-8 sm:p-12">
                <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-gradient-to-br from-blue-100 to-violet-100 blur-2xl dark:from-blue-500/20 dark:to-violet-500/20" />
                <div className="relative">
                  <div className="flex flex-wrap items-center gap-3">
                    <Pill color={categoryPills[featured.category] || 'blue'}>{featured.category}</Pill>
                    <span className="rounded-full bg-slate-900 px-3.5 py-1.5 text-xs font-bold text-white dark:bg-white dark:text-slate-900">
                      Featured
                    </span>
                  </div>
                  <h2 className="mt-5 max-w-3xl text-3xl font-black tracking-tight text-slate-900 transition-colors group-hover:text-indigo-700 dark:text-white dark:group-hover:text-indigo-400 sm:text-4xl">
                    {featured.title}
                  </h2>
                  <p className="mt-4 max-w-2xl text-lg leading-relaxed text-slate-500 dark:text-slate-400">
                    {featured.description}
                  </p>
                  <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
                    <PostMeta post={featured} />
                    <span className="inline-flex items-center gap-1.5 text-sm font-bold text-indigo-600 dark:text-indigo-400">
                      Read article
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </div>
              </SoftCard>
            </Link>
          )}

          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            {rest.map((post) => (
              <Link key={post.slug} href={`/blog/${post.slug}`} className="group block h-full">
                <SoftCard className="flex h-full flex-col p-7">
                  <Pill color={categoryPills[post.category] || 'blue'}>{post.category}</Pill>
                  <h2 className="mt-4 text-xl font-extrabold tracking-tight text-slate-900 transition-colors group-hover:text-indigo-700 dark:text-white dark:group-hover:text-indigo-400">
                    {post.title}
                  </h2>
                  <p className="mt-3 flex-1 text-[15px] leading-relaxed text-slate-500 dark:text-slate-400">
                    {post.description}
                  </p>
                  <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-5 dark:border-white/10">
                    <PostMeta post={post} />
                    <span className="inline-flex items-center gap-1 text-sm font-bold text-indigo-600 dark:text-indigo-400">
                      Read
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </SoftCard>
              </Link>
            ))}
          </div>
        </div>
      </main>
      <PageCTA
        title="Stop tracking certifications in spreadsheets."
        copy="CertTracker automates expiration reminders, stores documents, and generates audit-ready reports. Start your free 14-day trial today."
      />
      <Footer />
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
    </>
  )
}
