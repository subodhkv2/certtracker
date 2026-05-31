import Link from 'next/link'
import {
  Bell, FileText, Upload, BarChart3,
  Shield, Users, Clock, AlertTriangle,
  ArrowRight, Truck, HardHat, Stethoscope, UtensilsCrossed,
} from 'lucide-react'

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
    color: 'bg-blue-50 text-blue-600',
  },
  {
    icon: Bell,
    title: 'Automatic Reminders',
    description: 'Email alerts at 90, 60, 30, and 7 days before any certification expires.',
    color: 'bg-amber-50 text-amber-600',
  },
  {
    icon: Upload,
    title: 'Document Upload',
    description: 'Upload photos or PDFs of certificates. Access them anytime, anywhere.',
    color: 'bg-emerald-50 text-emerald-600',
  },
  {
    icon: BarChart3,
    title: 'Compliance Dashboard',
    description: 'See every employee\'s certification status at a glance — valid, expiring, or expired.',
    color: 'bg-purple-50 text-purple-600',
  },
  {
    icon: FileText,
    title: 'Audit-Ready Reports',
    description: 'Generate professional PDF reports in one click when auditors arrive.',
    color: 'bg-indigo-50 text-indigo-600',
  },
  {
    icon: Shield,
    title: 'Industry Templates',
    description: 'Pre-built templates for CDL, OSHA, NEBOSH, ISO, food handler certs, and more.',
    color: 'bg-rose-50 text-rose-600',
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
    title: 'Track Their Certs',
    description: 'Add certifications with expiry dates. Upload a photo or PDF of the document.',
    color: 'from-indigo-500 to-indigo-600',
  },
  {
    number: '03',
    icon: Bell,
    title: 'Get Alerts Automatically',
    description: 'We remind you and your employees before anything expires. Never miss a deadline.',
    color: 'from-violet-500 to-violet-600',
  },
]

const industries = [
  { name: 'Trucking & DOT', icon: Truck, href: '/trucking', certs: 'CDL, DOT Medical, HAZMAT' },
  { name: 'Construction & OSHA', icon: HardHat, href: '/construction', certs: 'OSHA 10/30, Fall Protection' },
  { name: 'Healthcare', icon: Stethoscope, href: '/healthcare', certs: 'BLS, ACLS, RN License' },
  { name: 'Food Service', icon: UtensilsCrossed, href: '/food-service', certs: 'ServSafe, Food Handler' },
]

export function ProblemSection() {
  return (
    <section className="py-20 bg-gradient-to-b from-red-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-red-100 mb-5">
            <AlertTriangle className="h-7 w-7 text-red-500" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
            Expired Certifications Cost Real Money
          </h2>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            One missed expiration date can mean massive fines, shutdowns, or worse.
            Most businesses track this in spreadsheets — until it&apos;s too late.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {problems.map((problem) => (
            <div
              key={problem.industry}
              className="relative overflow-hidden bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-lg transition-all group"
            >
              <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${problem.color}`} />
              <div className={`text-3xl font-extrabold bg-gradient-to-r ${problem.color} bg-clip-text text-transparent mb-2`}>
                {problem.fine}
              </div>
              <div className="font-semibold text-gray-900 mb-1">
                {problem.industry}
              </div>
              <p className="text-sm text-gray-600 leading-relaxed">{problem.description}</p>
              <p className="text-[10px] text-gray-400 mt-3">{problem.source}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
            How It Works
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            Set up in 15 minutes. No training needed.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto relative">
          {/* Connector line */}
          <div className="hidden md:block absolute top-8 left-[20%] right-[20%] h-0.5 bg-gradient-to-r from-blue-200 via-indigo-200 to-violet-200" />

          {steps.map((step) => (
            <div key={step.number} className="text-center relative">
              <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br ${step.color} text-white mb-5 shadow-lg`}>
                <step.icon className="h-7 w-7" />
              </div>
              <div className="text-xs font-bold text-blue-600 tracking-widest uppercase mb-2">
                Step {step.number}
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">
                {step.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function FeaturesGrid() {
  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
            Everything You Need to Stay Compliant
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            Simple tools that save you time and protect your business.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md hover:border-gray-200 transition-all group"
            >
              <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl ${feature.color} mb-4 group-hover:scale-110 transition-transform`}>
                <feature.icon className="h-6 w-6" />
              </div>
              <h3 className="text-base font-bold text-gray-900 mb-2">
                {feature.title}
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Industries() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
            Built for Regulated Industries
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            Pre-loaded templates for your industry — or create custom cert types for any requirement
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 max-w-5xl mx-auto">
          {industries.map((ind) => {
            const Icon = ind.icon
            return (
              <Link
                key={ind.name}
                href={ind.href}
                className="group bg-white rounded-xl border border-gray-200 p-5 hover:border-blue-300 hover:shadow-lg transition-all"
              >
                <div className="h-11 w-11 rounded-xl bg-blue-50 flex items-center justify-center mb-4 group-hover:bg-blue-100 transition-colors">
                  <Icon className="h-5 w-5 text-blue-600" />
                </div>
                <h3 className="font-bold text-gray-900 mb-1">{ind.name}</h3>
                <p className="text-xs text-gray-500 mb-3">{ind.certs}</p>
                <span className="text-xs font-semibold text-blue-600 flex items-center gap-1 group-hover:gap-2 transition-all">
                  Learn more <ArrowRight className="h-3 w-3" />
                </span>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
