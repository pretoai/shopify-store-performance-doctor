import { NextRequest, NextResponse } from 'next/server'
import { paddleAPI, PADDLE_PLANS } from '@/lib/paddle'
import { supabaseAdmin } from '@/lib/supabase'

export async function POST(request: NextRequest) {
  try {
    const { user_id, plan_id } = await request.json()

    if (!user_id || !plan_id || plan_id === 'free') {
      return NextResponse.json({ error: 'Invalid request' }, { status: 400 })
    }

    const plan = PADDLE_PLANS[plan_id as keyof typeof PADDLE_PLANS]
    if (!plan || !plan.paddle_product_id) {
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

    // Create Paddle checkout URL
    const checkoutUrl = await paddleAPI.createPayLink(
      plan.paddle_product_id,
      user.email || 'customer@fixnocode.com',
      {
        user_id: user.id,
        plan_id: plan_id,
        shop_domain: user.shopify_shop_domain
      }
    )

    return NextResponse.json({ checkout_url: checkoutUrl })
  } catch (error) {
    console.error('Paddle checkout error:', error)
    return NextResponse.json({ error: 'Failed to create checkout' }, { status: 500 })
  }
}