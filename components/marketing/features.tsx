import Link from 'next/link'
import {
  Bell, FileText, Upload, BarChart3,
  Shield, Users, Clock, AlertTriangle
} from 'lucide-react'

const problems = [
  {
    industry: 'Trucking',
    fine: '$16,000+',
    description: 'An expired CDL medical card can cost up to $16,864 per FMCSA violation',
    source: 'Source: FMCSA penalty schedule (2025)',
  },
  {
    industry: 'Construction',
    fine: '$165,514',
    description: 'OSHA willful violation fines can reach $165,514 per incident',
    source: 'Source: OSHA penalty schedule (2025)',
  },
  {
    industry: 'Healthcare',
    fine: '$1.5M/yr',
    description: 'HIPAA violations can cost up to $1.5 million per year',
    source: 'Source: HHS enforcement',
  },
  {
    industry: 'Food Service',
    fine: 'Shut Down',
    description: 'One expired food handler permit can close your restaurant same day',
    source: 'Source: State health dept regulations',
  },
]

const features = [
  {
    icon: Users,
    title: 'Employee Management',
    description: 'Add employees in seconds. Track all their certifications in one place.',
  },
  {
    icon: Bell,
    title: 'Automatic Reminders',
    description: 'Get email alerts at 90, 60, 30, and 7 days before any cert expires.',
  },
  {
    icon: Upload,
    title: 'Document Upload',
    description: 'Upload photos or PDFs of certificates. Access them anytime, anywhere.',
  },
  {
    icon: BarChart3,
    title: 'Compliance Dashboard',
    description: 'See every employee\'s status at a glance. Green, yellow, or red.',
  },
  {
    icon: FileText,
    title: 'Audit-Ready Reports',
    description: 'Generate professional PDF reports in one click when auditors arrive.',
  },
  {
    icon: Shield,
    title: 'Industry Templates',
    description: 'Pre-built templates for CDL, OSHA, NEBOSH, ISO, food handler, and more — or create your own.',
  },
]

const steps = [
  {
    number: '1',
    icon: Users,
    title: 'Add Your Employees',
    description: 'Enter employee names and roles. Takes 30 seconds per person.',
  },
  {
    number: '2',
    icon: Upload,
    title: 'Track Their Certs',
    description: 'Add certifications with expiry dates. Upload a photo of the document.',
  },
  {
    number: '3',
    icon: Bell,
    title: 'Get Alerts Automatically',
    description: 'We remind you and your employees before anything expires. Never miss a deadline.',
  },
]

export function ProblemSection() {
  return (
    <section className="py-16 bg-red-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <AlertTriangle className="h-10 w-10 text-red-500 mx-auto mb-4" />
          <h2 className="text-3xl font-bold text-gray-900">
            Expired Certifications Cost Real Money
          </h2>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            One missed expiration date can mean massive fines, shutdowns, or worse.
            Most businesses track this in spreadsheets — until it&apos;s too late.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {problems.map((problem) => (
            <div
              key={problem.industry}
              className="bg-white p-6 rounded-lg shadow-sm border border-red-100"
            >
              <div className="text-3xl font-bold text-red-600 mb-2">
                {problem.fine}
              </div>
              <div className="font-semibold text-gray-900 mb-1">
                {problem.industry}
              </div>
              <p className="text-sm text-gray-600">{problem.description}</p>
              <p className="text-[10px] text-gray-400 mt-2">{problem.source}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900">
            How It Works
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            Set up in 15 minutes. No training needed.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {steps.map((step) => (
            <div key={step.number} className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-blue-100 text-blue-600 mb-4">
                <step.icon className="h-8 w-8" />
              </div>
              <div className="text-sm font-medium text-blue-600 mb-1">
                Step {step.number}
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {step.title}
              </h3>
              <p className="text-gray-600">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function FeaturesGrid() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900">
            Everything You Need to Stay Compliant
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            Simple tools that save you time and protect your business.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
            >
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-blue-50 text-blue-600 mb-4">
                <feature.icon className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Industries() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">
          Built for Regulated Industries Worldwide
        </h2>
        <p className="text-lg text-gray-600 mb-8">
          Pre-loaded templates for your industry — or create custom cert types for any country
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          {[
            { name: 'Trucking', icon: '🚛', href: '/trucking' },
            { name: 'Construction', icon: '🏗️', href: '/construction' },
            { name: 'Healthcare', icon: '🏥', href: '/healthcare' },
            { name: 'Food Service', icon: '🍽️', href: '/food-service' },
            { name: 'Manufacturing', icon: '🏭', href: '/' },
          ].map((ind) => (
            <Link
              key={ind.name}
              href={ind.href}
              className="flex items-center gap-2 bg-gray-50 px-6 py-3 rounded-full border border-gray-200 hover:border-blue-300 hover:bg-blue-50 transition-colors"
            >
              <span className="text-2xl">{ind.icon}</span>
              <span className="font-medium text-gray-700">{ind.name}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
