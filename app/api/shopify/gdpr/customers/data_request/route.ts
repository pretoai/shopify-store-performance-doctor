// app/api/shopify/gdpr/customers/data_request/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase'

export async function POST(request: NextRequest) {
  try {
    const webhook = await request.json()
    
    // Log the data request for compliance
    console.log('GDPR Data Request:', {
      shop_id: webhook.shop_id,
      shop_domain: webhook.shop_domain,
      customer: webhook.customer,
      orders_requested: webhook.orders_requested
    })

    // In a real app, you would:
    // 1. Find all customer data in your database
    // 2. Compile it into a report
    // 3. Send it to the customer
    
    // For now, just acknowledge receipt
    return NextResponse.json({ status: 'received' })
  } catch (error) {
    console.error('GDPR Data Request error:', error)
    return NextResponse.json({ error: 'Failed to process data request' }, { status: 500 })
  }
}