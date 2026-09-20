'use client'

import Link from 'next/link'
import {
  Bell, FileText, Upload, GraduationCap, ClipboardCheck,
  Users, AlertTriangle,
  ArrowRight, Truck, HardHat, Stethoscope, UtensilsCrossed, Hotel,
} from 'lucide-react'
import {
  ScrollReveal,
  StaggerContainer,
  StaggerItem,
  motion,
} from '@/components/ui/motion'

const problems = [
  {
    industry: 'Trucking',
    fine: '$16,000+',
    description: 'An expired CDL medical card can cost up to $16,864 per FMCSA violation',
    source: 'FMCSA penalty schedule',
    color: 'from-red-500 to-rose-600',
  },
  {
    industry: 'Construction',
    fine: '$165,514',
    description: 'OSHA willful violation fines can reach $165,514 per incident',
    source: 'OSHA penalty schedule',
    color: 'from-orange-500 to-red-500',
  },
  {
    industry: 'Healthcare',
    fine: '$1.5M/yr',
    description: 'HIPAA violations can cost up to $1.5 million per year per category',
    source: 'HHS enforcement tiers',
    color: 'from-rose-500 to-pink-600',
  },
  {
    industry: 'Food Service',
    fine: 'Shut Down',
    description: 'An expired food handler permit can close your establishment immediately',
    source: 'State health dept regulations',
    color: 'from-red-600 to-red-700',
  },
]

const features = [
  {
    icon: Users,
    title: 'Employee Management',
    description: 'Add employees in seconds. Track all their certifications in one organized place.',
    color: 'bg-blue-50 dark:bg-blue-500/10 text-blue-600',
  },
  {
    icon: Bell,
    title: 'Automatic Reminders',
    description: 'Email alerts at 90, 60, 30, 7, and 1 day before any certification expires.',
    color: 'bg-amber-50 dark:bg-amber-500/10 text-amber-600',
  },
  {
    icon: Upload,
    title: 'Document Upload',
    description: 'Upload photos or PDFs of certificates. Access them anytime, anywhere.',
    color: 'bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600',
  },
  {
    icon: GraduationCap,
    title: 'Training & Classes',
    description: 'Create courses, schedule classes, assign employees, and record attendance or completion.',
    color: 'bg-purple-50 dark:bg-purple-500/10 text-purple-600',
  },
  {
    icon: FileText,
    title: 'Audit-Ready Reports',
    description: 'Generate professional PDF reports in one click when auditors arrive.',
    color: 'bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600',
  },
  {
    icon: ClipboardCheck,
    title: 'Compliance Matrix',
    description: 'See certification and training status for every employee in one operational view.',
    color: 'bg-rose-50 dark:bg-rose-500/10 text-rose-600',
  },
]

const steps = [
  {
    number: '01',
    icon: Users,
    title: 'Add Your Employees',
    description: 'Enter employee names, roles, and departments. Takes 30 seconds per person.',
    color: 'from-blue-500 to-blue-600',
  },
  {
    number: '02',
    icon: Upload,
    title: 'Add Requirements',
    description: 'Track certifications, create required courses, schedule classes, and assign employees.',
    color: 'from-indigo-500 to-indigo-600',
  },
  {
    number: '03',
    icon: Bell,
    title: 'Get Alerts Automatically',
    description: 'See missing records, expiring credentials, and incomplete training before deadlines.',
    color: 'from-violet-500 to-violet-600',
  },
]

const industries = [
  { name: 'Hospitality & Hotels', icon: Hotel, href: '/hospitality', certs: 'Food Safety, CPR, Guest Privacy' },
  { name: 'Trucking & DOT', icon: Truck, href: '/trucking', certs: 'CDL, DOT Medical, HAZMAT' },
  { name: 'Construction & OSHA', icon: HardHat, href: '/construction', certs: 'OSHA 10/30, Fall Protection' },
  { name: 'Healthcare', icon: Stethoscope, href: '/healthcare', certs: 'BLS, ACLS, RN License' },
  { name: 'Food Service', icon: UtensilsCrossed, href: '/food-service', certs: 'ServSafe, Food Handler' },
]

