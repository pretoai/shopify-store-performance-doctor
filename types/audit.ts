// types/audit.ts
export interface AuditResult {
    overall_score: number
    issues: AuditIssue[]
    metrics: AuditMetric[]
    recommendations: string[]
    estimated_revenue_impact: number
  }
  
  export interface AuditIssue {
    id: string
    category: 'seo' | 'performance' | 'conversion' | 'mobile' | 'security'
    severity: 'critical' | 'high' | 'medium' | 'low'
    title: string
    description: string
    fix_instructions?: string
    fix_code?: string
    revenue_impact: number
    effort_level: 'easy' | 'medium' | 'hard'
    implementation_time: number // minutes
  }
  
  export interface AuditMetric {
    name: string
    value: number
    unit: string
    benchmark: number
    is_good: boolean
    category: string
  }
  
  export interface ShopifyStore {
    domain: string
    name: string
    email: string
    currency: string
    timezone: string
    plan_name: string
    created_at: string
    updated_at: string
  }