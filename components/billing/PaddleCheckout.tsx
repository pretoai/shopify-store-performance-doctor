'use client'
import { useEffect, useState } from 'react'
import { initializePaddle } from '@/lib/paddle'

interface PaddleCheckoutProps {
  userId: string
  planId: string
  onSuccess?: () => void
  onError?: (error: string) => void
}

export default function PaddleCheckout({ userId, planId, onSuccess, onError }: PaddleCheckoutProps) {
  const [isLoading, setIsLoading] = useState(false)
  const [paddle, setPaddle] = useState<any>(null)

  useEffect(() => {
    const initPaddle = async () => {
      const paddleInstance = await initializePaddle()
      setPaddle(paddleInstance)
    }
    initPaddle()
  }, [])

  const handleCheckout = async () => {
    if (!paddle) {
      onError?.('Paddle not initialized')
      return
    }

    setIsLoading(true)
    try {
      const response = await fetch('/api/billing/paddle-checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ user_id: userId, plan_id: planId })
      })

      const data = await response.json()
      
      if (data.checkout_url) {
        // Redirect to Paddle checkout
        window.location.href = data.checkout_url
      } else {
        onError?.(data.error || 'Failed to create checkout')
      }
    } catch (error) {
      console.error('Checkout error:', error)
      onError?.('Checkout failed')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <button
      onClick={handleCheckout}
      disabled={isLoading || !paddle}
      className="bg-indigo-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-indigo-700 disabled:opacity-50"
    >
      {isLoading ? 'Processing...' : 'Upgrade to Pro'}
    </button>
  )
}