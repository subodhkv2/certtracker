import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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
  title: "CertTracker - Employee Certification Tracking for Regulated Industries",
  description: "Simple certification tracking for trucking, construction, healthcare, and food service. Never get fined for an expired certification again. Start your free trial.",
  icons: {
    icon: "/favicon.svg",
    apple: "/favicon.svg",
  },
  openGraph: {
    title: "CertTracker - Never Get Fined for an Expired Certification Again",
    description: "Simple certification tracking for trucking, construction, healthcare, and food service. Automatic reminders, audit-ready reports, 14-day free trial.",
    url: "https://getcerttracker.com",
    siteName: "CertTracker",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "CertTracker - Never Get Fined for an Expired Certification Again",
    description: "Simple certification tracking for regulated businesses. Automatic reminders, audit-ready reports. Start free.",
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
              "description": "Employee certification tracking software for regulated industries. Automatic expiry reminders and audit-ready compliance reports.",
              "offers": {
                "@type": "AggregateOffer",
                "lowPrice": "49",
                "highPrice": "149",
                "priceCurrency": "USD",
                "offerCount": "3"
              },
              "provider": {
                "@type": "Organization",
                "name": "CertTracker",
                "url": "https://getcerttracker.com",
                "address": {
                  "@type": "PostalAddress",
                  "addressRegion": "CA",
                  "addressCountry": "US"
                }
              }
            })
          }}
        />
        {children}
      </body>
    </html>
  );
}
