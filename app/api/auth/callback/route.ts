// app/api/auth/callback/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase'
import { ShopifyClient } from '@/lib/shopify'
import crypto from 'crypto'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const code = searchParams.get('code')
    const shop = searchParams.get('shop')
    const state = searchParams.get('state')

    if (!code || !shop) {
      return NextResponse.json({ error: 'Missing authorization code or shop' }, { status: 400 })
    }

    // Exchange code for access token
    const tokenResponse = await fetch(`https://${shop}/admin/oauth/access_token`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        client_id: process.env.SHOPIFY_API_KEY!,
        client_secret: process.env.SHOPIFY_API_SECRET!,
        code,
      }),
    })

    if (!tokenResponse.ok) {
      throw new Error('Failed to exchange code for access token')
    }

    const tokenData = await tokenResponse.json()
    const accessToken = tokenData.access_token

    // Get shop information
    const shopifyClient = new ShopifyClient(shop, accessToken)
    const shopInfo = await shopifyClient.getShopInfo()

    // Save or update user in database
    const { data: existingUser } = await supabaseAdmin
      .from('users')
      .select('*')
      .eq('shopify_shop_domain', shop)
      .single()

    if (existingUser) {
      // Update existing user
      await supabaseAdmin
        .from('users')
        .update({
          shopify_access_token: accessToken,
          shop_data: shopInfo,
          last_login_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        })
        .eq('id', existingUser.id)
    } else {
      // Create new user
      await supabaseAdmin
        .from('users')
        .insert({
          shopify_shop_domain: shop,
          email: shopInfo.email,
          shop_name: shopInfo.name,
          shopify_access_token: accessToken,
          shop_data: shopInfo
        })
    }

    // Redirect to dashboard with shop parameter for initial localStorage setup
    return NextResponse.redirect(`${process.env.NEXT_PUBLIC_APP_URL}/dashboard?shop=${shop}&auth=success`)
  } catch (error) {
    console.error('Shopify callback error:', error)
    return NextResponse.redirect(`${process.env.NEXT_PUBLIC_APP_URL}?error=auth_failed`)
  }
}