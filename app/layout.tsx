import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Cormorant_Garamond, Inter } from 'next/font/google'
import './globals.css'

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-serif-var',
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans-var',
})

export const metadata: Metadata = {
  title: 'IVORY — Dentistry, perfected.',
  description:
    'Modern dentistry. Timeless perfection. Experience world-class dental care at IVORY.',
  generator: 'v0.app',
}

export const viewport: Viewport = {
  themeColor: '#151310',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`bg-background ${cormorant.variable} ${inter.variable}`}>
      <body className="antialiased" suppressHydrationWarning>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
