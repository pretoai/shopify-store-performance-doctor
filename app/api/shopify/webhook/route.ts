// app/api/shopify/webhook/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase'

export async function POST(request: NextRequest) {
  try {
    const topic = request.headers.get('x-shopify-topic')
    const shop = request.headers.get('x-shopify-shop-domain')
    
    console.log(`Shopify webhook received: ${topic} for shop: ${shop}`)

    if (topic === 'app/uninstalled' && shop) {
      // Mark user as inactive when app is uninstalled
      await supabaseAdmin
        .from('users')
        .update({ 
          shopify_access_token: null,
          updated_at: new Date().toISOString()
        })
        .eq('shopify_shop_domain', shop)
      
      console.log(`App uninstalled for shop: ${shop}`)
    }

    return NextResponse.json({ status: 'received' })
  } catch (error) {
    console.error('Shopify webhook error:', error)
    return NextResponse.json({ error: 'Webhook processing failed' }, { status: 500 })
  }
}