export function ProblemSection() {
  return (
    <section className="py-20 bg-gradient-to-b from-red-50 to-white dark:from-red-500/5 dark:to-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center mb-14">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-red-100 dark:bg-red-500/10 mb-5">
            <AlertTriangle className="h-7 w-7 text-red-500" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white">
            Expired Certifications Cost Real Money
          </h2>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            One missed expiration date can mean massive fines, shutdowns, or worse.
            Most businesses track this in spreadsheets — until it&apos;s too late.
          </p>
        </ScrollReveal>

        <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-4 gap-5" staggerDelay={0.12}>
          {problems.map((problem) => (
            <StaggerItem key={problem.industry}>
              <motion.div
                whileHover={{ y: -4, transition: { duration: 0.3 } }}
                className="relative overflow-hidden bg-white dark:bg-slate-900 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-white/10 group h-full"
              >
                <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${problem.color}`} />
                <div
                  className={`text-3xl font-extrabold bg-gradient-to-r ${problem.color} bg-clip-text text-transparent mb-2`}
                >
                  {problem.fine}
                </div>
                <div className="font-semibold text-gray-900 dark:text-white mb-1">
                  {problem.industry}
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">{problem.description}</p>
                <p className="text-[10px] text-gray-400 dark:text-gray-500 mt-3">{problem.source}</p>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  )
}

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 bg-white dark:bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white">
            How It Works
          </h2>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-300">
            Add your team, define requirements, and begin tracking from one workspace.
          </p>
        </ScrollReveal>

        <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto relative">
          {/* Animated connector line */}
          <motion.div
            className="hidden md:block absolute top-8 left-[20%] right-[20%] h-0.5 bg-gradient-to-r from-blue-300 via-indigo-300 to-violet-300 dark:from-blue-500/30 dark:via-indigo-500/30 dark:to-violet-500/30 origin-left"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.3 }}
          />

          {steps.map((step, i) => (
            <ScrollReveal key={step.number} delay={i * 0.2} className="text-center relative">
              <div
                className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br ${step.color} text-white mb-5 shadow-sm`}
              >
                <step.icon className="h-7 w-7" />
              </div>
              <div className="text-xs font-bold text-blue-600 dark:text-blue-400 tracking-widest uppercase mb-2">
                Step {step.number}
              </div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                {step.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">{step.description}</p>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export function FeaturesGrid() {
  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white dark:from-slate-800/50 dark:to-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white">
            Everything You Need to Stay Compliant
          </h2>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-300">
            Simple tools that save you time and protect your business.
          </p>
        </ScrollReveal>

        <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-3 gap-6" staggerDelay={0.1}>
          {features.map((feature) => (
            <StaggerItem key={feature.title}>
              <motion.div
                whileHover={{ y: -4, transition: { duration: 0.3 } }}
                className="bg-white dark:bg-slate-900 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-white/10 hover:shadow-md transition-shadow group h-full"
              >
                <div
                  className={`inline-flex items-center justify-center w-12 h-12 rounded-xl ${feature.color} mb-4`}
                >
                  <feature.icon className="h-6 w-6" />
                </div>
                <h3 className="text-base font-bold text-gray-900 dark:text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">{feature.description}</p>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  )
}

export function Industries() {
  return (
    <section className="py-20 bg-white dark:bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white">
            Built for Regulated Industries
          </h2>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-300">
            Pre-loaded templates for your industry — or create custom cert types for any requirement
          </p>
        </ScrollReveal>

        <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-5 gap-5 max-w-6xl mx-auto" staggerDelay={0.1}>
          {industries.map((ind) => {
            const Icon = ind.icon
            return (
              <StaggerItem key={ind.name}>
                <Link href={ind.href} className="block h-full">
                  <motion.div
                    whileHover={{
                      borderColor: 'rgba(59,130,246,0.5)',
                      boxShadow: '0 0 20px rgba(59,130,246,0.15), 0 8px 32px rgba(0,0,0,0.08)',
                    }}
                    transition={{ duration: 0.3 }}
                    className="group bg-white dark:bg-slate-900 rounded-xl border border-gray-200 dark:border-white/10 p-5 h-full flex flex-col"
                  >
                    <div className="h-11 w-11 rounded-xl bg-blue-50 dark:bg-blue-500/10 flex items-center justify-center mb-4 group-hover:bg-blue-100 dark:group-hover:bg-blue-500/20 transition-colors">
                      <Icon className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                    </div>
                    <h3 className="font-bold text-gray-900 dark:text-white mb-1">{ind.name}</h3>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mb-3">{ind.certs}</p>
                    <span className="text-xs font-semibold text-blue-600 dark:text-blue-400 flex items-center gap-1 mt-auto">
                      Learn more
                      <motion.span
                        className="inline-block"
                        initial={{ x: 0 }}
                        whileHover={{ x: 4 }}
                        transition={{ duration: 0.2 }}
                      >
                        <ArrowRight className="h-3 w-3 group-hover:translate-x-1 transition-transform duration-200" />
                      </motion.span>
                    </span>
                  </motion.div>
                </Link>
              </StaggerItem>
            )
          })}
        </StaggerContainer>
      </div>
    </section>
  )
}
