import Stripe from 'stripe'

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2025-06-30.basil',
})

export const PRICING_PLANS = {
  free: {
    id: 'free',
    name: 'Free',
    price: 0,
    audits_per_month: 1,
    stripe_price_id: process.env.STRIPE_FREE_PRICE_ID!,
    features: ['1 audit per month', 'Basic health check', 'Email reports']
  },
  pro: {
    id: 'pro',
    name: 'Pro',
    price: 15,
    stripe_price_id: process.env.STRIPE_PRO_PRICE_ID!,
    audits_per_month: -1, // unlimited
    features: [
      'Unlimited audits',
      'AI-powered insights',
      'One-click fixes',
      'Revenue impact calculator',
      'Priority support'
    ]
  }
}

export async function createStripeCustomer(email: string, name: string) {
  return await stripe.customers.create({
    email,
    name,
    metadata: {
      source: 'fixnocode'
    }
  })
}

export async function createCheckoutSession(
  customerId: string,
  priceId: string,
  successUrl: string,
  cancelUrl: string
) {
  return await stripe.checkout.sessions.create({
    customer: customerId,
    payment_method_types: ['card'],
    line_items: [
      {
        price: priceId,
        quantity: 1,
      },
    ],
    mode: 'subscription',
    success_url: successUrl,
    cancel_url: cancelUrl,
    allow_promotion_codes: true,
    billing_address_collection: 'auto',
  })
}