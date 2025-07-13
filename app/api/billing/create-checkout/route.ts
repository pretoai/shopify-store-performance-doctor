// app/api/billing/create-checkout/route.ts (Updated for Paddle Billing)
import { NextRequest, NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase'
import { PADDLE_BILLING_PLANS } from '@/lib/paddle-billing'

export async function POST(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const shop = searchParams.get('shop')
    const { plan_id } = await request.json()

    console.log('Checkout request:', { shop, plan_id })

    if (!shop || !plan_id || plan_id === 'free') {
      return NextResponse.json({ error: 'Missing shop or invalid plan' }, { status: 400 })
    }

    // Get user by shop domain (use full domain as stored in database)
    const { data: user, error: userError } = await supabaseAdmin
      .from('users')
      .select('*')
      .eq('shopify_shop_domain', shop)
      .single()

    if (userError || !user) {
      console.error('User lookup error:', userError)
      return NextResponse.json({ 
        error: 'Store not found',
        details: `No user found for shop: ${shop}`
      }, { status: 404 })
    }

    console.log('Found user:', { id: user.id, shop_name: user.shop_name })

    // Check which billing provider to use
    const billingProvider = process.env.BILLING_PROVIDER || 'paddle'
    
    if (billingProvider === 'paddle') {
      // Get plan configuration
      const plan = PADDLE_BILLING_PLANS[plan_id as keyof typeof PADDLE_BILLING_PLANS]
      if (!plan || !('paddle_price_id' in plan)) {
        return NextResponse.json({ error: 'Invalid plan or plan not configured' }, { status: 400 })
      }

      // Return user data for frontend checkout (no server-side checkout creation needed)
      return NextResponse.json({
        user: {
          id: user.id,
          email: user.email,
          name: user.shop_name
        },
        plan: {
          id: plan.id,
          name: plan.name,
          price_id: plan.paddle_price_id
        }
      })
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