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
  before_screenshot_url?: string
  after_screenshot_url?: string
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

export interface ScreenshotResult {
  before_url: string
  after_url: string
  comparison_url?: string
}

export interface CodeFix {
  code: string
  instructions: string
  file_location: string
  implementation_steps: string[]
  estimated_impact: number
}