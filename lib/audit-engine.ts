// lib/audit-engine.ts
import { ShopifyClient } from './shopify'
import { nvidiaAI } from './nvidia-ai'
import axios from 'axios'
import * as cheerio from 'cheerio'
import { AuditResult, AuditIssue, AuditMetric } from '@/types/audit'

export class AuditEngine {
  private shopifyClient: ShopifyClient
  private shopDomain: string

  constructor(shopDomain: string, accessToken: string) {
    this.shopifyClient = new ShopifyClient(shopDomain, accessToken)
    this.shopDomain = shopDomain
  }

  async runFullAudit(): Promise<AuditResult> {
    console.log(`Starting audit for ${this.shopDomain}`)
    
    const issues: AuditIssue[] = []
    const metrics: AuditMetric[] = []

    try {
      // Run all audit checks in parallel for speed
      const [
        performanceResults,
        seoResults,
        mobileResults,
        conversionResults,
        securityResults
      ] = await Promise.all([
        this.auditPerformance(),
        this.auditSEO(),
        this.auditMobile(),
        this.auditConversion(),
        this.auditSecurity()
      ])

      issues.push(...performanceResults.issues, ...seoResults.issues, 
                 ...mobileResults.issues, ...conversionResults.issues, 
                 ...securityResults.issues)
      
      metrics.push(...performanceResults.metrics, ...seoResults.metrics,
                   ...mobileResults.metrics, ...conversionResults.metrics,
                   ...securityResults.metrics)

      // Calculate overall score
      const overallScore = this.calculateOverallScore(issues, metrics)
      
      // Estimate revenue impact
      const revenueImpact = this.estimateRevenueImpact(issues)

      // Generate AI recommendations
      const recommendations = await this.generateRecommendations(issues, metrics)

      return {
        overall_score: overallScore,
        issues: issues.sort((a, b) => b.revenue_impact - a.revenue_impact),
        metrics,
        recommendations,
        estimated_revenue_impact: revenueImpact
      }
    } catch (error) {
      console.error('Audit engine error:', error)
      throw new Error('Failed to complete store audit')
    }
  }

  private async auditPerformance() {
    const issues: AuditIssue[] = []
    const metrics: AuditMetric[] = []

    try {
      // Simulate performance check (since we don't have Google PageSpeed API key)
      const storeUrl = `https://${this.shopDomain}`
      const loadTime = await this.measureLoadTime(storeUrl)
      
      const performanceScore = Math.max(0, 100 - (loadTime - 2) * 20) // Penalize if > 2 seconds
      
      metrics.push({
        name: 'Page Load Time',
        value: loadTime,
        unit: 'seconds',
        benchmark: 3,
        is_good: loadTime <= 3,
        category: 'performance'
      })

      metrics.push({
        name: 'Performance Score',
        value: Math.round(performanceScore),
        unit: 'score',
        benchmark: 90,
        is_good: performanceScore >= 90,
        category: 'performance'
      })

      // Critical performance issues
      if (loadTime > 5) {
        issues.push({
          id: 'critical-page-speed',
          category: 'performance',
          severity: 'critical',
          title: 'Critical Page Speed Issue',
          description: `Your store takes ${loadTime.toFixed(1)} seconds to load. This is severely impacting conversions. For every 1 second delay, conversions drop by 7%.`,
          fix_instructions: 'Optimize images, enable compression, use a CDN, and minimize JavaScript/CSS files.',
          revenue_impact: 800,
          effort_level: 'medium',
          implementation_time: 120
        })
      } else if (loadTime > 3) {
        issues.push({
          id: 'slow-page-speed',
          category: 'performance',
          severity: 'high',
          title: 'Slow Page Loading',
          description: `Your store takes ${loadTime.toFixed(1)} seconds to load. Customers expect sites to load in under 3 seconds.`,
          fix_instructions: 'Compress images, minify CSS/JS files, and enable browser caching.',
          revenue_impact: 300,
          effort_level: 'medium',
          implementation_time: 90
        })
      }
    } catch (error) {
      console.error('Performance audit error:', error)
    }

    return { issues, metrics }
  }

