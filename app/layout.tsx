import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { GoogleAnalytics } from "@/components/analytics";
import { ThemeProvider } from "@/components/theme-provider";
import { Toaster } from "sonner";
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
  description: "Simple certification tracking for regulated businesses. Track certifications, get automatic expiry reminders, and generate audit-ready reports. Try free for 14 days.",
  icons: {
    icon: "/icon.svg",
    apple: "/apple-icon",
  },
  openGraph: {
    title: "CertTracker - Never Get Fined for an Expired Certification Again",
    description: "Certification tracking for regulated businesses. Automatic reminders, audit-ready reports. Try free for 14 days.",
    url: "https://getcerttracker.com",
    siteName: "CertTracker",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "CertTracker - Never Get Fined for an Expired Certification Again",
    description: "Certification tracking for regulated businesses. Automatic reminders, audit-ready reports. Try free at getcerttracker.com.",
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
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-white dark:bg-slate-950 text-gray-900 dark:text-gray-100 transition-colors duration-300">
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
                "url": "https://getcerttracker.com"
              },
              "availableOnDevice": "DesktopWebApp",
              "countriesSupported": "Worldwide"
            })
          }}
        />
        {children}
        <Toaster richColors position="top-right" theme="system" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              var Tawk_API=Tawk_API||{}, Tawk_LoadStart=new Date();
              (function(){
                var s1=document.createElement("script"),s0=document.getElementsByTagName("script")[0];
                s1.async=true;
                s1.src='https://embed.tawk.to/6a27d909135ef41c3064bf95/1jqlqfkb0';
                s1.charset='UTF-8';
                s1.setAttribute('crossorigin','*');
                s0.parentNode.insertBefore(s1,s0);
              })();
            `,
          }}
        />
        </ThemeProvider>
      </body>
    </html>
  );
}
