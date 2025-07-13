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
  const [initError, setInitError] = useState<string | null>(null)

  useEffect(() => {
    const initPaddle = async () => {
      try {
        console.log('Initializing Paddle Billing...')
        const paddleInstance = await initializePaddleBilling()
        console.log('Paddle initialized successfully:', paddleInstance)
        setPaddle(paddleInstance)
        setInitError(null)
      } catch (error) {
        console.error('Failed to initialize Paddle:', error)
        const errorMessage = error instanceof Error ? error.message : 'Failed to initialize payment system'
        setInitError(errorMessage)
        onError?.(errorMessage)
      }
    }
    initPaddle()
  }, [onError])

  const handleCheckout = async () => {
    if (!paddle) {
      const errorMsg = initError || 'Payment system not ready'
      onError?.(errorMsg)
      return
    }

    setIsLoading(true)
    
    try {
      const plan = PADDLE_BILLING_PLANS[planId]
      
      console.log('Plan configuration:', {
        planId,
        plan,
        hasPriceId: !!plan.paddle_price_id,
        priceId: plan.paddle_price_id
      })
      
      if (!plan.paddle_price_id) {
        throw new Error(`Plan ${planId} not configured with paddle_price_id`)
      }

      console.log('Opening Paddle checkout with:', {
        priceId: plan.paddle_price_id,
        userEmail,
        userId
      })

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
      const errorMessage = error instanceof Error ? error.message : 'Failed to open checkout'
      onError?.(errorMessage)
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