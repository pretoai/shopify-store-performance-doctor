// app/page.tsx
import Hero from '@/components/landing/Hero'
import Features from '@/components/landing/Features';
import Pricing from '@/components/landing/Pricing';
import Navigation from '@/components/common/Navigation';
import Footer from '@/components/common/Footer';
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';

export default function Home() {
  return (
    <main className="min-h-screen">
      <SpeedInsights />
      <Analytics />
      <Navigation />
      <Hero />
      <Features />
      <Pricing />
      <Footer />
    </main>
  )
}