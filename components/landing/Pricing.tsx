'use client'

// components/landing/Pricing.tsx
import { CheckIcon } from '@heroicons/react/20/solid'
import Link from 'next/link'
import { useState } from 'react'
import ContactModal from '@/components/common/ContactModal'

const tiers = [
  {
    name: 'Free',
    id: 'free',
    href: '/audit',
    price: '$0',
    description: 'Perfect for trying out our audit system.',
    features: [
      '1 audit per month', 
      'Basic health check', 
      'Email reports', 
      'Mobile optimization tips',
      'SEO issue detection',
      'Performance analysis'
    ],
    mostPopular: false,
    buttonText: 'Start Free Audit',
    buttonStyle: 'text-indigo-600 ring-1 ring-inset ring-indigo-200 hover:ring-indigo-300'
  },
  {
    name: 'Pro',
    id: 'pro',
    href: '/api/auth/shopify',
    price: '$15',
    description: 'Everything you need to optimize your store.',
    features: [
      'Weekly automated audits',
      'AI-powered insights',
      'One-click fixes',
      'Revenue impact calculator',
      'Before/after screenshots',
      'Priority support',
      'All Free features included'
    ],
    mostPopular: true,
    buttonText: 'Start Free Trial',
    buttonStyle: 'bg-indigo-600 text-white shadow-sm hover:bg-indigo-500'
  },
  {
    name: 'Agency',
    id: 'agency',
    href: '/api/auth/shopify',
    price: '$49',
    description: 'Advanced features for agencies and multiple stores.',
    features: [
      'Everything in Pro',
      'Up to 10 stores',
      'White-label reports',
      'Advanced competitor analysis',
      'Phone support',
      'Custom branding'
    ],
    mostPopular: false,
    buttonText: 'Contact Sales',
    buttonStyle: 'text-indigo-600 ring-1 ring-inset ring-indigo-200 hover:ring-indigo-300'
  },
]

export default function Pricing() {
  const [showContactModal, setShowContactModal] = useState(false)

  const handleConnectStore = (e: React.MouseEvent) => {
    e.preventDefault()
    const shop = prompt('Enter your Shopify store URL (e.g., yourstore.myshopify.com):')
    if (shop) {
      const cleanShop = shop.replace(/^https?:\/\//, '').replace(/\/$/, '')
      window.location.href = `https://${cleanShop}/admin/oauth/authorize?client_id=${process.env.NEXT_PUBLIC_SHOPIFY_API_KEY || 'YOUR_CLIENT_ID'}&scope=read_products,read_themes,read_script_tags,read_content,read_orders,read_analytics&redirect_uri=https://fixnocode.com/api/auth/callback`
    }
  }

  const handleAgencyClick = (e: React.MouseEvent) => {
    e.preventDefault()
    setShowContactModal(true)
  }

  return (
    <div className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-base font-semibold leading-7 text-indigo-600">Pricing</h2>
          <p className="mt-2 text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
            Choose the right plan for you
          </p>
          <p className="mt-6 text-lg leading-8 text-gray-600">
            Start free, upgrade when you're ready. All plans include our core audit engine.
          </p>
        </div>
        
        <div className="isolate mx-auto mt-16 grid max-w-md grid-cols-1 gap-y-8 sm:mt-20 lg:mx-0 lg:max-w-none lg:grid-cols-3 lg:gap-x-8 lg:gap-y-0">
          {tiers.map((tier, tierIdx) => (
            <div
              key={tier.id}
              className={`flex flex-col justify-between rounded-3xl bg-white p-8 ring-1 xl:p-10 ${
                tier.mostPopular
                  ? 'ring-2 ring-indigo-600 relative'
                  : 'ring-gray-200'
              }`}
            >
              {tier.mostPopular && (
                <div className="absolute -top-5 left-0 right-0 mx-auto w-32 rounded-full bg-indigo-600 px-3 py-2 text-sm font-medium text-white text-center">
                  Most popular
                </div>
              )}
              
              <div>
                <div className="flex items-center justify-between gap-x-4">
                  <h3 className="text-lg font-semibold leading-8 text-gray-900">
                    {tier.name}
                  </h3>
                </div>
                <p className="mt-4 text-sm leading-6 text-gray-600">{tier.description}</p>
                <p className="mt-6 flex items-baseline gap-x-1">
                  <span className="text-4xl font-bold tracking-tight text-gray-900">{tier.price}</span>
                  <span className="text-sm font-semibold leading-6 text-gray-600">/month</span>
                </p>
                <ul role="list" className="mt-8 space-y-3 text-sm leading-6 text-gray-600">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex gap-x-3">
                      <CheckIcon className="h-6 w-5 flex-none text-indigo-600" aria-hidden="true" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
              
              {tier.id === 'free' ? (
                <Link
                  href={tier.href}
                  className={`mt-8 block rounded-md py-2 px-3 text-center text-sm font-semibold leading-6 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 ${tier.buttonStyle}`}
                >
                  {tier.buttonText}
                </Link>
              ) : tier.id === 'agency' ? (
                <button
                  onClick={handleAgencyClick}
                  className={`mt-8 block rounded-md py-2 px-3 text-center text-sm font-semibold leading-6 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 ${tier.buttonStyle}`}
                >
                  {tier.buttonText}
                </button>
              ) : (
                <button
                  onClick={handleConnectStore}
                  className={`mt-8 block rounded-md py-2 px-3 text-center text-sm font-semibold leading-6 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 ${tier.buttonStyle}`}
                >
                  {tier.buttonText}
                </button>
              )}
            </div>
          ))}
        </div>

        {/* Money Back Guarantee */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-x-2 rounded-full border border-green-200 bg-green-50 px-4 py-2 text-sm font-medium text-green-800">
            <CheckIcon className="h-4 w-4" />
            30-day money-back guarantee
          </div>
          <p className="mt-4 text-sm text-gray-600">
            If our audit doesn't find at least $100 in monthly revenue opportunities, we'll refund your money.
          </p>
        </div>
      </div>

      {/* Contact Modal */}
      <ContactModal 
        isOpen={showContactModal} 
        onClose={() => setShowContactModal(false)} 
      />
    </div>
  )
}