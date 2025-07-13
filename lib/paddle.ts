import { initializePaddle as paddleInitialize } from '@paddle/paddle-js'

// Initialize Paddle client
export const initializePaddle = () => {
  if (typeof window !== 'undefined') {
    return paddleInitialize({
      environment: process.env.NEXT_PUBLIC_PADDLE_ENVIRONMENT === 'production' 
        ? 'production'
        : 'sandbox',
      seller: parseInt(process.env.NEXT_PUBLIC_PADDLE_VENDOR_ID!),
      eventCallback: function(data: any) {
        // Handle Paddle events
        console.log('Paddle event:', data)
      }
    })
  }
  return null
}

// Paddle product configuration
export const PADDLE_PLANS = {
  free: {
    id: 'free',
    name: 'Free',
    price: 0,
    audits_per_month: 1,
    features: ['1 audit per month', 'Basic health check', 'Email reports'],
    paddle_product_id: process.env.PADDLE_FREE_PRODUCT_ID!,
  },
  pro: {
    id: 'pro',
    name: 'Pro',
    price: 15,
    paddle_product_id: process.env.PADDLE_PRO_PRODUCT_ID!,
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
    paddle_product_id: process.env.PADDLE_AGENCY_PRODUCT_ID!,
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

// Server-side Paddle API functions
export class PaddleAPI {
  private vendorId: string
  private apiKey: string
  private baseUrl: string

  constructor() {
    this.vendorId = process.env.PADDLE_VENDOR_ID!
    this.apiKey = process.env.PADDLE_API_KEY!
    this.baseUrl = process.env.NEXT_PUBLIC_PADDLE_ENVIRONMENT === 'production'
      ? 'https://vendors.paddle.com/api'
      : 'https://sandbox-vendors.paddle.com/api'
  }

  async createPayLink(productId: string, customerEmail: string, customData: any) {
    const response = await fetch(`${this.baseUrl}/2.0/product/generate_pay_link`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        vendor_id: this.vendorId,
        vendor_auth_code: this.apiKey,
        product_id: productId,
        customer_email: customerEmail,
        prices: ['USD:15.00'], // Set price in USD
        recurring_prices: ['USD:15.00'],
        trial_days: 0,
        custom_data: JSON.stringify(customData),
        return_url: `${process.env.NEXT_PUBLIC_APP_URL}/dashboard?success=true`,
        webhook_url: `${process.env.NEXT_PUBLIC_APP_URL}/api/billing/paddle-webhook`
      })
    })

    if (!response.ok) {
      throw new Error('Failed to create Paddle pay link')
    }

    const data = await response.json()
    return data.response.url
  }

  async getSubscription(subscriptionId: string) {
    const response = await fetch(`${this.baseUrl}/2.0/subscription/users`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        vendor_id: this.vendorId,
        vendor_auth_code: this.apiKey,
        subscription_id: subscriptionId
      })
    })

    if (!response.ok) {
      throw new Error('Failed to get subscription')
    }

    return await response.json()
  }

  async cancelSubscription(subscriptionId: string) {
    const response = await fetch(`${this.baseUrl}/2.0/subscription/users_cancel`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        vendor_id: this.vendorId,
        vendor_auth_code: this.apiKey,
        subscription_id: subscriptionId
      })
    })

    if (!response.ok) {
      throw new Error('Failed to cancel subscription')
    }

    return await response.json()
  }
}

export const paddleAPI = new PaddleAPI()