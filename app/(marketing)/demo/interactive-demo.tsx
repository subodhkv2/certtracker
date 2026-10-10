'use client'

import { useState } from 'react'
import Link from 'next/link'
import { AlertTriangle, ArrowRight, Award, Building2, CalendarDays, CheckCircle2, ClipboardCheck, GraduationCap, LayoutDashboard, Play, ShieldCheck, Sparkles, Users, XCircle } from 'lucide-react'

type View = 'overview' | 'certifications' | 'training' | 'matrix'

const nav = [
  { key: 'overview' as const, label: 'Overview', icon: LayoutDashboard },
  { key: 'certifications' as const, label: 'Certifications', icon: Award },
  { key: 'training' as const, label: 'Training & classes', icon: GraduationCap },
  { key: 'matrix' as const, label: 'Compliance matrix', icon: ClipboardCheck },
]

const people = [
  { name: 'Morgan Ellis', role: 'People Operations', department: 'Administration', initials: 'ME' },
  { name: 'Marcus Lee', role: 'Banquet Captain', department: 'Food & Beverage', initials: 'ML' },
  { name: 'Avery Brooks', role: 'Front Desk Manager', department: 'Front Office', initials: 'AB' },
  { name: 'Priya Shah', role: 'Executive Housekeeper', department: 'Housekeeping', initials: 'PS' },
]

const certs = [
  { employee: 'Marcus Lee', name: 'Food Manager Certification', status: 'Valid', date: 'May 18, 2027' },
  { employee: 'Avery Brooks', name: 'CPR / First Aid', status: 'Expiring', date: 'Oct 12, 2026' },
  { employee: 'Priya Shah', name: 'Bloodborne Pathogens', status: 'Valid', date: 'Jun 4, 2027' },
  { employee: 'Marcus Lee', name: 'Alcohol Server Certification', status: 'Expired', date: 'Sep 8, 2026' },
]

const truckingCerts = [
  { employee: 'Jordan Reed', name: 'CDL Class A', status: 'Valid', date: 'May 18, 2027' },
  { employee: 'Taylor Brooks', name: 'DOT Medical Card', status: 'Expiring', date: 'Oct 12, 2026' },
  { employee: 'Casey Morgan', name: 'HAZMAT Endorsement', status: 'Valid', date: 'Jun 4, 2027' },
  { employee: 'Jordan Reed', name: 'Annual MVR Review', status: 'Expired', date: 'Sep 8, 2026' },
]

type CertificationRow = (typeof certs)[number]

const matrix = [
  ['Marcus Lee', 'Valid', 'Expired', 'Complete', 'Complete'],
  ['Avery Brooks', 'Missing', 'Valid', 'Complete', 'Assigned'],
  ['Priya Shah', 'Valid', 'Missing', 'Complete', 'Complete'],
  ['Morgan Ellis', 'N/A', 'N/A', 'Complete', 'Complete'],
]

