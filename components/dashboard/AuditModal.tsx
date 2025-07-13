// components/dashboard/AuditModal.tsx
'use client'
import { useState, Fragment } from 'react'
import { Dialog, Transition } from '@headlessui/react'
import { 
  XMarkIcon,
  PlusIcon,
  TrashIcon,
  MagnifyingGlassIcon,
  CheckCircleIcon,
  ExclamationCircleIcon
} from '@heroicons/react/24/outline'

interface AuditModalProps {
  isOpen: boolean
  onClose: () => void
  onAuditComplete: (results: any) => void
  shopDomain: string
}

export default function AuditModal({ isOpen, onClose, onAuditComplete, shopDomain }: AuditModalProps) {
  const [auditType, setAuditType] = useState<'full' | 'specific'>('full')
  const [pages, setPages] = useState([
    { url: '', type: 'homepage', enabled: true },
    { url: '', type: 'product', enabled: false },
    { url: '', type: 'collection', enabled: false },
    { url: '', type: 'custom', enabled: false }
  ])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const auditTypes = [
    {
      id: 'full',
      name: 'Full Store Audit',
      description: 'Comprehensive analysis of your entire store including homepage, products, checkout, and more',
      duration: '2-3 minutes',
      recommended: true
    },
    {
      id: 'specific', 
      name: 'Specific Pages Audit',
      description: 'Targeted analysis of selected pages - perfect for testing changes or focusing on problem areas',
      duration: '30-60 seconds',
      recommended: false
    }
  ]

  const pageTypes = [
    { id: 'homepage', name: 'Homepage', placeholder: 'yourstore.com' },
    { id: 'product', name: 'Product Page', placeholder: 'yourstore.com/products/product-name' },
    { id: 'collection', name: 'Collection Page', placeholder: 'yourstore.com/collections/collection-name' },
    { id: 'checkout', name: 'Checkout Page', placeholder: 'yourstore.com/checkout' },
    { id: 'custom', name: 'Custom Page', placeholder: 'Enter any page URL' }
  ]

  const addPage = () => {
    setPages([...pages, { url: '', type: 'custom', enabled: true }])
  }

  const removePage = (index: number) => {
    if (pages.length > 1) {
      setPages(pages.filter((_, i) => i !== index))
    }
  }

  const updatePage = (index: number, field: string, value: any) => {
    const updatedPages = pages.map((page, i) => 
      i === index ? { ...page, [field]: value } : page
    )
    setPages(updatedPages)
  }

  const runAudit = async () => {
    setLoading(true)
    setError('')

    try {
      const auditData = {
        shop_domain: shopDomain,
        audit_type: auditType,
        pages: auditType === 'specific' 
          ? pages.filter(p => p.enabled && p.url.trim())
          : undefined
      }

      const response = await fetch('/api/audit/run', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(auditData),
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || 'Audit failed')
      }

      const result = await response.json()
      onAuditComplete(result)
      onClose()
      
      // Reset form
      setAuditType('full')
      setPages([
        { url: '', type: 'homepage', enabled: true },
        { url: '', type: 'product', enabled: false },
        { url: '', type: 'collection', enabled: false },
        { url: '', type: 'custom', enabled: false }
      ])
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Audit failed')
    } finally {
      setLoading(false)
    }
  }

  const isFormValid = () => {
    if (auditType === 'full') return true
    return pages.some(p => p.enabled && p.url.trim())
  }

  return (
    <Transition appear show={isOpen} as={Fragment}>
      <Dialog as="div" className="relative z-50" onClose={onClose}>
        <Transition.Child
          as={Fragment}
          enter="ease-out duration-300"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-200"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-black bg-opacity-25" />
        </Transition.Child>

        <div className="fixed inset-0 overflow-y-auto">
          <div className="flex min-h-full items-center justify-center p-4 text-center">
            <Transition.Child
              as={Fragment}
              enter="ease-out duration-300"
              enterFrom="opacity-0 scale-95"
              enterTo="opacity-100 scale-100"
              leave="ease-in duration-200"
              leaveFrom="opacity-100 scale-100"
              leaveTo="opacity-0 scale-95"
            >
              <Dialog.Panel className="w-full max-w-2xl transform overflow-hidden rounded-2xl bg-white p-6 text-left align-middle shadow-xl transition-all">
                {/* Header */}
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <Dialog.Title as="h3" className="text-xl font-semibold text-gray-900">
                      Run New Audit
                    </Dialog.Title>
                    <p className="mt-1 text-sm text-gray-500">
                      Choose what to analyze and get actionable insights
                    </p>
                  </div>
                  <button
                    onClick={onClose}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    <XMarkIcon className="h-6 w-6" />
                  </button>
                </div>

                {/* Audit Type Selection */}
                <div className="mb-6">
                  <h4 className="text-sm font-medium text-gray-900 mb-3">Audit Type</h4>
                  <div className="grid grid-cols-1 gap-3">
                    {auditTypes.map((type) => (
                      <div
                        key={type.id}
                        className={`relative rounded-lg border p-4 cursor-pointer transition-all ${
                          auditType === type.id
                            ? 'border-indigo-600 ring-2 ring-indigo-600 bg-indigo-50'
                            : 'border-gray-300 hover:border-gray-400'
                        }`}
                        onClick={() => setAuditType(type.id as 'full' | 'specific')}
                      >
                        <div className="flex items-start">
                          <div className="flex h-5 items-center">
                            <input
                              type="radio"
                              checked={auditType === type.id}
                              onChange={() => setAuditType(type.id as 'full' | 'specific')}
                              className="h-4 w-4 border-gray-300 text-indigo-600 focus:ring-indigo-600"
                            />
                          </div>
                          <div className="ml-3 flex-1">
                            <div className="flex items-center">
                              <label className="font-medium text-gray-900 cursor-pointer">
                                {type.name}
                              </label>
                              {type.recommended && (
                                <span className="ml-2 inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                                  Recommended
                                </span>
                              )}
                            </div>
                            <p className="text-sm text-gray-500 mt-1">{type.description}</p>
                            <p className="text-xs text-gray-400 mt-1">
                              ⏱️ Takes about {type.duration}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Specific Pages Configuration */}
                {auditType === 'specific' && (
                  <div className="mb-6">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="text-sm font-medium text-gray-900">Pages to Audit</h4>
                      <button
                        onClick={addPage}
                        className="inline-flex items-center text-sm text-indigo-600 hover:text-indigo-800"
                      >
                        <PlusIcon className="h-4 w-4 mr-1" />
                        Add Page
                      </button>
                    </div>

                    <div className="space-y-3">
                      {pages.map((page, index) => (
                        <div key={index} className="flex items-center space-x-3">
                          <input
                            type="checkbox"
                            checked={page.enabled}
                            onChange={(e) => updatePage(index, 'enabled', e.target.checked)}
                            className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
                          />
                          <select
                            value={page.type}
                            onChange={(e) => updatePage(index, 'type', e.target.value)}
                            className="block w-32 px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                          >
                            {pageTypes.map((type) => (
                              <option key={type.id} value={type.id}>
                                {type.name}
                              </option>
                            ))}
                          </select>
                          <input
                            type="text"
                            value={page.url}
                            onChange={(e) => updatePage(index, 'url', e.target.value)}
                            placeholder={pageTypes.find(t => t.id === page.type)?.placeholder}
                            className="flex-1 px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                          />
                          {pages.length > 1 && (
                            <button
                              onClick={() => removePage(index)}
                              className="text-red-500 hover:text-red-700"
                            >
                              <TrashIcon className="h-4 w-4" />
                            </button>
                          )}
                        </div>
                      ))}
                    </div>

                    <p className="text-xs text-gray-500 mt-2">
                      💡 Tip: Add your most important pages first. Homepage is included by default.
                    </p>
                  </div>
                )}

                {/* Error Message */}
                {error && (
                  <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-md">
                    <div className="flex">
                      <ExclamationCircleIcon className="h-5 w-5 text-red-400 mr-2" />
                      <p className="text-sm text-red-700">{error}</p>
                    </div>
                  </div>
                )}

                {/* Action Buttons */}
                <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                  <div className="text-sm text-gray-500">
                    {auditType === 'full' 
                      ? `Analyzing entire ${shopDomain} store`
                      : `Analyzing ${pages.filter(p => p.enabled).length} selected pages`
                    }
                  </div>
                  <div className="flex space-x-3">
                    <button
                      onClick={onClose}
                      className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={runAudit}
                      disabled={loading || !isFormValid()}
                      className="inline-flex items-center px-4 py-2 text-sm font-medium text-white bg-indigo-600 border border-transparent rounded-md hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {loading ? (
                        <>
                          <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent mr-2"></div>
                          Running Audit...
                        </>
                      ) : (
                        <>
                          <MagnifyingGlassIcon className="h-4 w-4 mr-2" />
                          Start Audit
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </Dialog.Panel>
            </Transition.Child>
          </div>
        </div>
      </Dialog>
    </Transition>
  )
}