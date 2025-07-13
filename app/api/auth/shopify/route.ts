// app/api/auth/shopify/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { shopify } from '@/lib/shopify'

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const shop = searchParams.get('shop')

  if (!shop) {
    return NextResponse.json({ error: 'Missing shop parameter' }, { status: 400 })
  }

  try {
    // Create the authorization URL
    const authRoute = await shopify.auth.begin({
      shop,
      callbackPath: '/api/auth/callback',
      isOnline: false,
      rawRequest: request,
      rawResponse: NextResponse,
    })

    return NextResponse.redirect(authRoute)
  } catch (error) {
    console.error('Shopify auth error:', error)
    return NextResponse.json({ error: 'Authentication failed' }, { status: 500 })
  }
}