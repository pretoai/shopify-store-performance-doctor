'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { 
  BuildingStorefrontIcon, 
  ArrowRightIcon,
  CheckCircleIcon,
  ChartBarIcon,
  CogIcon,
  DocumentTextIcon
} from '@heroicons/react/24/outline'

export default function ConnectPage() {
  const [shop, setShop] = useState('')
  const [isConnecting, setIsConnecting] = useState(false)
  const router = useRouter()

  const handleConnectStore = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!shop.trim()) return

    setIsConnecting(true)
    
    try {
      const cleanShop = shop.replace(/^https?:\/\//, '').replace(/\/$/, '')
      const authUrl = `https://${cleanShop}/admin/oauth/authorize?` + new URLSearchParams({
        client_id: process.env.NEXT_PUBLIC_SHOPIFY_API_KEY!,
        scope: 'read_products,read_themes,read_script_tags,read_content,read_orders,read_analytics',
        redirect_uri: `${process.env.NEXT_PUBLIC_APP_URL}/api/auth/callback`,
        state: 'nonce',
      }).toString()

      window.location.href = authUrl
    } catch (error) {
      console.error('Error connecting store:', error)
      setIsConnecting(false)
    }
  }

  const features = [
    {
      icon: ChartBarIcon,
      title: 'Performance Analysis',
      description: 'Get detailed insights into your store\'s performance and optimization opportunities.'
    },
    {
      icon: DocumentTextIcon,
      title: 'Comprehensive Reports',
      description: 'Receive detailed reports with actionable recommendations to improve your store.'
    },
    {
      icon: CogIcon,
      title: 'One-Click Fixes',
      description: 'Implement suggested improvements with our automated optimization tools.'
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <div className="mx-auto h-24 w-24 bg-indigo-100 rounded-full flex items-center justify-center mb-6">
            <BuildingStorefrontIcon className="h-12 w-12 text-indigo-600" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Connect Your Shopify Store
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Connect your store to start optimizing performance, increasing conversions, and boosting revenue.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Connect Form */}
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-6">
              Connect Your Store
            </h2>
            
            <form onSubmit={handleConnectStore} className="space-y-6">
              <div>
                <label htmlFor="shop" className="block text-sm font-medium text-gray-700 mb-2">
                  Shopify Store URL
                </label>
                <div className="relative">
                  <input
                    type="text"
                    id="shop"
                    value={shop}
                    onChange={(e) => setShop(e.target.value)}
                    placeholder="yourstore.myshopify.com"
                    className="w-full px-4 py-3 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                    required
                  />
                </div>
                <p className="mt-2 text-sm text-gray-500">
                  Enter your Shopify store URL (e.g., mystore.myshopify.com)
                </p>
              </div>

              <button
                type="submit"
                disabled={isConnecting || !shop.trim()}
                className="w-full bg-indigo-600 text-white py-3 px-4 rounded-md font-medium hover:bg-indigo-700 disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center justify-center"
              >
                {isConnecting ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                    Connecting...
                  </>
                ) : (
                  <>
                    Connect Store
                    <ArrowRightIcon className="ml-2 h-5 w-5" />
                  </>
                )}
              </button>
            </form>

            <div className="mt-6 p-4 bg-blue-50 rounded-md">
              <div className="flex">
                <CheckCircleIcon className="h-5 w-5 text-blue-600 mt-0.5" />
                <div className="ml-3">
                  <h3 className="text-sm font-medium text-blue-800">
                    Secure Connection
                  </h3>
                  <p className="text-sm text-blue-700 mt-1">
                    We use Shopify's official OAuth to securely connect to your store. We only access the data needed to provide our services.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Features */}
          <div className="space-y-6">
            <h2 className="text-2xl font-semibold text-gray-900">
              What You'll Get
            </h2>
            
            <div className="space-y-6">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start">
                  <div className="flex-shrink-0">
                    <feature.icon className="h-8 w-8 text-indigo-600" />
                  </div>
                  <div className="ml-4">
                    <h3 className="text-lg font-medium text-gray-900">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600 mt-1">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Start Your Free Trial
              </h3>
              <p className="text-gray-600 mb-4">
                Get your first audit completely free. No credit card required.
              </p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-center">
                  <CheckCircleIcon className="h-4 w-4 text-green-500 mr-2" />
                  Free performance audit
                </li>
                <li className="flex items-center">
                  <CheckCircleIcon className="h-4 w-4 text-green-500 mr-2" />
                  Detailed optimization report
                </li>
                <li className="flex items-center">
                  <CheckCircleIcon className="h-4 w-4 text-green-500 mr-2" />
                  Revenue impact analysis
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
} 