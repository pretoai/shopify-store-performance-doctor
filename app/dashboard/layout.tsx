// app/dashboard/layout.tsx
'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { useSearchParams, usePathname, useRouter } from 'next/navigation'
import {
  ChartBarIcon,
  DocumentTextIcon,
  CogIcon,
  HomeIcon,
  Bars3Icon,
  XMarkIcon
} from '@heroicons/react/24/outline'
import AuditModal from '@/components/dashboard/AuditModal'
import { useShop } from '@/lib/hooks/useShop'

export const dynamic = 'force-dynamic'

const navigation = [
  { name: 'Overview', href: '/dashboard', icon: HomeIcon },
  { name: 'Reports', href: '/dashboard/reports', icon: DocumentTextIcon },
  { name: 'Settings', href: '/dashboard/settings', icon: CogIcon },
]

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [isAuditModalOpen, setIsAuditModalOpen] = useState(false)
  const searchParams = useSearchParams()
  const pathname = usePathname()
  const router = useRouter()
  const { shop, saveShop, loading } = useShop()
  const urlShop = searchParams.get('shop')
  const authSuccess = searchParams.get('auth') === 'success'

  // Handle shop parameter from URL and save to localStorage
  useEffect(() => {
    if (urlShop && authSuccess) {
      saveShop(urlShop)
      // Remove shop parameter from URL
      const newUrl = new URL(window.location.href)
      newUrl.searchParams.delete('shop')
      newUrl.searchParams.delete('auth')
      router.replace(newUrl.pathname + newUrl.search)
    }
  }, [urlShop, authSuccess, saveShop, router])

  // Redirect to connect page if no shop is connected
  useEffect(() => {
    if (!loading && !shop) {
      router.push('/connect')
    }
  }, [shop, loading, router])

  useEffect(() => {
    const handleOpenAuditModal = () => {
      setIsAuditModalOpen(true)
    }

    window.addEventListener('openAuditModal', handleOpenAuditModal)
    
    return () => {
      window.removeEventListener('openAuditModal', handleOpenAuditModal)
    }
  }, [])

  const openAuditModal = () => {
    setIsAuditModalOpen(true)
  }

  const closeAuditModal = () => {
    setIsAuditModalOpen(false)
  }

  const handleAuditComplete = async (results: any) => {
    // Refresh the page to show updated data
    window.location.reload()
  }

  const isActive = (href: string) => {
    if (href === '/dashboard') {
      return pathname === '/dashboard'
    }
    return pathname.startsWith(href)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Mobile sidebar */}
      <div className={`relative z-50 lg:hidden ${sidebarOpen ? 'block' : 'hidden'}`}>
        <div className="fixed inset-0 bg-gray-900/80" onClick={() => setSidebarOpen(false)} />
        <div className="fixed inset-0 flex">
          <div className="relative mr-16 flex w-full max-w-xs flex-1">
            <div className="absolute left-full top-0 flex w-16 justify-center pt-5">
              <button type="button" className="-m-2.5 p-2.5" onClick={() => setSidebarOpen(false)}>
                <XMarkIcon className="h-6 w-6 text-white" />
              </button>
            </div>
            <div className="flex grow flex-col gap-y-5 overflow-y-auto bg-white px-6 pb-2">
              <div className="flex h-16 shrink-0 items-center">
                <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center mr-2">
                  <span className="text-white font-bold text-sm">SD</span>
                </div>
                <span className="text-lg font-semibold">Store Doctor</span>
              </div>
              <nav className="flex flex-1 flex-col">
                <ul role="list" className="flex flex-1 flex-col gap-y-7">
                  <li>
                    <ul role="list" className="-mx-2 space-y-1">
                      {navigation.map((item) => {
                        const active = isActive(item.href)
                        return (
                          <li key={item.name}>
                            <Link
                              href={item.href}
                              className={`group flex gap-x-3 rounded-md p-2 text-sm leading-6 font-semibold ${
                                active
                                  ? 'bg-indigo-50 text-indigo-600'
                                  : 'text-gray-700 hover:text-indigo-600 hover:bg-gray-50'
                              }`}
                            >
                              <item.icon className={`h-6 w-6 shrink-0 ${
                                active ? 'text-indigo-600' : ''
                              }`} />
                              {item.name}
                            </Link>
                          </li>
                        )
                      })}
                    </ul>
                  </li>
                </ul>
              </nav>
            </div>
          </div>
        </div>
      </div>

      {/* Desktop sidebar */}
      <div className="hidden lg:fixed lg:inset-y-0 lg:z-50 lg:flex lg:w-72 lg:flex-col">
        <div className="flex grow flex-col gap-y-5 overflow-y-auto border-r border-gray-200 bg-white px-6">
          <div className="flex h-16 shrink-0 items-center">
            <Image src="/logo.svg" alt="Fix no code - Store Performance Doctor" width={40} height={40} className="h-10 w-auto" />
          </div>
          <nav className="flex flex-1 flex-col">
            <ul role="list" className="flex flex-1 flex-col gap-y-7">
              <li>
                <ul role="list" className="-mx-2 space-y-1">
                  {navigation.map((item) => {
                    const active = isActive(item.href)
                    return (
                      <li key={item.name}>
                        <Link
                          href={item.href}
                          className={`group flex gap-x-3 rounded-md p-2 text-sm leading-6 font-semibold ${
                            active
                              ? 'bg-indigo-50 text-indigo-600'
                              : 'text-gray-700 hover:text-indigo-600 hover:bg-gray-50'
                          }`}
                        >
                          <item.icon className={`h-6 w-6 shrink-0 ${
                            active ? 'text-indigo-600' : ''
                          }`} />
                          {item.name}
                        </Link>
                      </li>
                    )
                  })}
                </ul>
              </li>
            </ul>
          </nav>
          
          {/* Store info */}
          {shop && (
            <div className="border-t border-gray-200 pt-4 pb-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center">
                      <ChartBarIcon className="w-5 h-5 text-gray-600" />
                    </div>
                  </div>
                  <div className="ml-3">
                    <p className="text-sm font-medium text-gray-900">{shop}</p>
                    <p className="text-xs text-gray-500">Connected Store</p>
                  </div>
                </div>
                <button
                  onClick={() => {
                    localStorage.removeItem('shop')
                    router.push('/connect')
                  }}
                  className="text-xs text-gray-500 hover:text-gray-700"
                >
                  Disconnect
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Main content */}
      <div className="lg:pl-72">
        {/* Top bar */}
        <div className="sticky top-0 z-40 flex h-16 shrink-0 items-center gap-x-4 border-b border-gray-200 bg-white px-4 shadow-sm sm:gap-x-6 sm:px-6 lg:px-8">
          <button
            type="button"
            className="-m-2.5 p-2.5 text-gray-700 lg:hidden"
            onClick={() => setSidebarOpen(true)}
          >
            <Bars3Icon className="h-6 w-6" />
          </button>

          <div className="flex flex-1 gap-x-4 self-stretch lg:gap-x-6">
            <div className="flex flex-1 items-center">
              <h1 className="text-lg font-semibold leading-6 text-gray-900">
                Dashboard
              </h1>
            </div>
            <div className="flex items-center gap-x-4 lg:gap-x-6">
              <button
                onClick={openAuditModal}
                className="rounded-md bg-indigo-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500"
              >
                Run New Audit
              </button>
            </div>
          </div>
        </div>

        {/* Page content */}
        <main className="py-10">
          <div className="px-4 sm:px-6 lg:px-8">
            {children}
          </div>
        </main>
      </div>

      {/* Audit Modal */}
      <AuditModal
        isOpen={isAuditModalOpen}
        onClose={closeAuditModal}
        onAuditComplete={handleAuditComplete}
        shopDomain={shop || ''}
      />
    </div>
  )
}