import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, BellRing, Building2, CheckCircle2, ClipboardCheck, FileCheck2, GraduationCap, Hotel, ShieldCheck, Users } from 'lucide-react'
import { Navbar } from '@/components/marketing/navbar'
import { Footer } from '@/components/marketing/footer'
import { PageHero, PageCTA, SectionHead, SoftCard, Pill } from '@/components/marketing/soft'

export const metadata: Metadata = {
  title: 'Hotel Employee Training & Certification Tracker | CertTracker',
  description: 'Track hotel employee certifications, required training, classes, completion records, and renewals across departments and locations.',
  alternates: { canonical: 'https://getcerttracker.com/hospitality' },
  keywords: ['hotel employee training tracker', 'hotel training matrix', 'hospitality certification tracking software', 'hotel compliance training records'],
}

const departments = [
  { name: 'Food & Beverage', description: 'Food safety, allergen awareness, alcohol service', tint: 'bg-amber-100 text-amber-600 dark:bg-amber-500/15 dark:text-amber-400' },
  { name: 'Front Office', description: 'Guest privacy, emergency response, service standards', tint: 'bg-blue-100 text-blue-600 dark:bg-blue-500/15 dark:text-blue-400' },
  { name: 'Housekeeping', description: 'Chemical safety, bloodborne pathogens, ergonomics', tint: 'bg-emerald-100 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400' },
  { name: 'Engineering', description: 'Equipment safety, lockout/tagout, pool operations', tint: 'bg-violet-100 text-violet-600 dark:bg-violet-500/15 dark:text-violet-400' },
  { name: 'Security', description: 'CPR, first aid, emergency and incident response', tint: 'bg-rose-100 text-rose-600 dark:bg-rose-500/15 dark:text-rose-400' },
  { name: 'People Operations', description: 'Onboarding, harassment prevention, policy acknowledgements', tint: 'bg-sky-100 text-sky-600 dark:bg-sky-500/15 dark:text-sky-400' },
]

const workflow = [
  { icon: Users, tint: 'bg-blue-100 text-blue-600 dark:bg-blue-500/15 dark:text-blue-400', title: 'Organize every employee', copy: 'Import your team and filter records by department, role, status, or hotel location.' },
  { icon: GraduationCap, tint: 'bg-violet-100 text-violet-600 dark:bg-violet-500/15 dark:text-violet-400', title: 'Assign required learning', copy: 'Create courses and classes, enroll employees, and record attendance and completion.' },
  { icon: BellRing, tint: 'bg-amber-100 text-amber-600 dark:bg-amber-500/15 dark:text-amber-400', title: 'Act before deadlines', copy: 'Receive reminders for expiring credentials and see incomplete learning records early.' },
  { icon: ClipboardCheck, tint: 'bg-emerald-100 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400', title: 'Answer audit requests', copy: 'Export certification and training histories without rebuilding records from spreadsheets.' },
]

