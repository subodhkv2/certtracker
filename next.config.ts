import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-XSS-Protection", value: "1; mode=block" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
          {
            key: "Strict-Transport-Security",
            value: "max-age=31536000; includeSubDomains",
          },
        ],
      },
      {
        source: "/:path*.(svg|jpg|jpeg|png|webp|ico|woff2)",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: '/refund',
        destination: '/refund-policy',
        permanent: true,
      },
      {
        // 404 in Search Console (first detected 7 Nov 2026) — the CDL blog
        // post linked to this slug; the real certification slug is 'cdl'.
        source: '/certification-types/cdl-class-a',
        destination: '/certification-types/cdl',
        permanent: true,
      },
      {
        // 404 in Search Console (crawled 20 Sep 2026, now gone from repo) —
        // send it to the nearest live OSHA page instead of a dead end.
        source: '/blog/osha-cert-requirements-construction',
        destination: '/construction/osha-10-card-tracking',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
