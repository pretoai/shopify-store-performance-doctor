// app/api/audit/run/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase'
import { AuditEngine } from '@/lib/audit-engine'
import { nvidiaAI } from '@/lib/nvidia-ai'

export async function POST(request: NextRequest) {
  try {
    const { shop_domain, audit_type = 'full' } = await request.json()

    if (!shop_domain) {
      return NextResponse.json({ error: 'Shop domain required' }, { status: 400 })
    }

    // Get user and access token
    const { data: user } = await supabaseAdmin
      .from('users')
      .select('*')
      .eq('shopify_shop_domain', shop_domain)
      .single()

    if (!user || !user.shopify_access_token) {
      return NextResponse.json({ error: 'User not found or not authenticated' }, { status: 404 })
    }

    // Check subscription limits (for free tier) - bypass for fixnocode-staging.myshopify.com
    if (user.subscription_tier === 'free' && shop_domain !== 'fixnocode-staging.myshopify.com') {
      const { data: recentAudits } = await supabaseAdmin
        .from('audits')
        .select('id')
        .eq('user_id', user.id)
        .gte('created_at', new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString())

      if (recentAudits && recentAudits.length >= 1) {
        return NextResponse.json({ 
          error: 'Free plan limit reached. You can run 1 audit per month on the free plan.' 
        }, { status: 403 })
      }
    }

    const startTime = Date.now()

    // Run the audit
    const auditEngine = new AuditEngine(shop_domain, user.shopify_access_token)
    const auditResults = await auditEngine.runFullAudit()

    const completionTime = Math.round((Date.now() - startTime) / 1000)

    // Generate AI analysis
    let aiAnalysis = null
    try {
      aiAnalysis = await nvidiaAI.analyzeAuditResults(auditResults, user.shop_data)
    } catch (error) {
      console.error('AI analysis failed:', error)
      // Continue without AI analysis - don't fail the whole audit
    }

    // Save audit to database
    const { data: audit, error: auditError } = await supabaseAdmin
      .from('audits')
      .insert({
        user_id: user.id,
        audit_type,
        audit_data: auditResults,
        ai_analysis: aiAnalysis,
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

    // Save individual issues
    if (auditResults.issues.length > 0) {
      const issuesData = auditResults.issues.map(issue => ({
        audit_id: audit.id,
        category: issue.category,
        severity: issue.severity,
        title: issue.title,
        description: issue.description,
        fix_instructions: issue.fix_instructions,
        fix_code: issue.fix_code,
        revenue_impact: issue.revenue_impact,
        effort_level: issue.effort_level,
        implementation_time: issue.implementation_time
      }))

      await supabaseAdmin
        .from('audit_issues')
        .insert(issuesData)
    }

    // Update user's last activity
    await supabaseAdmin
      .from('users')
      .update({ 
        last_login_at: new Date().toISOString(),
        updated_at: new Date().toISOString() 
      })
      .eq('id', user.id)

    return NextResponse.json({
      success: true,
      audit_id: audit.id,
      health_score: auditResults.overall_score,
      issues_found: auditResults.issues.length,
      critical_issues: auditResults.issues.filter(i => i.severity === 'critical').length,
      revenue_impact: auditResults.estimated_revenue_impact,
      completion_time: completionTime,
      ai_analysis: aiAnalysis,
      recommendations: auditResults.recommendations
    })

  } catch (error) {
    console.error('Audit API error:', error)
    return NextResponse.json({ 
      error: 'Audit failed. Please try again.' 
    }, { status: 500 })
  }
}