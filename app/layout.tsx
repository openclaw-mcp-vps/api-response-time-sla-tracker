import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'API SLA Tracker — Monitor Response Times & SLA Violations',
  description: 'Track API response times and SLA violations with automated alerts. Built for API product managers and DevOps engineers.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="aad29077-ea8b-4c06-9c83-7a138ba3c109"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
