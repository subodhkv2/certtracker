'use client'

import { useState } from 'react'
import { AlertTriangle, ArrowRight, Award, Building2, CalendarDays, CheckCircle2, ClipboardCheck, GraduationCap, LayoutDashboard, Play, ShieldCheck, Sparkles, Users, XCircle } from 'lucide-react'
import { PageHero, PageCTA, Pill, SoftCard } from '@/components/marketing/soft'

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
      <PageHero
        pill={<Pill><Play className="h-3.5 w-3.5" />Interactive product tour</Pill>}
        title={isTrucking ? 'See a driver compliance workspace in action' : 'Explore CertTracker with sample hotel data'}
        lede={isTrucking ? 'Review driver credentials, DOT medical-card expiry dates, and compliance gaps in a sample fleet. No account, meeting, or setup required.' : 'Click through certifications, training, and compliance status. No account, meeting, or setup required.'}
        primaryCta={{ label: 'Start free trial', href: isTrucking ? `/signup?industry=trucking&source=${signupSource || 'trucking-demo'}` : '/signup' }}
        secondaryCta={{ label: 'See pricing', href: '/pricing' }}
      />

      <section className="mx-auto max-w-7xl px-4 pb-8 sm:px-6 sm:pb-12 lg:px-8">
        <div className="overflow-hidden rounded-[2rem] border border-slate-100 bg-white shadow-soft-lg dark:border-white/10 dark:bg-slate-900">
          <div className="flex items-center justify-between border-b border-slate-100 px-5 py-3.5 dark:border-white/10">
            <div className="flex items-center gap-2"><span className="h-3 w-3 rounded-full bg-rose-300" /><span className="h-3 w-3 rounded-full bg-amber-300" /><span className="h-3 w-3 rounded-full bg-emerald-300" /></div>
            <div className="rounded-full bg-slate-100 px-5 py-1.5 text-xs font-medium text-slate-400 dark:bg-slate-800">demo.getcerttracker.com</div>
            <div className="w-14" />
          </div>
          <div className="grid min-h-[650px] lg:grid-cols-[230px_1fr]">
            <aside className="border-b border-slate-100 bg-gradient-to-b from-indigo-50/80 to-white p-4 dark:border-white/10 dark:from-slate-900 dark:to-slate-900 lg:border-b-0 lg:border-r">
              <div className="mb-6 flex items-center gap-2.5 px-2 py-2"><div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-violet-600 text-white shadow-glow-blue"><ShieldCheck className="h-5 w-5" /></div><div><p className="font-bold text-slate-900 dark:text-white">CertTracker</p><p className="text-[11px] text-slate-400">Demo workspace</p></div></div>
              <nav className="grid grid-cols-2 gap-1 lg:block lg:space-y-1">
                {nav.map((item) => <button key={item.key} onClick={() => setView(item.key)} className={`flex w-full items-center gap-2.5 rounded-2xl px-3 py-2.5 text-left text-sm font-semibold transition ${view === item.key ? 'bg-gradient-to-r from-blue-600 to-violet-600 text-white shadow-glow-blue' : 'text-slate-500 hover:bg-indigo-50 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-white/5 dark:hover:text-white'}`}><item.icon className="h-4 w-4" />{item.label}</button>)}
              </nav>
              <div className="mt-6 rounded-2xl border border-indigo-100 bg-indigo-50/70 p-3.5 text-xs leading-5 text-indigo-700 dark:border-indigo-500/20 dark:bg-indigo-500/10 dark:text-indigo-300"><Sparkles className="mb-2 h-4 w-4" />This workspace contains fictional data and resets automatically.</div>
            </aside>

            <div className="bg-slate-50/70 p-4 dark:bg-slate-950/70 sm:p-7">
              <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-center"><div><p className="text-xs font-bold uppercase tracking-[0.18em] text-indigo-500 dark:text-indigo-400">{isTrucking ? 'Blue Ridge Logistics' : 'Harborlight Bay Hotel'} · Fictional demo</p><h2 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">{nav.find((item) => item.key === view)?.label}</h2></div><Pill color="violet"><Building2 className="h-3.5 w-3.5" />{isTrucking ? 'Sample fleet' : 'Sample property'}</Pill></div>

              {view === 'overview' && <Overview setView={setView} />}
              {view === 'certifications' && <Certifications certs={isTrucking ? truckingCerts : certs} employeeLabel={isTrucking ? 'Driver' : 'Employee'} heading={isTrucking ? 'Driver credentials' : 'Employee certifications'} />}
              {view === 'training' && <Training />}
              {view === 'matrix' && <Matrix />}
            </div>
          </div>
        </div>
      </section>

      <PageCTA
        title={isTrucking ? 'Ready to see every driver credential deadline in one place?' : 'Ready to use this with your own team?'}
        copy={isTrucking ? 'Import drivers and start your 14-day free trial today.' : 'Import employees and begin tracking in minutes.'}
      />
    </div>
  )
}