  private async auditSEO() {
    const issues: AuditIssue[] = []
    const metrics: AuditMetric[] = []

    try {
      // Get store products for SEO analysis
      const products = await this.shopifyClient.getProducts(20)
      
      // Analyze homepage SEO
      const homepageHtml = await this.fetchPageContent(`https://${this.shopDomain}`)
      const $ = cheerio.load(homepageHtml)

      // Check meta title
      const metaTitle = $('title').text()
      if (!metaTitle || metaTitle.length < 30) {
        issues.push({
          id: 'missing-meta-title',
          category: 'seo',
          severity: 'high',
          title: 'Missing or Poor Meta Title',
          description: 'Your homepage meta title is missing or too short. This hurts your search rankings and click-through rates.',
          fix_instructions: 'Add a compelling meta title between 50-60 characters that includes your main keyword.',
          fix_code: `<title>Your Store Name - Best [Product Category] | Free Shipping</title>`,
          revenue_impact: 250,
          effort_level: 'easy',
          implementation_time: 15
        })
      }

      // Check meta description
      const metaDescription = $('meta[name="description"]').attr('content')
      if (!metaDescription || metaDescription.length < 120) {
        issues.push({
          id: 'missing-meta-description',
          category: 'seo',
          severity: 'medium',
          title: 'Missing or Poor Meta Description',
          description: 'Your homepage meta description is missing or too short. This affects click-through rates from search results.',
          fix_instructions: 'Add a compelling meta description between 150-160 characters that describes your store and includes a call-to-action.',
          fix_code: `<meta name="description" content="Shop premium [products] with free shipping. Save 20% on your first order. Trusted by 10,000+ customers worldwide.">`,
          revenue_impact: 150,
          effort_level: 'easy',
          implementation_time: 10
        })
      }

      // Check for missing alt text in products
      let productsWithoutAlt = 0
      products.forEach((product: any) => {
        if (product.images && product.images.length > 0) {
          product.images.forEach((image: any) => {
            if (!image.alt || image.alt.trim() === '') {
              productsWithoutAlt++
            }
          })
        }
      })

      if (productsWithoutAlt > 0) {
        issues.push({
          id: 'missing-alt-text',
          category: 'seo',
          severity: productsWithoutAlt > 10 ? 'high' : 'medium',
          title: `${productsWithoutAlt} Images Missing Alt Text`,
          description: `${productsWithoutAlt} product images are missing alt text. This hurts accessibility and SEO, making your products harder to find in Google Images.`,
          fix_instructions: 'Add descriptive alt text to all product images. Include product name, color, and key features.',
          fix_code: `Alt text example: "Blue wireless headphones with noise cancellation"`,
          revenue_impact: productsWithoutAlt * 3,
          effort_level: 'easy',
          implementation_time: productsWithoutAlt * 2
        })
      }

      metrics.push({
        name: 'SEO Title Present',
        value: metaTitle ? 100 : 0,
        unit: 'percentage',
        benchmark: 100,
        is_good: !!metaTitle && metaTitle.length >= 30,
        category: 'seo'
      })

      metrics.push({
        name: 'Products with Alt Text',
        value: Math.round(((products.length * 2 - productsWithoutAlt) / (products.length * 2)) * 100),
        unit: 'percentage',
        benchmark: 100,
        is_good: productsWithoutAlt === 0,
        category: 'seo'
      })

    } catch (error) {
      console.error('SEO audit error:', error)
    }

    return { issues, metrics }
  }

  private async auditMobile() {
    const issues: AuditIssue[] = []
    const metrics: AuditMetric[] = []

    try {
      const homepageHtml = await this.fetchPageContent(`https://${this.shopDomain}`)
      const $ = cheerio.load(homepageHtml)

      // Check viewport meta tag
      const viewportTag = $('meta[name="viewport"]').attr('content')
      if (!viewportTag || !viewportTag.includes('width=device-width')) {
        issues.push({
          id: 'missing-viewport-meta',
          category: 'mobile',
          severity: 'high',
          title: 'Missing Mobile Viewport Meta Tag',
          description: 'Your store is missing the viewport meta tag. This breaks mobile display and makes your site look zoomed out on phones.',
          fix_instructions: 'Add the viewport meta tag to your theme\'s head section.',
          fix_code: '<meta name="viewport" content="width=device-width, initial-scale=1">',
          revenue_impact: 400,
          effort_level: 'easy',
          implementation_time: 5
        })
      }

      // Check for mobile-unfriendly elements
      const hasFlash = homepageHtml.includes('application/x-shockwave-flash')
      if (hasFlash) {
        issues.push({
          id: 'flash-content',
          category: 'mobile',
          severity: 'high',
          title: 'Flash Content Detected',
          description: 'Your store uses Flash content which doesn\'t work on mobile devices. This creates a broken experience for 73% of your visitors.',
          fix_instructions: 'Replace Flash content with HTML5 alternatives, videos, or remove it entirely.',
          revenue_impact: 300,
          effort_level: 'hard',
          implementation_time: 240
        })
      }

      metrics.push({
        name: 'Mobile Viewport Configured',
        value: viewportTag ? 100 : 0,
        unit: 'percentage',
        benchmark: 100,
        is_good: !!viewportTag,
        category: 'mobile'
      })

    } catch (error) {
      console.error('Mobile audit error:', error)
    }

    return { issues, metrics }
  }

