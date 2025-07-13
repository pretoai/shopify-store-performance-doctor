'use client'
import { useState } from 'react'
import { CreditCardIcon, ExclamationTriangleIcon } from '@heroicons/react/24/outline'
import { useShop } from '@/lib/hooks/useShop'

interface BillingStatusProps {
  user: {
    id: string
    subscription_status: string
    current_period_end?: string
  }
  auditUsage: {
    auditsUsed: number
    auditsLimit: number
  }
}

export default function BillingStatus({ user, auditUsage }: BillingStatusProps) {
  const [isUpgrading, setIsUpgrading] = useState(false)
  const { shop } = useShop()
  const isProUser = user.subscription_status === 'pro'
  const isLimitReached = auditUsage.auditsUsed >= auditUsage.auditsLimit && !isProUser

  const handleUpgrade = async () => {
    setIsUpgrading(true)
    try {
      const response = await fetch(`/api/billing/create-checkout?shop=${shop}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          plan_id: 'pro' 
        })
      })

      const data = await response.json()
      if (data.checkout_url) {
        window.location.href = data.checkout_url
      }
    } catch (error) {
      console.error('Upgrade error:', error)
    } finally {
      setIsUpgrading(false)
    }
  }

  if (isProUser) {
    return (
      <div className="bg-green-50 border border-green-200 rounded-lg p-4">
        <div className="flex items-center">
          <CreditCardIcon className="h-5 w-5 text-green-600 mr-2" />
          <div>
            <h3 className="text-sm font-medium text-green-800">Pro Plan Active</h3>
            <p className="text-sm text-green-700">
              Unlimited audits • Next billing: {new Date(user.current_period_end!).toLocaleDateString()}
            </p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className={`border rounded-lg p-4 ${isLimitReached ? 'bg-red-50 border-red-200' : 'bg-yellow-50 border-yellow-200'}`}>
      <div className="flex items-center justify-between">
        <div className="flex items-center">
          <ExclamationTriangleIcon className={`h-5 w-5 mr-2 ${isLimitReached ? 'text-red-600' : 'text-yellow-600'}`} />
          <div>
            <h3 className={`text-sm font-medium ${isLimitReached ? 'text-red-800' : 'text-yellow-800'}`}>
              {isLimitReached ? 'Audit Limit Reached' : 'Free Plan'}
            </h3>
            <p className={`text-sm ${isLimitReached ? 'text-red-700' : 'text-yellow-700'}`}>
              {auditUsage.auditsUsed}/{auditUsage.auditsLimit} audits used this month
            </p>
          </div>
        </div>
        <button
          onClick={handleUpgrade}
          disabled={isUpgrading}
          className="bg-indigo-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-indigo-700 disabled:opacity-50"
        >
          {isUpgrading ? 'Processing...' : 'Upgrade to Pro'}
        </button>
      </div>
    </div>
  )
}