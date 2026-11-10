'use client'

import dynamic from 'next/dynamic'
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion'
import { ArrowRight, Play, BellRing, BadgeCheck, Users, Sparkles, Check } from 'lucide-react'
import { GradientButton } from './soft'

const Shapes3D = dynamic(() => import('./shapes3d').then((m) => m.Shapes3D), { ssr: false })

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.08 * i, duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
  }),
}

function TiltDashboard() {
  const mx = useMotionValue(0.5)
  const my = useMotionValue(0.5)
  const rotateX = useSpring(useTransform(my, [0, 1], [7, -7]), { stiffness: 120, damping: 18 })
  const rotateY = useSpring(useTransform(mx, [0, 1], [-9, 9]), { stiffness: 120, damping: 18 })

  return (
    <div
      className="perspective-1200 relative mx-auto mt-16 max-w-5xl sm:mt-20"
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect()
        mx.set((e.clientX - r.left) / r.width)
        my.set((e.clientY - r.top) / r.height)
      }}
      onMouseLeave={() => {
        mx.set(0.5)
        my.set(0.5)
      }}
    >
      {/* Floating card: reminder */}
      <motion.div
        className="animate-floaty absolute -left-4 top-16 z-20 hidden w-60 rounded-3xl border border-white/70 dark:border-white/10 bg-white/90 dark:bg-slate-900/90 p-4 shadow-soft-lg backdrop-blur md:block lg:-left-16"
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.9, duration: 0.7 }}
      >
        <div className="flex items-start gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-amber-100 dark:bg-amber-500/15">
            <BellRing className="h-5 w-5 text-amber-600 dark:text-amber-400" />
          </span>
          <div>
            <p className="text-xs font-bold text-slate-900 dark:text-white">Renewal reminder</p>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">Mike&rsquo;s CDL expires in <span className="font-bold text-amber-600 dark:text-amber-400">30 days</span></p>
          </div>
        </div>
      </motion.div>

      {/* Floating card: valid badge */}
      <motion.div
        className="animate-floaty-slow absolute -right-4 top-40 z-20 hidden w-52 rounded-3xl border border-white/70 dark:border-white/10 bg-white/90 dark:bg-slate-900/90 p-4 shadow-soft-lg backdrop-blur md:block lg:-right-14"
        style={{ animationDelay: '1.2s' }}
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.05, duration: 0.7 }}
      >
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-emerald-100 dark:bg-emerald-500/15">
            <BadgeCheck className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
          </span>
          <div>
            <p className="text-xs font-bold text-slate-900 dark:text-white">Audit ready</p>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">124 certs verified ✓</p>
          </div>
        </div>
      </motion.div>

      {/* Floating card: team */}
      <motion.div
        className="animate-floaty absolute -bottom-8 left-10 z-20 hidden w-56 rounded-3xl border border-white/70 dark:border-white/10 bg-white/90 dark:bg-slate-900/90 p-4 shadow-soft-lg backdrop-blur lg:block"
        style={{ animationDelay: '2s' }}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.2, duration: 0.7 }}
      >
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-violet-100 dark:bg-violet-500/15">
            <Users className="h-5 w-5 text-violet-600 dark:text-violet-400" />
          </span>
          <div>
            <p className="text-xs font-bold text-slate-900 dark:text-white">Team imported</p>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">48 employees in 30 seconds</p>
          </div>
        </div>
      </motion.div>

      {/* Dashboard mockup */}
      <motion.div
        initial={{ opacity: 0, y: 60, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ delay: 0.5, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="preserve-3d"
      >
        <motion.div
          style={{ rotateX, rotateY }}
          className="overflow-hidden rounded-[2rem] border border-white/70 dark:border-white/10 bg-white dark:bg-slate-900 shadow-soft-lg"
        >
          {/* window bar */}
          <div className="flex items-center gap-2 border-b border-slate-100 dark:border-white/10 px-5 py-3.5">
            <span className="h-3 w-3 rounded-full bg-rose-300" />
            <span className="h-3 w-3 rounded-full bg-amber-300" />
            <span className="h-3 w-3 rounded-full bg-emerald-300" />
            <span className="ml-3 rounded-full bg-slate-100 dark:bg-white/5 px-4 py-1 text-[11px] font-medium text-slate-400 dark:text-slate-500">
              app.getcerttracker.com/dashboard
            </span>
          </div>
          <div className="grid grid-cols-12">
            {/* sidebar */}
            <div className="col-span-3 hidden border-r border-slate-100 dark:border-white/10 bg-slate-50/60 dark:bg-white/5 p-4 sm:block">
              <div className="mb-4 flex items-center gap-2 px-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-violet-500 text-[10px] font-black text-white">C</span>
                <span className="text-xs font-extrabold text-slate-800 dark:text-slate-100">Acme Co.</span>
              </div>
              {['Dashboard', 'Employees', 'Certifications', 'Training', 'Reports'].map((item, i) => (
                <div key={item} className={`mb-1 rounded-xl px-3 py-2 text-xs font-semibold ${i === 0 ? 'bg-white dark:bg-slate-800 text-indigo-700 dark:text-indigo-300 shadow-soft' : 'text-slate-400 dark:text-slate-500'}`}>
                  {item}
                </div>
              ))}
            </div>
            {/* main */}
            <div className="col-span-12 p-5 sm:col-span-9 sm:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-widest text-indigo-500 dark:text-indigo-400">Overview</p>
                  <p className="mt-1 text-xl font-extrabold text-slate-900 dark:text-white">Good morning, Sarah 👋</p>
                </div>
                <span className="rounded-full bg-emerald-50 dark:bg-emerald-500/15 px-3 py-1.5 text-[11px] font-bold text-emerald-700 dark:text-emerald-400">All systems go</span>
              </div>
              <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {[
                  { n: '48', l: 'Employees', c: 'from-blue-500 to-sky-400' },
                  { n: '132', l: 'Active certs', c: 'from-violet-500 to-purple-400' },
                  { n: '6', l: 'Expiring soon', c: 'from-amber-500 to-orange-400' },
                  { n: '0', l: 'Expired', c: 'from-emerald-500 to-teal-400' },
                ].map((s) => (
                  <div key={s.l} className="rounded-2xl border border-slate-100 dark:border-white/10 bg-white dark:bg-slate-800 p-3.5 shadow-soft">
                    <div className={`inline-flex rounded-xl bg-gradient-to-br ${s.c} px-2.5 py-1 text-lg font-black text-white`}>{s.n}</div>
                    <p className="mt-2 text-[11px] font-semibold text-slate-500 dark:text-slate-400">{s.l}</p>
                  </div>
                ))}
              </div>
              <div className="mt-4 overflow-hidden rounded-2xl border border-slate-100 dark:border-white/10">
                {[
                  { name: 'Mike Rodriguez', cert: 'CDL Class A', status: 'Valid', tone: 'emerald' },
                  { name: 'Sarah Chen', cert: 'OSHA 30-Hour', status: 'Expiring', tone: 'amber' },
                  { name: 'James Wilson', cert: 'DOT Medical', status: 'Valid', tone: 'emerald' },
                ].map((r) => (
                  <div key={r.name} className="flex items-center justify-between border-b border-slate-50 dark:border-white/5 px-4 py-3 last:border-0">
                    <div className="flex items-center gap-3">
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-indigo-100 to-blue-100 dark:from-indigo-500/20 dark:to-blue-500/20 text-[11px] font-black text-indigo-700 dark:text-indigo-300">
                        {r.name.split(' ').map((w) => w[0]).join('')}
                      </span>
                      <div>
                        <p className="text-xs font-bold text-slate-800 dark:text-slate-100">{r.name}</p>
                        <p className="text-[11px] text-slate-400 dark:text-slate-500">{r.cert}</p>
                      </div>
                    </div>
                    <span className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${r.tone === 'emerald' ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400' : 'bg-amber-50 text-amber-700 dark:bg-amber-500/15 dark:text-amber-400'}`}>
                      {r.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  )
}

export function Hero() {
  return (
    <header className="mesh-hero relative overflow-hidden pt-36 pb-20 sm:pt-44">
      {/* 3D shapes layer — always behind the text (z-0 vs content z-10),
          so a floating shape can never paint over a heading or pill letter. */}
      <Shapes3D className="pointer-events-none absolute inset-0 z-0 opacity-90" />
      {/* soft bottom fade into page */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-white dark:to-slate-950" />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={0} className="flex justify-center">
            <span className="inline-flex max-w-full flex-wrap items-center justify-center gap-2 rounded-full border border-indigo-100 dark:border-white/10 bg-white/80 dark:bg-slate-900/80 py-1.5 pl-2 pr-4 text-center text-xs font-bold text-slate-700 dark:text-slate-200 shadow-soft backdrop-blur">
              <span className="rounded-full bg-gradient-to-r from-blue-600 to-violet-600 px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wide text-white">For trucking fleets</span>
              Built for trucking & DOT compliance — CDL, medical cards, HAZMAT
              <Sparkles className="h-3.5 w-3.5 text-violet-500" />
            </span>
          </motion.div>

          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={1}
            className="mt-7 text-balance text-5xl font-black leading-[1.04] tracking-tight text-slate-900 dark:text-white sm:text-6xl lg:text-7xl"
          >
            Never be caught with an{' '}
            <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 dark:from-blue-400 dark:via-indigo-400 dark:to-violet-400 bg-clip-text text-transparent">
              expired cert
            </span>{' '}
            again.
          </motion.h1>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={2}
            className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-500 dark:text-slate-400 sm:text-xl"
          >
            CertTracker tracks every certification, training and renewal across your trucking fleet — CDL, DOT medical cards, HAZMAT —
            reminds everyone before deadlines, and keeps you audit-ready. We import your
            records free in 48 hours — and get you audit-ready in 30 days, or we work free
            until you are.
          </motion.p>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={3}
            className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
          >
            <GradientButton href="/signup" className="w-full sm:w-auto px-8 py-4 text-base">
              Start free trial
              <ArrowRight className="h-4 w-4" />
            </GradientButton>
            <GradientButton href="/demo" variant="ghost" className="w-full sm:w-auto px-8 py-4 text-base">
              <Play className="h-4 w-4 text-indigo-600" />
              Watch demo
            </GradientButton>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={4}
            className="mt-9 flex flex-wrap items-center justify-center gap-x-7 gap-y-2.5"
          >
            {['14-day free trial', 'No credit card required', 'Free spreadsheet import — done for you in 48 hours', 'Audit-ready in 30 days — or we work free', '30-day money-back guarantee'].map((t) => (
              <span key={t} className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-500 dark:text-slate-400">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-100 dark:bg-emerald-500/15">
                  <Check className="h-3 w-3 text-emerald-600 dark:text-emerald-400" strokeWidth={3} />
                </span>
                {t}
              </span>
            ))}
          </motion.div>
        </div>

        <TiltDashboard />
      </div>
    </header>
  )
}
