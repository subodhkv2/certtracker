import Image from 'next/image'
import Link from 'next/link'
import type { Metadata } from 'next'
import { Navbar } from '@/components/marketing/navbar'
import { Footer } from '@/components/marketing/footer'
import { Shield, Heart, Target, Users, ArrowRight, Mail, Zap, Globe, Clock, Award } from 'lucide-react'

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
        {/* Founder Hero */}
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-950" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(59,130,246,0.15),transparent_60%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(99,102,241,0.1),transparent_60%)]" />

          <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              {/* Photo */}
              <div className="flex justify-center lg:justify-center order-1 lg:order-1">
                <div className="relative group">
                  <div className="absolute -inset-1 bg-gradient-to-br from-blue-500 via-indigo-500 to-purple-500 rounded-2xl opacity-60 blur-sm group-hover:opacity-80 transition-opacity duration-500" />
                  <div className="relative w-72 h-80 sm:w-80 sm:h-[360px] rounded-2xl overflow-hidden shadow-2xl">
                    <Image
                      src="/founder.jpg"
                      alt="Subodh Kumar - Founder & CEO of CertTracker"
                      width={400}
                      height={450}
                      className="w-full h-full object-cover object-top"
                      priority
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <h2 className="text-2xl font-bold text-white">Subodh Kumar</h2>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="bg-blue-500 text-white text-xs font-semibold px-3 py-1 rounded-full">
                          Founder & CEO
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Info */}
              <div className="text-center lg:text-left order-2 lg:order-2">
                <div className="inline-flex items-center gap-2 bg-white/5 backdrop-blur-sm text-blue-300 text-xs font-semibold px-4 py-1.5 rounded-full border border-white/10 mb-8">
                  <Zap className="h-3.5 w-3.5" />
                  The Vision Behind CertTracker
                </div>
                <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-6">
                  Protecting businesses<br />
                  <span className="bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent">
                    one certification at a time
                  </span>
                </h1>
                <p className="text-lg text-slate-300 leading-relaxed max-w-lg mx-auto lg:mx-0 mb-10">
                  Software engineer turned entrepreneur. I built CertTracker because I saw too many good businesses get crushed by a problem that should have been solved years ago — tracking expiration dates.
                </p>
                <div className="flex flex-wrap items-center gap-3 justify-center lg:justify-start">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 bg-white text-slate-900 text-sm font-semibold px-6 py-3 rounded-xl hover:bg-slate-100 transition-colors shadow-lg"
                  >
                    <Mail className="h-4 w-4" /> Contact Me
                  </Link>
                  <a
                    href="https://www.linkedin.com/company/getcerttracker/?viewAsMember=true"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-blue-600 text-white text-sm font-semibold px-6 py-3 rounded-xl hover:bg-blue-500 transition-colors shadow-lg shadow-blue-600/25"
                  >
                    Follow on LinkedIn
                  </a>
                  <Link
                    href="/signup"
                    className="inline-flex items-center gap-2 bg-white/10 text-white text-sm font-semibold px-6 py-3 rounded-xl border border-white/15 hover:bg-white/20 transition-colors"
                  >
                    Try CertTracker Free <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Numbers Bar */}
        <section className="bg-white dark:bg-slate-900 border-b border-gray-100 dark:border-white/10">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="inline-flex items-center justify-center h-10 w-10 rounded-lg bg-blue-50 dark:bg-blue-500/10 mb-3">
                  <Globe className="h-5 w-5 text-blue-600" />
                </div>
                <p className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">4+</p>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 font-medium">Industries Served</p>
              </div>
              <div className="text-center">
                <div className="inline-flex items-center justify-center h-10 w-10 rounded-lg bg-indigo-50 dark:bg-indigo-500/10 mb-3">
                  <Award className="h-5 w-5 text-indigo-600" />
                </div>
                <p className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">30+</p>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 font-medium">Cert Templates</p>
              </div>
              <div className="text-center">
                <div className="inline-flex items-center justify-center h-10 w-10 rounded-lg bg-purple-50 dark:bg-purple-500/10 mb-3">
                  <Clock className="h-5 w-5 text-purple-600" />
                </div>
                <p className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">15 min</p>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 font-medium">Average Setup</p>
              </div>
              <div className="text-center">
                <div className="inline-flex items-center justify-center h-10 w-10 rounded-lg bg-emerald-50 dark:bg-emerald-500/10 mb-3">
                  <Shield className="h-5 w-5 text-emerald-600" />
                </div>
                <p className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">90 days</p>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 font-medium">Early Warnings</p>
              </div>
            </div>
          </div>
        </section>

        {/* Story */}
        <section className="py-20 bg-white dark:bg-slate-900">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-10">
              <span className="text-sm font-semibold text-blue-600 uppercase tracking-wider">Our Story</span>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mt-2">Why I Built CertTracker</h2>
            </div>

            <div className="space-y-6 text-gray-600 dark:text-gray-300 text-[16px] leading-[1.85]">
              <p className="text-xl text-gray-900 dark:text-white font-medium leading-relaxed">
                It started with a phone call that changed everything.
              </p>
              <p>
                A small trucking company — 12 drivers, a family-run operation built over 20 years — had just been hit with a <strong className="text-gray-900 dark:text-white">$16,000 FMCSA fine</strong>. One of their most reliable drivers had been on the road for three weeks with an expired CDL medical card. Nobody knew. The company tracked everything in a shared spreadsheet, and somewhere between a busy Monday and a missed email, the expiration slipped through the cracks.
              </p>
              <p>
                The fine nearly broke them. They had to delay payroll. Two drivers almost quit. But it wasn&rsquo;t even the money that hurt the most. It was the look on the owner&rsquo;s face — a man who&rsquo;d built his business from a single truck — when he said: <em className="text-gray-900 dark:text-white font-medium">&ldquo;I thought I was on top of everything. I let my people down.&rdquo;</em>
              </p>
              <p>
                That conversation kept me up at night. So I started talking to other business owners. What I heard broke my heart.
              </p>
              <p>
                A <strong className="text-gray-900 dark:text-white">construction foreman in Texas</strong> told me he kept OSHA certificates in a filing cabinet. When an inspector showed up unannounced, he spent 45 minutes frantically digging through folders while his crew stood idle. He couldn&rsquo;t find two workers&rsquo; fall protection certs. The fine was <strong className="text-gray-900 dark:text-white">$14,000</strong>. He said: <em className="text-gray-900 dark:text-white">&ldquo;That money was supposed to be a new truck for the crew.&rdquo;</em>
              </p>
              <p>
                A <strong className="text-gray-900 dark:text-white">healthcare clinic manager in Ohio</strong> was juggling 30 nurses&rsquo; license renewals in an Excel file and email reminders she set on her personal phone. One nurse&rsquo;s BLS certification lapsed for 11 days before anyone noticed. The clinic could have lost its accreditation. She told me: <em className="text-gray-900 dark:text-white">&ldquo;I stay up at night worrying about what I might have missed.&rdquo;</em>
              </p>
              <p>
                A <strong className="text-gray-900 dark:text-white">restaurant owner in Florida</strong> had his food establishment shut down for 3 days because two employees&rsquo; food handler permits had expired. Three days of lost revenue. Loyal customers who saw the &ldquo;closed&rdquo; sign and never came back. He said: <em className="text-gray-900 dark:text-white">&ldquo;I didn&rsquo;t even know the permits had expired. Nobody told me.&rdquo;</em>
              </p>
              <p>
                The story was always the same: <strong className="text-gray-900 dark:text-white">good people, running honest businesses, doing their best</strong> — buried under a compliance system designed for Fortune 500 companies with entire legal departments. They were using spreadsheets, sticky notes, calendar reminders, and prayers. And it was costing them everything.
              </p>
              <p>
                That&rsquo;s when I decided to build CertTracker. Not another bloated enterprise platform with six-month onboarding and a sales team that won&rsquo;t give you pricing. Something a <strong className="text-gray-900 dark:text-white">10-person team could set up in 15 minutes</strong>. Something that would simply <em>watch the dates</em> and tell you — 90 days out, 60 days out, 30 days out — so you never have to feel that pit in your stomach when the auditor walks through the door.
              </p>
              <p>
                I built this for the trucking company owner who couldn&rsquo;t make payroll after a fine. For the construction foreman who lost a truck&rsquo;s worth of money to a filing cabinet. For the nurse manager who can&rsquo;t sleep. For the restaurant owner who lost his regulars. For every small business owner who&rsquo;s ever thought: <em className="text-gray-900 dark:text-white">&ldquo;There has to be a better way.&rdquo;</em>
              </p>
              <p>
                There is. And it&rsquo;s called CertTracker.
              </p>

              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-500/10 dark:to-indigo-500/10 border-l-4 border-blue-600 rounded-r-xl p-6 my-8">
                <p className="text-lg font-bold text-gray-900 dark:text-white">
                  &ldquo;No business should lose everything because someone forgot to check a spreadsheet. No owner should lie awake at night wondering if a certification expired. That&rsquo;s the problem we exist to solve — and we won&rsquo;t stop until every regulated business has the protection it deserves.&rdquo;
                </p>
                <p className="text-sm text-blue-600 font-semibold mt-3">— Subodh Kumar, Founder & CEO</p>
              </div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-20 bg-gradient-to-b from-slate-50 to-white dark:from-slate-800/50 dark:to-slate-900">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-14">
              <span className="text-sm font-semibold text-indigo-600 uppercase tracking-wider">Our Values</span>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mt-2">What We Stand For</h2>
              <p className="mt-3 text-gray-600 dark:text-gray-300 max-w-lg mx-auto">The principles behind every feature, every decision, and every line of code</p>
            </div>

            <div className="grid sm:grid-cols-3 gap-6">
              <div className="bg-white dark:bg-slate-900 rounded-2xl p-7 border border-gray-100 dark:border-white/10 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-rose-50 to-rose-100 dark:from-rose-500/10 dark:to-rose-500/20 flex items-center justify-center mb-5">
                  <Heart className="h-6 w-6 text-rose-500" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">Simplicity First</h3>
                <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                  Compliance is already complicated. Your tools shouldn&rsquo;t be. If it&rsquo;s not simple enough to use without training, we haven&rsquo;t done our job.
                </p>
              </div>

              <div className="bg-white dark:bg-slate-900 rounded-2xl p-7 border border-gray-100 dark:border-white/10 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-amber-50 to-amber-100 dark:from-amber-500/10 dark:to-amber-500/20 flex items-center justify-center mb-5">
                  <Target className="h-6 w-6 text-amber-500" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">Prevention Over Panic</h3>
                <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                  We give you 90 days of warning, not a frantic email the day before. Catching problems early means they never become emergencies — or fines.
                </p>
              </div>

              <div className="bg-white dark:bg-slate-900 rounded-2xl p-7 border border-gray-100 dark:border-white/10 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-emerald-50 to-emerald-100 dark:from-emerald-500/10 dark:to-emerald-500/20 flex items-center justify-center mb-5">
                  <Users className="h-6 w-6 text-emerald-500" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">Built for Real Businesses</h3>
                <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                  Not Fortune 500 companies with compliance departments. We serve the 10-person trucking fleet, the growing construction crew, the local clinic.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 bg-white dark:bg-slate-900">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="relative overflow-hidden rounded-2xl">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700" />
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(255,255,255,0.15),transparent_60%)]" />
              <div className="relative p-10 sm:p-14">
                <Shield className="h-10 w-10 mx-auto mb-5 text-white/80" />
                <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">
                  Ready to Protect Your Business?
                </h2>
                <p className="text-blue-100 mb-8 max-w-md mx-auto">
                  Join businesses across trucking, construction, healthcare, and food service who trust CertTracker to keep them compliant.
                </p>
                <div className="flex flex-wrap items-center gap-3 justify-center">
                  <Link
                    href="/signup"
                    className="inline-flex items-center gap-2 bg-white text-blue-700 font-semibold px-7 py-3.5 rounded-xl hover:bg-blue-50 transition-colors shadow-lg"
                  >
                    Start Free Trial <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/pricing"
                    className="inline-flex items-center gap-2 bg-white/15 text-white font-semibold px-7 py-3.5 rounded-xl border border-white/20 hover:bg-white/25 transition-colors"
                  >
                    View Pricing
                  </Link>
                </div>
                <p className="text-xs text-blue-200 mt-5">14-day free trial. No credit card required.</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}
