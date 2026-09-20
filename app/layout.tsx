import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { GoogleAnalytics } from "@/components/analytics";
import { ThemeProvider } from "@/components/theme-provider";
import { Toaster } from "sonner";
import { CertTrackerGuide } from "@/components/certtracker-guide";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://getcerttracker.com"),
  title: "CertTracker - Employee Certification Tracking Software",
  description: "Track employee certifications, required training, classes, renewals, and audit-ready compliance records in one place.",
  icons: {
    icon: "/favicon.svg",
    apple: "/apple-icon",
  },
  openGraph: {
    title: "CertTracker - Never Get Fined for an Expired Certification Again",
    description: "Certification tracking for regulated businesses. Automatic reminders, audit-ready reports. Try free for 14 days.",
    url: "https://getcerttracker.com",
    siteName: "CertTracker",
    type: "website",
    images: [{ url: "https://getcerttracker.com/opengraph-image", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "CertTracker - Never Get Fined for an Expired Certification Again",
    description: "Certification tracking for regulated businesses. Automatic reminders, audit-ready reports. Try free at getcerttracker.com.",
    images: ["https://getcerttracker.com/opengraph-image"],
  },
  alternates: {
    canonical: "https://getcerttracker.com",
  },
  keywords: ['certification tracking software', 'employee certification management', 'compliance tracking', 'expiry reminders', 'audit-ready reports'],
  verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ? {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
    other: process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION ? {
      'msvalidate.01': process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION,
    } : undefined,
  } : undefined,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-white dark:bg-slate-950 text-gray-900 dark:text-gray-100 transition-colors duration-300">
        <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-blue-600 focus:text-white focus:rounded-lg focus:outline-none">
          Skip to main content
        </a>
        <ThemeProvider>
        <GoogleAnalytics />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              "name": "CertTracker",
              "url": "https://getcerttracker.com",
              "potentialAction": {
                "@type": "SearchAction",
                "target": "https://getcerttracker.com/blog?q={search_term_string}",
                "query-input": "required name=search_term_string"
              }
            })
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              "name": "CertTracker",
              "url": "https://getcerttracker.com",
              "logo": "https://getcerttracker.com/email-logo.png",
              "description": "Employee certification tracking software for regulated industries. Automatic expiry reminders, document storage, and audit-ready compliance reports.",
              "email": "support@getcerttracker.com",
              "founder": [
                { "@type": "Person", "name": "Subodh Kumar" },
                { "@type": "Person", "name": "Shubham Singh" }
              ],
              "sameAs": [
                "https://www.linkedin.com/company/getcerttracker/"
              ]
            })
          }}
        />
        {children}
        <CertTrackerGuide />
        <Toaster richColors position="top-right" theme="system" />
        </ThemeProvider>
      </body>
    </html>
  );
}