function Overview({ setView }: { setView: (view: View) => void }) {
  const stats = [
    ['48', 'Active employees', Users, 'text-blue-600 bg-blue-100 dark:bg-blue-500/15 dark:text-blue-400'],
    ['126', 'Current credentials', Award, 'text-emerald-600 bg-emerald-100 dark:bg-emerald-500/15 dark:text-emerald-400'],
    ['7', 'Need attention', AlertTriangle, 'text-amber-600 bg-amber-100 dark:bg-amber-500/15 dark:text-amber-400'],
    ['92%', 'Training complete', GraduationCap, 'text-violet-600 bg-violet-100 dark:bg-violet-500/15 dark:text-violet-400'],
  ] as const
  return <div className="space-y-5"><div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">{stats.map(([value, label, Icon, color]) => <SoftCard hover={false} key={label} className="p-5"><div className={`mb-4 flex h-11 w-11 items-center justify-center rounded-2xl ${color}`}><Icon className="h-5 w-5" /></div><p className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">{value}</p><p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{label}</p></SoftCard>)}</div><div className="grid gap-5 xl:grid-cols-[1.35fr_.65fr]"><SoftCard hover={false} className="p-5"><div className="mb-4 flex items-center justify-between"><div><h3 className="font-bold text-slate-900 dark:text-white">Attention center</h3><p className="text-sm text-slate-500 dark:text-slate-400">Items that need action now</p></div><button onClick={() => setView('matrix')} className="text-sm font-bold text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300">View matrix</button></div><div className="space-y-2">{certs.filter((item) => item.status !== 'Valid').map((item) => <div key={item.name} className="flex items-center justify-between gap-4 rounded-2xl bg-slate-50 p-3 dark:bg-slate-800/70"><div><p className="text-sm font-semibold text-slate-900 dark:text-white">{item.employee}</p><p className="text-xs text-slate-500 dark:text-slate-400">{item.name}</p></div><Status value={item.status} /></div>)}</div></SoftCard><div className="rounded-[1.75rem] bg-gradient-to-br from-indigo-600 via-blue-600 to-violet-600 p-6 text-white shadow-soft-lg"><CalendarDays className="h-6 w-6 text-indigo-200" /><p className="mt-5 text-sm text-indigo-200">Next class</p><h3 className="mt-1 text-lg font-bold">Annual Safety & Emergency Response</h3><p className="mt-3 text-sm text-indigo-100">Sep 24 · 10:00 AM<br />Garden Conference Room</p><button onClick={() => setView('training')} className="mt-6 inline-flex items-center gap-1 text-sm font-bold text-white">View class roster<ArrowRight className="h-4 w-4" /></button></div></div></div>
}

function Certifications({ certs, employeeLabel, heading }: { certs: CertificationRow[]; employeeLabel: string; heading: string }) {
  return <div className="overflow-hidden rounded-[1.75rem] border border-slate-100 bg-white shadow-soft dark:border-white/10 dark:bg-slate-900"><div className="border-b border-slate-100 p-5 dark:border-white/10"><h3 className="font-bold text-slate-900 dark:text-white">{heading}</h3><p className="mt-1 text-sm text-slate-500">Documents, status, and renewal dates in one place</p></div><div className="overflow-x-auto"><table className="w-full min-w-[680px] text-sm"><thead><tr className="text-left text-xs uppercase tracking-wider text-slate-400 dark:text-slate-500"><th className="px-5 py-3 font-semibold">{employeeLabel}</th><th className="px-5 py-3 font-semibold">Certification</th><th className="px-5 py-3 font-semibold">Status</th><th className="px-5 py-3 font-semibold">Renewal</th></tr></thead><tbody>{certs.map((cert, index) => <tr key={`${cert.employee}-${cert.name}`} className={index < certs.length - 1 ? 'border-b border-slate-100 dark:border-white/5' : ''}><td className="px-5 py-4 font-semibold text-slate-900 dark:text-white">{cert.employee}</td><td className="px-5 py-4 text-slate-600 dark:text-slate-300">{cert.name}</td><td className="px-5 py-4"><Status value={cert.status} /></td><td className="px-5 py-4 text-slate-500">{cert.date}</td></tr>)}</tbody></table></div></div>
}

