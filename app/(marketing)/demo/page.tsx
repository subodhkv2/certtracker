import type { Metadata } from 'next'
import { Suspense } from 'react'
import { Navbar } from '@/components/marketing/navbar'
import { Footer } from '@/components/marketing/footer'
import { InteractiveDemo } from './interactive-demo'

export const metadata: Metadata = {
  title: 'Interactive Product Demo | CertTracker',
  description: 'Explore a sample hotel compliance workspace with employee certifications, training records, classes, and audit-ready status reporting.',
  alternates: { canonical: 'https://getcerttracker.com/demo' },
}

export default function DemoPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="min-h-screen bg-slate-50 dark:bg-slate-950">
        <Suspense fallback={<div className="min-h-[70vh] animate-pulse bg-slate-50 dark:bg-slate-950" />}>
          <InteractiveDemo />
        </Suspense>
      </main>
      <Footer />
    </>
  )
}
