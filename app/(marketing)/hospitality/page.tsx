import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, BellRing, Building2, CheckCircle2, ClipboardCheck, FileCheck2, GraduationCap, Hotel, ShieldCheck, Users } from 'lucide-react'
import { Navbar } from '@/components/marketing/navbar'
import { Footer } from '@/components/marketing/footer'

export const metadata: Metadata = {
  title: 'Hotel Employee Training & Certification Tracker | CertTracker',
  description: 'Track hotel employee certifications, required training, classes, completion records, and renewals across departments and locations.',
  alternates: { canonical: 'https://getcerttracker.com/hospitality' },
  keywords: ['hotel employee training tracker', 'hotel training matrix', 'hospitality certification tracking software', 'hotel compliance training records'],
}

const departments = [
  ['Food & Beverage', 'Food safety, allergen awareness, alcohol service'],
  ['Front Office', 'Guest privacy, emergency response, service standards'],
  ['Housekeeping', 'Chemical safety, bloodborne pathogens, ergonomics'],
  ['Engineering', 'Equipment safety, lockout/tagout, pool operations'],
  ['Security', 'CPR, first aid, emergency and incident response'],
  ['People Operations', 'Onboarding, harassment prevention, policy acknowledgements'],
]

const workflow = [
  { icon: Users, title: 'Organize every employee', copy: 'Import your team and filter records by department, role, status, or hotel location.' },
  { icon: GraduationCap, title: 'Assign required learning', copy: 'Create courses and classes, enroll employees, and record attendance and completion.' },
  { icon: BellRing, title: 'Act before deadlines', copy: 'Receive reminders for expiring credentials and see incomplete learning records early.' },
  { icon: ClipboardCheck, title: 'Answer audit requests', copy: 'Export certification and training histories without rebuilding records from spreadsheets.' },
]

export default function HospitalityPage() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <section className="relative overflow-hidden bg-slate-950 text-white">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_20%,rgba(37,99,235,.28),transparent_32%),radial-gradient(circle_at_20%_80%,rgba(124,58,237,.18),transparent_34%)]" />
          <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-4 py-20 sm:px-6 lg:grid-cols-[1fr_.9fr] lg:px-8 lg:py-28">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-blue-200"><Hotel className="h-4 w-4" />Built for hospitality teams</div>
              <h1 className="mt-7 max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">One clear record for hotel training and certifications</h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">Give People Operations and department leaders one place to manage required learning, classes, credentials, renewals, and audit evidence.</p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Link href="/signup" className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3.5 font-semibold text-white shadow-lg shadow-blue-600/25 transition hover:bg-blue-500">Start free trial<ArrowRight className="h-4 w-4" /></Link>
                <Link href="/demo?view=matrix" className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3.5 font-semibold text-white transition hover:bg-white/10">Explore hotel demo</Link>
              </div>
              <Link href="/resources/hotel-training-matrix-template" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-blue-300 hover:text-white"><FileCheck2 className="h-4 w-4" />Download the free hotel training matrix</Link>
              <div className="mt-7 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-400">{['No credit card', 'CSV employee import', 'Setup guidance included'].map((item) => <span key={item} className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-emerald-400" />{item}</span>)}</div>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/[.07] p-4 shadow-2xl backdrop-blur sm:p-6">
              <div className="rounded-2xl bg-white p-5 text-slate-950">
                <div className="flex items-center justify-between"><div><p className="text-xs font-semibold uppercase tracking-[.16em] text-blue-600">Today’s compliance · Fictional example</p><h2 className="mt-1 text-xl font-semibold">Harborlight Bay Hotel</h2></div><div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600"><Building2 className="h-5 w-5" /></div></div>
                <div className="mt-5 grid grid-cols-3 gap-2">{[['92%', 'Current'], ['7', 'Need action'], ['3', 'Classes']].map(([value, label]) => <div key={label} className="rounded-xl bg-slate-50 p-3"><p className="text-xl font-bold">{value}</p><p className="mt-1 text-xs text-slate-500">{label}</p></div>)}</div>
                <div className="mt-5 space-y-2">{[['Food Manager Certification', 'Expires in 42 days', 'amber'], ['Annual Safety Training', '18 of 20 complete', 'blue'], ['Guest Privacy', 'All current', 'green']].map(([title, copy, color]) => <div key={title} className="flex items-center gap-3 rounded-xl border border-slate-100 p-3"><span className={`h-2.5 w-2.5 rounded-full ${color === 'amber' ? 'bg-amber-400' : color === 'blue' ? 'bg-blue-500' : 'bg-emerald-500'}`} /><div><p className="text-sm font-medium">{title}</p><p className="text-xs text-slate-500">{copy}</p></div></div>)}</div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-white py-20 dark:bg-slate-950">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center"><p className="text-sm font-semibold uppercase tracking-[.18em] text-blue-600">One operating picture</p><h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">Keep every department ready</h2><p className="mt-4 text-lg text-slate-600 dark:text-slate-300">Map the requirements that matter to each role and see gaps before they affect service or compliance.</p></div>
            <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">{departments.map(([name, description]) => <div key={name} className="rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-slate-900/5 dark:border-white/10 dark:bg-slate-900"><div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400"><ShieldCheck className="h-5 w-5" /></div><h3 className="mt-5 font-semibold">{name}</h3><p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">{description}</p></div>)}</div>
          </div>
        </section>

        <section className="bg-slate-50 py-20 dark:bg-slate-900/50">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><div className="grid gap-12 lg:grid-cols-[.8fr_1.2fr] lg:items-start"><div className="lg:sticky lg:top-24"><p className="text-sm font-semibold uppercase tracking-[.18em] text-blue-600">From setup to evidence</p><h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">A workflow your team can understand immediately</h2><p className="mt-4 text-lg leading-8 text-slate-600 dark:text-slate-300">CertTracker keeps operational details visible while reducing the manual work required to maintain them.</p><Link href="/demo" className="mt-7 inline-flex items-center gap-2 font-semibold text-blue-600">Try the interactive workflow<ArrowRight className="h-4 w-4" /></Link></div><div className="space-y-4">{workflow.map((item, index) => <div key={item.title} className="flex gap-5 rounded-2xl border border-slate-200 bg-white p-6 dark:border-white/10 dark:bg-slate-900"><div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-slate-950 text-white dark:bg-blue-600"><item.icon className="h-5 w-5" /></div><div><p className="text-xs font-semibold uppercase tracking-wider text-blue-600">Step {index + 1}</p><h3 className="mt-1 text-lg font-semibold">{item.title}</h3><p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">{item.copy}</p></div></div>)}</div></div></div>
        </section>

        <section className="bg-white py-20 dark:bg-slate-950"><div className="mx-auto max-w-5xl px-4 text-center sm:px-6"><div className="rounded-3xl bg-blue-600 px-6 py-12 text-white sm:px-12"><FileCheck2 className="mx-auto h-9 w-9 text-blue-100" /><h2 className="mt-5 text-3xl font-bold">Replace scattered records with one compliance workspace</h2><p className="mx-auto mt-4 max-w-2xl text-lg text-blue-100">Start with a sample workspace, then import your employees when you are ready.</p><div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row"><Link href="/signup" className="rounded-xl bg-white px-5 py-3 font-semibold text-blue-700">Start free trial</Link><Link href="/demo" className="rounded-xl border border-white/20 bg-white/10 px-5 py-3 font-semibold text-white">Explore demo</Link></div></div></div></section>
      </main>
      <Footer />
    </>
  )
}
