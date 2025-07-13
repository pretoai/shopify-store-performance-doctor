// app/audit/page.tsx
'use client'
import { useState } from 'react'
import Navigation from '@/components/common/Navigation'
import Footer from '@/components/common/Footer'
import FreeAuditForm from '@/components/audit/FreeAuditForm'
import AuditResults from '@/components/audit/AuditResults'

export default function FreeAuditPage() {
  const [auditResults, setAuditResults] = useState<any>(null)
  const [loading, setLoading] = useState(false)

  const handleAuditComplete = (results: any) => {
    setAuditResults(results)
    setLoading(false)
  }

  const handleAuditStart = () => {
    setLoading(true)
    setAuditResults(null)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      <main className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 sm:text-5xl">
              Free Store Audit
            </h1>
            <p className="mt-4 text-xl text-gray-600 max-w-2xl mx-auto">
              Get a quick health check of your Shopify store. See what issues are costing you money - no signup required.
            </p>
            <div className="mt-6 flex items-center justify-center space-x-8 text-sm text-gray-500">
              <div className="flex items-center">
                <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                Takes 30 seconds
              </div>
              <div className="flex items-center">
                <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                No signup required
              </div>
              <div className="flex items-center">
                <span className="w-2 h-2 bg-purple-500 rounded-full mr-2"></span>
                Instant results
              </div>
            </div>
          </div>

          {/* Main Content */}
          {!auditResults ? (
            <FreeAuditForm 
              onAuditStart={handleAuditStart}
              onAuditComplete={handleAuditComplete}
              loading={loading}
            />
          ) : (
            <AuditResults 
              results={auditResults}
              onRunAnother={() => setAuditResults(null)}
            />
          )}

          {/* Trust Indicators */}
          <div className="mt-16 text-center">
            <p className="text-sm text-gray-500 mb-4">Trusted by store owners worldwide</p>
            <div className="flex items-center justify-center space-x-8 text-sm text-gray-400">
              <span>2,847 stores audited</span>
              <span>•</span>
              <span>$2.4M revenue found</span>
              <span>•</span>
              <span>4.9★ rating</span>
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  )
}