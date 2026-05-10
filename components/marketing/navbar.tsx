'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Shield, Menu, X } from 'lucide-react'

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)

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
          <Link href="#faq" className="text-sm text-gray-600 hover:text-gray-900">
            FAQ
          </Link>
          <Link href="/blog" className="text-sm text-gray-600 hover:text-gray-900">
            Blog
          </Link>
          <Link href="/login">
            <Button variant="ghost" size="sm">Sign In</Button>
          </Link>
          <Link href="/signup">
            <Button size="sm">Start Free Trial</Button>
          </Link>
        </div>
        <button
          className="md:hidden p-2"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>
      {mobileOpen && (
        <div className="md:hidden border-t border-gray-100 bg-white px-4 pb-4 space-y-2">
          <Link
            href="#how-it-works"
            onClick={() => setMobileOpen(false)}
            className="block py-2 text-sm text-gray-600 hover:text-gray-900"
          >
            How It Works
          </Link>
          <Link
            href="#pricing"
            onClick={() => setMobileOpen(false)}
            className="block py-2 text-sm text-gray-600 hover:text-gray-900"
          >
            Pricing
          </Link>
          <Link
            href="#faq"
            onClick={() => setMobileOpen(false)}
            className="block py-2 text-sm text-gray-600 hover:text-gray-900"
          >
            FAQ
          </Link>
          <Link
            href="/blog"
            onClick={() => setMobileOpen(false)}
            className="block py-2 text-sm text-gray-600 hover:text-gray-900"
          >
            Blog
          </Link>
          <div className="flex gap-3 pt-2">
            <Link href="/login" className="flex-1">
              <Button variant="outline" size="sm" className="w-full">Sign In</Button>
            </Link>
            <Link href="/signup" className="flex-1">
              <Button size="sm" className="w-full">Start Free Trial</Button>
            </Link>
          </div>
        </div>
      )}
    </nav>
  )
}
