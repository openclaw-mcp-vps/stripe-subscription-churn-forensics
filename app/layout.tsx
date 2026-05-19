import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Churn Forensics — Analyze Why Customers Cancel Stripe Subscriptions',
  description: 'Connect Stripe webhooks to analyze cancellation patterns, failed payments, and customer behavior before churn. Built for SaaS founders and growth teams.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="f8fae453-a218-4c2d-ae23-7dfedbaa4300"></script>
      </head>
      <body style={{ backgroundColor: '#0d1117', color: '#c9d1d9', fontFamily: 'system-ui, -apple-system, sans-serif' }}>
        {children}
      </body>
    </html>
  )
}
