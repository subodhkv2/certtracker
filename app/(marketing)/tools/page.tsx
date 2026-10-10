import type { Metadata } from 'next'
import Link from 'next/link'
import { Navbar } from '@/components/marketing/navbar'
import { Footer } from '@/components/marketing/footer'
import { PageHero, PageCTA, SoftCard, Pill } from '@/components/marketing/soft'
import { Calculator, CalendarClock, ArrowRight, Wrench } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Free Compliance Tools | CertTracker',
  description: 'Free tools for regulated businesses worldwide: compliance cost calculator, certification expiry date checker. Understand your risk and stay compliant.',
  alternates: { canonical: 'https://getcerttracker.com/tools' },
  openGraph: {
    title: 'Free Compliance Tools | CertTracker',
    description: 'Free tools for regulated businesses: compliance cost calculator and certification expiry date checker.',
    url: 'https://getcerttracker.com/tools',
  },
  keywords: ['free compliance tools', 'certification expiry checker', 'compliance cost calculator'],
}

const tools = [
  {
    name: 'Compliance Cost Calculator',
    description: 'Estimate your annual financial risk from non-compliance based on your industry, team size, and current tracking method.',
    href: '/tools/compliance-calculator',
    icon: Calculator,
    tint: 'bg-blue-100 text-blue-600 dark:bg-blue-500/10',
  },
  {
    name: 'Certification Expiry Checker',
    description: 'Enter a certification type and issue date to find out when it expires and when to start the renewal process.',
    href: '/tools/expiry-checker',
    icon: CalendarClock,
    tint: 'bg-emerald-100 text-emerald-600 dark:bg-emerald-500/10',
  },
]

export default function ToolsPage() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <PageHero
          pill={<Pill color="violet"><Wrench className="h-3.5 w-3.5" />Free tools · No signup required</Pill>}
          title="Free compliance tools"
          lede="Understand your compliance risk and certification timelines with practical tools built for regulated teams."
          primaryCta={{ label: <>Calculate my risk<ArrowRight className="h-4 w-4" /></>, href: '/tools/compliance-calculator' }}
          secondaryCta={{ label: 'Check an expiry date', href: '/tools/expiry-checker' }}
        />

        <section className="bg-white py-20 dark:bg-slate-950 sm:py-24">
          <div className="mx-auto grid max-w-4xl gap-6 px-4 sm:px-6 md:grid-cols-2">
            {tools.map((tool) => (
              <Link key={tool.href} href={tool.href} className="group block">
                <SoftCard className="h-full p-8 dark:bg-slate-900 dark:border-white/10">
                  <span className={`inline-flex h-14 w-14 items-center justify-center rounded-2xl ${tool.tint} transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110`}>
                    <tool.icon className="h-7 w-7" />
                  </span>
                  <h2 className="mt-6 text-xl font-extrabold text-slate-900 transition-colors group-hover:text-blue-700 dark:text-white">
                    {tool.name}
                  </h2>
                  <p className="mt-2.5 text-sm leading-6 text-slate-500 dark:text-slate-400">{tool.description}</p>
                  <span className="mt-5 inline-flex items-center text-sm font-bold text-blue-700 dark:text-blue-400">
                    Try it free <ArrowRight className="ml-1.5 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </SoftCard>
              </Link>
            ))}
          </div>
        </section>

        <PageCTA
          title="Like the tools? You'll love the automation."
          copy="These calculators answer one question. CertTracker answers it every day — automatically, for your whole team."
          primaryLabel="Start free trial"
        />
      </main>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'CollectionPage',
            name: 'Free Compliance Tools',
            description: 'Free tools for regulated businesses to assess compliance risk and track certification expiry dates.',
            url: 'https://getcerttracker.com/tools',
          }),
        }}
      />
    </>
  )
}
