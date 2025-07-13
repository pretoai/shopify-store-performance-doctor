'use client'
import { useEffect, useState } from 'react'
import { initializePaddleBilling, PADDLE_BILLING_PLANS } from '@/lib/paddle-billing'

interface PaddleBillingCheckoutProps {
  userId: string
  userEmail: string
  planId: 'pro' | 'agency'
  onSuccess?: () => void
  onError?: (error: string) => void
}

export default function PaddleBillingCheckout({ 
  userId, 
  userEmail, 
  planId, 
  onSuccess, 
  onError 
}: PaddleBillingCheckoutProps) {
  const [isLoading, setIsLoading] = useState(false)
  const [paddle, setPaddle] = useState<any>(null)

  useEffect(() => {
    const initPaddle = async () => {
      try {
        const paddleInstance = await initializePaddleBilling()
        setPaddle(paddleInstance)
      } catch (error) {
        console.error('Failed to initialize Paddle:', error)
        onError?.('Failed to initialize payment system')
      }
    }
    initPaddle()
  }, [onError])

  const handleCheckout = async () => {
    if (!paddle) {
      onError?.('Payment system not ready')
      return
    }

    setIsLoading(true)
    
    try {
      const plan = PADDLE_BILLING_PLANS[planId]
      
      if (!plan.paddle_price_id) {
        throw new Error('Plan not configured')
      }

      // Open Paddle checkout overlay
      paddle.Checkout.open({
        items: [
          {
            priceId: plan.paddle_price_id,
            quantity: 1
          }
        ],
        customer: {
          email: userEmail
        },
        customData: {
          user_id: userId,
          plan_id: planId
        },
        settings: {
          allowDiscountCodes: true,
          displayMode: 'overlay',
          theme: 'light',
          successUrl: `${window.location.origin}/dashboard?success=true`,
          locale: 'en'
        }
      })
      
    } catch (error) {
      console.error('Checkout error:', error)
      onError?.('Failed to open checkout')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <button
      onClick={handleCheckout}
      disabled={isLoading || !paddle}
      className="bg-indigo-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed"
    >
      {isLoading ? 'Opening Checkout...' : `Upgrade to ${PADDLE_BILLING_PLANS[planId].name}`}
    </button>
  )
} 