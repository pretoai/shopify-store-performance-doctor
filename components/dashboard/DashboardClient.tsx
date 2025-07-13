'use client'
import { useState, useEffect } from 'react'
import Overview from '@/components/dashboard/Overview'
import HealthScore from '@/components/dashboard/HealthScore'
import QuickWins from '@/components/dashboard/QuickWins'
import AuditHistory from '@/components/dashboard/AuditHistory'
import BillingStatus from '@/components/dashboard/BillingStatus'
import AuditButton from '@/components/dashboard/AuditButton'
import { useShop } from '@/lib/hooks/useShop'

export default function DashboardClient() {
  const [userData, setUserData] = useState<any>(null)
  const [auditCheck, setAuditCheck] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const { shop, loading: shopLoading } = useShop()

  useEffect(() => {
    if (shop && !shopLoading) {
      fetchUserData()
      fetchAuditCheck()
    }
  }, [shop, shopLoading])

  const fetchUserData = async () => {
    try {
      const response = await fetch(`/api/user/profile?shop=${shop}`)
      if (!response.ok) {
        throw new Error('Failed to fetch user data')
      }
      const data = await response.json()
      setUserData(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error')
    } finally {
      setLoading(false)
    }
  }

  const fetchAuditCheck = async () => {
    try {
      const response = await fetch(`/api/billing/check-limit?shop=${shop}`)
      if (response.ok) {
        const data = await response.json()
        setAuditCheck(data)
      }
    } catch (err) {
      console.error('Failed to fetch audit check:', err)
    }
  }

  if (shopLoading || (loading && !userData)) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-indigo-600"></div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="rounded-md bg-red-50 p-4">
        <div className="text-sm text-red-700">
          Error: {error}
        </div>
      </div>
    )
  }

  if (!userData) {
    return (
      <div className="text-center">
        <h2 className="text-lg font-medium text-gray-900">No store connected</h2>
        <p className="mt-1 text-sm text-gray-500">
          Please connect your Shopify store to get started.
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      {/* Billing Status */}
      {auditCheck && (
        <BillingStatus user={userData.user} auditUsage={auditCheck} />
      )}

      {/* Overview Stats */}
      <Overview user={userData.user} latestAudit={userData.latest_audit} stats={userData.stats} />
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <HealthScore latestAudit={userData.latest_audit} />
        <QuickWins latestAudit={userData.latest_audit} />
      </div>

      {/* Audit Button */}
      {auditCheck && (
        <AuditButton 
          canRunAudit={auditCheck.canRunAudit}
          shopDomain={shop || ''}
        />
      )}

      {userData.audits.length === 0 && (
        <div className="text-center bg-indigo-50 rounded-lg p-8">
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            Ready to optimize your store?
          </h3>
          <p className="text-gray-600 mb-4">
            Run your first audit to discover hidden revenue opportunities.
          </p>
          <button
            onClick={() => {
              // Dispatch a custom event to trigger the modal
              window.dispatchEvent(new CustomEvent('openAuditModal'))
            }}
            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700"
          >
            Run First Audit
          </button>
        </div>
      )}
      
      <AuditHistory audits={userData.audits} shop={shop || ''} />
    </div>
  )
} 