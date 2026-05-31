import Link from 'next/link'
import { Shield, Mail } from 'lucide-react'

export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-6 gap-8">
          <div className="md:col-span-2 lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <Shield className="h-6 w-6 text-blue-400" />
              <span className="text-xl font-bold text-white">CertTracker</span>
            </div>
            <p className="text-sm max-w-md">
              Simple certification tracking for regulated businesses.
              Never get fined for an expired certification again.
            </p>
          </div>
          <div>
            <h3 className="text-white font-semibold mb-3">Product</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/why-certtracker" className="hover:text-white transition-colors">Why CertTracker</Link></li>
              <li><Link href="/pricing" className="hover:text-white transition-colors">Pricing</Link></li>
              <li><Link href="/signup" className="hover:text-white transition-colors">Free Trial</Link></li>
              <li><Link href="/blog" className="hover:text-white transition-colors">Blog</Link></li>
              <li><Link href="/certification-types" className="hover:text-white transition-colors">Certifications</Link></li>
              <li><Link href="/glossary" className="hover:text-white transition-colors">Glossary</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-white font-semibold mb-3">Industries</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/trucking" className="hover:text-white transition-colors">Trucking & DOT</Link></li>
              <li><Link href="/construction" className="hover:text-white transition-colors">Construction & OSHA</Link></li>
              <li><Link href="/healthcare" className="hover:text-white transition-colors">Healthcare</Link></li>
              <li><Link href="/food-service" className="hover:text-white transition-colors">Food Service</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-white font-semibold mb-3">Compare</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/compare/spreadsheets" className="hover:text-white transition-colors">vs Spreadsheets</Link></li>
              <li><Link href="/compare/manual-tracking" className="hover:text-white transition-colors">vs Manual Tracking</Link></li>
              <li><Link href="/compare/paper-records" className="hover:text-white transition-colors">vs Paper Records</Link></li>
              <li><Link href="/compare/compliance-software" className="hover:text-white transition-colors">vs Compliance Software</Link></li>
              <li><Link href="/compare/hr-software" className="hover:text-white transition-colors">vs HR Software</Link></li>
            </ul>
            <h3 className="text-white font-semibold mb-3 mt-6">Free Tools</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/tools/compliance-calculator" className="hover:text-white transition-colors">Compliance Calculator</Link></li>
              <li><Link href="/tools/expiry-checker" className="hover:text-white transition-colors">Expiry Checker</Link></li>
            </ul>
            <h3 className="text-white font-semibold mb-3 mt-6">Legal</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link></li>
              <li><Link href="/refund" className="hover:text-white transition-colors">Refund Policy</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-white font-semibold mb-3">Contact</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="mailto:support@getcerttracker.com" className="flex items-center gap-2 hover:text-white transition-colors">
                  <Mail className="h-4 w-4" />
                  support@getcerttracker.com
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 mt-8 pt-8 text-sm text-center">
          <p>&copy; {new Date().getFullYear()} CertTracker. All rights reserved.</p>
          <p className="mt-1 text-xs text-gray-500">Available worldwide. Built for regulated industries.</p>
        </div>
      </div>
    </footer>
  )
}
