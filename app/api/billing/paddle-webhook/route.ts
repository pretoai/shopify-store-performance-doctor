// app/api/billing/paddle-webhook/route.ts (Updated for Paddle Billing)
import { NextRequest, NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase'
import crypto from 'crypto'

export async function POST(request: NextRequest) {
  try {
    const body = await request.text()
    const signature = request.headers.get('paddle-signature')

    // Verify webhook signature
    if (!verifyWebhookSignature(body, signature)) {
      return NextResponse.json({ error: 'Invalid signature' }, { status: 400 })
    }

    const event = JSON.parse(body)
    console.log('Paddle webhook event:', event.event_type)

    switch (event.event_type) {
      case 'subscription.created':
        await handleSubscriptionCreated(event.data)
        break
      case 'subscription.updated':
        await handleSubscriptionUpdated(event.data)
        break
      case 'subscription.canceled':
        await handleSubscriptionCanceled(event.data)
        break
      case 'transaction.completed':
        await handleTransactionCompleted(event.data)
        break
    }

    return NextResponse.json({ received: true })
  } catch (error) {
    console.error('Webhook error:', error)
    return NextResponse.json({ error: 'Webhook failed' }, { status: 500 })
  }
}

function verifyWebhookSignature(body: string, signature: string | null): boolean {
  if (!signature) return false
  
  const secret = process.env.PADDLE_WEBHOOK_SECRET!
  const expectedSignature = crypto
    .createHmac('sha256', secret)
    .update(body)
    .digest('hex')
  
  return crypto.timingSafeEqual(
    Buffer.from(signature),
    Buffer.from(expectedSignature)
  )
}

async function handleSubscriptionCreated(data: any) {
  const customData = data.custom_data
  if (!customData?.user_id) return

  // Update user subscription
  await supabaseAdmin
    .from('users')
    .update({
      subscription_status: customData.plan_id,
      current_period_end: data.next_billed_at,
      paddle_customer_id: data.customer_id
    })
    .eq('id', customData.user_id)

  // Create subscription record
  await supabaseAdmin
    .from('subscriptions')
    .insert({
      user_id: customData.user_id,
      paddle_subscription_id: data.id,
      paddle_customer_id: data.customer_id,
      status: data.status,
      plan_id: customData.plan_id,
      current_period_start: data.current_billing_period.starts_at,
      current_period_end: data.current_billing_period.ends_at,
      cancel_at_period_end: false
    })
}

async function handleSubscriptionUpdated(data: any) {
  await supabaseAdmin
    .from('subscriptions')
    .update({
      status: data.status,
      current_period_start: data.current_billing_period?.starts_at,
      current_period_end: data.current_billing_period?.ends_at,
      updated_at: new Date().toISOString()
    })
    .eq('paddle_subscription_id', data.id)
}

async function handleSubscriptionCanceled(data: any) {
  const { data: sub } = await supabaseAdmin
    .from('subscriptions')
    .select('user_id')
    .eq('paddle_subscription_id', data.id)
    .single()

  if (sub) {
    await supabaseAdmin
      .from('users')
      .update({ subscription_status: 'free' })
      .eq('id', sub.user_id)

    await supabaseAdmin
      .from('subscriptions')
      .update({ status: 'canceled' })
      .eq('paddle_subscription_id', data.id)
  }
}

async function handleTransactionCompleted(data: any) {
  // Handle successful payments
  console.log('Payment completed:', data.id)
}