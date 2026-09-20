import type { Metadata } from 'next'
import { Navbar } from '@/components/marketing/navbar'
import { Footer } from '@/components/marketing/footer'

export const metadata: Metadata = {
  title: 'Cookie Policy | CertTracker',
  description: 'Learn how CertTracker uses essential authentication cookies and Google Analytics cookies. We do not use advertising or retargeting cookies.',
  alternates: {
    canonical: 'https://getcerttracker.com/cookies',
  },
}

export default function CookiesPage() {
  return (
    <>
      <Navbar />
      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Cookie Policy</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-8">Last updated: September 20, 2026</p>

        <div className="prose prose-gray dark:prose-invert max-w-none space-y-6 text-gray-700 dark:text-gray-200 text-sm leading-relaxed">
          <section>
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mt-8 mb-3">1. What Are Cookies</h2>
            <p>Cookies are small text files that are stored on your device when you visit a website. They are widely used to make websites work efficiently and to provide information to the site owners.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mt-8 mb-3">2. How We Use Cookies</h2>
            <p>CertTracker uses essential cookies for authentication and Google Analytics cookies to understand how visitors use the website. We do not use advertising, retargeting, or social-media tracking cookies.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mt-8 mb-3">3. Types of Cookies We Use</h2>

            <h3 className="text-base font-medium text-gray-900 dark:text-white mt-6 mb-2">Essential Cookies</h3>
            <p>These cookies are required for the website to function and cannot be switched off. They are set in response to actions you take, such as logging in or filling out forms.</p>
            <div className="mt-3 overflow-x-auto">
              <table className="w-full text-sm border border-gray-200 dark:border-white/10 rounded-lg">
                <thead>
                  <tr className="bg-gray-50 dark:bg-slate-800/50">
                    <th className="text-left px-4 py-2 font-medium text-gray-700 dark:text-gray-200 border-b dark:border-white/10">Cookie</th>
                    <th className="text-left px-4 py-2 font-medium text-gray-700 dark:text-gray-200 border-b dark:border-white/10">Purpose</th>
                    <th className="text-left px-4 py-2 font-medium text-gray-700 dark:text-gray-200 border-b dark:border-white/10">Duration</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="px-4 py-2 border-b dark:border-white/10 font-mono text-xs">sb-*-auth-token</td>
                    <td className="px-4 py-2 border-b dark:border-white/10">Authentication session — keeps you logged in</td>
                    <td className="px-4 py-2 border-b dark:border-white/10">Session</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-2 border-b dark:border-white/10 font-mono text-xs">sb-*-auth-token-code-verifier</td>
                    <td className="px-4 py-2 border-b dark:border-white/10">Secure authentication flow (PKCE)</td>
                    <td className="px-4 py-2 border-b dark:border-white/10">Session</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h3 className="text-base font-medium text-gray-900 dark:text-white mt-6 mb-2">Analytics Cookies</h3>
            <p>We use Google Analytics to understand how visitors interact with our website, including pages viewed, approximate location, device information, and referral source. Google processes this information under its own privacy terms.</p>
            <div className="mt-3 overflow-x-auto">
              <table className="w-full text-sm border border-gray-200 dark:border-white/10 rounded-lg">
                <thead>
                  <tr className="bg-gray-50 dark:bg-slate-800/50">
                    <th className="text-left px-4 py-2 font-medium text-gray-700 dark:text-gray-200 border-b dark:border-white/10">Cookie</th>
                    <th className="text-left px-4 py-2 font-medium text-gray-700 dark:text-gray-200 border-b dark:border-white/10">Purpose</th>
                    <th className="text-left px-4 py-2 font-medium text-gray-700 dark:text-gray-200 border-b dark:border-white/10">Duration</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="px-4 py-2 border-b dark:border-white/10 font-mono text-xs">_ga</td>
                    <td className="px-4 py-2 border-b dark:border-white/10">Distinguishes unique visitors</td>
                    <td className="px-4 py-2 border-b dark:border-white/10">2 years</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-2 border-b dark:border-white/10 font-mono text-xs">_ga_*</td>
                    <td className="px-4 py-2 border-b dark:border-white/10">Maintains session state for Google Analytics</td>
                    <td className="px-4 py-2 border-b dark:border-white/10">2 years</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h3 className="text-base font-medium text-gray-900 dark:text-white mt-6 mb-2">Product Guide</h3>
            <p>The CertTracker product guide runs within our website and does not load a third-party chat service.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mt-8 mb-3">4. Cookies We Do NOT Use</h2>
            <ul className="list-disc pl-6 space-y-1">
              <li>Advertising or retargeting cookies</li>
              <li>Social media tracking cookies</li>
              <li>Cross-site tracking cookies</li>
              <li>Cookies that sell or share your data with third parties</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mt-8 mb-3">5. Managing Cookies</h2>
            <p>On your first visit, you can accept analytics cookies or continue with essential cookies only. Your choice is stored in your browser. Clearing site data will show the choice again.</p>
            <p>You can control and manage cookies through your browser settings. Most browsers allow you to:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>View what cookies are stored and delete them individually</li>
              <li>Block third-party cookies</li>
              <li>Block cookies from specific sites</li>
              <li>Block all cookies</li>
              <li>Delete all cookies when you close your browser</li>
            </ul>
            <p className="mt-3">Please note that blocking essential cookies will prevent you from logging in to CertTracker.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mt-8 mb-3">6. Changes to This Policy</h2>
            <p>We may update this Cookie Policy from time to time. Any changes will be posted on this page with an updated &quot;Last updated&quot; date.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mt-8 mb-3">7. Contact Us</h2>
            <p>If you have questions about our use of cookies, contact us at:</p>
            <p><strong>Email:</strong> <a href="mailto:support@getcerttracker.com" className="text-blue-600 dark:text-blue-400 hover:underline">support@getcerttracker.com</a></p>
            <p><strong>Website:</strong> <a href="https://getcerttracker.com" className="text-blue-600 dark:text-blue-400 hover:underline">getcerttracker.com</a></p>
          </section>
        </div>
      </main>

      <Footer />
    </>
  )
}
