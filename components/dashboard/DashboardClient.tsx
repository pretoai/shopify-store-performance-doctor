'use client'
import { useState, useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import Overview from '@/components/dashboard/Overview'
import HealthScore from '@/components/dashboard/HealthScore'
import QuickWins from '@/components/dashboard/QuickWins'
import AuditHistory from '@/components/dashboard/AuditHistory'

export default function DashboardClient() {
  const [userData, setUserData] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const searchParams = useSearchParams()
  const shop = searchParams.get('shop')

  useEffect(() => {
    if (shop) {
      fetchUserData()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [shop])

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

  const runNewAudit = async () => {
    if (!shop) return
    setLoading(true)
    try {
      const response = await fetch('/api/audit/run', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ shop_domain: shop }),
      })
      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || 'Audit failed')
      }
      const result = await response.json()
      await fetchUserData()
      alert(`Audit completed! Health Score: ${result.health_score}/100, Issues Found: ${result.issues_found}`)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Audit failed')
    } finally {
      setLoading(false)
    }
  }

  if (loading && !userData) {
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
      {/* Overview Stats */}
      <Overview user={userData.user} latestAudit={userData.latest_audit} stats={userData.stats} />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <HealthScore latestAudit={userData.latest_audit} />
        <QuickWins latestAudit={userData.latest_audit} />
      </div>
      {userData.audits.length === 0 && (
        <div className="text-center bg-indigo-50 rounded-lg p-8">
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            Ready to optimize your store?
          </h3>
          <p className="text-gray-600 mb-4">
            Run your first audit to discover hidden revenue opportunities.
          </p>
          <button
            onClick={runNewAudit}
            disabled={loading}
            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50"
          >
            {loading ? 'Running Audit...' : 'Run First Audit'}
          </button>
        </div>
      )}
      <AuditHistory audits={userData.audits} />
    </div>
  )
} 