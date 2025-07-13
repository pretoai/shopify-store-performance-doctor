# Paddle Billing Implementation Guide

This document outlines the complete implementation of Paddle Billing for the Shopify Store Performance Doctor application.

## Overview

The new implementation uses Paddle's modern Billing API with overlay checkout instead of redirect-based checkout, providing a better user experience.

## Key Changes

1. **Overlay Checkout**: Users stay on your site during checkout
2. **Modern API**: Uses Paddle's new Billing API instead of legacy APIs
3. **Better UX**: No more 404 errors or broken redirects
4. **Real-time Events**: Immediate feedback on payment status

## Environment Variables

Add these to your `.env.local` file:

```bash
# Paddle Billing Configuration
PADDLE_CLIENT_TOKEN=your_client_token  # From Paddle Billing dashboard
PADDLE_API_KEY=your_api_key           # Server-side API key
PADDLE_WEBHOOK_SECRET=your_webhook_secret
NEXT_PUBLIC_PADDLE_ENVIRONMENT=sandbox # or 'production'

# Price IDs (from Paddle Billing dashboard)
PADDLE_PRO_PRICE_ID=pri_01k02h18x8pkvg6bnw3agrfcxb
PADDLE_AGENCY_PRICE_ID=pri_your_agency_price_id

# Public variables (for client-side)
NEXT_PUBLIC_PADDLE_CLIENT_TOKEN=your_client_token
NEXT_PUBLIC_PADDLE_ENVIRONMENT=sandbox
```

## Files Updated

### 1. New Paddle Billing Library
- **File**: `lib/paddle-billing.ts`
- **Purpose**: Modern Paddle Billing API integration
- **Features**: 
  - Overlay checkout initialization
  - Plan configuration
  - Server-side API for subscription management

### 2. New Checkout Component
- **File**: `components/billing/PaddleBillingCheckout.tsx`
- **Purpose**: Overlay checkout component
- **Features**:
  - Opens checkout as overlay
  - Handles success/error callbacks
  - Real-time event handling

### 3. Updated API Routes
- **File**: `app/api/billing/create-checkout/route.ts`
- **Changes**: Returns user data instead of checkout URLs
- **File**: `app/api/billing/paddle-webhook/route.ts`
- **Changes**: Updated for new Paddle Billing webhook format

### 4. Updated Dashboard Component
- **File**: `components/dashboard/BillingStatus.tsx`
- **Changes**: Uses new Paddle Billing checkout component

## Database Schema Updates

Run these SQL commands to update your database:

```sql
-- Update subscriptions table for Paddle Billing
ALTER TABLE subscriptions ADD COLUMN IF NOT EXISTS paddle_subscription_id VARCHAR(255);
ALTER TABLE subscriptions ADD COLUMN IF NOT EXISTS paddle_customer_id VARCHAR(255);

-- Add indexes
CREATE INDEX IF NOT EXISTS idx_subscriptions_paddle_billing_id ON subscriptions(paddle_subscription_id);
```

## Setup Steps

### 1. Paddle Dashboard Setup
1. Go to your Paddle Billing dashboard
2. Create products for Pro and Agency plans
3. Get the price IDs (start with `pri_`)
4. Configure webhook endpoint: `https://yourdomain.com/api/billing/paddle-webhook`

### 2. Environment Configuration
1. Add all environment variables to your `.env.local`
2. For production, update `NEXT_PUBLIC_PADDLE_ENVIRONMENT=production`
3. Update price IDs with your actual Paddle price IDs

### 3. Testing
1. Start in sandbox mode
2. Test checkout flow with test cards
3. Verify webhook handling
4. Test subscription management

## Usage Examples

### Basic Checkout Component
```tsx
import PaddleBillingCheckout from '@/components/billing/PaddleBillingCheckout'

<PaddleBillingCheckout
  userId={user.id}
  userEmail={user.email}
  planId="pro"
  onSuccess={() => {
    console.log('Payment successful!')
    window.location.reload()
  }}
  onError={(error) => {
    console.error('Payment failed:', error)
  }}
/>
```

### Server-side Subscription Management
```tsx
import { paddleBillingAPI } from '@/lib/paddle-billing'

// Get subscription details
const subscription = await paddleBillingAPI.getSubscription(subscriptionId)

// Cancel subscription
await paddleBillingAPI.cancelSubscription(subscriptionId)
```

## Webhook Events Handled

The webhook handler processes these events:
- `subscription.created` - New subscription
- `subscription.updated` - Subscription changes
- `subscription.canceled` - Subscription cancellation
- `transaction.completed` - Successful payments

## Troubleshooting

### Common Issues

1. **Checkout not opening**: Verify `NEXT_PUBLIC_PADDLE_CLIENT_TOKEN` is set
2. **Webhook errors**: Check `PADDLE_WEBHOOK_SECRET` configuration
3. **Price ID errors**: Ensure price IDs are correct in environment variables

### Debug Mode

Enable debug logging by adding to your component:
```tsx
useEffect(() => {
  const initPaddle = async () => {
    try {
      const paddleInstance = await initializePaddleBilling()
      console.log('Paddle initialized:', paddleInstance)
    } catch (error) {
      console.error('Paddle init error:', error)
    }
  }
  initPaddle()
}, [])
```

## Migration from Old Implementation

If migrating from the old Paddle implementation:

1. **Backup**: Backup your current billing data
2. **Update Components**: Replace old checkout components with new ones
3. **Test**: Test thoroughly in sandbox mode
4. **Deploy**: Deploy to production with new environment variables

## Security Considerations

1. **Webhook Verification**: Always verify webhook signatures
2. **API Keys**: Keep server-side API keys secure
3. **Environment Variables**: Use different keys for sandbox/production
4. **HTTPS**: Ensure webhook endpoints use HTTPS

## Support

For issues with this implementation:
1. Check Paddle's official documentation
2. Verify environment variable configuration
3. Test in sandbox mode first
4. Check browser console for client-side errors
5. Check server logs for webhook errors 