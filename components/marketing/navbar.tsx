'use client'

import { useState, useRef, useEffect } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Shield, Menu, X, ChevronDown } from 'lucide-react'

const industries = [
  { name: 'Trucking & DOT', href: '/trucking' },
  { name: 'Construction & OSHA', href: '/construction' },
  { name: 'Healthcare', href: '/healthcare' },
  { name: 'Food Service', href: '/food-service' },
]

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [industriesOpen, setIndustriesOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIndustriesOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  return (
    <nav className="bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
        <Link href="/" className="flex items-center gap-2">
          <Shield className="h-7 w-7 text-blue-600" />
          <span className="text-xl font-bold text-gray-900">CertTracker</span>
        </Link>
        <div className="hidden md:flex items-center gap-6">
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setIndustriesOpen(!industriesOpen)}
              className="flex items-center gap-1 text-sm text-gray-600 hover:text-gray-900"
            >
              Industries
              <ChevronDown className={`h-3.5 w-3.5 transition-transform ${industriesOpen ? 'rotate-180' : ''}`} />
            </button>
            {industriesOpen && (
              <div className="absolute top-full left-0 mt-2 w-52 bg-white rounded-lg shadow-lg border border-gray-100 py-1 z-50">
                {industries.map((ind) => (
                  <Link
                    key={ind.href}
                    href={ind.href}
                    onClick={() => setIndustriesOpen(false)}
                    className="block px-4 py-2.5 text-sm text-gray-600 hover:bg-blue-50 hover:text-blue-700"
                  >
                    {ind.name}
                  </Link>
                ))}
              </div>
            )}
          </div>
          <Link href="/pricing" className="text-sm text-gray-600 hover:text-gray-900">
            Pricing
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
          <div className="py-2">
            <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">Industries</div>
            {industries.map((ind) => (
              <Link
                key={ind.href}
                href={ind.href}
                onClick={() => setMobileOpen(false)}
                className="block py-1.5 pl-2 text-sm text-gray-600 hover:text-gray-900"
              >
                {ind.name}
              </Link>
            ))}
          </div>
          <Link
            href="/pricing"
            onClick={() => setMobileOpen(false)}
            className="block py-2 text-sm text-gray-600 hover:text-gray-900"
          >
            Pricing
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
