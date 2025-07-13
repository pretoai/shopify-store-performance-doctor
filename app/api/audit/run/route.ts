import { NextRequest, NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase'
import { AuditEngine } from '@/lib/audit-engine'
import { checkAuditLimit, incrementAuditUsage } from '@/lib/billing'
import { getShopFromRequest, validateShop } from '@/lib/api-utils'

export async function POST(request: NextRequest) {
  try {
    const auditData = await request.json()
    const shop = getShopFromRequest(request)
    const validation = validateShop(shop)

    if (!validation.isValid) {
      return NextResponse.json({ error: validation.error }, { status: 400 })
    }

    // Get user by shop domain
    const { data: user, error: userError } = await supabaseAdmin
      .from('users')
      .select('*')
      .eq('shopify_shop_domain', shop)
      .single()

    if (userError || !user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 })
    }

    if (!user.shopify_access_token) {
      return NextResponse.json({ error: 'User not authenticated' }, { status: 401 })
    }

    // Check audit limits
    const auditCheck = await checkAuditLimit(user.id)
    
    if (!auditCheck.canRunAudit) {
      return NextResponse.json({ 
        error: 'Audit limit reached',
        message: `You've used ${auditCheck.auditsUsed}/${auditCheck.auditsLimit} audits this month. Upgrade to Pro for unlimited audits.`,
        upgrade_required: true
      }, { status: 403 })
    }

    const startTime = Date.now()

    // Run the audit
    const auditEngine = new AuditEngine(shop!, user.shopify_access_token)
    const auditResults = await auditEngine.runFullAudit()

    const completionTime = Math.round((Date.now() - startTime) / 1000)

    // Save audit to database
    const { data: audit, error: auditError } = await supabaseAdmin
      .from('audits')
      .insert({
        user_id: user.id,
        audit_type: 'full',
        audit_data: auditResults,
        health_score: auditResults.overall_score,
        issues_found: auditResults.issues.length,
        critical_issues: auditResults.issues.filter(i => i.severity === 'critical').length,
        revenue_impact_estimate: auditResults.estimated_revenue_impact,
        completion_time: completionTime,
        status: 'completed'
      })
      .select()
      .single()

    if (auditError) {
      console.error('Error saving audit:', auditError)
      return NextResponse.json({ error: 'Failed to save audit' }, { status: 500 })
    }

    // Increment usage for free tier users
    if (!auditCheck.isProUser) {
      await incrementAuditUsage(user.id)
    }

    return NextResponse.json({
      audit_id: audit.id,
      health_score: auditResults.overall_score,
      issues_found: auditResults.issues.length,
      revenue_impact: auditResults.estimated_revenue_impact,
      completion_time: completionTime
    })

  } catch (error) {
    console.error('Audit API error:', error)
    return NextResponse.json({ 
      error: 'Audit failed. Please try again.' 
    }, { status: 500 })
  }
}