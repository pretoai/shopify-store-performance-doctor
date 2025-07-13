// app/api/user/profile/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase'
import { getShopFromRequest, validateShop } from '@/lib/api-utils'

export async function GET(request: NextRequest) {
  try {
    const shop = getShopFromRequest(request)
    const validation = validateShop(shop)

    if (!validation.isValid) {
      return NextResponse.json({ error: validation.error }, { status: 400 })
    }

    // Get user profile with recent audits
    const { data: user, error: userError } = await supabaseAdmin
      .from('users')
      .select(`
        *,
        audits(
          id,
          health_score,
          issues_found,
          revenue_impact_estimate,
          created_at,
          status,
          ai_analysis,
          audit_data
        )
      `)
      .eq('shopify_shop_domain', shop)
      .single()

    if (userError || !user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 })
    }

    // Sort audits by most recent
    const sortedAudits = user.audits?.sort((a: any, b: any) => 
      new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
    ) || []

    return NextResponse.json({
      user: {
        id: user.id,
        shop_domain: user.shopify_shop_domain,
        shop_name: user.shop_name,
        email: user.email,
        subscription_tier: user.subscription_tier,
        onboarding_completed: user.onboarding_completed,
        last_login_at: user.last_login_at,
        shop_data: user.shop_data
      },
      audits: sortedAudits,
      latest_audit: sortedAudits[0] || null,
      stats: {
        total_audits: sortedAudits.length,
        avg_health_score: sortedAudits.length > 0 
          ? Math.round(sortedAudits.reduce((sum: number, audit: any) => sum + (audit.health_score || 0), 0) / sortedAudits.length)
          : 0,
        total_revenue_opportunity: sortedAudits.reduce((sum: number, audit: any) => sum + (audit.revenue_impact_estimate || 0), 0)
      }
    })
  } catch (error) {
    console.error('Get user profile error:', error)
    return NextResponse.json({ error: 'Failed to fetch user profile' }, { status: 500 })
  }
}

export async function PUT(request: NextRequest) {
  try {
    const { updates } = await request.json()
    const shop = getShopFromRequest(request)
    const validation = validateShop(shop)

    if (!validation.isValid) {
      return NextResponse.json({ error: validation.error }, { status: 400 })
    }

    // Update user profile
    const { data: user, error: updateError } = await supabaseAdmin
      .from('users')
      .update({
        ...updates,
        updated_at: new Date().toISOString()
      })
      .eq('shopify_shop_domain', shop)
      .select()
      .single()

    if (updateError) {
      return NextResponse.json({ error: 'Failed to update profile' }, { status: 500 })
    }

    return NextResponse.json({ user })
  } catch (error) {
    console.error('Update user profile error:', error)
    return NextResponse.json({ error: 'Failed to update profile' }, { status: 500 })
  }
}