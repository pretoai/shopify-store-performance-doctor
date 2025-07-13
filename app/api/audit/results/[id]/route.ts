// app/api/audit/results/[id]/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase'

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: auditId } = await params

    if (!auditId) {
      return NextResponse.json({ error: 'Audit ID required' }, { status: 400 })
    }

    // Get audit with issues
    const { data: audit, error: auditError } = await supabaseAdmin
      .from('audits')
      .select(`
        *,
        audit_issues(*)
      `)
      .eq('id', auditId)
      .single()

    if (auditError || !audit) {
      return NextResponse.json({ error: 'Audit not found' }, { status: 404 })
    }

    // Get user info for context
    const { data: user } = await supabaseAdmin
      .from('users')
      .select('shopify_shop_domain, shop_name, email')
      .eq('id', audit.user_id)
      .single()

    return NextResponse.json({
      audit,
      user,
      issues: audit.audit_issues || [],
      summary: {
        health_score: audit.health_score,
        issues_found: audit.issues_found,
        critical_issues: audit.critical_issues,
        revenue_impact: audit.revenue_impact_estimate,
        completion_time: audit.completion_time
      }
    })
  } catch (error) {
    console.error('Get audit results error:', error)
    return NextResponse.json({ error: 'Failed to fetch audit results' }, { status: 500 })
  }
}