'use client'
import { useState } from 'react'
import { CreditCardIcon, ExclamationTriangleIcon } from '@heroicons/react/24/outline'
import PaddleCheckout from '@/components/billing/PaddleCheckout'

interface PaddleBillingStatusProps {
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

export default function PaddleBillingStatus({ user, auditUsage }: PaddleBillingStatusProps) {
  const [error, setError] = useState('')
  const isProUser = user.subscription_status === 'pro'
  const isLimitReached = auditUsage.auditsUsed >= auditUsage.auditsLimit && !isProUser

  const handleSuccess = () => {
    window.location.reload() // Refresh to show updated status
  }

  const handleError = (errorMessage: string) => {
    setError(errorMessage)
  }

  if (isProUser) {
    return (
      <div className="bg-green-50 border border-green-200 rounded-lg p-4">
        <div className="flex items-center">
          <CreditCardIcon className="h-5 w-5 text-green-600 mr-2" />
          <div>
            <h3 className="text-sm font-medium text-green-800">Pro Plan Active</h3>
            <p className="text-sm text-green-700">
              Unlimited audits • Next billing: {user.current_period_end ? new Date(user.current_period_end).toLocaleDateString() : 'N/A'}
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
        <PaddleCheckout 
          userId={user.id}
          planId="pro"
          onSuccess={handleSuccess}
          onError={handleError}
        />
      </div>
      {error && (
        <div className="mt-2 text-sm text-red-600">
          {error}
        </div>
      )}
    </div>
  )
}