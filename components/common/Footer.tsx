// components/common/Footer.tsx
import Link from 'next/link'
import Image from 'next/image'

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
          <Link href="/refund" className="text-gray-400 hover:text-gray-300">
            Refund
          </Link>
        </div>
        <div className="mt-8 md:order-1 md:mt-0">
          <div className="flex items-center justify-center md:justify-start">
            <Image src="/logo.svg" alt="Fix no code - Store Performance Doctor" width={40} height={40} className="h-10 w-auto" />
          </div>
          <p className="text-center text-xs leading-5 text-gray-400 mt-2 md:text-left">
            &copy; 2025 Fix no code - Store Performance Doctor. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}