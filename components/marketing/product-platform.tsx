import Link from 'next/link'
import { ArrowRight, Award, ClipboardCheck, GraduationCap, Users } from 'lucide-react'

const pillars = [
  { icon: Users, title: 'Employee records', copy: 'Organize people, roles, departments, locations, and documents.' },
  { icon: Award, title: 'Certifications', copy: 'Track credentials, renewal dates, evidence, and automatic reminders.' },
  { icon: GraduationCap, title: 'Training & classes', copy: 'Manage courses, class rosters, attendance, and completion history.' },
  { icon: ClipboardCheck, title: 'Compliance matrix', copy: 'See current, expiring, missing, and incomplete requirements together.' },
]

export function ProductPlatform() {
  return (
    <section className="bg-slate-950 py-20 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[.75fr_1.25fr] lg:items-end">
          <div><p className="text-sm font-semibold uppercase tracking-[.18em] text-blue-400">One connected workspace</p><h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">Certifications and employee learning finally work together</h2><p className="mt-5 text-lg leading-8 text-slate-300">Follow every employee from assignment through completion, renewal, and audit evidence.</p><Link href="/demo" className="mt-7 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-500">Explore interactive demo<ArrowRight className="h-4 w-4" /></Link></div>
          <div className="grid gap-3 sm:grid-cols-2">{pillars.map((pillar) => <div key={pillar.title} className="rounded-2xl border border-white/10 bg-white/[.06] p-5"><div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/15 text-blue-300"><pillar.icon className="h-5 w-5" /></div><h3 className="mt-4 font-semibold">{pillar.title}</h3><p className="mt-2 text-sm leading-6 text-slate-400">{pillar.copy}</p></div>)}</div>
        </div>
      </div>
    </section>
  )
}
