import Link from 'next/link'
import { Navbar } from '@/components/marketing/navbar'
import { Footer } from '@/components/marketing/footer'
import { Shield } from 'lucide-react'
import { Button } from '@/components/ui/button'

export const metadata = {
  title: 'Page Not Found | CertTracker',
  robots: { index: false, follow: true },
}

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main className="flex-1 flex items-center justify-center py-24 bg-gray-50 dark:bg-slate-800/50">

        <div className="max-w-2xl mx-auto px-4 text-center animate-in fade-in slide-in-from-bottom-6 duration-700 fill-mode-both">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-blue-50 dark:bg-blue-500/10 mb-6 animate-in zoom-in-75 duration-500 fill-mode-both">
            <Shield className="h-10 w-10 text-blue-600" />
          </div>

          <h1 className="text-7xl sm:text-8xl font-black tracking-tighter mb-2 text-blue-600 animate-in fade-in duration-500 delay-100 fill-mode-both">
            404
          </h1>

          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-4 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-150 fill-mode-both">
            Page Not Found
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-8 max-w-md mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500 delay-200 fill-mode-both">
            The page you&apos;re looking for doesn&apos;t exist or has been moved.
          </p>

          <div className="mb-10 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-300 fill-mode-both">
            <Link href="/">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700 shadow-sm transition-all duration-200">
                Go to Homepage
              </Button>
            </Link>
          </div>

          <div className="text-left bg-white dark:bg-slate-900 rounded-2xl p-8 border border-gray-200 dark:border-white/10 shadow-sm animate-in fade-in slide-in-from-bottom-4 duration-500 delay-[400ms] fill-mode-both">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Looking for certification tracking? Try these:
            </h2>
            <div className="grid sm:grid-cols-2 gap-3">
              <Link href="/trucking" className="flex items-center gap-3 p-3.5 bg-white dark:bg-slate-900 rounded-xl border border-gray-200 dark:border-white/10 hover:border-blue-200 dark:hover:border-blue-500/30 hover:shadow-md transition-all duration-200">
                <span className="text-xl">🚛</span>
                <span className="font-medium text-gray-700 dark:text-gray-200">Trucking &amp; DOT</span>
              </Link>
              <Link href="/construction" className="flex items-center gap-3 p-3.5 bg-white dark:bg-slate-900 rounded-xl border border-gray-200 dark:border-white/10 hover:border-blue-200 dark:hover:border-blue-500/30 hover:shadow-md transition-all duration-200">
                <span className="text-xl">🏗️</span>
                <span className="font-medium text-gray-700 dark:text-gray-200">Construction &amp; OSHA</span>
              </Link>
              <Link href="/healthcare" className="flex items-center gap-3 p-3.5 bg-white dark:bg-slate-900 rounded-xl border border-gray-200 dark:border-white/10 hover:border-blue-200 dark:hover:border-blue-500/30 hover:shadow-md transition-all duration-200">
                <span className="text-xl">🏥</span>
                <span className="font-medium text-gray-700 dark:text-gray-200">Healthcare</span>
              </Link>
              <Link href="/food-service" className="flex items-center gap-3 p-3.5 bg-white dark:bg-slate-900 rounded-xl border border-gray-200 dark:border-white/10 hover:border-blue-200 dark:hover:border-blue-500/30 hover:shadow-md transition-all duration-200">
                <span className="text-xl">🍽️</span>
                <span className="font-medium text-gray-700 dark:text-gray-200">Food Service</span>
              </Link>
            </div>
            <div className="mt-5 flex gap-4 text-sm">
              <Link href="/blog" className="text-blue-600 hover:text-blue-700 font-medium hover:underline transition-colors duration-200">Read our blog</Link>
              <Link href="/signup" className="text-blue-600 hover:text-blue-700 font-medium hover:underline transition-colors duration-200">Start free trial</Link>
              <Link href="/pricing" className="text-blue-600 hover:text-blue-700 font-medium hover:underline transition-colors duration-200">View pricing</Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
