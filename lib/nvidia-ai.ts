// lib/nvidia-ai.ts
interface NvidiaResponse {
    choices: Array<{
      message: {
        role: string
        content: string
      }
    }>
    usage: {
      prompt_tokens: number
      completion_tokens: number
      total_tokens: number
    }
  }
  
  export class NvidiaAI {
    private apiKey: string
    private baseUrl = 'https://integrate.api.nvidia.com/v1'
    
    constructor() {
      this.apiKey = process.env.NVIDIA_API_KEY!
    }
  
    async analyzeAuditResults(auditData: any, storeData: any): Promise<string> {
      const prompt = this.buildAnalysisPrompt(auditData, storeData)
      
      try {
        const response = await fetch(`${this.baseUrl}/chat/completions`, {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${this.apiKey}`,
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify({
            model: "meta/llama-3.1-405b-instruct",
            messages: [
              {
                role: 'system',
                content: 'You are an expert Shopify store optimization consultant. Analyze audit data and provide actionable insights in plain English.'
              },
              {
                role: 'user',
                content: prompt
              }
            ],
            temperature: 0.2,
            max_tokens: 2000,
            stream: false
          })
        })
  
        if (!response.ok) {
          throw new Error(`NVIDIA API error: ${response.statusText}`)
        }
  
        const data: NvidiaResponse = await response.json()
        return data.choices[0]?.message?.content || 'Analysis failed'
      } catch (error) {
        console.error('NVIDIA AI analysis error:', error)
        throw new Error('Failed to analyze audit results')
      }
    }
  
    private buildAnalysisPrompt(auditData: any, storeData: any): string {
      return `
  Analyze this Shopify store audit data and provide insights:
  
  Store Information:
  - Domain: ${storeData.domain}
  - Products: ${storeData.product_count || 'Unknown'}
  - Monthly Revenue: ${storeData.monthly_revenue || 'Unknown'}
  
  Audit Results:
  - Health Score: ${auditData.overall_score}/100
  - Issues Found: ${auditData.issues?.length || 0}
  - Critical Issues: ${auditData.issues?.filter((i: any) => i.severity === 'critical').length || 0}
  - Revenue Impact: $${auditData.estimated_revenue_impact}/month
  
  Please provide:
  1. Executive Summary (2-3 sentences)
  2. Top 3 Priority Issues (with revenue impact estimates)
  3. Quick Wins (easy fixes under 30 minutes)
  4. Implementation Timeline (what to fix first, second, third)
  
  Use plain English, avoid technical jargon. Focus on business impact.
  `
    }
  
    async generateFixInstructions(issue: any): Promise<string> {
      const prompt = `
  Generate step-by-step fix instructions for this Shopify store issue:
  
  Issue: ${issue.title}
  Description: ${issue.description}
  Category: ${issue.category}
  Severity: ${issue.severity}
  
  Provide:
  1. Clear, non-technical explanation of the problem
  2. Step-by-step fix instructions
  3. Code snippets if needed (Shopify Liquid, CSS, or JavaScript)
  4. Estimated time to implement
  5. Expected impact on store performance
  
  Make it actionable for a store owner with basic technical skills.
  `
  
      try {
        const response = await this.analyzeAuditResults({ issue }, { context: 'fix_generation' })
        return response
      } catch (error) {
        console.error('Fix generation error:', error)
        return 'Unable to generate fix instructions at this time.'
      }
    }
  }
  
  export const nvidiaAI = new NvidiaAI()