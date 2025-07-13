// Abstract billing service that can work with both Stripe and Paddle

export interface BillingProvider {
    createCheckout(userId: string, planId: string): Promise<string>
    cancelSubscription(subscriptionId: string): Promise<void>
    getSubscription(subscriptionId: string): Promise<any>
  }
  
  class PaddleBillingService implements BillingProvider {
    async createCheckout(userId: string, planId: string): Promise<string> {
      const response = await fetch('/api/billing/paddle-checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ user_id: userId, plan_id: planId })
      })
      
      const data = await response.json()
      return data.checkout_url
    }
  
    async cancelSubscription(subscriptionId: string): Promise<void> {
      // Implementation for Paddle cancellation
    }
  
    async getSubscription(subscriptionId: string): Promise<any> {
      // Implementation for Paddle subscription retrieval
    }
  }
  
  class StripeBillingService implements BillingProvider {
    async createCheckout(userId: string, planId: string): Promise<string> {
      const response = await fetch('/api/billing/create-checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ user_id: userId, plan_id: planId })
      })
      
      const data = await response.json()
      return data.checkout_url
    }
  
    async cancelSubscription(subscriptionId: string): Promise<void> {
      // Implementation for Stripe cancellation
    }
  
    async getSubscription(subscriptionId: string): Promise<any> {
      // Implementation for Stripe subscription retrieval
    }
  }
  
  // Factory to get the active billing provider
  export function getBillingProvider(): BillingProvider {
    const provider = process.env.BILLING_PROVIDER || 'paddle' // or 'stripe'
    
    switch (provider) {
      case 'paddle':
        return new PaddleBillingService()
      case 'stripe':
        return new StripeBillingService()
      default:
        return new PaddleBillingService()
    }
  }