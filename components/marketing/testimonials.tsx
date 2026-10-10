'use client'

import { motion } from 'framer-motion'
import { Star, Quote } from 'lucide-react'
import { SectionHead, SoftCard } from './soft'

const testimonials = [
  {
    quote: 'We went from a terrifying spreadsheet to total calm. The 90-day reminders alone are worth every penny.',
    name: 'Alec Kelly',
    role: 'Operations Manager, Trucking',
    grad: 'from-blue-400 to-indigo-500',
    initials: 'AK',
  },
  {
    quote: 'Our last health inspection took 20 minutes. The inspector literally said "this is the cleanest record system I\'ve seen."',
    name: 'Jayden Reyes',
    role: 'GM, Hospitality',
    grad: 'from-violet-400 to-purple-500',
    initials: 'JR',
  },
  {
    quote: 'Setup took an afternoon. By Monday our whole crew was uploading certs from their phones.',
    name: 'Katie Pumphrey',
    role: 'Owner, Construction',
    grad: 'from-amber-400 to-orange-500',
    initials: 'KP',
  },
]

export function Testimonials() {
  return (
    <section className="relative overflow-hidden bg-white py-24 sm:py-32">
      <div className="animate-blob pointer-events-none absolute -right-32 top-16 h-80 w-80 bg-violet-100/50 blur-3xl" />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.7 }}>
          <SectionHead
            pill="Wall of love"
            title={<>Teams are <span className="bg-gradient-to-r from-amber-500 to-rose-500 bg-clip-text text-transparent">breathing easy.</span></>}
            lede="Real operators, real inspections passed, real fines avoided."
          />
        </motion.div>
        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 32, rotate: i === 1 ? 0 : i === 0 ? -1.2 : 1.2 }}
              whileInView={{ opacity: 1, y: 0, rotate: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
            >
              <SoftCard className="flex h-full flex-col p-8">
                <Quote className="h-8 w-8 text-indigo-200" />
                <div className="mt-4 flex gap-1">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star key={s} className="h-4 w-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="mt-4 flex-1 text-[15px] leading-relaxed text-slate-600">"{t.quote}"</p>
                <div className="mt-6 flex items-center gap-3 border-t border-slate-100 pt-5">
                  <span className={`flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br ${t.grad} text-xs font-black text-white`}>
                    {t.initials}
                  </span>
                  <div>
                    <p className="text-sm font-extrabold text-slate-900">{t.name}</p>
                    <p className="text-xs text-slate-500">{t.role}</p>
                  </div>
                </div>
              </SoftCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
