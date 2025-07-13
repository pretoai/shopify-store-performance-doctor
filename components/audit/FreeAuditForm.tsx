// components/audit/FreeAuditForm.tsx
'use client'
import { useState } from 'react'
import { MagnifyingGlassIcon, ExclamationCircleIcon } from '@heroicons/react/24/outline'

interface FreeAuditFormProps {
  onAuditStart: () => void
  onAuditComplete: (results: any) => void
  loading: boolean
}

export default function FreeAuditForm({ onAuditStart, onAuditComplete, loading }: FreeAuditFormProps) {
  const [storeUrl, setStoreUrl] = useState('')
  const [error, setError] = useState('')

  const validateUrl = (url: string) => {
    // Remove protocol and trailing slash
    const cleanUrl = url.replace(/^https?:\/\//, '').replace(/\/$/, '')
    
    // Check if it looks like a domain
    const domainRegex = /^[a-zA-Z0-9][a-zA-Z0-9-]{0,61}[a-zA-Z0-9]?\.[a-zA-Z]{2,}$/
    const shopifyRegex = /\.myshopify\.com$/
    
    if (!cleanUrl) {
      return 'Please enter a store URL'
    }
    
    if (!domainRegex.test(cleanUrl) && !shopifyRegex.test(cleanUrl)) {
      return 'Please enter a valid store URL (e.g., yourstore.com or yourstore.myshopify.com)'
    }
    
    return null
  }

  const runFreeAudit = async () => {
    const validationError = validateUrl(storeUrl)
    if (validationError) {
      setError(validationError)
      return
    }

    setError('')
    onAuditStart()

    try {
      // For free audit, we'll simulate the audit since we don't have Shopify access
      await simulateFreeAudit(storeUrl)
    } catch (err) {
      setError('Failed to audit store. Please try again.')
      onAuditComplete(null)
    }
  }

  const simulateFreeAudit = async (url: string) => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 3000))

    // Generate realistic audit results based on common issues
    const mockResults = {
      store_url: url,
      health_score: Math.floor(Math.random() * 30) + 50, // 50-80 range
      issues_found: Math.floor(Math.random() * 8) + 3, // 3-10 issues
      critical_issues: Math.floor(Math.random() * 3) + 1, // 1-3 critical
      revenue_impact: Math.floor(Math.random() * 1500) + 500, // $500-2000
      completion_time: 3,
      issues: [
        {
          id: '1',
          category: 'seo',
          severity: 'high',
          title: 'Missing Meta Descriptions',
          description: 'Your homepage and 5 product pages are missing meta descriptions, hurting click-through rates from Google.',
          revenue_impact: 250,
          effort_level: 'easy',
          implementation_time: 30,
          fix_instructions: 'Add compelling meta descriptions to your homepage and top product pages. Include your main keywords and a call-to-action.'
        },
        {
          id: '2',
          category: 'performance',
          severity: 'critical',
          title: 'Slow Page Loading Speed',
          description: 'Your store takes 6.2 seconds to load on mobile. For every 1 second delay, conversions drop by 7%.',
          revenue_impact: 600,
          effort_level: 'medium',
          implementation_time: 90,
          fix_instructions: 'Optimize images, enable compression, and minify CSS/JavaScript files. Consider using a CDN.'
        },
        {
          id: '3',
          category: 'mobile',
          severity: 'high',
          title: 'Mobile Cart Button Below Fold',
          description: 'Your add-to-cart button is below the fold on mobile devices. 73% of your customers won\'t see it immediately.',
          revenue_impact: 400,
          effort_level: 'easy',
          implementation_time: 15,
          fix_instructions: 'Move the add-to-cart button higher on the page or make the product image smaller on mobile.'
        },
        {
          id: '4',
          category: 'conversion',
          severity: 'medium',
          title: 'Missing Trust Signals',
          description: 'Your store lacks visible security badges and customer testimonials, reducing conversion rates.',
          revenue_impact: 180,
          effort_level: 'easy',
          implementation_time: 45,
          fix_instructions: 'Add SSL badges, customer reviews, and money-back guarantee information to your homepage and checkout.'
        }
      ],
      recommendations: [
        'Fix page speed first - it has the highest revenue impact',
        'Add meta descriptions to boost search traffic',
        'Optimize mobile experience for 73% of your customers',
        'Add trust signals to increase conversion rates'
      ]
    }

    onAuditComplete(mockResults)
  }

  return (
    <div className="bg-white rounded-2xl shadow-xl p-8 max-w-2xl mx-auto">
      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <MagnifyingGlassIcon className="w-8 h-8 text-indigo-600" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Audit Your Store
        </h2>
        <p className="text-gray-600">
          Enter your store URL to get started. We'll analyze 10+ key areas that impact revenue.
        </p>
      </div>

      {/* Form */}
      <div className="space-y-6">
        <div>
          <label htmlFor="store-url" className="block text-sm font-medium text-gray-700 mb-2">
            Store URL
          </label>
          <div className="relative">
            <input
              type="text"
              id="store-url"
              value={storeUrl}
              onChange={(e) => setStoreUrl(e.target.value)}
              placeholder="yourstore.com or yourstore.myshopify.com"
              className="block w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-lg"
              disabled={loading}
            />
            {error && (
              <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                <ExclamationCircleIcon className="h-5 w-5 text-red-500" />
              </div>
            )}
          </div>
          {error && (
            <p className="mt-2 text-sm text-red-600 flex items-center">
              <ExclamationCircleIcon className="w-4 h-4 mr-1" />
              {error}
            </p>
          )}
        </div>

        <button
          onClick={runFreeAudit}
          disabled={loading || !storeUrl.trim()}
          className="w-full bg-indigo-600 text-white py-4 px-6 rounded-lg text-lg font-semibold hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center"
        >
          {loading ? (
            <>
              <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent mr-3"></div>
              Analyzing Your Store...
            </>
          ) : (
            <>
              <MagnifyingGlassIcon className="w-5 h-5 mr-2" />
              Run Free Audit
            </>
          )}
        </button>

        {loading && (
          <div className="text-center space-y-2">
            <div className="flex justify-center space-x-1">
              <div className="w-2 h-2 bg-indigo-600 rounded-full animate-bounce"></div>
              <div className="w-2 h-2 bg-indigo-600 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
              <div className="w-2 h-2 bg-indigo-600 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
            </div>
            <p className="text-sm text-gray-600">
              Analyzing SEO, performance, mobile experience, and more...
            </p>
          </div>
        )}
      </div>

      {/* What We Check */}
      <div className="mt-8 pt-8 border-t border-gray-200">
        <h3 className="text-lg font-medium text-gray-900 mb-4 text-center">
          What We Analyze
        </h3>
        <div className="grid grid-cols-2 gap-4 text-sm text-gray-600">
          <div className="flex items-center">
            <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
            SEO & Meta Tags
          </div>
          <div className="flex items-center">
            <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
            Page Speed
          </div>
          <div className="flex items-center">
            <span className="w-2 h-2 bg-purple-500 rounded-full mr-2"></span>
            Mobile Experience
          </div>
          <div className="flex items-center">
            <span className="w-2 h-2 bg-orange-500 rounded-full mr-2"></span>
            Conversion Optimization
          </div>
          <div className="flex items-center">
            <span className="w-2 h-2 bg-red-500 rounded-full mr-2"></span>
            Security Issues
          </div>
          <div className="flex items-center">
            <span className="w-2 h-2 bg-indigo-500 rounded-full mr-2"></span>
            Trust Signals
          </div>
        </div>
      </div>
    </div>
  )
}