'use client'
import { useState } from 'react'
import Link from 'next/link'
import { ArrowLeftIcon, PlayIcon, CheckCircleIcon } from '@heroicons/react/24/outline'

export default function DemoPage() {
  const [isPlaying, setIsPlaying] = useState(false)

  const demoSteps = [
    {
      title: "Connect Your Store",
      description: "One-click Shopify integration takes 30 seconds",
      time: "0:30"
    },
    {
      title: "AI Analysis",
      description: "Our AI scans your store for revenue opportunities",
      time: "1:15"
    },
    {
      title: "Get Actionable Results",
      description: "Receive 3-5 specific fixes with exact implementation steps",
      time: "2:00"
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link 
              href="/"
              className="flex items-center text-gray-600 hover:text-gray-900 transition-colors"
            >
              <ArrowLeftIcon className="h-5 w-5 mr-2" />
              Back to Home
            </Link>
            <div className="text-sm text-gray-500">
              Demo • 2 min read
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            See How It Works
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Watch how our AI doctor finds hidden revenue in your Shopify store in under 2 minutes
          </p>
        </div>

        {/* Video Demo Section */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden mb-12">
          <div className="aspect-video bg-gradient-to-br from-indigo-50 to-indigo-100 relative">
            {!isPlaying ? (
              <div className="absolute inset-0 flex items-center justify-center">
                <button
                  onClick={() => setIsPlaying(true)}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-full p-6 transition-all transform hover:scale-110"
                >
                  <PlayIcon className="h-12 w-12" />
                </button>
              </div>
            ) : (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-700 mb-2">Demo Video</div>
                  <div className="text-gray-500">Video would play here</div>
                </div>
              </div>
            )}
          </div>
          <div className="p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Complete Store Analysis Demo
            </h3>
            <p className="text-gray-600">
              See how we analyze a real Shopify store and find $1,247 in monthly revenue opportunities
            </p>
          </div>
        </div>

        {/* Step-by-Step Process */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">
            How It Works
          </h2>
          <div className="space-y-8">
            {demoSteps.map((step, index) => (
              <div key={index} className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <div className="w-8 h-8 bg-indigo-600 text-white rounded-full flex items-center justify-center text-sm font-semibold">
                    {index + 1}
                  </div>
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-gray-900">{step.title}</h3>
                    <span className="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded">
                      {step.time}
                    </span>
                  </div>
                  <p className="text-gray-600 mt-1">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Results Preview */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            What You'll Get
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center p-6 bg-gradient-to-br from-green-50 to-green-100 rounded-xl">
              <div className="w-16 h-16 bg-green-500 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-white font-bold text-xl">87</span>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Health Score</h3>
              <p className="text-sm text-gray-600">Overall store performance rating</p>
            </div>
            <div className="text-center p-6 bg-gradient-to-br from-red-50 to-orange-100 rounded-xl">
              <div className="text-3xl font-bold text-red-600 mb-4">$1,247</div>
              <h3 className="font-semibold text-gray-900 mb-2">Monthly Revenue</h3>
              <p className="text-sm text-gray-600">Found in optimization opportunities</p>
            </div>
            <div className="text-center p-6 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl">
              <div className="w-16 h-16 bg-blue-500 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-white font-bold text-xl">5</span>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Actionable Fixes</h3>
              <p className="text-sm text-gray-600">Ready-to-implement solutions</p>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-indigo-600 to-indigo-700 rounded-2xl p-8 text-center text-white">
          <h2 className="text-2xl font-bold mb-4">
            Ready to Find Your Hidden Revenue?
          </h2>
          <p className="text-indigo-100 mb-6 max-w-2xl mx-auto">
            Join 2,847+ store owners who've discovered an average of $1,247 in monthly revenue opportunities
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/audit"
              className="bg-white text-indigo-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-50 transition-colors"
            >
              Get Free Audit
            </Link>
            <Link
              href="/pricing"
              className="border border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-indigo-600 transition-colors"
            >
              View Pricing
            </Link>
          </div>
        </div>

        {/* Social Proof */}
        <div className="mt-12 text-center">
          <div className="flex items-center justify-center space-x-8 text-sm text-gray-500">
            <div className="flex items-center space-x-2">
              <CheckCircleIcon className="h-5 w-5 text-green-500" />
              <span>2,847 stores optimized</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircleIcon className="h-5 w-5 text-green-500" />
              <span>67x average ROI</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircleIcon className="h-5 w-5 text-green-500" />
              <span>4.9★ rating</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
} 