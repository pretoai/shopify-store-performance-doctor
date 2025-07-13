// app/page.tsx
import Hero from '@/components/landing/Hero'
import Features from '@/components/landing/Features';
import Pricing from '@/components/landing/Pricing';
import Navigation from '@/components/common/Navigation';
import Footer from '@/components/common/Footer';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <Hero />
      <Features />
      <Pricing />
      <Footer />
    </main>
  )
}