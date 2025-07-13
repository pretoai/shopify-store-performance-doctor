import { NextRequest } from 'next/server'

export function getShopFromRequest(request: NextRequest): string | null {
  const { searchParams } = new URL(request.url)
  return searchParams.get('shop')
}

export function validateShop(shop: string | null): { isValid: boolean; error?: string } {
  if (!shop) {
    return { isValid: false, error: 'Shop parameter required' }
  }

  // Basic validation for shop domain format
  if (!shop.includes('.myshopify.com') && !shop.includes('.myshopify.io')) {
    return { isValid: false, error: 'Invalid shop domain format' }
  }

  return { isValid: true }
} 