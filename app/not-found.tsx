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
      <main className="flex-1 flex items-center justify-center py-24">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <Shield className="h-16 w-16 text-blue-600 mx-auto mb-6" />
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Page Not Found</h1>
          <p className="text-lg text-gray-600 mb-8">
            The page you&apos;re looking for doesn&apos;t exist or has been moved.
          </p>

          <div className="mb-10">
            <Link href="/">
              <Button size="lg">Go to Homepage</Button>
            </Link>
          </div>

          <div className="text-left bg-gray-50 rounded-lg p-8">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              Looking for certification tracking? Try these:
            </h2>
            <div className="grid sm:grid-cols-2 gap-3">
              <Link href="/trucking" className="flex items-center gap-2 p-3 bg-white rounded-lg border border-gray-200 hover:border-blue-300 transition-colors">
                <span className="text-xl">🚛</span>
                <span className="font-medium text-gray-700">Trucking &amp; DOT</span>
              </Link>
              <Link href="/construction" className="flex items-center gap-2 p-3 bg-white rounded-lg border border-gray-200 hover:border-blue-300 transition-colors">
                <span className="text-xl">🏗️</span>
                <span className="font-medium text-gray-700">Construction &amp; OSHA</span>
              </Link>
              <Link href="/healthcare" className="flex items-center gap-2 p-3 bg-white rounded-lg border border-gray-200 hover:border-blue-300 transition-colors">
                <span className="text-xl">🏥</span>
                <span className="font-medium text-gray-700">Healthcare</span>
              </Link>
              <Link href="/food-service" className="flex items-center gap-2 p-3 bg-white rounded-lg border border-gray-200 hover:border-blue-300 transition-colors">
                <span className="text-xl">🍽️</span>
                <span className="font-medium text-gray-700">Food Service</span>
              </Link>
            </div>
            <div className="mt-4 flex gap-4 text-sm">
              <Link href="/blog" className="text-blue-600 hover:underline">Read our blog</Link>
              <Link href="/signup" className="text-blue-600 hover:underline">Start free trial</Link>
              <Link href="/pricing" className="text-blue-600 hover:underline">View pricing</Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
