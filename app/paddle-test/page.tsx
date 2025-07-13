'use client'
import { useEffect, useState } from 'react'
import { initializePaddleBilling, PADDLE_BILLING_PLANS } from '@/lib/paddle-billing'

export default function PaddleTestPage() {
  const [paddleStatus, setPaddleStatus] = useState<string>('Initializing...')
  const [paddleInstance, setPaddleInstance] = useState<any>(null)
  const [envVars, setEnvVars] = useState<any>({})

  useEffect(() => {
    // Check environment variables
    const vars = {
      NEXT_PUBLIC_PADDLE_CLIENT_TOKEN: process.env.NEXT_PUBLIC_PADDLE_CLIENT_TOKEN,
      NEXT_PUBLIC_PADDLE_ENVIRONMENT: process.env.NEXT_PUBLIC_PADDLE_ENVIRONMENT,
      PADDLE_PRO_PRODUCT_ID: process.env.PADDLE_PRO_PRODUCT_ID,
      PADDLE_AGENCY_PRODUCT_ID: process.env.PADDLE_AGENCY_PRODUCT_ID,
    }
    setEnvVars(vars)

    // Initialize Paddle
    const initPaddle = async () => {
      try {
        setPaddleStatus('Initializing Paddle...')
        const paddle = await initializePaddleBilling()
        setPaddleInstance(paddle)
        setPaddleStatus('Paddle initialized successfully!')
      } catch (error) {
        console.error('Paddle init error:', error)
        setPaddleStatus(`Paddle initialization failed: ${error instanceof Error ? error.message : 'Unknown error'}`)
      }
    }

    initPaddle()
  }, [])

  const testCheckout = async () => {
    if (!paddleInstance) {
      alert('Paddle not initialized')
      return
    }

    try {
      const plan = PADDLE_BILLING_PLANS.pro
      console.log('Testing checkout with plan:', plan)

      if (!('paddle_price_id' in plan)) {
        throw new Error('Pro plan not configured with paddle_price_id')
      }

      paddleInstance.Checkout.open({
        items: [
          {
            priceId: plan.paddle_price_id,
            quantity: 1
          }
        ],
        customer: {
          email: 'test@example.com'
        },
        customData: {
          user_id: 'test-user',
          plan_id: 'pro'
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
      console.error('Checkout test error:', error)
      alert(`Checkout test failed: ${error instanceof Error ? error.message : 'Unknown error'}`)
    }
  }

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Paddle Configuration Test</h1>
      
      <div className="space-y-6">
        <div className="bg-gray-100 p-4 rounded-lg">
          <h2 className="text-lg font-semibold mb-2">Environment Variables</h2>
          <div className="space-y-2">
            {Object.entries(envVars).map(([key, value]) => (
              <div key={key} className="flex justify-between">
                <span className="font-mono text-sm">{key}:</span>
                <span className={`font-mono text-sm ${value ? 'text-green-600' : 'text-red-600'}`}>
                  {value ? `${String(value).substring(0, 20)}...` : 'NOT SET'}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gray-100 p-4 rounded-lg">
          <h2 className="text-lg font-semibold mb-2">Paddle Status</h2>
          <p className="text-sm">{paddleStatus}</p>
        </div>

        <div className="bg-gray-100 p-4 rounded-lg">
          <h2 className="text-lg font-semibold mb-2">Plan Configuration</h2>
          <div className="space-y-2">
            {Object.entries(PADDLE_BILLING_PLANS).map(([key, plan]) => (
              <div key={key} className="flex justify-between items-center">
                <span className="font-mono text-sm">{key}:</span>
                <span className={`font-mono text-sm ${'paddle_price_id' in plan ? 'text-green-600' : 'text-red-600'}`}>
                  {'paddle_price_id' in plan ? plan.paddle_price_id : 'NO PRICE ID'}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gray-100 p-4 rounded-lg">
          <h2 className="text-lg font-semibold mb-2">Test Checkout</h2>
          <button
            onClick={testCheckout}
            disabled={!paddleInstance}
            className="bg-blue-600 text-white px-4 py-2 rounded disabled:opacity-50"
          >
            Test Pro Plan Checkout
          </button>
        </div>
      </div>
    </div>
  )
} 