export default function HospitalityPage() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <PageHero
          pill={<Pill><Hotel className="h-3.5 w-3.5" />Built for hospitality teams</Pill>}
          title="One clear record for hotel training and certifications"
          lede="Give People Operations and department leaders one place to manage required learning, classes, credentials, renewals, and audit evidence."
          primaryCta={{ label: <>Start free trial <ArrowRight className="h-4 w-4" /></>, href: '/signup' }}
          secondaryCta={{ label: 'Explore hotel demo', href: '/demo?view=matrix' }}
        >
          <div className="mt-6 flex flex-col items-center gap-4">
            <Link href="/resources/hotel-training-matrix-template" className="inline-flex items-center gap-2 text-sm font-bold text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300"><FileCheck2 className="h-4 w-4" />Download the free hotel training matrix</Link>
            <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm font-medium text-slate-500 dark:text-slate-400">{['No credit card', 'CSV employee import', 'Setup guidance included'].map((item) => <span key={item} className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-emerald-500" />{item}</span>)}</div>
          </div>
          <div className="mx-auto mt-12 max-w-3xl rounded-[2rem] border border-slate-100 bg-white p-6 text-left shadow-soft-lg dark:border-white/10 dark:bg-slate-900 sm:p-7">
            <div className="flex items-center justify-between">
              <div><p className="text-xs font-bold uppercase tracking-[0.16em] text-indigo-500 dark:text-indigo-400">Today&rsquo;s compliance · Fictional example</p><h2 className="mt-1 text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">Harborlight Bay Hotel</h2></div>
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-100 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-400"><Building2 className="h-6 w-6" /></span>
            </div>
            <div className="mt-5 grid grid-cols-3 gap-3">{[['92%', 'Current'], ['7', 'Need action'], ['3', 'Classes']].map(([value, label]) => <div key={label} className="rounded-2xl bg-slate-50 p-4 dark:bg-white/5"><p className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">{value}</p><p className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">{label}</p></div>)}</div>
            <div className="mt-4 space-y-2">{[['Food Manager Certification', 'Expires in 42 days', 'amber'], ['Annual Safety Training', '18 of 20 complete', 'blue'], ['Guest Privacy', 'All current', 'green']].map(([title, copy, color]) => <div key={title} className="flex items-center gap-3 rounded-2xl border border-slate-100 p-3.5 dark:border-white/10"><span className={`h-2.5 w-2.5 rounded-full ${color === 'amber' ? 'bg-amber-400' : color === 'blue' ? 'bg-blue-500' : 'bg-emerald-500'}`} /><div><p className="text-sm font-bold text-slate-900 dark:text-white">{title}</p><p className="text-xs text-slate-500 dark:text-slate-400">{copy}</p></div></div>)}</div>
          </div>
        </PageHero>

        <section className="bg-white py-20 sm:py-28 dark:bg-slate-950">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHead
              pill="One operating picture"
              title="Keep every department ready"
              lede="Map the requirements that matter to each role and see gaps before they affect service or compliance."
            />
            <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {departments.map((dept) => (
                <SoftCard key={dept.name} className="p-7">
                  <span className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl ${dept.tint}`}><ShieldCheck className="h-6 w-6" /></span>
                  <h3 className="mt-5 text-lg font-extrabold text-slate-900 dark:text-white">{dept.name}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">{dept.description}</p>
                </SoftCard>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-slate-50/70 py-20 sm:py-28 dark:bg-slate-900/40">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-[.8fr_1.2fr] lg:items-start">
              <div className="lg:sticky lg:top-28 lg:self-start">
                <SectionHead
                  align="left"
                  pill="From setup to evidence"
                  title="A workflow your team can understand immediately"
                  lede="CertTracker keeps operational details visible while reducing the manual work required to maintain them."
                />
                <Link href="/demo" className="mt-6 inline-flex items-center gap-2 font-bold text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300">Try the interactive workflow <ArrowRight className="h-4 w-4" /></Link>
              </div>
              <div className="space-y-4">
                {workflow.map((item, index) => (
                  <SoftCard key={item.title} hover={false} className="flex gap-5 p-6">
                    <span className={`flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl ${item.tint} p-3.5`}><item.icon className="h-6 w-6" /></span>
                    <div><p className="text-xs font-bold uppercase tracking-wider text-indigo-500 dark:text-indigo-400">Step {index + 1}</p><h3 className="mt-1 text-lg font-extrabold text-slate-900 dark:text-white">{item.title}</h3><p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">{item.copy}</p></div>
                  </SoftCard>
                ))}
              </div>
            </div>
          </div>
        </section>

        <PageCTA
          title="Replace scattered records with one compliance workspace"
          copy="Start with a sample workspace, then import your employees when you are ready."
        />

        <section className="mx-auto max-w-4xl px-4 sm:px-6 py-16">
          <SectionHead
            pill="FAQ"
            title="Hotel training & certification questions"
            lede="Answers to the questions hospitality teams ask most."
          />
          <div className="mt-8 space-y-4">
            {[
              { q: 'How do hotels track employee training requirements?', a: 'Hotels track training by department — food safety for F&B, chemical safety for housekeeping, CPR for security — with expiry dates per employee. CertTracker replaces the spreadsheet with one record per employee, automatic renewal reminders, and department-filtered reports for managers.' },
              { q: 'What training records do hotels need for a health inspection?', a: 'Health inspectors typically ask for food handler certificates, allergen awareness training, and temperature-log training records with dates and employee names. CertTracker stores completion dates, uploaded certificates, and generates a dated report you can hand to the inspector.' },
              { q: 'Can department managers see only their own team?', a: 'Yes. CertTracker supports role-based access and multi-location filtering, so an F&B manager sees F&B staff and a GM sees the whole property — or every property in the group.' },
              { q: 'How long does it take to set up CertTracker for a hotel?', a: 'Most hotels import their employee list via CSV in under an hour. The free hotel training matrix template maps your departments to required training, and the team offers free done-for-you import: send a spreadsheet, it is usually imported within 48 hours.' },
              { q: 'Does CertTracker work for hotel groups with multiple properties?', a: 'Yes. Multi-location support lets you track certifications per property, filter reports by location, and roll up group-wide compliance — on Business and Fleet plans.' },
            ].map((item) => (
              <details key={item.q} className="group rounded-2xl border border-slate-100 bg-white p-5 shadow-soft dark:border-white/10 dark:bg-slate-900">
                <summary className="cursor-pointer text-base font-bold text-slate-900 dark:text-white">{item.q}</summary>
                <p className="mt-3 text-sm leading-6 text-slate-500 dark:text-slate-400">{item.a}</p>
              </details>
            ))}
          </div>
        </section>
      </main>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: [
              { '@type': 'Question', name: 'How do hotels track employee training requirements?', acceptedAnswer: { '@type': 'Answer', text: 'Hotels track training by department — food safety for F&B, chemical safety for housekeeping, CPR for security — with expiry dates per employee. CertTracker replaces the spreadsheet with one record per employee, automatic renewal reminders, and department-filtered reports for managers.' } },
              { '@type': 'Question', name: 'What training records do hotels need for a health inspection?', acceptedAnswer: { '@type': 'Answer', text: 'Health inspectors typically ask for food handler certificates, allergen awareness training, and temperature-log training records with dates and employee names. CertTracker stores completion dates, uploaded certificates, and generates a dated report you can hand to the inspector.' } },
              { '@type': 'Question', name: 'Can department managers see only their own team?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. CertTracker supports role-based access and multi-location filtering, so an F&B manager sees F&B staff and a GM sees the whole property — or every property in the group.' } },
              { '@type': 'Question', name: 'How long does it take to set up CertTracker for a hotel?', acceptedAnswer: { '@type': 'Answer', text: 'Most hotels import their employee list via CSV in under an hour. The free hotel training matrix template maps your departments to required training, and the team offers free done-for-you import: send a spreadsheet, it is usually imported within 48 hours.' } },
              { '@type': 'Question', name: 'Does CertTracker work for hotel groups with multiple properties?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. Multi-location support lets you track certifications per property, filter reports by location, and roll up group-wide compliance — on Business and Fleet plans.' } },
            ],
          }),
        }}
      />
    </>
  )
}
