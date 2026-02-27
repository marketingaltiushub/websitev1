import type { Metadata, Viewport } from 'next'
import { Manrope } from 'next/font/google'
import './globals.css'

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-manrope',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'AltiusHub — AI-powered Pharma Supply Chain Integrity Platform',
  description:
    'With AltiusHub, experience modular deployment, flexible pricing, and dedicated implementation support for faster time-to-market in pharma supply chain serialization and compliance.',
  openGraph: {
    title: 'AltiusHub — AI-powered Pharma Supply Chain Integrity Platform',
    description:
      'With AltiusHub, experience modular deployment, flexible pricing, and dedicated implementation support for faster time-to-market.',
    type: 'website',
    siteName: 'AltiusHub',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={manrope.variable}>
      <body className="bg-white font-manrope antialiased">{children}</body>
    </html>
  )
}
