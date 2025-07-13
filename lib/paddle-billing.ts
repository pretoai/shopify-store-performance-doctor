import { initializePaddle } from '@paddle/paddle-js'

// Initialize Paddle Billing
export const initializePaddleBilling = async () => {
  if (typeof window !== 'undefined') {
    const paddle = await initializePaddle({
      environment: process.env.NEXT_PUBLIC_PADDLE_ENVIRONMENT === 'production' 
        ? 'production'
        : 'sandbox',
      token: process.env.NEXT_PUBLIC_PADDLE_CLIENT_TOKEN!,
      eventCallback(event: any) {
        console.log('Paddle event:', event)
        
        // Handle checkout events
        if (event.name === 'checkout.completed') {
          console.log('Checkout completed:', event.data)
          // You can trigger success actions here
          window.location.href = '/dashboard?success=true'
        }
        
        if (event.name === 'checkout.closed') {
          console.log('Checkout closed')
        }
      }
    })
    
    return paddle
  }
  return null
}

// Paddle plans configuration for new billing
export const PADDLE_BILLING_PLANS = {
  free: {
    id: 'free',
    name: 'Free',
    price: 0,
    audits_per_month: 1,
    features: ['1 audit per month', 'Basic health check', 'Email reports']
  },
  pro: {
    id: 'pro',
    name: 'Pro',
    price: 15,
    paddle_price_id: process.env.PADDLE_PRO_PRICE_ID!,
    audits_per_month: -1, // unlimited
    features: [
      'Unlimited audits',
      'AI-powered insights', 
      'One-click fixes',
      'Revenue impact calculator',
      'Priority support'
    ]
  },
  agency: {
    id: 'agency',
    name: 'Agency',
    price: 49,
    paddle_price_id: process.env.PADDLE_AGENCY_PRICE_ID!,
    audits_per_month: -1,
    stores: 10,
    features: [
      'Everything in Pro',
      'Up to 10 stores',
      'White-label reports', 
      'Advanced competitor analysis',
      'Phone support'
    ]
  }
}

// Server-side Paddle API for webhooks and subscription management
export class PaddleBillingAPI {
  private apiKey: string
  private baseUrl: string

  constructor() {
    this.apiKey = process.env.PADDLE_API_KEY!
    this.baseUrl = process.env.NEXT_PUBLIC_PADDLE_ENVIRONMENT === 'production'
      ? 'https://api.paddle.com'
      : 'https://sandbox-api.paddle.com'
  }

  async getSubscription(subscriptionId: string) {
    const response = await fetch(`${this.baseUrl}/subscriptions/${subscriptionId}`, {
      headers: {
        'Authorization': `Bearer ${this.apiKey}`,
        'Content-Type': 'application/json'
      }
    })

    if (!response.ok) {
      throw new Error(`Failed to get subscription: ${response.statusText}`)
    }

    return await response.json()
  }

  async cancelSubscription(subscriptionId: string) {
    const response = await fetch(`${this.baseUrl}/subscriptions/${subscriptionId}/cancel`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${this.apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        effective_from: 'next_billing_period'
      })
    })

    if (!response.ok) {
      throw new Error(`Failed to cancel subscription: ${response.statusText}`)
    }

    return await response.json()
  }
}

export const paddleBillingAPI = new PaddleBillingAPI() 