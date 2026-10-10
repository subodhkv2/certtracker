import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Kicker } from './swiss'

const pillars = [
  { no: '01', title: 'Employee records', copy: 'Organize people, roles, departments, locations, and documents.' },
  { no: '02', title: 'Certifications', copy: 'Track credentials, renewal dates, evidence, and automatic reminders.' },
  { no: '03', title: 'Training & classes', copy: 'Manage courses, class rosters, attendance, and completion history.' },
  { no: '04', title: 'Compliance matrix', copy: 'See current, expiring, missing, and incomplete requirements together.' },
]

export function ProductPlatform() {
  return (
    <section className="bg-neutral-950 dark:bg-black py-16 sm:py-24 text-white border-y-2 border-neutral-900 dark:border-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end mb-12">
          <div className="lg:col-span-7">
            <Kicker className="text-blue-400">One connected workspace</Kicker>
            <h2 className="swiss-display mt-4 text-3xl sm:text-4xl lg:text-5xl text-white">
              Certifications and employee learning, finally working together
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-base leading-relaxed text-neutral-400">
              Follow every employee from assignment through completion, renewal, and audit evidence.
            </p>
            <Link
              href="/demo"
              className="mt-6 inline-flex items-center gap-2 bg-blue-700 hover:bg-blue-600 px-6 py-3.5 text-[13px] font-bold uppercase tracking-[0.14em] text-white transition-colors"
            >
              Explore interactive demo
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 border-t-2 border-white">
          {pillars.map((pillar) => (
            <div key={pillar.title} className="border-b sm:border-b-0 border-white/10 sm:border-r last:border-r-0 px-6 py-8 first:pl-0 lg:first:pl-0">
              <div className="text-[11px] font-mono text-neutral-500 tabular-nums">{pillar.no}</div>
              <h3 className="mt-3 text-lg font-extrabold tracking-tight text-white">{pillar.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-400">{pillar.copy}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
