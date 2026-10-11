import type { Metadata } from 'next'
import { Navbar } from '@/components/marketing/navbar'
import { Footer } from '@/components/marketing/footer'
import { Pill } from '@/components/marketing/soft'

export const metadata: Metadata = {
  title: 'Cookie Policy | CertTracker',
  description: 'Learn how CertTracker uses essential authentication cookies and Google Analytics cookies. We do not use advertising or retargeting cookies.',
  alternates: {
    canonical: 'https://getcerttracker.com/cookies',
  },
}

function CookieTable({ rows }: { rows: { cookie: string; purpose: string; duration: string }[] }) {
  return (
    <div className="mt-4 overflow-x-auto rounded-2xl border border-slate-100 shadow-soft dark:border-white/10">
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-slate-50 dark:bg-white/5">
            <th className="px-4 py-3 text-left font-bold text-slate-700 dark:text-slate-200">Cookie</th>
            <th className="px-4 py-3 text-left font-bold text-slate-700 dark:text-slate-200">Purpose</th>
            <th className="px-4 py-3 text-left font-bold text-slate-700 dark:text-slate-200">Duration</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 bg-white dark:divide-white/10 dark:bg-slate-900">
          {rows.map((row) => (
            <tr key={row.cookie}>
              <td className="px-4 py-3 font-mono text-xs text-slate-700 dark:text-slate-300">{row.cookie}</td>
              <td className="px-4 py-3 text-slate-600">{row.purpose}</td>
              <td className="px-4 py-3 text-slate-600">{row.duration}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default function CookiesPage() {
  return (
    <>
      <Navbar />
      <div className="mesh-hero relative overflow-hidden pt-32 pb-14 sm:pt-40 sm:pb-16">
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-b from-transparent to-white dark:to-slate-950" />
        <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-6">
          <Pill>Legal</Pill>
          <h1 className="mt-5 text-4xl font-black tracking-tight text-slate-900 sm:text-5xl dark:text-white">
            Cookie Policy
          </h1>
          <p className="mt-4 text-sm font-medium text-slate-400 dark:text-slate-500">Last updated: September 20, 2026</p>
        </div>
      </div>

      <main className="bg-white pb-24 dark:bg-slate-950">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <div className="rounded-[2rem] border border-slate-100 bg-white p-8 shadow-soft sm:p-12 dark:border-white/10 dark:bg-slate-900">
            <div className="space-y-9 text-[15px] leading-relaxed text-slate-600 dark:text-slate-300">
              <section>
                <h2 className="mb-3 text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">1. What Are Cookies</h2>
                <p>Cookies are small text files that are stored on your device when you visit a website. They are widely used to make websites work efficiently and to provide information to the site owners.</p>
              </section>

              <section>
                <h2 className="mb-3 text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">2. How We Use Cookies</h2>
                <p>CertTracker uses essential cookies for authentication and Google Analytics cookies to understand how visitors use the website. We do not use advertising, retargeting, or social-media tracking cookies.</p>
              </section>

              <section>
                <h2 className="mb-3 text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">3. Types of Cookies We Use</h2>

                <h3 className="mb-2 mt-8 text-base font-bold text-slate-900 dark:text-white">Essential Cookies</h3>
                <p>These cookies are required for the website to function and cannot be switched off. They are set in response to actions you take, such as logging in or filling out forms.</p>
                <CookieTable
                  rows={[
                    { cookie: 'sb-*-auth-token', purpose: 'Authentication session — keeps you logged in', duration: 'Session' },
                    { cookie: 'sb-*-auth-token-code-verifier', purpose: 'Secure authentication flow (PKCE)', duration: 'Session' },
                  ]}
                />

                <h3 className="mb-2 mt-8 text-base font-bold text-slate-900 dark:text-white">Analytics Cookies</h3>
                <p>We use Google Analytics to understand how visitors interact with our website, including pages viewed, approximate location, device information, and referral source. Google processes this information under its own privacy terms.</p>
                <CookieTable
                  rows={[
                    { cookie: '_ga', purpose: 'Distinguishes unique visitors', duration: '2 years' },
                    { cookie: '_ga_*', purpose: 'Maintains session state for Google Analytics', duration: '2 years' },
                  ]}
                />

                <h3 className="mb-2 mt-8 text-base font-bold text-slate-900 dark:text-white">Product Guide</h3>
                <p>The CertTracker product guide runs within our website and does not load a third-party chat service.</p>
              </section>

              <section>
                <h2 className="mb-3 text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">4. Cookies We Do NOT Use</h2>
                <ul className="list-disc space-y-2 pl-6">
                  <li>Advertising or retargeting cookies</li>
                  <li>Social media tracking cookies</li>
                  <li>Cross-site tracking cookies</li>
                  <li>Cookies that sell or share your data with third parties</li>
                </ul>
              </section>

              <section>
                <h2 className="mb-3 text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">5. Managing Cookies</h2>
                <p>On your first visit, you can accept analytics cookies or continue with essential cookies only. Your choice is stored in your browser. Clearing site data will show the choice again.</p>
                <p className="mt-3">You can control and manage cookies through your browser settings. Most browsers allow you to:</p>
                <ul className="mt-3 list-disc space-y-2 pl-6">
                  <li>View what cookies are stored and delete them individually</li>
                  <li>Block third-party cookies</li>
                  <li>Block cookies from specific sites</li>
                  <li>Block all cookies</li>
                  <li>Delete all cookies when you close your browser</li>
                </ul>
                <p className="mt-4">Please note that blocking essential cookies will prevent you from logging in to CertTracker.</p>
              </section>

              <section>
                <h2 className="mb-3 text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">6. Changes to This Policy</h2>
                <p>We may update this Cookie Policy from time to time. Any changes will be posted on this page with an updated &quot;Last updated&quot; date.</p>
              </section>

              <section>
                <h2 className="mb-3 text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">7. Contact Us</h2>
                <p>If you have questions about our use of cookies, contact us at:</p>
                <p className="mt-2"><strong className="font-bold text-slate-800 dark:text-slate-200">Email:</strong> <a href="mailto:support@getcerttracker.com" className="font-medium text-indigo-600 hover:underline dark:text-indigo-400">support@getcerttracker.com</a></p>
                <p className="mt-1"><strong className="font-bold text-slate-800 dark:text-slate-200">Website:</strong> <a href="https://getcerttracker.com" className="font-medium text-indigo-600 hover:underline dark:text-indigo-400">getcerttracker.com</a></p>
              </section>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  )
}
