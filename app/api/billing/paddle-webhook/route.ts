import { NextRequest, NextResponse } from 'next/server'
import { verifyPaddleWebhook, parsePaddleWebhook } from '@/lib/hooks/paddle-webhook'
import { supabaseAdmin } from '@/lib/supabase'

export async function POST(request: NextRequest) {
  try {
    const body = await request.text()
    const signature = request.headers.get('paddle-signature') || ''
    
    // Parse webhook data
    const webhookData = parsePaddleWebhook(body)
    
    // Verify webhook (optional but recommended)
    // if (!verifyPaddleWebhook(webhookData, signature)) {
    //   return NextResponse.json({ error: 'Invalid signature' }, { status: 400 })
    // }

    const alertName = webhookData.alert_name

    switch (alertName) {
      case 'subscription_created':
        await handleSubscriptionCreated(webhookData)
        break
      case 'subscription_updated':
        await handleSubscriptionUpdated(webhookData)
        break
      case 'subscription_cancelled':
        await handleSubscriptionCancelled(webhookData)
        break
      case 'subscription_payment_succeeded':
        await handlePaymentSucceeded(webhookData)
        break
      case 'subscription_payment_failed':
        await handlePaymentFailed(webhookData)
        break
    }

    return NextResponse.json({ received: true })
  } catch (error) {
    console.error('Paddle webhook error:', error)
    return NextResponse.json({ error: 'Webhook processing failed' }, { status: 500 })
  }
}

async function handleSubscriptionCreated(data: any) {
  const customData = JSON.parse(data.passthrough || '{}')
  const userId = customData.user_id
  const planId = customData.plan_id

  if (!userId) {
    console.error('No user_id in webhook data')
    return
  }

  // Update user subscription status
  await supabaseAdmin
    .from('users')
    .update({ 
      subscription_status: planId,
      current_period_end: new Date(data.next_bill_date).toISOString(),
      paddle_customer_id: data.user_id
    })
    .eq('id', userId)

  // Create subscription record
  await supabaseAdmin
    .from('subscriptions')
    .insert({
      user_id: userId,
      paddle_subscription_id: data.subscription_id,
      paddle_customer_id: data.user_id,
      status: 'active',
      plan_id: planId,
      current_period_start: new Date().toISOString(),
      current_period_end: new Date(data.next_bill_date).toISOString(),
      cancel_at_period_end: false
    })
}

async function handleSubscriptionUpdated(data: any) {
  await supabaseAdmin
    .from('subscriptions')
    .update({
      status: data.status,
      current_period_end: new Date(data.next_bill_date).toISOString(),
      cancel_at_period_end: data.cancel_url ? true : false,
      updated_at: new Date().toISOString()
    })
    .eq('paddle_subscription_id', data.subscription_id)
}

async function handleSubscriptionCancelled(data: any) {
  const { data: sub } = await supabaseAdmin
    .from('subscriptions')
    .select('user_id')
    .eq('paddle_subscription_id', data.subscription_id)
    .single()

  if (sub) {
    // Downgrade user to free tier
    await supabaseAdmin
      .from('users')
      .update({ subscription_status: 'free' })
      .eq('id', sub.user_id)

    // Update subscription status
    await supabaseAdmin
      .from('subscriptions')
      .update({
        status: 'cancelled',
        updated_at: new Date().toISOString()
      })
      .eq('paddle_subscription_id', data.subscription_id)
  }
}

async function handlePaymentSucceeded(data: any) {
  // Update subscription status to active
  await supabaseAdmin
    .from('subscriptions')
    .update({
      status: 'active',
      current_period_end: new Date(data.next_bill_date).toISOString(),
      updated_at: new Date().toISOString()
    })
    .eq('paddle_subscription_id', data.subscription_id)
}

async function handlePaymentFailed(data: any) {
  // Update subscription status
  await supabaseAdmin
    .from('subscriptions')
    .update({
      status: 'past_due',
      updated_at: new Date().toISOString()
    })
    .eq('paddle_subscription_id', data.subscription_id)
}