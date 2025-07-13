// types/database.ts
export interface Database {
    public: {
      Tables: {
        users: {
          Row: {
            id: string
            shopify_shop_domain: string
            email: string | null
            shop_name: string | null
            subscription_tier: string
            stripe_customer_id: string | null
            shopify_access_token: string | null
            shop_data: any | null
            onboarding_completed: boolean
            last_login_at: string | null
            created_at: string
            updated_at: string
          }
          Insert: {
            id?: string
            shopify_shop_domain: string
            email?: string | null
            shop_name?: string | null
            subscription_tier?: string
            stripe_customer_id?: string | null
            shopify_access_token?: string | null
            shop_data?: any | null
            onboarding_completed?: boolean
            last_login_at?: string | null
            created_at?: string
            updated_at?: string
          }
          Update: {
            id?: string
            shopify_shop_domain?: string
            email?: string | null
            shop_name?: string | null
            subscription_tier?: string
            stripe_customer_id?: string | null
            shopify_access_token?: string | null
            shop_data?: any | null
            onboarding_completed?: boolean
            last_login_at?: string | null
            created_at?: string
            updated_at?: string
          }
        }
        contacts: {
          Row: {
            id: string
            name: string
            email: string
            company: string | null
            phone: string | null
            message: string
            stores: string | null
            budget: string | null
            plan: string
            source: string
            status: string
            created_at: string
            updated_at: string
          }
          Insert: {
            id?: string
            name: string
            email: string
            company?: string | null
            phone?: string | null
            message: string
            stores?: string | null
            budget?: string | null
            plan: string
            source: string
            status?: string
            created_at?: string
            updated_at?: string
          }
          Update: {
            id?: string
            name?: string
            email?: string
            company?: string | null
            phone?: string | null
            message?: string
            stores?: string | null
            budget?: string | null
            plan?: string
            source?: string
            status?: string
            created_at?: string
            updated_at?: string
          }
        }
        audits: {
          Row: {
            id: string
            user_id: string
            store_id: string | null
            audit_type: string
            audit_data: any
            ai_analysis: any | null
            health_score: number | null
            issues_found: number
            critical_issues: number
            revenue_impact_estimate: number
            completion_time: number | null
            status: string
            created_at: string
          }
          Insert: {
            id?: string
            user_id: string
            store_id?: string | null
            audit_type?: string
            audit_data: any
            ai_analysis?: any | null
            health_score?: number | null
            issues_found?: number
            critical_issues?: number
            revenue_impact_estimate?: number
            completion_time?: number | null
            status?: string
            created_at?: string
          }
          Update: {
            id?: string
            user_id?: string
            store_id?: string | null
            audit_type?: string
            audit_data?: any
            ai_analysis?: any | null
            health_score?: number | null
            issues_found?: number
            critical_issues?: number
            revenue_impact_estimate?: number
            completion_time?: number | null
            status?: string
            created_at?: string
          }
        }
        audit_issues: {
          Row: {
            id: string
            audit_id: string
            category: string
            severity: string
            title: string
            description: string
            fix_instructions: string | null
            fix_code: string | null
            revenue_impact: number
            effort_level: string | null
            implementation_time: number | null
            implemented: boolean
            implemented_at: string | null
            before_screenshot_url: string | null
            after_screenshot_url: string | null
            created_at: string
          }
          Insert: {
            id?: string
            audit_id: string
            category: string
            severity: string
            title: string
            description: string
            fix_instructions?: string | null
            fix_code?: string | null
            revenue_impact?: number
            effort_level?: string | null
            implementation_time?: number | null
            implemented?: boolean
            implemented_at?: string | null
            before_screenshot_url?: string | null
            after_screenshot_url?: string | null
            created_at?: string
          }
          Update: {
            id?: string
            audit_id?: string
            category?: string
            severity?: string
            title?: string
            description?: string
            fix_instructions?: string | null
            fix_code?: string | null
            revenue_impact?: number
            effort_level?: string | null
            implementation_time?: number | null
            implemented?: boolean
            implemented_at?: string | null
            before_screenshot_url?: string | null
            after_screenshot_url?: string | null
            created_at?: string
          }
        }
      }
    }
  }