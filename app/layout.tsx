import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import CosmicBadge from '@/components/CosmicBadge'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'StudySphere AI - AI-Powered Study Management Platform',
  description: 'An innovative educational platform that combines AI-powered learning assistance with comprehensive parental oversight.',
  keywords: 'AI learning, study management, parental control, educational technology, student progress tracking',
  authors: [{ name: 'StudySphere AI' }],
  openGraph: {
    title: 'StudySphere AI - AI-Powered Study Management Platform',
    description: 'An innovative educational platform that combines AI-powered learning assistance with comprehensive parental oversight.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const bucketSlug = process.env.COSMIC_BUCKET_SLUG as string

  return (
    <html lang="en" className="h-full">
      <head>
        <script src="/dashboard-console-capture.js" />
      </head>
      <body className={`${inter.className} min-h-full flex flex-col bg-secondary-50`}>
        <Header />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
        <CosmicBadge bucketSlug={bucketSlug} />
      </body>
    </html>
  )
}