function Status({ value }: { value: string }) {
  const style = value === 'Valid' || value === 'Complete'
    ? 'bg-emerald-50 text-emerald-700 ring-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-300 dark:ring-emerald-500/20'
    : value === 'Expiring' || value === 'Assigned'
      ? 'bg-amber-50 text-amber-700 ring-amber-200 dark:bg-amber-500/10 dark:text-amber-300 dark:ring-amber-500/20'
      : value === 'N/A'
        ? 'bg-slate-100 text-slate-500 ring-slate-200 dark:bg-slate-800 dark:ring-white/10'
        : 'bg-red-50 text-red-700 ring-red-200 dark:bg-red-500/10 dark:text-red-300 dark:ring-red-500/20'
  return <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ${style}`}>{value}</span>
}

export function InteractiveDemo({ initialView = 'overview', industry, signupSource }: { initialView?: View; industry?: 'trucking'; signupSource?: 'trucking-gap-check' }) {
  const [view, setView] = useState<View>(initialView)
  const isTrucking = industry === 'trucking'

  return (
    <div>
      <section className="border-b border-slate-200 bg-white px-4 py-12 text-center dark:border-white/10 dark:bg-slate-950 sm:py-16">
        <div className="mx-auto max-w-3xl">
          <div className="mx-auto mb-5 inline-flex items-center gap-2 rounded-full bg-blue-50 px-3.5 py-1.5 text-sm font-semibold text-blue-700 ring-1 ring-blue-100 dark:bg-blue-500/10 dark:text-blue-300 dark:ring-blue-500/20"><Play className="h-4 w-4" />Interactive product tour</div>
          <h1 className="text-4xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-5xl">{isTrucking ? 'See a driver compliance workspace in action' : 'Explore CertTracker with sample hotel data'}</h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300">{isTrucking ? 'Review driver credentials, DOT medical-card expiry dates, and compliance gaps in a sample fleet. No account, meeting, or setup required.' : 'Click through certifications, training, and compliance status. No account, meeting, or setup required.'}</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl shadow-slate-900/10 dark:border-white/10 dark:bg-slate-900">
          <div className="flex items-center justify-between border-b border-slate-200 px-5 py-3 dark:border-white/10">
            <div className="flex items-center gap-2"><span className="h-3 w-3 rounded-full bg-red-400" /><span className="h-3 w-3 rounded-full bg-amber-400" /><span className="h-3 w-3 rounded-full bg-emerald-400" /></div>
            <div className="rounded-lg bg-slate-100 px-5 py-1.5 text-xs text-slate-500 dark:bg-slate-800">demo.getcerttracker.com</div>
            <div className="w-14" />
          </div>
          <div className="grid min-h-[650px] lg:grid-cols-[230px_1fr]">
            <aside className="border-b border-slate-200 bg-slate-950 p-4 text-white dark:border-white/10 lg:border-b-0 lg:border-r">
              <div className="mb-6 flex items-center gap-2.5 px-2 py-2"><div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600"><ShieldCheck className="h-5 w-5" /></div><div><p className="font-semibold">CertTracker</p><p className="text-[11px] text-slate-400">Demo workspace</p></div></div>
              <nav className="grid grid-cols-2 gap-1 lg:block lg:space-y-1">
                {nav.map((item) => <button key={item.key} onClick={() => setView(item.key)} className={`flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-sm transition ${view === item.key ? 'bg-blue-600 text-white' : 'text-slate-300 hover:bg-white/10 hover:text-white'}`}><item.icon className="h-4 w-4" />{item.label}</button>)}
              </nav>
              <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-3 text-xs leading-5 text-slate-300"><Sparkles className="mb-2 h-4 w-4 text-blue-400" />This workspace contains fictional data and resets automatically.</div>
            </aside>

            <div className="bg-slate-50 p-4 dark:bg-slate-950/70 sm:p-7">
              <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-center"><div><p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-600">{isTrucking ? 'Blue Ridge Logistics' : 'Harborlight Bay Hotel'} · Fictional demo</p><h2 className="mt-1 text-2xl font-bold text-slate-950 dark:text-white">{nav.find((item) => item.key === view)?.label}</h2></div><div className="flex items-center gap-2 rounded-xl bg-white px-3 py-2 text-sm text-slate-600 ring-1 ring-slate-200 dark:bg-slate-900 dark:text-slate-300 dark:ring-white/10"><Building2 className="h-4 w-4" />{isTrucking ? 'Sample fleet' : 'Sample property'}</div></div>

              {view === 'overview' && <Overview setView={setView} />}
              {view === 'certifications' && <Certifications certs={isTrucking ? truckingCerts : certs} employeeLabel={isTrucking ? 'Driver' : 'Employee'} heading={isTrucking ? 'Driver credentials' : 'Employee certifications'} />}
              {view === 'training' && <Training />}
              {view === 'matrix' && <Matrix />}
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-5 rounded-3xl bg-blue-600 px-6 py-7 text-white sm:flex-row sm:px-9">
          <div><p className="text-xl font-semibold">Ready to use this with your own team?</p><p className="mt-1 text-blue-100">{isTrucking ? 'Import drivers and see every credential deadline in one place.' : 'Import employees and begin tracking in minutes.'}</p></div>
          <Link href={isTrucking ? `/signup?industry=trucking&source=${signupSource || 'trucking-demo'}` : '/signup'} className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 font-semibold text-blue-700 shadow-lg transition hover:-translate-y-0.5">Start free trial<ArrowRight className="h-4 w-4" /></Link>
        </div>
      </section>
    </div>
  )
}

function Overview({ setView }: { setView: (view: View) => void }) {
  const stats = [
    ['48', 'Active employees', Users, 'text-blue-600 bg-blue-50 dark:bg-blue-500/10'],
    ['126', 'Current credentials', Award, 'text-emerald-600 bg-emerald-50 dark:bg-emerald-500/10'],
    ['7', 'Need attention', AlertTriangle, 'text-amber-600 bg-amber-50 dark:bg-amber-500/10'],
    ['92%', 'Training complete', GraduationCap, 'text-violet-600 bg-violet-50 dark:bg-violet-500/10'],
  ] as const
  return <div className="space-y-5"><div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">{stats.map(([value, label, Icon, color]) => <div key={label} className="rounded-2xl bg-white p-4 ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-white/10"><div className={`mb-4 flex h-10 w-10 items-center justify-center rounded-xl ${color}`}><Icon className="h-5 w-5" /></div><p className="text-2xl font-bold">{value}</p><p className="mt-1 text-sm text-slate-500">{label}</p></div>)}</div><div className="grid gap-5 xl:grid-cols-[1.35fr_.65fr]"><div className="rounded-2xl bg-white p-5 ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-white/10"><div className="mb-4 flex items-center justify-between"><div><h3 className="font-semibold">Attention center</h3><p className="text-sm text-slate-500">Items that need action now</p></div><button onClick={() => setView('matrix')} className="text-sm font-semibold text-blue-600">View matrix</button></div><div className="space-y-2">{certs.filter((item) => item.status !== 'Valid').map((item) => <div key={item.name} className="flex items-center justify-between gap-4 rounded-xl bg-slate-50 p-3 dark:bg-slate-800/70"><div><p className="text-sm font-medium">{item.employee}</p><p className="text-xs text-slate-500">{item.name}</p></div><Status value={item.status} /></div>)}</div></div><div className="rounded-2xl bg-slate-950 p-5 text-white"><CalendarDays className="h-6 w-6 text-blue-400" /><p className="mt-5 text-sm text-slate-400">Next class</p><h3 className="mt-1 text-lg font-semibold">Annual Safety & Emergency Response</h3><p className="mt-3 text-sm text-slate-300">Sep 24 · 10:00 AM<br />Garden Conference Room</p><button onClick={() => setView('training')} className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-blue-400">View class roster<ArrowRight className="h-4 w-4" /></button></div></div></div>
}

function Certifications({ certs, employeeLabel, heading }: { certs: CertificationRow[]; employeeLabel: string; heading: string }) {
  return <div className="rounded-2xl bg-white ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-white/10"><div className="border-b border-slate-200 p-5 dark:border-white/10"><h3 className="font-semibold">{heading}</h3><p className="mt-1 text-sm text-slate-500">Documents, status, and renewal dates in one place</p></div><div className="overflow-x-auto"><table className="w-full min-w-[680px] text-sm"><thead><tr className="text-left text-xs uppercase tracking-wider text-slate-400"><th className="px-5 py-3 font-medium">{employeeLabel}</th><th className="px-5 py-3 font-medium">Certification</th><th className="px-5 py-3 font-medium">Status</th><th className="px-5 py-3 font-medium">Renewal</th></tr></thead><tbody>{certs.map((cert, index) => <tr key={`${cert.employee}-${cert.name}`} className={index < certs.length - 1 ? 'border-b border-slate-100 dark:border-white/5' : ''}><td className="px-5 py-4 font-medium">{cert.employee}</td><td className="px-5 py-4 text-slate-600 dark:text-slate-300">{cert.name}</td><td className="px-5 py-4"><Status value={cert.status} /></td><td className="px-5 py-4 text-slate-500">{cert.date}</td></tr>)}</tbody></table></div></div>
}

function Training() {
  return <div className="grid gap-5 xl:grid-cols-[.8fr_1.2fr]"><div className="space-y-3">{['Annual Safety & Emergency Response', 'Food Allergen Awareness', 'Guest Privacy & Data Security'].map((course, index) => <div key={course} className={`rounded-2xl p-4 ring-1 ${index === 0 ? 'bg-violet-600 text-white ring-violet-600' : 'bg-white ring-slate-200 dark:bg-slate-900 dark:ring-white/10'}`}><div className="flex items-start justify-between"><div className={`flex h-10 w-10 items-center justify-center rounded-xl ${index === 0 ? 'bg-white/15' : 'bg-violet-50 text-violet-600 dark:bg-violet-500/10'}`}><GraduationCap className="h-5 w-5" /></div><span className={`text-xs ${index === 0 ? 'text-violet-100' : 'text-slate-400'}`}>{index === 2 ? 'Online' : 'In person'}</span></div><h3 className="mt-4 font-semibold">{course}</h3><p className={`mt-1 text-sm ${index === 0 ? 'text-violet-100' : 'text-slate-500'}`}>{index === 0 ? '24 assigned · Sep 24' : index === 1 ? '16 completed · Annual' : '31 completed · Self-paced'}</p></div>)}</div><div className="rounded-2xl bg-white p-5 ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-white/10"><div className="flex items-start justify-between"><div><p className="text-xs font-semibold uppercase tracking-wider text-violet-600">Class roster</p><h3 className="mt-1 text-lg font-semibold">Annual Safety & Emergency Response</h3><p className="mt-1 text-sm text-slate-500">Sep 24, 10:00 AM · Garden Conference Room</p></div><Status value="Assigned" /></div><div className="mt-5 divide-y divide-slate-100 dark:divide-white/5">{people.map((person, index) => <div key={person.name} className="flex items-center justify-between py-3"><div className="flex items-center gap-3"><div className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-xs font-semibold dark:bg-slate-800">{person.initials}</div><div><p className="text-sm font-medium">{person.name}</p><p className="text-xs text-slate-500">{person.department}</p></div></div><Status value={index < 2 ? 'Complete' : 'Assigned'} /></div>)}</div></div></div>
}

function Matrix() {
  const headers = ['Employee', 'Food Safety', 'Alcohol Service', 'Emergency Response', 'Guest Privacy']
  return <div className="rounded-2xl bg-white ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-white/10"><div className="border-b border-slate-200 p-5 dark:border-white/10"><h3 className="font-semibold">Organization compliance matrix</h3><p className="mt-1 text-sm text-slate-500">Every employee requirement at a glance</p></div><div className="overflow-x-auto"><table className="w-full min-w-[820px] text-sm"><thead><tr className="bg-slate-50 text-left text-xs uppercase tracking-wider text-slate-400 dark:bg-slate-800/60">{headers.map((header) => <th key={header} className="px-5 py-3 font-medium">{header}</th>)}</tr></thead><tbody>{matrix.map((row, index) => <tr key={row[0]} className={index < matrix.length - 1 ? 'border-b border-slate-100 dark:border-white/5' : ''}>{row.map((cell, cellIndex) => <td key={`${row[0]}-${cellIndex}`} className="px-5 py-4">{cellIndex === 0 ? <span className="font-medium">{cell}</span> : <Status value={cell} />}</td>)}</tr>)}</tbody></table></div><div className="flex flex-wrap gap-4 border-t border-slate-200 px-5 py-4 text-xs text-slate-500 dark:border-white/10"><span className="flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4 text-emerald-500" />Current or complete</span><span className="flex items-center gap-1.5"><AlertTriangle className="h-4 w-4 text-amber-500" />Needs follow-up</span><span className="flex items-center gap-1.5"><XCircle className="h-4 w-4 text-red-500" />Missing or expired</span></div></div>
}
