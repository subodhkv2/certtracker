import Image from 'next/image'
import Link from 'next/link'
import type { Metadata } from 'next'
import { Navbar } from '@/components/marketing/navbar'
import { Footer } from '@/components/marketing/footer'
import { Shield, Heart, Target, Users, ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  title: 'About CertTracker — Our Story | getcerttracker.com',
  description: 'Meet Subodh Kumar, founder of CertTracker. Learn why we built simple certification tracking software for regulated industries.',
  alternates: {
    canonical: 'https://getcerttracker.com/about',
  },
}

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main>
        {/* Hero */}
        <section className="py-20 bg-gradient-to-b from-blue-50/60 via-white to-white">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <span className="inline-block bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1 rounded-full border border-blue-100 mb-4">
                Our Story
              </span>
              <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 leading-tight">
                Built by Someone Who Saw the<br className="hidden sm:block" /> Problem Firsthand
              </h1>
            </div>
          </div>
        </section>

        {/* Founder Section */}
        <section className="py-16 bg-white">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-center">
              <div className="relative">
                <div className="relative rounded-2xl overflow-hidden shadow-lg border border-gray-100">
                  <Image
                    src="/founder.jpg"
                    alt="Subodh Kumar - Founder & CEO of CertTracker"
                    width={500}
                    height={600}
                    className="w-full h-auto object-cover"
                    priority
                  />
                </div>
                <div className="absolute -bottom-4 -right-4 bg-blue-600 text-white rounded-xl px-5 py-3 shadow-lg">
                  <p className="text-sm font-bold">Subodh Kumar</p>
                  <p className="text-xs text-blue-200">Founder & CEO</p>
                </div>
              </div>

              <div className="space-y-6">
                <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
                  &ldquo;One expired certification almost shut down an entire operation. That&rsquo;s when I knew there had to be a better way.&rdquo;
                </h2>
                <div className="space-y-4 text-gray-600 leading-relaxed">
                  <p>
                    I watched a trucking company nearly lose everything over a single expired CDL medical card. The driver had been on the road for weeks. The company had no idea his certification had lapsed. When the DOT inspector pulled him over, it wasn&rsquo;t just a fine — it was a cascade. The driver was pulled off the road. Deliveries were delayed. Clients were furious. The company faced a $16,000 FMCSA penalty.
                  </p>
                  <p>
                    The worst part? They were tracking certifications in a spreadsheet. Someone just forgot to check it.
                  </p>
                  <p>
                    That moment stuck with me. I started talking to business owners in trucking, construction, healthcare, and food service. The story was always the same — good people, working hard, buried in spreadsheets, terrified of the next audit.
                  </p>
                  <p>
                    So I built CertTracker. Not another complex enterprise tool, but something any small business owner could set up in 15 minutes and never worry about an expired certification again.
                  </p>
                  <p className="font-medium text-gray-900">
                    Because no business should lose everything over a missed expiration date.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Mission & Values */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900">What We Believe</h2>
              <p className="mt-3 text-gray-600">The principles behind everything we build</p>
            </div>

            <div className="grid sm:grid-cols-3 gap-6">
              <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
                <div className="h-11 w-11 rounded-xl bg-blue-50 flex items-center justify-center mb-4">
                  <Heart className="h-5 w-5 text-blue-600" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">Simplicity First</h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Compliance is already complicated. Your tools shouldn&rsquo;t be. We build software that any team member can use without training.
                </p>
              </div>

              <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
                <div className="h-11 w-11 rounded-xl bg-blue-50 flex items-center justify-center mb-4">
                  <Target className="h-5 w-5 text-blue-600" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">Prevention Over Panic</h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  We give you 90 days of warning, not a frantic email the day before. Catching problems early means they never become emergencies.
                </p>
              </div>

              <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
                <div className="h-11 w-11 rounded-xl bg-blue-50 flex items-center justify-center mb-4">
                  <Users className="h-5 w-5 text-blue-600" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">Built for Real Businesses</h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Not Fortune 500 companies with compliance departments. We serve the 10-person trucking fleet, the growing construction crew, the local healthcare clinic.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 bg-white">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="bg-blue-600 rounded-2xl p-10 text-white">
              <Shield className="h-10 w-10 mx-auto mb-4 text-blue-200" />
              <h2 className="text-2xl font-bold mb-3">
                Ready to Stop Worrying About Expired Certifications?
              </h2>
              <p className="text-blue-100 mb-6">
                Join businesses across trucking, construction, healthcare, and food service who trust CertTracker to keep them compliant.
              </p>
              <Link
                href="/signup"
                className="inline-flex items-center gap-2 bg-white text-blue-700 font-semibold px-6 py-3 rounded-lg hover:bg-blue-50 transition-colors"
              >
                Start Free Trial <ArrowRight className="h-4 w-4" />
              </Link>
              <p className="text-xs text-blue-200 mt-3">14-day free trial. No credit card required.</p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}
