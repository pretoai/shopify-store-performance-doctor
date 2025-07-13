'use client'
import { useState } from 'react'
import { CreditCardIcon, ExclamationTriangleIcon } from '@heroicons/react/24/outline'
import { useShop } from '@/lib/hooks/useShop'
import PaddleBillingCheckout from '@/components/billing/PaddleBillingCheckout'

interface BillingStatusProps {
  user: {
    id: string
    subscription_status: string
    current_period_end?: string
    email?: string
  }
  auditUsage: {
    auditsUsed: number
    auditsLimit: number
  }
}

export default function BillingStatus({ user, auditUsage }: BillingStatusProps) {
  const { shop } = useShop()
  const isProUser = user.subscription_status === 'pro'
  const isLimitReached = auditUsage.auditsUsed >= auditUsage.auditsLimit && !isProUser

  const handleUpgradeSuccess = () => {
    // Refresh the page to show updated subscription status
    window.location.reload()
  }

  const handleUpgradeError = (error: string) => {
    console.error('Upgrade failed:', error)
    // You could show a toast notification here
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
        <PaddleBillingCheckout
          userId={user.id}
          userEmail={user.email || 'customer@fixnocode.com'}
          planId="pro"
          onSuccess={handleUpgradeSuccess}
          onError={handleUpgradeError}
        />
      </div>
    </div>
  )
}