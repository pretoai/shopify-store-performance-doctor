// app/api/auth/callback/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { shopify } from '@/lib/shopify'
import { supabaseAdmin } from '@/lib/supabase'
import { ShopifyClient } from '@/lib/shopify'

export async function GET(request: NextRequest) {
  try {
    const callback = await shopify.auth.callback({
      rawRequest: request,
      rawResponse: NextResponse,
    })

    const { session } = callback
    
    if (!session) {
      return NextResponse.json({ error: 'No session created' }, { status: 400 })
    }

    // Get shop information
    const shopifyClient = new ShopifyClient(session.shop, session.accessToken!)
    const shopInfo = await shopifyClient.getShopInfo()

    // Save or update user in database
    const { data: existingUser } = await supabaseAdmin
      .from('users')
      .select('*')
      .eq('shopify_shop_domain', session.shop)
      .single()

    if (existingUser) {
      // Update existing user
      await supabaseAdmin
        .from('users')
        .update({
          shopify_access_token: session.accessToken,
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
          shopify_shop_domain: session.shop,
          email: shopInfo.email,
          shop_name: shopInfo.name,
          shopify_access_token: session.accessToken,
          shop_data: shopInfo
        })
    }

    // Redirect to dashboard
    return NextResponse.redirect(`${process.env.NEXT_PUBLIC_APP_URL}/dashboard?shop=${session.shop}`)
  } catch (error) {
    console.error('Shopify callback error:', error)
    return NextResponse.redirect(`${process.env.NEXT_PUBLIC_APP_URL}?error=auth_failed`)
  }
}