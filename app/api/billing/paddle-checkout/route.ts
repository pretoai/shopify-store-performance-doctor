// app/api/billing/paddle-checkout/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase'

// Paddle plans configuration
const PADDLE_PLANS = {
  free: {
    id: 'free',
    name: 'Free',
    price: 0,
    audits_per_month: 1,
  },
  pro: {
    id: 'pro',
    name: 'Pro',
    price: 15,
    paddle_product_id: process.env.PADDLE_PRO_PRODUCT_ID || 'temp_pro_id',
    audits_per_month: -1, // unlimited
  },
  agency: {
    id: 'agency',
    name: 'Agency', 
    price: 49,
    paddle_product_id: process.env.PADDLE_AGENCY_PRODUCT_ID || 'temp_agency_id',
    audits_per_month: -1,
  }
}

export async function POST(request: NextRequest) {
  try {
    const { user_id, plan_id } = await request.json()

    console.log('Paddle checkout request:', { user_id, plan_id })

    if (!user_id || !plan_id || plan_id === 'free') {
      return NextResponse.json({ error: 'Invalid request parameters' }, { status: 400 })
    }

    const plan = PADDLE_PLANS[plan_id as keyof typeof PADDLE_PLANS]
    if (!plan || !('paddle_product_id' in plan)) {
      return NextResponse.json({ error: 'Invalid plan selected' }, { status: 400 })
    }

    // Get user from database
    const { data: user, error: userError } = await supabaseAdmin
      .from('users')
      .select('*')
      .eq('id', user_id)
      .single()

    if (userError || !user) {
      console.error('User lookup error:', userError)
      return NextResponse.json({ error: 'User not found' }, { status: 404 })
    }

    // Create Paddle checkout URL
    const checkoutUrl = await createPaddleCheckoutUrl({
      productId: plan.paddle_product_id,
      customerEmail: user.email || 'customer@fixnocode.com',
      customerName: user.shop_name || 'Store Owner',
      customData: {
        user_id: user.id,
        plan_id: plan_id,
        shop_domain: user.shopify_shop_domain
      },
      successUrl: `${process.env.NEXT_PUBLIC_APP_URL}/dashboard?success=true`,
      cancelUrl: `${process.env.NEXT_PUBLIC_APP_URL}/dashboard?canceled=true`
    })

    console.log('Generated checkout URL:', checkoutUrl)

    return NextResponse.json({ checkout_url: checkoutUrl })

  } catch (error) {
    console.error('Paddle checkout error:', error)
    return NextResponse.json({ 
      error: 'Failed to create checkout session',
      details: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 })
  }
}

// Function to create Paddle checkout URL
async function createPaddleCheckoutUrl({
  productId,
  customerEmail,
  customerName,
  customData,
  successUrl,
  cancelUrl
}: {
  productId: string
  customerEmail: string
  customerName: string
  customData: any
  successUrl: string
  cancelUrl: string
}) {
  const vendorId = process.env.PADDLE_VENDOR_ID
  const apiKey = process.env.PADDLE_API_KEY
  
  if (!vendorId || !apiKey) {
    console.error('Missing Paddle credentials')
    throw new Error('Paddle credentials not configured')
  }

  const baseUrl = process.env.NEXT_PUBLIC_PADDLE_ENVIRONMENT === 'production'
    ? 'https://vendors.paddle.com/api'
    : 'https://sandbox-vendors.paddle.com/api'

  console.log('Creating Paddle pay link with:', {
    vendorId,
    productId,
    customerEmail,
    baseUrl
  })

  const response = await fetch(`${baseUrl}/2.0/product/generate_pay_link`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      vendor_id: parseInt(vendorId),
      vendor_auth_code: apiKey,
      product_id: parseInt(productId),
      customer_email: customerEmail,
      customer_name: customerName,
      prices: ['USD:15.00'], // Set price in USD
      recurring_prices: ['USD:15.00'],
      trial_days: 0,
      custom_data: JSON.stringify(customData),
      return_url: successUrl,
      webhook_url: `${process.env.NEXT_PUBLIC_APP_URL}/api/billing/paddle-webhook`
    })
  })

  if (!response.ok) {
    const errorText = await response.text()
    console.error('Paddle API error:', response.status, errorText)
    throw new Error(`Paddle API error: ${response.status} - ${errorText}`)
  }

  const data = await response.json()
  console.log('Paddle API response:', data)

  if (!data.success || !data.response?.url) {
    throw new Error(`Paddle API failed: ${data.error?.message || 'Unknown error'}`)
  }

  return data.response.url
}