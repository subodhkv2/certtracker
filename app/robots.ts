import type { MetadataRoute } from 'next'

// AI search / answer-engine crawlers are explicitly allowed so CertTracker
// can be cited by ChatGPT, Gemini, Perplexity and other AI answer engines.
// The /api/ and /upload paths stay disallowed for every crawler.
const aiCrawlers = [
  'GPTBot',
  'ChatGPT-User',
  'OAI-SearchBot',
  'ClaudeBot',
  'Claude-Web',
  'PerplexityBot',
  'Google-Extended',
  'CCBot',
  'Meta-ExternalAgent',
  'Applebot-Extended',
  'DuckAssistBot',
  'cohere-ai',
  'YouBot',
]

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      ...aiCrawlers.map((userAgent) => ({
        userAgent,
        allow: '/',
        disallow: ['/api/', '/upload'],
      })),
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/', '/upload'],
      },
    ],
    sitemap: 'https://getcerttracker.com/sitemap.xml',
  }
}
