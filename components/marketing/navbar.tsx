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

const resources = [
  {
    group: 'Learn',
    items: [
      { name: 'Blog', href: '/blog' },
      { name: 'Glossary', href: '/glossary' },
    ],
  },
  {
    group: 'Certifications',
    items: [
      { name: 'Certification Types', href: '/certification-types' },
    ],
  },
  {
    group: 'Compare',
    items: [
      { name: 'vs Spreadsheets', href: '/compare/spreadsheets' },
      { name: 'vs Manual Tracking', href: '/compare/manual-tracking' },
      { name: 'vs Paper Records', href: '/compare/paper-records' },
      { name: 'vs Compliance Software', href: '/compare/compliance-software' },
      { name: 'vs HR Software', href: '/compare/hr-software' },
    ],
  },
  {
    group: 'Free Tools',
    items: [
      { name: 'Compliance Cost Calculator', href: '/tools/compliance-calculator' },
      { name: 'Expiry Date Checker', href: '/tools/expiry-checker' },
    ],
  },
]

function useDropdown() {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  return { open, setOpen, ref }
}

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const industriesDropdown = useDropdown()
  const resourcesDropdown = useDropdown()

  return (
    <nav className="bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
        <Link href="/" className="flex items-center gap-2">
          <Shield className="h-7 w-7 text-blue-600" />
          <span className="text-xl font-bold text-gray-900">CertTracker</span>
        </Link>
        <div className="hidden md:flex items-center gap-6">
          <div className="relative" ref={industriesDropdown.ref}>
            <button
              onClick={() => industriesDropdown.setOpen(!industriesDropdown.open)}
              className="flex items-center gap-1 text-sm text-gray-600 hover:text-gray-900"
            >
              Industries
              <ChevronDown className={`h-3.5 w-3.5 transition-transform ${industriesDropdown.open ? 'rotate-180' : ''}`} />
            </button>
            {industriesDropdown.open && (
              <div className="absolute top-full left-0 mt-2 w-52 bg-white rounded-lg shadow-lg border border-gray-100 py-1 z-50">
                {industries.map((ind) => (
                  <Link
                    key={ind.href}
                    href={ind.href}
                    onClick={() => industriesDropdown.setOpen(false)}
                    className="block px-4 py-2.5 text-sm text-gray-600 hover:bg-blue-50 hover:text-blue-700"
                  >
                    {ind.name}
                  </Link>
                ))}
              </div>
            )}
          </div>
          <div className="relative" ref={resourcesDropdown.ref}>
            <button
              onClick={() => resourcesDropdown.setOpen(!resourcesDropdown.open)}
              className="flex items-center gap-1 text-sm text-gray-600 hover:text-gray-900"
            >
              Resources
              <ChevronDown className={`h-3.5 w-3.5 transition-transform ${resourcesDropdown.open ? 'rotate-180' : ''}`} />
            </button>
            {resourcesDropdown.open && (
              <div className="absolute top-full left-0 mt-2 w-72 bg-white rounded-lg shadow-lg border border-gray-100 py-2 z-50">
                {resources.map((section) => (
                  <div key={section.group}>
                    <div className="px-4 py-1.5 text-[10px] font-semibold text-gray-400 uppercase tracking-wider">
                      {section.group}
                    </div>
                    {section.items.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => resourcesDropdown.setOpen(false)}
                        className="block px-4 py-2 text-sm text-gray-600 hover:bg-blue-50 hover:text-blue-700"
                      >
                        {item.name}
                      </Link>
                    ))}
                  </div>
                ))}
              </div>
            )}
          </div>
          <Link href="/why-certtracker" className="text-sm text-gray-600 hover:text-gray-900">
            Why CertTracker
          </Link>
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
        <div className="md:hidden border-t border-gray-100 bg-white px-4 pb-4 space-y-2 max-h-[80vh] overflow-y-auto">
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
          {resources.map((section) => (
            <div key={section.group} className="py-2">
              <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">{section.group}</div>
              {section.items.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block py-1.5 pl-2 text-sm text-gray-600 hover:text-gray-900"
                >
                  {item.name}
                </Link>
              ))}
            </div>
          ))}
          <Link
            href="/why-certtracker"
            onClick={() => setMobileOpen(false)}
            className="block py-2 text-sm text-gray-600 hover:text-gray-900"
          >
            Why CertTracker
          </Link>
          <Link
            href="/pricing"
            onClick={() => setMobileOpen(false)}
            className="block py-2 text-sm text-gray-600 hover:text-gray-900"
          >
            Pricing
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
