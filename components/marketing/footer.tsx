'use client'

import Link from 'next/link'
import { Shield, Mail } from 'lucide-react'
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

function FooterMailLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <a
        href={href}
        className="group flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-all duration-300"
      >
        <Mail className="h-4 w-4 text-gray-500 group-hover:text-blue-400 transition-colors duration-300" />
        {children}
      </a>
    </li>
  )
}

export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-6 gap-10">
          {/* Brand Section */}
          <ScrollReveal className="md:col-span-2 lg:col-span-2" variant="fade-up">
            <div className="flex items-center gap-2.5 mb-5">
              <Shield className="h-7 w-7 text-blue-400" />
              <span className="text-xl font-bold text-white">
                CertTracker
              </span>
            </div>
            <p className="text-sm max-w-md leading-relaxed text-gray-400">
              Simple certification tracking for regulated businesses.
              Never get fined for an expired certification again.
            </p>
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
              <ul className="space-y-2.5">
                <StaggerItem>
                  <FooterMailLink href="mailto:support@getcerttracker.com">
                    support@getcerttracker.com
                  </FooterMailLink>
                </StaggerItem>
                <StaggerItem>
                  <FooterLink href="/contact">Contact Us</FooterLink>
                </StaggerItem>
                <StaggerItem>
                  <FooterLink href="/about">About the Founder</FooterLink>
                </StaggerItem>
              </ul>
            </StaggerContainer>
          </ScrollReveal>
        </div>

        {/* Gradient Divider */}
        <div className="mt-12 mb-8">
          <div className="h-px bg-gray-800" />
        </div>

        {/* Copyright */}
        <div className="text-sm text-center">
          <p className="text-gray-500">
            &copy; {new Date().getFullYear()} CertTracker. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