function Training() {
  return <div className="grid gap-5 xl:grid-cols-[.8fr_1.2fr]"><div className="space-y-3">{['Annual Safety & Emergency Response', 'Food Allergen Awareness', 'Guest Privacy & Data Security'].map((course, index) => <div key={course} className={`rounded-[1.75rem] p-5 shadow-soft ${index === 0 ? 'bg-gradient-to-br from-violet-600 to-indigo-600 text-white shadow-soft-lg' : 'border border-slate-100 bg-white dark:border-white/10 dark:bg-slate-900'}`}><div className="flex items-start justify-between"><div className={`flex h-10 w-10 items-center justify-center rounded-2xl ${index === 0 ? 'bg-white/15' : 'bg-violet-100 text-violet-600 dark:bg-violet-500/15 dark:text-violet-400'}`}><GraduationCap className="h-5 w-5" /></div><span className={`text-xs font-medium ${index === 0 ? 'text-violet-100' : 'text-slate-400'}`}>{index === 2 ? 'Online' : 'In person'}</span></div><h3 className={`mt-4 font-bold ${index === 0 ? '' : 'text-slate-900 dark:text-white'}`}>{course}</h3><p className={`mt-1 text-sm ${index === 0 ? 'text-violet-100' : 'text-slate-500'}`}>{index === 0 ? '24 assigned · Sep 24' : index === 1 ? '16 completed · Annual' : '31 completed · Self-paced'}</p></div>)}</div><div className="rounded-[1.75rem] border border-slate-100 bg-white p-5 shadow-soft dark:border-white/10 dark:bg-slate-900"><div className="flex items-start justify-between"><div><p className="text-xs font-bold uppercase tracking-wider text-violet-600">Class roster</p><h3 className="mt-1 text-lg font-bold text-slate-900 dark:text-white">Annual Safety & Emergency Response</h3><p className="mt-1 text-sm text-slate-500">Sep 24, 10:00 AM · Garden Conference Room</p></div><Status value="Assigned" /></div><div className="mt-5 divide-y divide-slate-100 dark:divide-white/5">{people.map((person, index) => <div key={person.name} className="flex items-center justify-between py-3"><div className="flex items-center gap-3"><div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-indigo-100 to-blue-100 text-xs font-bold text-indigo-700 dark:bg-slate-800">{person.initials}</div><div><p className="text-sm font-semibold text-slate-900 dark:text-white">{person.name}</p><p className="text-xs text-slate-500">{person.department}</p></div></div><Status value={index < 2 ? 'Complete' : 'Assigned'} /></div>)}</div></div></div>
}

function Matrix() {
  const headers = ['Employee', 'Food Safety', 'Alcohol Service', 'Emergency Response', 'Guest Privacy']
  return <div className="overflow-hidden rounded-[1.75rem] border border-slate-100 bg-white shadow-soft dark:border-white/10 dark:bg-slate-900"><div className="border-b border-slate-100 p-5 dark:border-white/10"><h3 className="font-bold text-slate-900 dark:text-white">Organization compliance matrix</h3><p className="mt-1 text-sm text-slate-500">Every employee requirement at a glance</p></div><div className="overflow-x-auto"><table className="w-full min-w-[820px] text-sm"><thead><tr className="bg-slate-50 text-left text-xs uppercase tracking-wider text-slate-400 dark:bg-slate-800/60 dark:text-slate-500">{headers.map((header) => <th key={header} className="px-5 py-3 font-semibold">{header}</th>)}</tr></thead><tbody>{matrix.map((row, index) => <tr key={row[0]} className={index < matrix.length - 1 ? 'border-b border-slate-100 dark:border-white/5' : ''}>{row.map((cell, cellIndex) => <td key={`${row[0]}-${cellIndex}`} className="px-5 py-4">{cellIndex === 0 ? <span className="font-semibold text-slate-900 dark:text-white">{cell}</span> : <Status value={cell} />}</td>)}</tr>)}</tbody></table></div><div className="flex flex-wrap gap-4 border-t border-slate-100 px-5 py-4 text-xs text-slate-500 dark:border-white/10 dark:text-slate-400"><span className="flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4 text-emerald-500" />Current or complete</span><span className="flex items-center gap-1.5"><AlertTriangle className="h-4 w-4 text-amber-500" />Needs follow-up</span><span className="flex items-center gap-1.5"><XCircle className="h-4 w-4 text-red-500" />Missing or expired</span></div></div>
}
