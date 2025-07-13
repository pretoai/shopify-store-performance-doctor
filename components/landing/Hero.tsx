// components/landing/Hero.tsx
import Link from 'next/link'
import { ArrowRightIcon, CheckCircleIcon } from '@heroicons/react/24/outline'

export default function Hero() {
  return (
    <div className="relative overflow-hidden bg-white">
      <div className="mx-auto max-w-7xl px-6 pb-32 pt-16 sm:pt-24 lg:px-8 lg:pt-32">
        <div className="mx-auto max-w-2xl gap-x-14 lg:mx-0 lg:flex lg:max-w-none lg:items-center">
          <div className="w-full max-w-xl lg:shrink-0 xl:max-w-2xl">
            <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl">
              Find Hidden Money in Your{' '}
              <span className="text-indigo-600">Shopify Store</span>
            </h1>
            <p className="relative mt-6 text-lg leading-8 text-gray-600 sm:max-w-md lg:max-w-none">
              Our AI doctor finds the 3-5 fixes that will actually make you money this month. 
              Takes 2 minutes to set up, saves 5 hours a week, and typically finds{' '}
              <span className="font-semibold text-gray-900">$500-2000 in lost monthly revenue.</span>
            </p>
            
            <div className="mt-10 flex items-center gap-x-6">
              <Link
                href="/audit"
                className="rounded-md bg-indigo-600 px-6 py-3 text-lg font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 transition-all"
              >
                Get Free Audit
              </Link>
              <Link
                href="/demo"
                className="text-lg font-semibold leading-6 text-gray-900 flex items-center hover:text-indigo-600 transition-colors"
              >
                Watch Demo <ArrowRightIcon className="inline h-4 w-4 ml-1" />
              </Link>
            </div>

            {/* Social Proof */}
            <div className="mt-8 flex items-center gap-x-8 text-sm text-gray-600">
              <div className="flex items-center gap-x-2">
                <CheckCircleIcon className="h-5 w-5 text-green-500" />
                <span>2,847 stores optimized</span>
              </div>
              <div className="flex items-center gap-x-2">
                <CheckCircleIcon className="h-5 w-5 text-green-500" />
                <span>67x average ROI</span>
              </div>
              <div className="flex items-center gap-x-2">
                <CheckCircleIcon className="h-5 w-5 text-green-500" />
                <span>4.9★ rating</span>
              </div>
            </div>

            {/* Trust Indicators */}
            <div className="mt-8 pt-8 border-t border-gray-200">
              <p className="text-sm text-gray-500 mb-4">Trusted by successful store owners:</p>
              <div className="flex items-center space-x-8 opacity-60">
                <div className="bg-gray-100 px-3 py-1 rounded text-xs font-medium">
                  Fashion Brand ($50K/mo)
                </div>
                <div className="bg-gray-100 px-3 py-1 rounded text-xs font-medium">
                  Electronics Store ($120K/mo)
                </div>
                <div className="bg-gray-100 px-3 py-1 rounded text-xs font-medium">
                  Home & Garden ($80K/mo)
                </div>
              </div>
            </div>
          </div>

          {/* Hero Image */}
          <div className="mt-14 flex justify-end gap-8 sm:-mt-44 sm:justify-start sm:pl-20 lg:mt-0 lg:pl-0">
            <div className="ml-auto w-44 flex-none space-y-8 pt-32 sm:ml-0 sm:pt-80 lg:order-last lg:pt-36 xl:order-none xl:pt-80">
              <div className="relative">
                <div className="aspect-[2/3] w-full rounded-xl bg-gradient-to-br from-indigo-50 to-indigo-100 shadow-lg flex items-center justify-center">
                  <div className="text-center p-4">
                    <div className="w-16 h-16 bg-green-500 rounded-full mx-auto mb-2 flex items-center justify-center">
                      <span className="text-white font-bold text-xl">87</span>
                    </div>
                    <p className="text-sm font-medium text-gray-700">Health Score</p>
                    <p className="text-xs text-gray-500 mt-1">Mobile Dashboard</p>
                  </div>
                </div>
                <div className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-inset ring-gray-900/10" />
              </div>
            </div>
            <div className="mr-auto w-44 flex-none space-y-8 sm:mr-0 sm:pt-52 lg:pt-36">
              <div className="relative">
                <div className="aspect-[2/3] w-full rounded-xl bg-gradient-to-br from-red-50 to-orange-100 shadow-lg flex items-center justify-center">
                  <div className="text-center p-4">
                    <div className="text-2xl font-bold text-red-600 mb-1">$1,247</div>
                    <p className="text-sm font-medium text-gray-700">Monthly Revenue</p>
                    <p className="text-xs text-gray-500 mt-1">Found in Issues</p>
                  </div>
                </div>
                <div className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-inset ring-gray-900/10" />
              </div>
              <div className="relative">
                <div className="aspect-[2/3] w-full rounded-xl bg-gradient-to-br from-blue-50 to-blue-100 shadow-lg flex items-center justify-center">
                  <div className="text-center p-4">
                    <div className="w-12 h-12 bg-blue-500 rounded mx-auto mb-2 flex items-center justify-center">
                      <span className="text-white text-xs">✓</span>
                    </div>
                    <p className="text-sm font-medium text-gray-700">One-Click Fix</p>
                    <p className="text-xs text-gray-500 mt-1">Ready to Paste</p>
                  </div>
                </div>
                <div className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-inset ring-gray-900/10" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}