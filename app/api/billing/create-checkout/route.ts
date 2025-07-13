// app/api/billing/create-checkout/route.ts (Updated for shop-based lookup)
import { NextRequest, NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase'

export async function POST(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const shop = searchParams.get('shop')
    const { plan_id } = await request.json()

    console.log('Checkout request:', { shop, plan_id })

    if (!shop || !plan_id || plan_id === 'free') {
      return NextResponse.json({ error: 'Missing shop or invalid plan' }, { status: 400 })
    }

    // Extract shop domain from the parameter
    const shopDomain = shop.replace('.myshopify.com', '')
    
    // Get user by shop domain
    const { data: user, error: userError } = await supabaseAdmin
      .from('users')
      .select('*')
      .eq('shopify_shop_domain', shopDomain)
      .single()

    if (userError || !user) {
      console.error('User lookup error:', userError)
      return NextResponse.json({ 
        error: 'Store not found',
        details: `No user found for shop: ${shopDomain}`
      }, { status: 404 })
    }

    console.log('Found user:', { id: user.id, shop_name: user.shop_name })

    // Check which billing provider to use
    const billingProvider = process.env.BILLING_PROVIDER || 'paddle'
    
    if (billingProvider === 'paddle') {
      // Use Paddle checkout
      const checkoutUrl = await createPaddleCheckout(user, plan_id)
      return NextResponse.json({ checkout_url: checkoutUrl })
    } else {
      // Use Stripe checkout (when available)
      return NextResponse.json({ error: 'Stripe not configured yet' }, { status: 501 })
    }

  } catch (error) {
    console.error('Checkout error:', error)
    return NextResponse.json({ 
      error: 'Failed to create checkout',
      details: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 })
  }
}

async function createPaddleCheckout(user: any, planId: string) {
  const vendorId = process.env.PADDLE_VENDOR_ID
  const apiKey = process.env.PADDLE_API_KEY
  
  if (!vendorId || !apiKey) {
    throw new Error('Paddle credentials not configured')
  }

  // For now, create a simple test checkout URL
  // You'll replace this with actual Paddle product IDs once set up
  const testProductId = process.env.PADDLE_PRO_PRODUCT_ID || '12345'
  
  const baseUrl = process.env.NEXT_PUBLIC_PADDLE_ENVIRONMENT === 'production'
    ? 'https://vendors.paddle.com/api'
    : 'https://sandbox-vendors.paddle.com/api'

  console.log('Creating Paddle checkout for:', {
    userId: user.id,
    email: user.email,
    planId
  })

  // For testing, return a mock URL until Paddle is fully set up
  if (!process.env.PADDLE_PRO_PRODUCT_ID) {
    return `https://checkout.paddle.com/checkout?vendor=${vendorId}&product=${testProductId}&email=${user.email}&test=true`
  }

  // Real Paddle API call
  const response = await fetch(`${baseUrl}/2.0/product/generate_pay_link`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      vendor_id: parseInt(vendorId),
      vendor_auth_code: apiKey,
      product_id: parseInt(testProductId),
      customer_email: user.email || 'customer@fixnocode.com',
      customer_name: user.shop_name || 'Store Owner',
      prices: ['USD:15.00'],
      recurring_prices: ['USD:15.00'],
      custom_data: JSON.stringify({
        user_id: user.id,
        plan_id: planId,
        shop_domain: user.shopify_shop_domain
      }),
      return_url: `${process.env.NEXT_PUBLIC_APP_URL}/dashboard?success=true`
    })
  })

  if (!response.ok) {
    const errorText = await response.text()
    console.error('Paddle API error:', errorText)
    throw new Error(`Paddle API failed: ${errorText}`)
  }

  const data = await response.json()
  return data.response.url
}