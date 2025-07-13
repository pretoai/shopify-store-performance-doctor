import { NextRequest, NextResponse } from 'next/server'
import { stripe } from '@/lib/stripe'
import { supabaseAdmin } from '@/lib/supabase'
import Stripe from 'stripe'

export async function POST(request: NextRequest) {
  const sig = request.headers.get('stripe-signature')!
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET!

  let event: Stripe.Event

  try {
    const body = await request.text()
    event = stripe.webhooks.constructEvent(body, sig, webhookSecret)
  } catch (err) {
    console.error('Webhook signature verification failed:', err)
    return NextResponse.json({ error: 'Invalid signature' }, { status: 400 })
  }

  try {
    switch (event.type) {
      case 'checkout.session.completed':
        await handleCheckoutCompleted(event.data.object as Stripe.Checkout.Session)
        break
      case 'customer.subscription.updated':
        await handleSubscriptionUpdated(event.data.object as Stripe.Subscription)
        break
      case 'customer.subscription.deleted':
        await handleSubscriptionCanceled(event.data.object as Stripe.Subscription)
        break
      case 'invoice.payment_failed':
        await handlePaymentFailed(event.data.object as Stripe.Invoice)
        break
    }

    return NextResponse.json({ received: true })
  } catch (error) {
    console.error('Webhook handler error:', error)
    return NextResponse.json({ error: 'Webhook handling failed' }, { status: 500 })
  }
}

async function handleCheckoutCompleted(session: Stripe.Checkout.Session) {
  const customerId = session.customer as string
  const subscriptionId = session.subscription as string

  // Get subscription details
  const subscription = await stripe.subscriptions.retrieve(subscriptionId)
  
  // Update user subscription status
  const { data: user } = await supabaseAdmin
    .from('users')
    .select('id')
    .eq('stripe_customer_id', customerId)
    .single()

  if (user) {
    await supabaseAdmin
      .from('users')
      .update({ 
        subscription_tier: 'pro',
        stripe_customer_id: customerId
      })
      .eq('id', user.id)
  }
}

async function handleSubscriptionUpdated(subscription: Stripe.Subscription) {
  // Update user subscription status based on subscription status
  const { data: user } = await supabaseAdmin
    .from('users')
    .select('id')
    .eq('stripe_customer_id', subscription.customer as string)
    .single()

  if (user) {
    const subscriptionTier = subscription.status === 'active' ? 'pro' : 'free'
    
    await supabaseAdmin
      .from('users')
      .update({ 
        subscription_tier: subscriptionTier
      })
      .eq('id', user.id)
  }
}

async function handleSubscriptionCanceled(subscription: Stripe.Subscription) {
  // Downgrade user to free tier
  await supabaseAdmin
    .from('users')
    .update({ subscription_tier: 'free' })
    .eq('stripe_customer_id', subscription.customer as string)
}

async function handlePaymentFailed(invoice: Stripe.Invoice) {
  // Handle failed payments - could send notifications, etc.
  console.log('Payment failed for invoice:', invoice.id)
  
  // Optionally downgrade user to free tier on payment failure
  if (invoice.customer) {
    await supabaseAdmin
      .from('users')
      .update({ subscription_tier: 'free' })
      .eq('stripe_customer_id', invoice.customer as string)
  }
}
