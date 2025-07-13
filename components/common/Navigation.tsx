'use client'

// components/common/Navigation.tsx
import Link from 'next/link'

export default function Navigation() {
  const handleConnectStore = (e: React.MouseEvent) => {
    e.preventDefault()
    const shop = prompt('Enter your Shopify store URL (e.g., yourstore.myshopify.com):')
    if (shop) {
      const cleanShop = shop.replace(/^https?:\/\//, '').replace(/\/$/, '')
      window.location.href = `https://${cleanShop}/admin/oauth/authorize?client_id=${process.env.NEXT_PUBLIC_SHOPIFY_API_KEY || 'YOUR_CLIENT_ID'}&scope=read_products,read_themes,read_script_tags,read_content,read_orders,read_analytics&redirect_uri=https://fixnocode.com/api/auth/callback`
    }
  }

  return (
    <nav className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">SD</span>
              </div>
              <span className="text-xl font-bold text-gray-900">Store Performance Doctor</span>
            </Link>
          </div>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/demo" className="text-gray-600 hover:text-gray-900 transition-colors">
              Demo
            </Link>
            <Link href="/pricing" className="text-gray-600 hover:text-gray-900 transition-colors">
              Pricing
            </Link>
            <Link href="/audit" className="text-gray-600 hover:text-gray-900 transition-colors">
              Free Audit
            </Link>
          </div>

          {/* CTA Buttons */}
          <div className="flex items-center space-x-4">
            <Link
              href="/audit"
              className="hidden sm:inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-indigo-600 bg-indigo-50 hover:bg-indigo-100 transition-colors"
            >
              Free Audit
            </Link>
            <button
              onClick={handleConnectStore}
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 transition-colors"
            >
              Connect Store
            </button>
          </div>
        </div>
      </div>
    </nav>
  )
}