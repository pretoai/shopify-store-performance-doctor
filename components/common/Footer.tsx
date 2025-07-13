// components/common/Footer.tsx
import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-gray-900">
      <div className="mx-auto max-w-7xl px-6 py-12 md:flex md:items-center md:justify-between lg:px-8">
        <div className="flex justify-center space-x-6 md:order-2">
          <Link href="/pricing" className="text-gray-400 hover:text-gray-300">
            Pricing
          </Link>
          <Link href="/demo" className="text-gray-400 hover:text-gray-300">
            Demo
          </Link>
          <Link href="/audit" className="text-gray-400 hover:text-gray-300">
            Free Audit
          </Link>
          <Link href="/privacy" className="text-gray-400 hover:text-gray-300">
            Privacy
          </Link>
          <Link href="/terms" className="text-gray-400 hover:text-gray-300">
            Terms
          </Link>
        </div>
        <div className="mt-8 md:order-1 md:mt-0">
          <div className="flex items-center justify-center md:justify-start">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center mr-2">
              <span className="text-white font-bold text-sm">SD</span>
            </div>
            <span className="text-white font-semibold">Store Performance Doctor</span>
          </div>
          <p className="text-center text-xs leading-5 text-gray-400 mt-2 md:text-left">
            &copy; 2024 Store Performance Doctor. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}