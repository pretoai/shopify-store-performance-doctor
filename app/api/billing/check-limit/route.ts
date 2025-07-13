import { NextRequest, NextResponse } from 'next/server'
import { checkAuditLimit } from '@/lib/billing'
import { supabaseAdmin } from '@/lib/supabase'
import { getShopFromRequest, validateShop } from '@/lib/api-utils'

export async function GET(request: NextRequest) {
  try {
    const shop = getShopFromRequest(request)
    const validation = validateShop(shop)

    if (!validation.isValid) {
      return NextResponse.json({ error: validation.error }, { status: 400 })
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