// app/api/shopify/gdpr/shop/redact/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase'

export async function POST(request: NextRequest) {
  try {
    const webhook = await request.json()
    
    console.log('GDPR Shop Redaction Request:', {
      shop_id: webhook.shop_id,
      shop_domain: webhook.shop_domain
    })

    // When a shop uninstalls the app, delete their data
    if (webhook.shop_domain) {
      await supabaseAdmin
        .from('users')
        .delete()
        .eq('shopify_shop_domain', webhook.shop_domain)
    }

    return NextResponse.json({ status: 'received' })
  } catch (error) {
    console.error('GDPR Shop Redaction error:', error)
    return NextResponse.json({ error: 'Failed to process shop redaction' }, { status: 500 })
  }
}