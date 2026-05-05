import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Shield } from 'lucide-react'
import { Hero } from '@/components/marketing/hero'
import { ProblemSection, HowItWorks, FeaturesGrid, Industries } from '@/components/marketing/features'
import { PricingCards } from '@/components/marketing/pricing-cards'
import { Footer } from '@/components/marketing/footer'

function Navbar() {
  return (
    <nav className="bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
        <Link href="/" className="flex items-center gap-2">
          <Shield className="h-7 w-7 text-blue-600" />
          <span className="text-xl font-bold text-gray-900">CertTracker</span>
        </Link>
        <div className="hidden md:flex items-center gap-6">
          <Link href="#how-it-works" className="text-sm text-gray-600 hover:text-gray-900">
            How It Works
          </Link>
          <Link href="#pricing" className="text-sm text-gray-600 hover:text-gray-900">
            Pricing
          </Link>
          <Link href="/login">
            <Button variant="ghost" size="sm">Sign In</Button>
          </Link>
          <Link href="/signup">
            <Button size="sm">Start Free Trial</Button>
          </Link>
        </div>
      </div>
    </nav>
  )
}

function CTA() {
  return (
    <section className="py-16 bg-blue-600">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold text-white mb-4">
          Stop Tracking Certifications in Spreadsheets
        </h2>
        <p className="text-blue-100 text-lg mb-8">
          One missed expiration could cost you $16,000 or more.
          CertTracker catches it 90 days in advance.
        </p>
        <Link href="/signup">
          <Button size="lg" variant="secondary" className="text-lg px-8 py-6">
            Start Your Free 30-Day Trial
          </Button>
        </Link>
        <p className="mt-3 text-blue-200 text-sm">No credit card required</p>
      </div>
    </section>
  )
}

export default function LandingPage() {
  return (
    <>
      <Navbar />
      <Hero />
      <ProblemSection />
      <HowItWorks />
      <FeaturesGrid />
      <Industries />
      <PricingCards />
      <CTA />
      <Footer />
    </>
  )
}
