import { NextRequest, NextResponse } from 'next/server'
import { createCheckoutSession, PRICING_PLANS } from '@/lib/stripe'
import { supabaseAdmin } from '@/lib/supabase'
import { createStripeCustomer } from '@/lib/stripe'

export async function POST(request: NextRequest) {
  try {
    const { user_id, plan_id } = await request.json()

    if (!user_id || !plan_id || plan_id === 'free') {
      return NextResponse.json({ error: 'Invalid request' }, { status: 400 })
    }

    const plan = PRICING_PLANS[plan_id as keyof typeof PRICING_PLANS]
    if (!plan || !plan.stripe_price_id) {
      return NextResponse.json({ error: 'Invalid plan' }, { status: 400 })
    }

    // Get user
    const { data: user, error: userError } = await supabaseAdmin
      .from('users')
      .select('*')
      .eq('id', user_id)
      .single()

    if (userError || !user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 })
    }

    // Create or get Stripe customer
    let customerId = user.stripe_customer_id
    if (!customerId) {
      const customer = await createStripeCustomer(
        user.email || 'no-email@fixnocode.com',
        user.shop_name || 'Store Owner'
      )
      customerId = customer.id

      // Update user with Stripe customer ID
      await supabaseAdmin
        .from('users')
        .update({ stripe_customer_id: customerId })
        .eq('id', user.id)
    }

    // Create checkout session
    const session = await createCheckoutSession(
      customerId,
      plan.stripe_price_id,
      `${process.env.NEXT_PUBLIC_APP_URL}/dashboard?success=true`,
      `${process.env.NEXT_PUBLIC_APP_URL}/dashboard?canceled=true`
    )

    return NextResponse.json({ checkout_url: session.url })
  } catch (error) {
    console.error('Create checkout error:', error)
    return NextResponse.json({ error: 'Failed to create checkout' }, { status: 500 })
  }
}