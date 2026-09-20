'use client'

import Link from 'next/link'
import { Shield, Mail, User, ExternalLink } from 'lucide-react'
import { ScrollReveal, StaggerContainer, StaggerItem } from '@/components/ui/motion'

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <Link
        href={href}
        className="text-sm text-gray-400 hover:text-white transition-colors duration-200"
      >
        {children}
      </Link>
    </li>
  )
}

export function Footer() {
  function reopenCookieChoices() {
    window.localStorage.removeItem('certtracker-cookie-consent')
    window.dispatchEvent(new Event('certtracker-consent-updated'))
  }

  return (
    <footer className="bg-gray-900 text-gray-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-6 gap-10">
          {/* Brand Section */}
          <ScrollReveal className="md:col-span-2 lg:col-span-2" variant="fade-up">
            <div className="flex items-center gap-2.5 mb-5">
              <div className="h-9 w-9 bg-blue-600 rounded-xl flex items-center justify-center">
                <Shield className="h-5 w-5 text-white" />
              </div>
              <span className="text-xl font-bold text-white">
                CertTracker
              </span>
            </div>
            <p className="text-sm max-w-md leading-relaxed text-gray-400 mb-6">
              Employee certification and training management for teams that need clear, audit-ready records.
            </p>
            {/* Social / External Links */}
            <div className="flex items-center gap-3">
              <a
                href="https://www.linkedin.com/company/getcerttracker/?viewAsMember=true"
                target="_blank"
                rel="noopener noreferrer"
                className="h-9 w-9 rounded-lg bg-gray-800 flex items-center justify-center text-gray-400 hover:bg-blue-600 hover:text-white transition-all duration-200"
                aria-label="LinkedIn"
              >
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
              </a>
              <a
                href="mailto:support@getcerttracker.com"
                className="h-9 w-9 rounded-lg bg-gray-800 flex items-center justify-center text-gray-400 hover:bg-blue-600 hover:text-white transition-all duration-200"
                aria-label="Email"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </ScrollReveal>

          {/* Product */}
          <ScrollReveal variant="fade-up" delay={0.1}>
            <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">
              Product
            </h3>
            <StaggerContainer staggerDelay={0.05} delay={0.15}>
              <ul className="space-y-2.5">
                <StaggerItem>
                  <FooterLink href="/why-certtracker">Why CertTracker</FooterLink>
                </StaggerItem>
                <StaggerItem>
                  <FooterLink href="/pricing">Pricing</FooterLink>
                </StaggerItem>
                <StaggerItem>
                  <FooterLink href="/demo">Interactive Demo</FooterLink>
                </StaggerItem>
                <StaggerItem>
                  <FooterLink href="/signup">Free Trial</FooterLink>
                </StaggerItem>
                <StaggerItem>
                  <FooterLink href="/blog">Blog</FooterLink>
                </StaggerItem>
                <StaggerItem>
                  <FooterLink href="/certification-types">Certifications</FooterLink>
                </StaggerItem>
                <StaggerItem>
                  <FooterLink href="/glossary">Glossary</FooterLink>
                </StaggerItem>
              </ul>
            </StaggerContainer>
          </ScrollReveal>

          {/* Industries */}
          <ScrollReveal variant="fade-up" delay={0.2}>
            <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">
              Industries
            </h3>
            <StaggerContainer staggerDelay={0.05} delay={0.25}>
              <ul className="space-y-2.5">
                <StaggerItem>
                  <FooterLink href="/hospitality">Hospitality & Hotels</FooterLink>
                </StaggerItem>
                <StaggerItem>
                  <FooterLink href="/trucking">Trucking & DOT</FooterLink>
                </StaggerItem>
                <StaggerItem>
                  <FooterLink href="/construction">Construction & OSHA</FooterLink>
                </StaggerItem>
                <StaggerItem>
                  <FooterLink href="/healthcare">Healthcare</FooterLink>
                </StaggerItem>
                <StaggerItem>
                  <FooterLink href="/food-service">Food Service</FooterLink>
                </StaggerItem>
              </ul>
            </StaggerContainer>
          </ScrollReveal>

          {/* Compare + Free Tools + Legal */}
          <ScrollReveal variant="fade-up" delay={0.3}>
            <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">
              Compare
            </h3>
            <StaggerContainer staggerDelay={0.05} delay={0.35}>
              <ul className="space-y-2.5">
                <StaggerItem>
                  <FooterLink href="/compare/spreadsheets">vs Spreadsheets</FooterLink>
                </StaggerItem>
                <StaggerItem>
                  <FooterLink href="/compare/manual-tracking">vs Manual Tracking</FooterLink>
                </StaggerItem>
                <StaggerItem>
                  <FooterLink href="/compare/paper-records">vs Paper Records</FooterLink>
                </StaggerItem>
                <StaggerItem>
                  <FooterLink href="/compare/compliance-software">vs Compliance Software</FooterLink>
                </StaggerItem>
                <StaggerItem>
                  <FooterLink href="/compare/hr-software">vs HR Software</FooterLink>
                </StaggerItem>
              </ul>
            </StaggerContainer>

            <h3 className="text-white font-semibold mb-4 mt-8 text-sm uppercase tracking-wider">
              Free Tools
            </h3>
            <StaggerContainer staggerDelay={0.05} delay={0.4}>
              <ul className="space-y-2.5">
                <StaggerItem>
                  <FooterLink href="/tools/compliance-calculator">Compliance Calculator</FooterLink>
                </StaggerItem>
                <StaggerItem>
                  <FooterLink href="/tools/expiry-checker">Expiry Checker</FooterLink>
                </StaggerItem>
                <StaggerItem>
                  <FooterLink href="/resources/employee-certification-tracker-template">Certification Tracker Template</FooterLink>
                </StaggerItem>
                <StaggerItem>
                  <FooterLink href="/resources/certification-tracking-software-buyers-guide">Software Buyer&apos;s Guide</FooterLink>
                </StaggerItem>
                <StaggerItem>
                  <FooterLink href="/resources/hotel-training-matrix-template">Hotel Training Matrix</FooterLink>
                </StaggerItem>
              </ul>
            </StaggerContainer>

            <h3 className="text-white font-semibold mb-4 mt-8 text-sm uppercase tracking-wider">
              Legal
            </h3>
            <StaggerContainer staggerDelay={0.05} delay={0.45}>
              <ul className="space-y-2.5">
                <StaggerItem>
                  <FooterLink href="/privacy">Privacy Policy</FooterLink>
                </StaggerItem>
                <StaggerItem>
                  <FooterLink href="/security">Security &amp; Trust</FooterLink>
                </StaggerItem>
                <StaggerItem>
                  <FooterLink href="/terms">Terms of Service</FooterLink>
                </StaggerItem>
                <StaggerItem>
                  <FooterLink href="/cookies">Cookie Policy</FooterLink>
                </StaggerItem>
                <StaggerItem>
                  <FooterLink href="/refund">Refund Policy</FooterLink>
                </StaggerItem>
              </ul>
            </StaggerContainer>
          </ScrollReveal>

          {/* Contact */}
          <ScrollReveal variant="fade-up" delay={0.4}>
            <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">
              Contact
            </h3>
            <StaggerContainer staggerDelay={0.05} delay={0.5}>
              <ul className="space-y-3">
                <StaggerItem>
                  <li>
                    <a
                      href="mailto:support@getcerttracker.com"
                      className="group flex items-center gap-2.5 text-sm text-gray-400 hover:text-white transition-all duration-200"
                    >
                      <span className="h-8 w-8 rounded-lg bg-gray-800 flex items-center justify-center group-hover:bg-blue-600 transition-colors duration-200">
                        <Mail className="h-3.5 w-3.5 text-gray-300 group-hover:text-white transition-colors" />
                      </span>
                      support@getcerttracker.com
                    </a>
                  </li>
                </StaggerItem>
                <StaggerItem>
                  <li>
                    <Link
                      href="/about"
                      className="group flex items-center gap-2.5 text-sm text-gray-400 hover:text-white transition-all duration-200"
                    >
                      <span className="h-8 w-8 rounded-lg bg-gray-800 flex items-center justify-center group-hover:bg-blue-600 transition-colors duration-200">
                        <User className="h-3.5 w-3.5 text-gray-300 group-hover:text-white transition-colors" />
                      </span>
                      About Us
                    </Link>
                  </li>
                </StaggerItem>
                <StaggerItem>
                  <li>
                    <a
                      href="https://www.linkedin.com/company/getcerttracker/?viewAsMember=true"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center gap-2.5 text-sm text-gray-400 hover:text-white transition-all duration-200"
                    >
                      <span className="h-8 w-8 rounded-lg bg-gray-800 flex items-center justify-center group-hover:bg-blue-600 transition-colors duration-200">
                        <ExternalLink className="h-3.5 w-3.5 text-gray-300 group-hover:text-white transition-colors" />
                      </span>
                      LinkedIn
                    </a>
                  </li>
                </StaggerItem>
              </ul>
            </StaggerContainer>
          </ScrollReveal>
        </div>

        {/* Divider */}
        <div className="mt-14 mb-8">
          <div className="h-px bg-gray-800" />
        </div>

        {/* Copyright */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm">
          <p className="text-gray-500">
            &copy; {new Date().getFullYear()} CertTracker. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="text-gray-500 hover:text-gray-300 transition-colors">Privacy</Link>
            <Link href="/terms" className="text-gray-500 hover:text-gray-300 transition-colors">Terms</Link>
            <Link href="/cookies" className="text-gray-500 hover:text-gray-300 transition-colors">Cookies</Link>
            <button type="button" onClick={reopenCookieChoices} className="text-gray-500 hover:text-gray-300 transition-colors">Cookie choices</button>
            <Link href="/security" className="text-gray-500 hover:text-gray-300 transition-colors">Security</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
