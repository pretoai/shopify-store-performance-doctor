import { NextRequest, NextResponse } from 'next/server'
import { checkAuditLimit } from '@/lib/billing'
import { supabaseAdmin } from '@/lib/supabase'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const shop = searchParams.get('shop')

    if (!shop) {
      return NextResponse.json({ error: 'Shop parameter required' }, { status: 400 })
    }

    // Get user by shop domain
    const { data: user, error: userError } = await supabaseAdmin
      .from('users')
      .select('id')
      .eq('shopify_shop_domain', shop)
      .single()

    if (userError || !user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 })
    }

    // Check audit limit
    const auditCheck = await checkAuditLimit(user.id)

    return NextResponse.json(auditCheck)
  } catch (error) {
    console.error('Check audit limit error:', error)
    return NextResponse.json({ error: 'Failed to check audit limit' }, { status: 500 })
  }
} 