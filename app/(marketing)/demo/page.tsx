import type { Metadata } from 'next'
import { Navbar } from '@/components/marketing/navbar'
import { Footer } from '@/components/marketing/footer'
import { InteractiveDemo } from './interactive-demo'

export const metadata: Metadata = {
  title: 'Interactive Product Demo | CertTracker',
  description: 'Explore a sample hotel compliance workspace with employee certifications, training records, classes, and audit-ready status reporting.',
  alternates: { canonical: 'https://getcerttracker.com/demo' },
}

type DemoView = 'overview' | 'certifications' | 'training' | 'matrix'

export default async function DemoPage({ searchParams }: { searchParams: Promise<{ view?: string; industry?: string; source?: string }> }) {
  const { view, industry, source } = await searchParams
  const validViews: DemoView[] = ['overview', 'certifications', 'training', 'matrix']
  const initialView: DemoView = validViews.includes(view as DemoView) ? view as DemoView : 'overview'
  const isHotel = industry === 'hotel'

  return (
    <>
      <Navbar />
      <main id="main-content" className="min-h-screen bg-white dark:bg-slate-950">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-center gap-2 px-4 pt-6 sm:px-6 lg:px-8">
        <a
          href="/demo"
          className={isHotel ? 'rounded-full border border-slate-200 bg-white px-5 py-2.5 text-sm font-bold text-slate-700 shadow-soft dark:border-white/10 dark:bg-slate-900 dark:text-slate-200' : 'rounded-full bg-indigo-600 px-5 py-2.5 text-sm font-bold text-white shadow-soft'}
        >
          Trucking demo
        </a>
        <a
          href="/demo?industry=hotel"
          className={isHotel ? 'rounded-full bg-indigo-600 px-5 py-2.5 text-sm font-bold text-white shadow-soft' : 'rounded-full border border-slate-200 bg-white px-5 py-2.5 text-sm font-bold text-slate-700 shadow-soft dark:border-white/10 dark:bg-slate-900 dark:text-slate-200'}
        >
          Hotel demo
        </a>
      </div>
      <InteractiveDemo initialView={initialView} industry={industry === 'hotel' ? undefined : 'trucking'} signupSource={source === 'trucking-gap-check' ? 'trucking-gap-check' : undefined} />
      </main>
      <Footer />
    </>
  )
}
