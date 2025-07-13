// app/layout.tsx
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Fix no code - Store Performance Doctor - Find Hidden Revenue in Your Shopify Store',
  description: 'AI-powered Shopify store audits that find $500-2000 in lost monthly revenue. Get actionable insights in plain English with one-click fixes.',
  keywords: 'Shopify audit, store optimization, conversion rate, SEO, performance, mobile optimization',
  icons: {
    icon: '/icon.svg',
  },
  openGraph: {
    title: 'Fix no code - Store Performance Doctor - Find Hidden Revenue',
    description: 'AI-powered Shopify store audits that find $500-2000 in lost monthly revenue',
    url: 'https://fixnocode.com',
    siteName: 'Fix no code - Store Performance Doctor',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Fix no code - Store Performance Doctor - Find Hidden Revenue',
    description: 'AI-powered Shopify store audits that find $500-2000 in lost monthly revenue',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <div className="min-h-screen bg-gray-50">
          {children}
        </div>
      </body>
    </html>
  )
}