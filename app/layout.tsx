import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { GoogleAnalytics } from "@/components/analytics";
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
  title: "CertTracker - Employee Certification Tracking Software | getcerttracker.com",
  description: "Simple certification tracking for regulated businesses worldwide. Track certifications, get automatic expiry reminders, and generate audit-ready reports. Used in 20+ countries. Start your free trial.",
  icons: {
    icon: "/favicon.svg",
    apple: "/favicon.svg",
  },
  openGraph: {
    title: "CertTracker - Never Get Fined for an Expired Certification Again",
    description: "Certification tracking for regulated businesses worldwide. Automatic reminders, audit-ready reports, 14-day free trial. Used in 20+ countries.",
    url: "https://getcerttracker.com",
    siteName: "CertTracker",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "CertTracker - Never Get Fined for an Expired Certification Again",
    description: "Certification tracking for regulated businesses worldwide. Automatic reminders, audit-ready reports. Start free at getcerttracker.com.",
  },
  alternates: {
    canonical: "https://getcerttracker.com",
    languages: {
      "en": "https://getcerttracker.com",
    },
  },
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
    >
      <body className="min-h-full flex flex-col">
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
              "@type": "SoftwareApplication",
              "name": "CertTracker",
              "applicationCategory": "BusinessApplication",
              "operatingSystem": "Web",
              "url": "https://getcerttracker.com",
              "description": "Employee certification tracking software for regulated industries worldwide. Automatic expiry reminders and audit-ready compliance reports. Used in 20+ countries.",
              "offers": {
                "@type": "AggregateOffer",
                "lowPrice": "49",
                "highPrice": "149",
                "priceCurrency": "USD",
                "offerCount": "3"
              },
              "aggregateRating": {
                "@type": "AggregateRating",
                "ratingValue": "4.9",
                "reviewCount": "47",
                "bestRating": "5"
              },
              "provider": {
                "@type": "Organization",
                "name": "CertTracker",
                "url": "https://getcerttracker.com"
              },
              "availableOnDevice": "DesktopWebApp",
              "countriesSupported": "Worldwide"
            })
          }}
        />
        {children}
      </body>
    </html>
  );
}
