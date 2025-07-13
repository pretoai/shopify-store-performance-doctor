import { supabaseAdmin } from '@/lib/supabase'

export async function checkAuditLimit(userId: string): Promise<{
  canRunAudit: boolean
  auditsUsed: number
  auditsLimit: number
  isProUser: boolean
}> {
  // Get user subscription status
  const { data: user } = await supabaseAdmin
    .from('users')
    .select('subscription_status')
    .eq('id', userId)
    .single()

  const isProUser = user?.subscription_status === 'pro'
  
  if (isProUser) {
    return {
      canRunAudit: true,
      auditsUsed: 0,
      auditsLimit: -1, // unlimited
      isProUser: true
    }
  }

  // Check free tier usage
  const currentMonth = new Date().toISOString().slice(0, 7) // '2024-01'
  
  const { data: usage } = await supabaseAdmin
    .from('audit_usage')
    .select('audit_count')
    .eq('user_id', userId)
    .eq('month_year', currentMonth)
    .single()

  const auditsUsed = usage?.audit_count || 0
  const auditsLimit = 1 // free tier limit

  return {
    canRunAudit: auditsUsed < auditsLimit,
    auditsUsed,
    auditsLimit,
    isProUser: false
  }
}

export async function incrementAuditUsage(userId: string): Promise<void> {
  const currentMonth = new Date().toISOString().slice(0, 7)
  
  await supabaseAdmin
    .from('audit_usage')
    .upsert({
      user_id: userId,
      month_year: currentMonth,
      audit_count: 1
    }, {
      onConflict: 'user_id,month_year',
      ignoreDuplicates: false
    })
    .select()
    .then(({ data }) => {
      if (data && data[0]) {
        // If record exists, increment the count
        return supabaseAdmin
          .from('audit_usage')
          .update({
            audit_count: (data[0].audit_count || 0) + 1,
            updated_at: new Date().toISOString()
          })
          .eq('id', data[0].id)
      }
    })
}