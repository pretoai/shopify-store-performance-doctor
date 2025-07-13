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
    // Create the authorization URL manually
    const authUrl = `https://${shop}/admin/oauth/authorize?` + new URLSearchParams({
      client_id: process.env.SHOPIFY_API_KEY!,
      scope: process.env.SHOPIFY_SCOPES!,
      redirect_uri: `${process.env.NEXT_PUBLIC_APP_URL}/api/auth/callback`,
      state: 'nonce',
    }).toString()

    return NextResponse.redirect(authUrl)
  } catch (error) {
    console.error('Shopify auth error:', error)
    return NextResponse.json({ error: 'Authentication failed' }, { status: 500 })
  }
}