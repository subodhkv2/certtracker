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

  return (
    <>
      <Navbar />
      <main id="main-content" className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <InteractiveDemo initialView={initialView} industry={industry === 'trucking' ? 'trucking' : undefined} signupSource={source === 'trucking-gap-check' ? 'trucking-gap-check' : undefined} />
      </main>
      <Footer />
    </>
  )
}
