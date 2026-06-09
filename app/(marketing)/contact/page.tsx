import Link from 'next/link'
import type { Metadata } from 'next'
import { Navbar } from '@/components/marketing/navbar'
import { Footer } from '@/components/marketing/footer'
import { Mail, MessageSquare, Clock, ArrowRight, Shield } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Contact Us | CertTracker',
  description: 'Get in touch with the CertTracker team. Email us at support@getcerttracker.com or use our live chat.',
  alternates: {
    canonical: 'https://getcerttracker.com/contact',
  },
}

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main>
        <section className="py-20 bg-gradient-to-b from-blue-50/60 via-white to-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-14">
              <span className="inline-block bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1 rounded-full border border-blue-100 mb-4">
                Get in Touch
              </span>
              <h1 className="text-4xl sm:text-5xl font-bold text-gray-900">
                We&rsquo;d Love to Hear From You
              </h1>
              <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
                Whether you have a question about features, pricing, or just want to say hello — our team is ready to help.
              </p>
            </div>

            <div className="grid sm:grid-cols-3 gap-6 mb-16">
              <a
                href="mailto:support@getcerttracker.com"
                className="bg-white rounded-2xl p-7 border border-gray-100 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 text-center group"
              >
                <div className="h-14 w-14 rounded-2xl bg-blue-50 flex items-center justify-center mx-auto mb-4 group-hover:bg-blue-100 transition-colors">
                  <Mail className="h-7 w-7 text-blue-600" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">Email Us</h3>
                <p className="text-sm text-blue-600 font-medium">support@getcerttracker.com</p>
                <p className="text-xs text-gray-500 mt-2">We reply within 24 hours</p>
              </a>

              <div className="bg-white rounded-2xl p-7 border border-gray-100 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 text-center group cursor-pointer">
                <div className="h-14 w-14 rounded-2xl bg-emerald-50 flex items-center justify-center mx-auto mb-4 group-hover:bg-emerald-100 transition-colors">
                  <MessageSquare className="h-7 w-7 text-emerald-600" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">Live Chat</h3>
                <p className="text-sm text-emerald-600 font-medium">Chat with us now</p>
                <p className="text-xs text-gray-500 mt-2">Click the chat widget in the corner</p>
              </div>

              <div className="bg-white rounded-2xl p-7 border border-gray-100 shadow-sm text-center">
                <div className="h-14 w-14 rounded-2xl bg-purple-50 flex items-center justify-center mx-auto mb-4">
                  <Clock className="h-7 w-7 text-purple-600" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">Business Hours</h3>
                <p className="text-sm text-gray-600 font-medium">Monday – Friday</p>
                <p className="text-xs text-gray-500 mt-2">9:00 AM – 6:00 PM (EST)</p>
              </div>
            </div>

            <div className="bg-gradient-to-br from-slate-900 to-slate-950 rounded-2xl p-10 text-center text-white relative overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(59,130,246,0.15),transparent_60%)]" />
              <div className="relative">
                <Shield className="h-8 w-8 mx-auto mb-4 text-blue-400" />
                <h2 className="text-2xl font-bold mb-3">Ready to Get Started?</h2>
                <p className="text-slate-400 mb-6 max-w-md mx-auto">
                  Try CertTracker free for 14 days. No credit card required. Set up in 15 minutes.
                </p>
                <Link
                  href="/signup"
                  className="inline-flex items-center gap-2 bg-blue-600 text-white font-semibold px-7 py-3.5 rounded-xl hover:bg-blue-500 transition-colors shadow-lg shadow-blue-600/25"
                >
                  Start Free Trial <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}
