// app/api/billing/paddle-checkout/route.ts (Simplified for Paddle Billing)
import { NextRequest, NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase'
import { PADDLE_BILLING_PLANS } from '@/lib/paddle-billing'

export async function POST(request: NextRequest) {
  try {
    const { user_id, plan_id } = await request.json()

    if (!user_id || !plan_id || plan_id === 'free') {
      return NextResponse.json({ error: 'Invalid request' }, { status: 400 })
    }

    const plan = PADDLE_BILLING_PLANS[plan_id as keyof typeof PADDLE_BILLING_PLANS]
    if (!plan || !('paddle_price_id' in plan)) {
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

    // Return user data for frontend checkout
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

  } catch (error) {
    console.error('Paddle checkout API error:', error)
    return NextResponse.json({ error: 'Failed to prepare checkout' }, { status: 500 })
  }
}