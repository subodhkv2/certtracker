'use client'

import { useEffect, useRef, useState } from 'react'
import Script from 'next/script'
import { usePathname } from 'next/navigation'

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void
  }
}

export function GoogleAnalytics() {
  const gaId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID
  const pathname = usePathname()
  const initialPage = useRef(true)
  const [hasConsent, setHasConsent] = useState(false)

  useEffect(() => {
    const updateConsent = () => setHasConsent(window.localStorage.getItem('certtracker-cookie-consent') === 'analytics')
    updateConsent()
    window.addEventListener('certtracker-consent-updated', updateConsent)
    return () => window.removeEventListener('certtracker-consent-updated', updateConsent)
  }, [])

  useEffect(() => {
    if (!hasConsent || initialPage.current) {
      initialPage.current = false
      return
    }

    window.gtag?.('config', gaId, {
      page_path: pathname,
      page_location: window.location.href,
    })
  }, [gaId, hasConsent, pathname])

  if (!gaId || !hasConsent) return null

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
        strategy="afterInteractive"
      />
      <Script id="ga4-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${gaId}');
        `}
      </Script>
    </>
  )
}
