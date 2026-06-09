import Image from 'next/image'
import Link from 'next/link'
import type { Metadata } from 'next'
import { Navbar } from '@/components/marketing/navbar'
import { Footer } from '@/components/marketing/footer'
import { Shield, Heart, Target, Users, ArrowRight, Mail, Quote } from 'lucide-react'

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
        {/* Founder Hero — Dark, Bold, Professional */}
        <section className="relative bg-gray-950 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-950/40 via-gray-950 to-gray-950" />
          <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
            <div className="grid lg:grid-cols-5 gap-12 lg:gap-16 items-center">
              {/* Photo */}
              <div className="lg:col-span-2 flex justify-center lg:justify-start">
                <div className="relative">
                  <div className="w-64 h-64 sm:w-72 sm:h-72 lg:w-80 lg:h-80 rounded-full overflow-hidden border-4 border-blue-500/30 shadow-2xl shadow-blue-500/10">
                    <Image
                      src="/founder.jpg"
                      alt="Subodh Kumar - Founder & CEO of CertTracker"
                      width={400}
                      height={400}
                      className="w-full h-full object-cover object-top"
                      priority
                    />
                  </div>
                  <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-blue-600 text-white rounded-full px-6 py-2 shadow-lg shadow-blue-600/30">
                    <p className="text-sm font-bold whitespace-nowrap">Founder & CEO</p>
                  </div>
                </div>
              </div>

              {/* Info */}
              <div className="lg:col-span-3 text-center lg:text-left">
                <span className="inline-block bg-blue-500/10 text-blue-400 text-xs font-semibold px-3 py-1 rounded-full border border-blue-500/20 mb-6">
                  Meet the Founder
                </span>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-4">
                  Subodh Kumar
                </h1>
                <p className="text-lg sm:text-xl text-blue-300 font-medium mb-6">
                  Founder & CEO, CertTracker
                </p>
                <p className="text-gray-400 leading-relaxed max-w-xl mx-auto lg:mx-0 mb-8">
                  Software engineer turned entrepreneur. On a mission to protect small businesses from costly compliance failures — one certification at a time.
                </p>
                <div className="flex items-center gap-4 justify-center lg:justify-start">
                  <a
                    href="mailto:subodh@getcerttracker.com"
                    className="inline-flex items-center gap-2 bg-white/10 text-white text-sm font-medium px-5 py-2.5 rounded-lg border border-white/10 hover:bg-white/20 transition-colors"
                  >
                    <Mail className="h-4 w-4" /> Get in Touch
                  </a>
                  <a
                    href="https://www.linkedin.com/company/getcerttracker/?viewAsMember=true"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-blue-600 text-white text-sm font-medium px-5 py-2.5 rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    LinkedIn
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Story Section */}
        <section className="py-20 bg-white">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3 mb-8">
              <div className="h-10 w-10 rounded-xl bg-blue-50 flex items-center justify-center">
                <Quote className="h-5 w-5 text-blue-600" />
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">The Story Behind CertTracker</h2>
            </div>

            <div className="space-y-6 text-gray-600 text-[16px] leading-[1.8]">
              <p className="text-xl text-gray-900 font-medium leading-relaxed">
                It started with a phone call that changed everything.
              </p>
              <p>
                A small trucking company — 12 drivers, a family-run operation — had just been hit with a $16,000 FMCSA fine. One of their drivers had been on the road for three weeks with an expired CDL medical card. Nobody knew. The company tracked everything in a shared spreadsheet, and somewhere between a busy Monday and a missed email, the expiration slipped through the cracks.
              </p>
              <p>
                The fine nearly broke them. But it wasn&rsquo;t even the money that hurt the most. It was the look on the owner&rsquo;s face when he said: <em className="text-gray-900">&ldquo;I thought I was on top of everything.&rdquo;</em>
              </p>
              <p>
                I started talking to other business owners — construction foremen tracking OSHA certs on paper, healthcare clinic managers juggling nurse license renewals in email threads, restaurant owners terrified of a surprise health inspection. The story was always the same: good people, running honest businesses, buried under a compliance system designed for companies with entire legal departments.
              </p>
              <p>
                That&rsquo;s when I decided to build CertTracker. Not another bloated enterprise platform with six-month onboarding. Something a 10-person team could set up in 15 minutes. Something that would simply <em>watch the dates</em> and tell you — 90 days out, 60 days out, 30 days out — so you never have to feel that pit in your stomach when the auditor walks in.
              </p>
              <p className="text-lg font-semibold text-gray-900 border-l-4 border-blue-600 pl-5 py-2">
                No business should lose everything because someone forgot to check a spreadsheet. That&rsquo;s the problem we&rsquo;re here to solve.
              </p>
            </div>
          </div>
        </section>

        {/* Mission & Values */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-14">
              <h2 className="text-3xl font-bold text-gray-900">What We Believe</h2>
              <p className="mt-3 text-gray-600">The principles behind everything we build</p>
            </div>

            <div className="grid sm:grid-cols-3 gap-6">
              <div className="bg-white rounded-2xl p-7 border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                <div className="h-12 w-12 rounded-xl bg-blue-50 flex items-center justify-center mb-5">
                  <Heart className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">Simplicity First</h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Compliance is already complicated. Your tools shouldn&rsquo;t be. We build software that any team member can use without training — because if it&rsquo;s not simple, it won&rsquo;t get used.
                </p>
              </div>

              <div className="bg-white rounded-2xl p-7 border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                <div className="h-12 w-12 rounded-xl bg-blue-50 flex items-center justify-center mb-5">
                  <Target className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">Prevention Over Panic</h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  We give you 90 days of warning, not a frantic email the day before. Catching problems early means they never become emergencies — or fines.
                </p>
              </div>

              <div className="bg-white rounded-2xl p-7 border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                <div className="h-12 w-12 rounded-xl bg-blue-50 flex items-center justify-center mb-5">
                  <Users className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">Built for Real Businesses</h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Not Fortune 500 companies with compliance departments. We serve the 10-person trucking fleet, the growing construction crew, the local healthcare clinic.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Numbers */}
        <section className="py-16 bg-white border-b border-gray-100">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 text-center">
              <div>
                <p className="text-3xl sm:text-4xl font-bold text-gray-900">4</p>
                <p className="text-sm text-gray-500 mt-1">Industries Served</p>
              </div>
              <div>
                <p className="text-3xl sm:text-4xl font-bold text-gray-900">30+</p>
                <p className="text-sm text-gray-500 mt-1">Cert Templates</p>
              </div>
              <div>
                <p className="text-3xl sm:text-4xl font-bold text-gray-900">15 min</p>
                <p className="text-sm text-gray-500 mt-1">Average Setup</p>
              </div>
              <div>
                <p className="text-3xl sm:text-4xl font-bold text-gray-900">90 days</p>
                <p className="text-sm text-gray-500 mt-1">Early Warnings</p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 bg-white">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="bg-gradient-to-br from-gray-900 to-gray-950 rounded-2xl p-10 sm:p-14 text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
              <div className="relative">
                <Shield className="h-10 w-10 mx-auto mb-5 text-blue-400" />
                <h2 className="text-2xl sm:text-3xl font-bold mb-4">
                  Ready to Protect Your Business?
                </h2>
                <p className="text-gray-400 mb-8 max-w-md mx-auto">
                  Join businesses across trucking, construction, healthcare, and food service who trust CertTracker to keep them compliant.
                </p>
                <Link
                  href="/signup"
                  className="inline-flex items-center gap-2 bg-blue-600 text-white font-semibold px-7 py-3.5 rounded-lg hover:bg-blue-700 transition-colors shadow-lg shadow-blue-600/20"
                >
                  Start Free Trial <ArrowRight className="h-4 w-4" />
                </Link>
                <p className="text-xs text-gray-500 mt-4">14-day free trial. No credit card required.</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}