  private async auditConversion() {
    const issues: AuditIssue[] = []
    const metrics: AuditMetric[] = []

    try {
      const homepageHtml = await this.fetchPageContent(`https://${this.shopDomain}`)
      const $ = cheerio.load(homepageHtml)

      // Check for trust signals
      const trustSignals = $('.trust-badge, .security-badge, .ssl-badge, .guarantee, .testimonial').length
      if (trustSignals === 0) {
        issues.push({
          id: 'missing-trust-signals',
          category: 'conversion',
          severity: 'medium',
          title: 'Missing Trust Signals',
          description: 'Your store lacks visible trust badges, testimonials, or security indicators. 61% of customers won\'t buy without trust signals.',
          fix_instructions: 'Add customer testimonials, security badges (SSL, payment security), money-back guarantee, or customer review stars to your homepage.',
          revenue_impact: 200,
          effort_level: 'easy',
          implementation_time: 30
        })
      }

      // Check for contact information
      const hasPhone = homepageHtml.includes('tel:') || /\(\d{3}\)\s*\d{3}-\d{4}/.test(homepageHtml)
      const hasEmail = homepageHtml.includes('mailto:') || /@\w+\.\w+/.test(homepageHtml)
      
      if (!hasPhone && !hasEmail) {
        issues.push({
          id: 'missing-contact-info',
          category: 'conversion',
          severity: 'high',
          title: 'Missing Contact Information',
          description: 'Your store doesn\'t display clear contact information. This reduces customer trust and can hurt conversions by 15-20%.',
          fix_instructions: 'Add a phone number and email address in your header or footer. Make them clickable links.',
          fix_code: `<a href="tel:+1234567890">(123) 456-7890</a>\n<a href="mailto:support@yourstore.com">support@yourstore.com</a>`,
          revenue_impact: 300,
          effort_level: 'easy',
          implementation_time: 15
        })
      }

      // Check for search functionality
      const hasSearch = $('input[type="search"], .search-input, #search, [placeholder*="search"]').length > 0
      if (!hasSearch) {
        issues.push({
          id: 'missing-search',
          category: 'conversion',
          severity: 'medium',
          title: 'Missing Search Functionality',
          description: 'Your store doesn\'t have a visible search box. 30% of customers use search, and they convert 3x higher than those who don\'t.',
          fix_instructions: 'Add a prominent search box in your header. Make sure it\'s visible on all pages.',
          revenue_impact: 180,
          effort_level: 'medium',
          implementation_time: 45
        })
      }

      metrics.push({
        name: 'Trust Signals Present',
        value: trustSignals > 0 ? 100 : 0,
        unit: 'percentage',
        benchmark: 100,
        is_good: trustSignals > 0,
        category: 'conversion'
      })

      metrics.push({
        name: 'Contact Info Visible',
        value: (hasPhone && hasEmail) ? 100 : (hasPhone || hasEmail) ? 50 : 0,
        unit: 'percentage',
        benchmark: 100,
        is_good: hasPhone && hasEmail,
        category: 'conversion'
      })

    } catch (error) {
      console.error('Conversion audit error:', error)
    }

    return { issues, metrics }
  }

