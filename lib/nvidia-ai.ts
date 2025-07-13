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
      this.apiKey = process.env.NVIDIA_API_KEY || 'placeholder-key'
    }
  
    async analyzeAuditResults(auditData: any, storeData: any): Promise<string> {
      if (!process.env.NVIDIA_API_KEY) {
        return this.getFallbackAnalysis(auditData, storeData)
      }
  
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
            model: "qwen/qwen2.5-7b-instruct",  // Qwen instruct model
            messages: [
              {
                role: 'system',
                content: 'You are an expert Shopify store optimization consultant with 10+ years of experience. You understand the psychology of online shoppers and have helped thousands of stores increase their revenue. Provide specific, actionable insights that directly impact revenue.'
              },
              {
                role: 'user',
                content: prompt
              }
            ],
            temperature: 0.3,  // Slightly higher for more creative insights
            max_tokens: 3000,  // More tokens for detailed analysis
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
        return this.getFallbackAnalysis(auditData, storeData)
      }
    }
  
    private buildAnalysisPrompt(auditData: any, storeData: any): string {
      return `
  As a senior Shopify optimization consultant, analyze this store audit and provide strategic insights that will directly increase revenue.
  
  **STORE CONTEXT:**
  - Domain: ${storeData.domain}
  - Business Type: Shopify store
  - Current Health Score: ${auditData.overall_score || 'N/A'}/100
  - Issues Identified: ${auditData.issues?.length || 0}
  - Critical Issues: ${auditData.issues?.filter((i: any) => i.severity === 'critical').length || 0}
  - Estimated Revenue Impact: ${auditData.estimated_revenue_impact || 0}/month
  
  **DETAILED ANALYSIS REQUIRED:**
  
  **1. EXECUTIVE SUMMARY** (2-3 sentences max)
  Write like you're speaking to a busy store owner. What's the bottom line impact?
  
  **2. TOP 3 PRIORITY ISSUES** (Revenue impact focus)
  For each issue, explain:
  - WHY it's costing money (customer psychology)
  - HOW MUCH revenue impact (specific estimates)
  - WHEN to fix it (urgency level)
  
  **3. QUICK WINS** (Under 30 minutes each)
  List 2-3 fixes that can be implemented immediately for fast revenue impact.
  
  **4. WEEK-BY-WEEK IMPLEMENTATION ROADMAP**
  - **Week 1:** Most critical fixes (highest revenue impact)
  - **Week 2-3:** Medium priority optimizations  
  - **Week 4-5:** Long-term improvements
  
  **5. SPECIFIC REVENUE PROJECTIONS**
  Based on the fixes, estimate realistic revenue increases:
  - Month 1 impact: $X additional revenue
  - Month 3 impact: $Y additional revenue
  - 6-month potential: $Z additional revenue
  
  **WRITING STYLE:**
  - Use plain English (avoid technical jargon)
  - Be specific with numbers and timelines
  - Focus on business impact, not just technical issues
  - Write like you're a consultant who has helped 1000+ stores
  - Include psychological insights about customer behavior
  
  **FORMAT:** Use markdown formatting with clear headers and bullet points.
  `
    }

    private getFallbackAnalysis(auditData: any, storeData: any): string {
      const issues = auditData.issues || []
      const criticalIssues = issues.filter((i: any) => i.severity === 'critical')
      const overallScore = auditData.overall_score || 0
      
      return `# Store Performance Analysis

## Executive Summary
Your store has a health score of ${overallScore}/100 with ${issues.length} identified issues. ${criticalIssues.length} critical issues require immediate attention to prevent revenue loss.

## Top Priority Issues
${criticalIssues.slice(0, 3).map((issue: any, index: number) => `
### ${index + 1}. ${issue.title}
- **Impact:** ${issue.severity === 'critical' ? 'High revenue loss' : 'Moderate impact'}
- **Urgency:** ${issue.severity === 'critical' ? 'Fix within 24 hours' : 'Fix within 1 week'}
- **Description:** ${issue.description}
`).join('')}

## Quick Wins (Under 30 minutes)
1. **Review and fix critical issues first** - These are costing you money right now
2. **Optimize page load speed** - Every second of delay costs conversions
3. **Check mobile responsiveness** - 60% of shoppers use mobile devices

## Implementation Roadmap
- **Week 1:** Fix all critical issues
- **Week 2-3:** Address medium priority issues
- **Week 4-5:** Implement long-term optimizations

## Revenue Projections
- **Month 1:** 10-15% revenue increase from critical fixes
- **Month 3:** 20-30% revenue increase from full optimization
- **6-month potential:** 40-50% revenue increase with ongoing optimization

*Note: This is a fallback analysis. For more detailed insights, please ensure your NVIDIA API key is configured.*`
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