  private async auditSecurity() {
    const issues: AuditIssue[] = []
    const metrics: AuditMetric[] = []

    try {
      // Check SSL certificate
      const isHttps = this.shopDomain.includes('.myshopify.com') || 
                     await this.checkSSL(`https://${this.shopDomain}`)
      
      if (!isHttps) {
        issues.push({
          id: 'missing-ssl',
          category: 'security',
          severity: 'critical',
          title: 'Missing SSL Certificate',
          description: 'Your store is not using HTTPS. This is a major security risk and Google penalizes non-HTTPS sites in search rankings.',
          fix_instructions: 'Enable SSL certificate in your Shopify admin under Online Store > Preferences. Most hosting providers offer free SSL certificates.',
          revenue_impact: 500,
          effort_level: 'easy',
          implementation_time: 10
        })
      }

      metrics.push({
        name: 'SSL Certificate Active',
        value: isHttps ? 100 : 0,
        unit: 'percentage',
        benchmark: 100,
        is_good: isHttps,
        category: 'security'
      })

    } catch (error) {
      console.error('Security audit error:', error)
    }

    return { issues, metrics }
  }

  private async measureLoadTime(url: string): Promise<number> {
    try {
      const startTime = Date.now()
      await axios.get(url, { timeout: 10000 })
      const endTime = Date.now()
      return (endTime - startTime) / 1000
    } catch (error) {
      return 8 // Return high number if site is down
    }
  }

  private async fetchPageContent(url: string): Promise<string> {
    try {
      const response = await axios.get(url, {
        timeout: 10000,
        headers: {
          'User-Agent': 'Mozilla/5.0 (compatible; FixNoCode-Audit/1.0)'
        }
      })
      return response.data
    } catch (error) {
      console.error(`Error fetching ${url}:`, error)
      return ''
    }
  }

  private async checkSSL(url: string): Promise<boolean> {
    try {
      const response = await axios.head(url, { timeout: 5000 })
      return response.status === 200
    } catch (error) {
      return false
    }
  }

  private calculateOverallScore(issues: AuditIssue[], metrics: AuditMetric[]): number {
    let totalDeductions = 0
    
    issues.forEach(issue => {
      switch (issue.severity) {
        case 'critical':
          totalDeductions += 20
          break
        case 'high':
          totalDeductions += 10
          break
        case 'medium':
          totalDeductions += 5
          break
        case 'low':
          totalDeductions += 2
          break
      }
    })

    // Start with 100 and deduct points
    const score = Math.max(0, 100 - totalDeductions)
    return Math.round(score)
  }

  private estimateRevenueImpact(issues: AuditIssue[]): number {
    return issues.reduce((total, issue) => total + issue.revenue_impact, 0)
  }

  private async generateRecommendations(issues: AuditIssue[], metrics: AuditMetric[]): Promise<string[]> {
    try {
      const auditSummary = {
        total_issues: issues.length,
        critical_issues: issues.filter(i => i.severity === 'critical').length,
        high_issues: issues.filter(i => i.severity === 'high').length,
        categories: {
          seo: issues.filter(i => i.category === 'seo').length,
          performance: issues.filter(i => i.category === 'performance').length,
          mobile: issues.filter(i => i.category === 'mobile').length,
          conversion: issues.filter(i => i.category === 'conversion').length,
          security: issues.filter(i => i.category === 'security').length,
        },
        estimated_revenue_impact: this.estimateRevenueImpact(issues)
      }

      const aiAnalysis = await nvidiaAI.analyzeAuditResults(auditSummary, {
        domain: this.shopDomain,
        metrics: metrics
      })

      // Parse AI response into recommendations array
      const recommendations = aiAnalysis.split('\n')
        .filter(line => line.trim().length > 0 && !line.includes('Store Information'))
        .slice(0, 5) // Limit to top 5 recommendations

      return recommendations.length > 0 ? recommendations : this.getDefaultRecommendations(issues)
    } catch (error) {
      console.error('Error generating recommendations:', error)
      return this.getDefaultRecommendations(issues)
    }
  }

  private getDefaultRecommendations(issues: AuditIssue[]): string[] {
    const recommendations = [
      'Focus on fixing critical and high-severity issues first for maximum impact',
      'Improve mobile page speed to increase conversions by up to 15%',
      'Add missing SEO elements like meta descriptions to boost search visibility',
      'Implement trust signals to build customer confidence and reduce bounce rate',
      'Ensure your store is fully HTTPS enabled for security and SEO benefits'
    ]

    // Customize based on actual issues found
    if (issues.some(i => i.category === 'performance')) {
      recommendations[0] = 'Speed up your site - every 1 second improvement increases conversions by 7%'
    }
    
    if (issues.some(i => i.category === 'mobile')) {
      recommendations[1] = 'Fix mobile issues immediately - 73% of your customers are on mobile'
    }

    return recommendations
  }
}