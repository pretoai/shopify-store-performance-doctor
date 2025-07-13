// lib/audit-engine.ts - Enhanced with comprehensive code generation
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

      // Critical performance issues with enhanced code generation
      if (loadTime > 5) {
        issues.push({
          id: 'critical-page-speed',
          category: 'performance',
          severity: 'critical',
          title: 'Critical Page Speed Issue',
          description: `Your store takes ${loadTime.toFixed(1)} seconds to load. This is severely impacting conversions. For every 1 second delay, conversions drop by 7%.`,
          fix_instructions: this.generatePerformanceFixInstructions('critical'),
          fix_code: this.generatePerformanceFixCode('critical'),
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
          fix_instructions: this.generatePerformanceFixInstructions('high'),
          fix_code: this.generatePerformanceFixCode('high'),
          revenue_impact: 300,
          effort_level: 'medium',
          implementation_time: 90
        })
      }

      // Check for image optimization
      const homepageHtml = await this.fetchPageContent(storeUrl)
      const $ = cheerio.load(homepageHtml)
      const images = $('img').length
      const imagesWithoutSrcset = $('img:not([srcset])').length
      
      if (imagesWithoutSrcset > 0) {
        issues.push({
          id: 'unoptimized-images',
          category: 'performance',
          severity: 'medium',
          title: 'Unoptimized Images Detected',
          description: `${imagesWithoutSrcset} out of ${images} images are not optimized for different screen sizes. This slows down mobile loading.`,
          fix_instructions: this.generateImageOptimizationInstructions(),
          fix_code: this.generateImageOptimizationCode(),
          revenue_impact: 150,
          effort_level: 'medium',
          implementation_time: 60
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
      const shopInfo = await this.shopifyClient.getShopInfo()
      
      // Analyze homepage SEO
      const homepageHtml = await this.fetchPageContent(`https://${this.shopDomain}`)
      const $ = cheerio.load(homepageHtml)

      // Check meta title with enhanced code generation
      const metaTitle = $('title').text()
      if (!metaTitle || metaTitle.length < 30) {
        issues.push({
          id: 'missing-meta-title',
          category: 'seo',
          severity: 'high',
          title: 'Missing or Poor Meta Title',
          description: 'Your homepage meta title is missing or too short. This hurts your search rankings and click-through rates.',
          fix_instructions: this.generateMetaTitleInstructions(shopInfo),
          fix_code: this.generateMetaTitleCode(shopInfo),
          revenue_impact: 250,
          effort_level: 'easy',
          implementation_time: 15
        })
      }

      // Check meta description with enhanced code generation
      const metaDescription = $('meta[name="description"]').attr('content')
      if (!metaDescription || metaDescription.length < 120) {
        issues.push({
          id: 'missing-meta-description',
          category: 'seo',
          severity: 'medium',
          title: 'Missing or Poor Meta Description',
          description: 'Your homepage meta description is missing or too short. This affects click-through rates from search results.',
          fix_instructions: this.generateMetaDescriptionInstructions(shopInfo),
          fix_code: this.generateMetaDescriptionCode(shopInfo),
          revenue_impact: 150,
          effort_level: 'easy',
          implementation_time: 10
        })
      }

      // Check for missing alt text with specific examples
      let productsWithoutAlt = 0
      const sampleProductsWithoutAlt: any[] = []
      
      products.forEach((product: any) => {
        if (product.images && product.images.length > 0) {
          product.images.forEach((image: any) => {
            if (!image.alt || image.alt.trim() === '') {
              productsWithoutAlt++
              if (sampleProductsWithoutAlt.length < 3) {
                sampleProductsWithoutAlt.push(product)
              }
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
          fix_instructions: this.generateAltTextInstructions(sampleProductsWithoutAlt),
          fix_code: this.generateAltTextCode(sampleProductsWithoutAlt),
          revenue_impact: productsWithoutAlt * 3,
          effort_level: 'easy',
          implementation_time: productsWithoutAlt * 2
        })
      }

      // Check for missing H1 tag
      const h1Tags = $('h1').length
      if (h1Tags === 0) {
        issues.push({
          id: 'missing-h1',
          category: 'seo',
          severity: 'medium',
          title: 'Missing H1 Heading Tag',
          description: 'Your homepage is missing an H1 tag. This is crucial for SEO as it tells search engines what your page is about.',
          fix_instructions: this.generateH1Instructions(shopInfo),
          fix_code: this.generateH1Code(shopInfo),
          revenue_impact: 100,
          effort_level: 'easy',
          implementation_time: 10
        })
      }

      // Check for missing schema markup
      const hasSchema = homepageHtml.includes('application/ld+json') || homepageHtml.includes('schema.org')
      if (!hasSchema) {
        issues.push({
          id: 'missing-schema',
          category: 'seo',
          severity: 'medium',
          title: 'Missing Schema Markup',
          description: 'Your store is missing structured data markup. This limits rich snippets in search results.',
          fix_instructions: this.generateSchemaInstructions(shopInfo),
          fix_code: this.generateSchemaCode(shopInfo),
          revenue_impact: 120,
          effort_level: 'hard',
          implementation_time: 180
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

      // Check viewport meta tag with enhanced instructions
      const viewportTag = $('meta[name="viewport"]').attr('content')
      if (!viewportTag || !viewportTag.includes('width=device-width')) {
        issues.push({
          id: 'missing-viewport-meta',
          category: 'mobile',
          severity: 'high',
          title: 'Missing Mobile Viewport Meta Tag',
          description: 'Your store is missing the viewport meta tag. This breaks mobile display and makes your site look zoomed out on phones.',
          fix_instructions: this.generateViewportInstructions(),
          fix_code: this.generateViewportCode(),
          revenue_impact: 400,
          effort_level: 'easy',
          implementation_time: 5
        })
      }

      // Check for mobile-unfriendly fonts
      const smallFonts = $('*').filter((_, el: any) => {
        const fontSize = $(el).css('font-size')
        return Boolean(fontSize && parseInt(fontSize) < 16)
      }).length

      if (smallFonts > 5) {
        issues.push({
          id: 'small-mobile-fonts',
          category: 'mobile',
          severity: 'medium',
          title: 'Small Mobile Font Sizes',
          description: 'Text on your site may be too small for mobile users. Google recommends 16px minimum font size.',
          fix_instructions: this.generateMobileFontInstructions(),
          fix_code: this.generateMobileFontCode(),
          revenue_impact: 150,
          effort_level: 'easy',
          implementation_time: 30
        })
      }

      // Check for mobile navigation
      const hasMobileNav = $('.mobile-nav, .hamburger, [data-mobile-nav]').length > 0
      if (!hasMobileNav) {
        issues.push({
          id: 'missing-mobile-nav',
          category: 'mobile',
          severity: 'high',
          title: 'Missing Mobile Navigation',
          description: 'Your store doesn\'t have a mobile-friendly navigation menu. This makes it hard for mobile users to browse your products.',
          fix_instructions: this.generateMobileNavInstructions(),
          fix_code: this.generateMobileNavCode(),
          revenue_impact: 350,
          effort_level: 'medium',
          implementation_time: 90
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

      // Check for trust signals with enhanced code generation
      const trustSignals = $('.trust-badge, .security-badge, .ssl-badge, .guarantee, .testimonial').length
      if (trustSignals === 0) {
        issues.push({
          id: 'missing-trust-signals',
          category: 'conversion',
          severity: 'medium',
          title: 'Missing Trust Signals',
          description: 'Your store lacks visible trust badges, testimonials, or security indicators. 61% of customers won\'t buy without trust signals.',
          fix_instructions: this.generateTrustSignalsInstructions(),
          fix_code: this.generateTrustSignalsCode(),
          revenue_impact: 200,
          effort_level: 'easy',
          implementation_time: 30
        })
      }

      // Check for contact information with enhanced code
      const hasPhone = homepageHtml.includes('tel:') || /\(\d{3}\)\s*\d{3}-\d{4}/.test(homepageHtml)
      const hasEmail = homepageHtml.includes('mailto:') || /@\w+\.\w+/.test(homepageHtml)
      
      if (!hasPhone && !hasEmail) {
        issues.push({
          id: 'missing-contact-info',
          category: 'conversion',
          severity: 'high',
          title: 'Missing Contact Information',
          description: 'Your store doesn\'t display clear contact information. This reduces customer trust and can hurt conversions by 15-20%.',
          fix_instructions: this.generateContactInfoInstructions(),
          fix_code: this.generateContactInfoCode(),
          revenue_impact: 300,
          effort_level: 'easy',
          implementation_time: 15
        })
      }

      // Check for urgency/scarcity elements
      const hasUrgency = homepageHtml.includes('limited time') || 
                        homepageHtml.includes('only') ||
                        homepageHtml.includes('sale ends') ||
                        $('.countdown, .stock-counter').length > 0

      if (!hasUrgency) {
        issues.push({
          id: 'missing-urgency',
          category: 'conversion',
          severity: 'low',
          title: 'Missing Urgency Elements',
          description: 'Your store lacks urgency or scarcity elements. These can increase conversions by 20-30%.',
          fix_instructions: this.generateUrgencyInstructions(),
          fix_code: this.generateUrgencyCode(),
          revenue_impact: 250,
          effort_level: 'medium',
          implementation_time: 45
        })
      }

      // Check for clear call-to-action buttons
      const ctaButtons = $('button:contains("Buy"), .btn:contains("Shop"), .cta, [class*="add-to-cart"]').length
      if (ctaButtons < 2) {
        issues.push({
          id: 'weak-cta',
          category: 'conversion',
          severity: 'medium',
          title: 'Weak Call-to-Action Buttons',
          description: 'Your store has few or unclear call-to-action buttons. Strong CTAs can improve conversions by 15%.',
          fix_instructions: this.generateCTAInstructions(),
          fix_code: this.generateCTACode(),
          revenue_impact: 180,
          effort_level: 'easy',
          implementation_time: 20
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
          fix_instructions: this.generateSSLInstructions(),
          fix_code: this.generateSSLCode(),
          revenue_impact: 500,
          effort_level: 'easy',
          implementation_time: 10
        })
      }

      // Check for mixed content
      const homepageHtml = await this.fetchPageContent(`https://${this.shopDomain}`)
      const hasMixedContent = homepageHtml.includes('src="http://') || 
                             homepageHtml.includes('href="http://')
      
      if (hasMixedContent && isHttps) {
        issues.push({
          id: 'mixed-content',
          category: 'security',
          severity: 'medium',
          title: 'Mixed Content Warning',
          description: 'Your HTTPS store loads some content over HTTP. This triggers browser warnings and reduces trust.',
          fix_instructions: this.generateMixedContentInstructions(),
          fix_code: this.generateMixedContentCode(),
          revenue_impact: 100,
          effort_level: 'medium',
          implementation_time: 60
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

  // ========== CODE GENERATION METHODS ==========

  private generatePerformanceFixInstructions(severity: string): string {
    const baseInstructions = `
To fix page speed issues:

1. **Compress Images**: Use tools like TinyPNG to reduce image file sizes by 60-80%
2. **Enable Browser Caching**: Add cache headers to store static files
3. **Minify CSS/JS**: Remove unnecessary code and whitespace
4. **Use a CDN**: Serve content from servers closer to your users
`

    if (severity === 'critical') {
      return baseInstructions + `
5. **Emergency Actions**:
   - Remove unused apps immediately
   - Disable heavy animations/sliders
   - Compress all images over 100KB
   - Contact your theme developer for optimization`
    }

    return baseInstructions
  }

  private generatePerformanceFixCode(severity: string): string {
    return `<!-- Add to theme.liquid head section -->
<link rel="preload" href="{{ 'theme.css' | asset_url }}" as="style">
<link rel="preload" href="{{ 'theme.js' | asset_url }}" as="script">

<!-- Image optimization example -->
{% assign image_size = '800x' %}
<img src="{{ product.featured_image | img_url: image_size }}"
     alt="{{ product.featured_image.alt | escape }}"
     loading="lazy"
     width="800"
     height="600">

<!-- Browser caching via .htaccess -->
<IfModule mod_expires.c>
  ExpiresActive on
  ExpiresByType text/css "access plus 1 year"
  ExpiresByType application/javascript "access plus 1 year"
  ExpiresByType image/png "access plus 1 year"
  ExpiresByType image/jpg "access plus 1 year"
</IfModule>`
  }

  private generateImageOptimizationInstructions(): string {
    return `
To optimize images for faster loading:

1. **Add Responsive Images**: Use srcset to serve different sizes
2. **Enable Lazy Loading**: Load images only when needed
3. **Use WebP Format**: Modern format that's 25-35% smaller
4. **Set Proper Dimensions**: Always specify width/height

Steps:
1. Go to your theme editor
2. Find product image templates
3. Replace img tags with the optimized code below
4. Test on mobile devices`
  }

  private generateImageOptimizationCode(): string {
    return `<!-- Replace standard img tags with this optimized version -->
<img src="{{ product.featured_image | img_url: '800x' }}"
     srcset="{{ product.featured_image | img_url: '400x' }} 400w,
             {{ product.featured_image | img_url: '600x' }} 600w,
             {{ product.featured_image | img_url: '800x' }} 800w,
             {{ product.featured_image | img_url: '1200x' }} 1200w"
     sizes="(max-width: 400px) 400px,
            (max-width: 600px) 600px,
            (max-width: 800px) 800px,
            1200px"
     alt="{{ product.featured_image.alt | escape }}"
     loading="lazy"
     width="800"
     height="600"
     class="product-image">

<!-- CSS for responsive images -->
<style>
.product-image {
  max-width: 100%;
  height: auto;
}
</style>`
  }

  private generateMetaTitleInstructions(shopInfo: any): string {
    return `
To add an effective meta title:

1. **Go to Online Store → Themes → Actions → Edit Code**
2. **Open theme.liquid file**
3. **Find the <title> tag in the <head> section**
4. **Replace it with the code below**

Your title should:
- Be 50-60 characters long
- Include your main keyword
- Be unique and descriptive
- Include your store name`
  }

  private generateMetaTitleCode(shopInfo: any): string {
    const storeName = shopInfo?.name || 'Your Store'
    return `<!-- Replace existing <title> tag with this -->
<title>
  {%- if template.name == 'index' -%}
    {{ page_title }}{% unless page_title contains shop.name %} - {{ shop.name }}{% endunless %}
  {%- elsif template.name == 'product' -%}
    {{ product.title }} - {{ product.type }} | {{ shop.name }}
  {%- elsif template.name == 'collection' -%}
    {{ collection.title }} - Shop {{ collection.title }} | {{ shop.name }}
  {%- else -%}
    {{ page_title }}{% unless page_title contains shop.name %} - {{ shop.name }}{% endunless %}
  {%- endif -%}
</title>

<!-- Example for homepage -->
<title>${storeName} - Premium [Your Product Category] | Free Shipping Worldwide</title>`
  }

  private generateMetaDescriptionInstructions(shopInfo: any): string {
    return `
To add an effective meta description:

1. **Go to Online Store → Themes → Actions → Edit Code**
2. **Open theme.liquid file**
3. **Find the <head> section**
4. **Add the meta description code below after the <title> tag**

Your description should:
- Be 150-160 characters long
- Include main keywords naturally
- Have a clear call-to-action
- Be unique for each page`
  }

  private generateMetaDescriptionCode(shopInfo: any): string {
    const storeName = shopInfo?.name || 'Your Store'
    return `<!-- Add this meta description to theme.liquid -->
<meta name="description" content="
{%- if template.name == 'index' -%}
  Shop premium products at ${storeName}. Free shipping on orders over $50. Trusted by thousands of customers worldwide. Save 20% on your first order!
{%- elsif template.name == 'product' -%}
  {{ product.description | strip_html | truncate: 155 }}. Buy {{ product.title }} with free shipping and easy returns.
{%- elsif template.name == 'collection' -%}
  Shop {{ collection.title }} collection at ${storeName}. {{ collection.description | strip_html | truncate: 100 }}. Free shipping available.
{%- else -%}
  {{ page_description | default: shop.description | strip_html | truncate: 155 }}
{%- endif -%}
">

<!-- Example for homepage -->
<meta name="description" content="Shop premium [products] with free shipping worldwide. Save 20% on your first order. 5-star rated by 10,000+ customers. Easy returns guaranteed!">`
  }

  private generateAltTextInstructions(sampleProducts: any[]): string {
    return `
To add alt text to product images:

1. **Go to Products in your Shopify admin**
2. **Click on each product**
3. **Click on product images**
4. **Add descriptive alt text**

Alt text should describe:
- Product name and type
- Color and key features
- Important details visible in image

Example products needing alt text:
${sampleProducts.map(p => `- ${p.title}`).join('\n')}`
  }

  private generateAltTextCode(sampleProducts: any[]): string {
    const examples = sampleProducts.slice(0, 3).map(product => 
      `"${product.title} - [color] [product type] with [key feature]"`
    ).join('\n')

    return `<!-- Examples of good alt text for your products -->
${examples || '"Blue wireless headphones with noise cancellation"'}

<!-- Template for bulk editing in theme files -->
{% for image in product.images %}
  <img src="{{ image | img_url: '800x' }}" 
       alt="{{ image.alt | default: product.title | escape }}"
       loading="lazy">
{% endfor %}

<!-- Shopify Admin: Go to each product and add alt text like: -->
"[Color] [Product Name] - [Key Feature/Benefit]"
"Premium leather wallet - RFID blocking with 12 card slots"
"Organic cotton t-shirt - soft breathable fabric in navy blue"`
  }

  private generateH1Instructions(shopInfo: any): string {
    return `
To add an H1 heading tag:

1. **Go to Online Store → Themes → Actions → Edit Code**
2. **Open templates/index.liquid (homepage template)**
3. **Add an H1 tag prominently on your homepage**
4. **Make sure only ONE H1 exists per page**

Your H1 should:
- Clearly describe what you sell
- Include your main keyword
- Be the largest heading on the page
- Be visible to users (not hidden)`
  }

  private generateH1Code(shopInfo: any): string {
    const storeName = shopInfo?.name || 'Your Store'
    return `<!-- Add this H1 to your homepage template -->
<h1 class="homepage-title">
  Welcome to ${storeName} - Premium [Your Product Category]
</h1>

<!-- Alternative H1 options -->
<h1>Shop the Best [Product Category] Online</h1>
<h1>Premium [Products] with Free Worldwide Shipping</h1>
<h1>${storeName} - Your Trusted [Product Category] Store</h1>

<!-- CSS to style your H1 -->
<style>
.homepage-title {
  font-size: 2.5rem;
  font-weight: bold;
  text-align: center;
  margin: 2rem 0;
  color: #333;
}

@media (max-width: 768px) {
  .homepage-title {
    font-size: 2rem;
  }
}
</style>`
  }

  private generateSchemaInstructions(shopInfo: any): string {
    return `
To add Schema markup for better search results:

1. **Go to Online Store → Themes → Actions → Edit Code**
2. **Open theme.liquid file**
3. **Add the JSON-LD script before closing </head> tag**
4. **Test your markup at schema.org/validator**

Schema markup helps:
- Show rich snippets in search results
- Display star ratings and prices
- Improve click-through rates
- Help Google understand your content`
  }

  private generateSchemaCode(shopInfo: any): string {
    const storeName = shopInfo?.name || 'Your Store'
    const storeEmail = shopInfo?.email || 'info@yourstore.com'
    
    return `<!-- Add this Schema markup to theme.liquid before </head> -->
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Store",
  "name": "${storeName}",
  "image": "{{ shop.brand.logo | img_url: '300x' }}",
  "url": "{{ shop.url }}",
  "telephone": "+1-234-567-8900",
  "email": "${storeEmail}",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Your Street Address",
    "addressLocality": "Your City",
    "addressRegion": "Your State",
    "postalCode": "12345",
    "addressCountry": "US"
  },
  "openingHoursSpecification": {
    "@type": "OpeningHoursSpecification",
    "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    "opens": "09:00",
    "closes": "17:00"
  },
  "sameAs": [
    "https://www.facebook.com/yourstore",
    "https://www.instagram.com/yourstore",
    "https://twitter.com/yourstore"
  ]
}
</script>

<!-- Product Schema (add to product templates) -->
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Product",
  "name": "{{ product.title }}",
  "image": "{{ product.featured_image | img_url: '800x' }}",
  "description": "{{ product.description | strip_html | truncate: 200 }}",
  "brand": {
    "@type": "Brand",
    "name": "{{ shop.name }}"
  },
  "offers": {
    "@type": "Offer",
    "url": "{{ shop.url }}{{ product.url }}",
    "priceCurrency": "{{ cart.currency.iso_code }}",
    "price": "{{ product.price | money_without_currency }}",
    "availability": "{% if product.available %}InStock{% else %}OutOfStock{% endif %}"
  }
}
</script>`
  }

  private generateViewportInstructions(): string {
    return `
To add the mobile viewport meta tag:

1. **Go to Online Store → Themes → Actions → Edit Code**
2. **Open theme.liquid file**
3. **Find the <head> section**
4. **Add the viewport meta tag at the top of <head>**

This tag tells mobile browsers:
- How to control the page's dimensions
- How to control scaling
- Ensures proper mobile display`
  }

  private generateViewportCode(): string {
    return `<!-- Add this as the FIRST meta tag in <head> section of theme.liquid -->
<meta name="viewport" content="width=device-width, initial-scale=1, shrink-to-fit=no">

<!-- Alternative with more control -->
<meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5, user-scalable=yes">

<!-- Complete head section example -->
<head>
  <meta charset="utf-8">
  <meta http-equiv="X-UA-Compatible" content="IE=edge">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  
  <title>{{ page_title }}</title>
  <!-- Rest of your head content -->
</head>`
  }

  private generateMobileFontInstructions(): string {
    return `
To fix small mobile fonts:

1. **Go to Online Store → Themes → Actions → Edit Code**
2. **Open assets/theme.scss.liquid or theme.css**
3. **Add mobile font sizing CSS**
4. **Test on actual mobile devices**

Mobile font guidelines:
- Minimum 16px for body text
- 18px+ for better readability
- Use rem units for scalability`
  }

  private generateMobileFontCode(): string {
    return `/* Add to your theme's CSS file */
/* Base font size for mobile */
html {
  font-size: 16px; /* Ensure 16px minimum */
}

body {
  font-size: 1rem; /* 16px */
  line-height: 1.6;
}

/* Mobile-specific font sizes */
@media (max-width: 768px) {
  body {
    font-size: 1.125rem; /* 18px for better mobile readability */
  }
  
  h1 { font-size: 2rem; }    /* 32px */
  h2 { font-size: 1.75rem; } /* 28px */
  h3 { font-size: 1.5rem; }  /* 24px */
  
  .product-title {
    font-size: 1.25rem; /* 20px */
  }
  
  .product-price {
    font-size: 1.375rem; /* 22px */
    font-weight: bold;
  }
  
  /* Button text */
  .btn, button {
    font-size: 1.125rem; /* 18px */
    padding: 12px 20px;
  }
}`
  }

  private generateMobileNavInstructions(): string {
    return `
To add mobile navigation:

1. **Go to Online Store → Themes → Actions → Edit Code**
2. **Open sections/header.liquid**
3. **Add hamburger menu HTML**
4. **Add CSS for mobile menu styling**
5. **Add JavaScript for menu toggle**

Mobile nav should include:
- Hamburger menu icon
- Slide-out or dropdown menu
- Clear navigation links
- Search functionality`
  }

  private generateMobileNavCode(): string {
    return `<!-- Add to header.liquid -->
<nav class="mobile-nav">
  <!-- Hamburger Menu Button -->
  <button class="mobile-menu-toggle" aria-label="Toggle mobile menu">
    <span class="hamburger-line"></span>
    <span class="hamburger-line"></span>
    <span class="hamburger-line"></span>
  </button>
  
  <!-- Mobile Menu -->
  <div class="mobile-menu">
    <div class="mobile-menu-content">
      {% for link in linklists.main-menu.links %}
        <a href="{{ link.url }}" class="mobile-menu-link">
          {{ link.title }}
        </a>
      {% endfor %}
      
      <!-- Mobile Search -->
      <div class="mobile-search">
        <form action="/search" method="get">
          <input type="search" name="q" placeholder="Search products...">
          <button type="submit">Search</button>
        </form>
      </div>
    </div>
  </div>
</nav>

<!-- CSS -->
<style>
.mobile-nav {
  display: none;
}

@media (max-width: 768px) {
  .mobile-nav {
    display: block;
  }
  
  .mobile-menu-toggle {
    display: flex;
    flex-direction: column;
    background: none;
    border: none;
    padding: 10px;
    cursor: pointer;
  }
  
  .hamburger-line {
    width: 25px;
    height: 3px;
    background: #333;
    margin: 3px 0;
    transition: 0.3s;
  }
  
  .mobile-menu {
    position: fixed;
    top: 0;
    left: -100%;
    width: 80%;
    height: 100vh;
    background: white;
    transition: left 0.3s ease;
    z-index: 1000;
  }
  
  .mobile-menu.active {
    left: 0;
  }
  
  .mobile-menu-link {
    display: block;
    padding: 15px 20px;
    border-bottom: 1px solid #eee;
    text-decoration: none;
    color: #333;
  }
}
</style>

<!-- JavaScript -->
<script>
document.addEventListener('DOMContentLoaded', function() {
  const toggle = document.querySelector('.mobile-menu-toggle');
  const menu = document.querySelector('.mobile-menu');
  
  toggle.addEventListener('click', function() {
    menu.classList.toggle('active');
  });
});
</script>`
  }

  private generateTrustSignalsInstructions(): string {
    return `
To add trust signals to your store:

1. **Add Security Badges**: SSL, payment security icons
2. **Customer Testimonials**: Real customer reviews
3. **Guarantees**: Money-back, satisfaction guarantees
4. **Social Proof**: Customer count, ratings

Where to add:
- Homepage header/footer
- Product pages
- Checkout page
- About page`
  }

  private generateTrustSignalsCode(): string {
    return `<!-- Add to homepage or layout/theme.liquid -->
<section class="trust-signals">
  <div class="container">
    <h3>Why Customers Trust Us</h3>
    
    <!-- Security Badges -->
    <div class="security-badges">
      <img src="ssl-badge.png" alt="SSL Secured" class="trust-badge">
      <img src="payment-secure.png" alt="Secure Payments" class="trust-badge">
      <span class="security-text">🔒 SSL Secured Checkout</span>
    </div>
    
    <!-- Customer Stats -->
    <div class="customer-stats">
      <div class="stat">
        <strong>10,000+</strong>
        <span>Happy Customers</span>
      </div>
      <div class="stat">
        <strong>4.9/5</strong>
        <span>★★★★★ Rating</span>
      </div>
      <div class="stat">
        <strong>99.8%</strong>
        <span>Satisfaction Rate</span>
      </div>
    </div>
    
    <!-- Guarantees -->
    <div class="guarantees">
      <div class="guarantee">
        <span class="icon">🚚</span>
        <h4>Free Shipping</h4>
        <p>On orders over $50</p>
      </div>
      <div class="guarantee">
        <span class="icon">↩️</span>
        <h4>30-Day Returns</h4>
        <p>Easy returns policy</p>
      </div>
      <div class="guarantee">
        <span class="icon">💯</span>
        <h4>100% Satisfaction</h4>
        <p>Money-back guarantee</p>
      </div>
    </div>
    
    <!-- Customer Testimonial -->
    <div class="testimonial">
      <blockquote>
        "Amazing quality and fast shipping! Will definitely order again."
      </blockquote>
      <cite>- Sarah M., Verified Customer ⭐⭐⭐⭐⭐</cite>
    </div>
  </div>
</section>

<!-- CSS -->
<style>
.trust-signals {
  background: #f8f9fa;
  padding: 3rem 0;
  text-align: center;
}

.security-badges {
  margin: 2rem 0;
}

.trust-badge {
  height: 40px;
  margin: 0 10px;
}

.customer-stats {
  display: flex;
  justify-content: center;
  gap: 2rem;
  margin: 2rem 0;
}

.stat {
  text-align: center;
}

.stat strong {
  display: block;
  font-size: 1.5rem;
  color: #28a745;
}

.guarantees {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 2rem;
  margin: 2rem 0;
}

.guarantee {
  padding: 1rem;
}

.guarantee .icon {
  font-size: 2rem;
  display: block;
  margin-bottom: 0.5rem;
}

.testimonial {
  background: white;
  padding: 2rem;
  border-radius: 8px;
  margin: 2rem auto;
  max-width: 500px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
}
</style>`
  }

  private generateContactInfoInstructions(): string {
    return `
To add contact information:

1. **Go to Online Store → Themes → Actions → Edit Code**
2. **Open sections/footer.liquid**
3. **Add contact details with clickable links**
4. **Make phone numbers and emails clickable**

Contact info should include:
- Phone number (clickable tel: link)
- Email address (clickable mailto: link)
- Physical address if applicable
- Business hours`
  }

  private generateContactInfoCode(): string {
    return `<!-- Add to footer.liquid or header.liquid -->
<div class="contact-info">
  <h4>Contact Us</h4>
  
  <!-- Phone -->
  <div class="contact-item">
    <span class="icon">📞</span>
    <a href="tel:+1234567890" class="contact-link">
      (123) 456-7890
    </a>
  </div>
  
  <!-- Email -->
  <div class="contact-item">
    <span class="icon">✉️</span>
    <a href="mailto:support@yourstore.com" class="contact-link">
      support@yourstore.com
    </a>
  </div>
  
  <!-- Address -->
  <div class="contact-item">
    <span class="icon">📍</span>
    <span class="contact-text">
      123 Business St, City, State 12345
    </span>
  </div>
  
  <!-- Business Hours -->
  <div class="contact-item">
    <span class="icon">🕒</span>
    <span class="contact-text">
      Mon-Fri: 9AM-6PM EST
    </span>
  </div>
</div>

<!-- Header Contact Bar (alternative) -->
<div class="header-contact">
  <a href="tel:+1234567890">📞 (123) 456-7890</a>
  <a href="mailto:support@yourstore.com">✉️ Contact Us</a>
  <span>🚚 Free Shipping Over $50</span>
</div>

<!-- CSS -->
<style>
.contact-info {
  margin: 1rem 0;
}

.contact-item {
  display: flex;
  align-items: center;
  margin: 0.5rem 0;
}

.contact-item .icon {
  margin-right: 8px;
  font-size: 1.1rem;
}

.contact-link {
  color: #007bff;
  text-decoration: none;
}

.contact-link:hover {
  text-decoration: underline;
}

.header-contact {
  background: #f8f9fa;
  padding: 0.5rem;
  text-align: center;
  font-size: 0.9rem;
}

.header-contact a {
  margin: 0 1rem;
  color: #333;
  text-decoration: none;
}

@media (max-width: 768px) {
  .header-contact {
    font-size: 0.8rem;
  }
  
  .header-contact a {
    margin: 0 0.5rem;
  }
}
</style>`
  }

  private generateUrgencyInstructions(): string {
    return `
To add urgency and scarcity elements:

1. **Limited Time Offers**: Countdown timers for sales
2. **Stock Counters**: Show low inventory levels  
3. **Recent Activity**: "X people bought this today"
4. **Exclusive Deals**: Member-only or first-time buyer offers

These elements create FOMO (Fear of Missing Out) and can increase conversions by 20-30%.`
  }

  private generateUrgencyCode(): string {
    return `<!-- Sale Countdown Timer -->
<div class="urgency-banner">
  <span class="urgency-text">⚡ FLASH SALE: 24 Hours Only!</span>
  <div class="countdown" data-end-date="2024-12-31">
    <span class="countdown-item">
      <span class="countdown-number" id="hours">00</span>
      <span class="countdown-label">Hours</span>
    </span>
    <span class="countdown-item">
      <span class="countdown-number" id="minutes">00</span>
      <span class="countdown-label">Minutes</span>
    </span>
    <span class="countdown-item">
      <span class="countdown-number" id="seconds">00</span>
      <span class="countdown-label">Seconds</span>
    </span>
  </div>
</div>

<!-- Stock Counter (add to product pages) -->
<div class="stock-urgency">
  {% assign inventory_quantity = product.selected_or_first_available_variant.inventory_quantity %}
  {% if inventory_quantity <= 10 and inventory_quantity > 0 %}
    <p class="low-stock">
      🔥 Only {{ inventory_quantity }} left in stock!
    </p>
  {% endif %}
</div>

<!-- Recent Activity -->
<div class="social-proof">
  <p class="recent-activity">
    👥 <strong>{{ product.title }}</strong> was purchased 3 times in the last 24 hours
  </p>
</div>

<!-- Limited Offer Badge -->
<div class="offer-badge">
  <span class="badge-text">LIMITED TIME</span>
  <span class="badge-discount">Save 20%</span>
</div>

<!-- CSS -->
<style>
.urgency-banner {
  background: linear-gradient(45deg, #ff6b6b, #ff8e8e);
  color: white;
  padding: 1rem;
  text-align: center;
  font-weight: bold;
}

.countdown {
  display: flex;
  justify-content: center;
  gap: 1rem;
  margin-top: 0.5rem;
}

.countdown-item {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.countdown-number {
  font-size: 1.5rem;
  font-weight: bold;
  background: rgba(255,255,255,0.2);
  padding: 0.5rem;
  border-radius: 4px;
  min-width: 40px;
}

.countdown-label {
  font-size: 0.8rem;
  margin-top: 0.25rem;
}

.low-stock {
  color: #dc3545;
  font-weight: bold;
  background: #fff3cd;
  padding: 0.5rem;
  border-radius: 4px;
  border-left: 4px solid #ffc107;
}

.recent-activity {
  background: #d4edda;
  color: #155724;
  padding: 0.5rem;
  border-radius: 4px;
  font-size: 0.9rem;
}

.offer-badge {
  position: absolute;
  top: 10px;
  right: 10px;
  background: #dc3545;
  color: white;
  padding: 0.5rem;
  border-radius: 50px;
  font-size: 0.8rem;
  text-align: center;
  transform: rotate(15deg);
}
</style>

<!-- JavaScript for Countdown -->
<script>
function startCountdown() {
  const endDate = new Date('2024-12-31 23:59:59').getTime();
  
  const timer = setInterval(function() {
    const now = new Date().getTime();
    const distance = endDate - now;
    
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);
    
    document.getElementById('hours').textContent = hours.toString().padStart(2, '0');
    document.getElementById('minutes').textContent = minutes.toString().padStart(2, '0');
    document.getElementById('seconds').textContent = seconds.toString().padStart(2, '0');
    
    if (distance < 0) {
      clearInterval(timer);
      document.querySelector('.urgency-banner').style.display = 'none';
    }
  }, 1000);
}

document.addEventListener('DOMContentLoaded', startCountdown);
</script>`
  }

  private generateCTAInstructions(): string {
    return `
To improve call-to-action buttons:

1. **Use Action Words**: "Buy Now", "Add to Cart", "Get Yours"
2. **Create Contrast**: Make buttons stand out with bright colors
3. **Add Urgency**: "Limited Time", "While Supplies Last"
4. **Be Specific**: "Add to Cart - $29.99" instead of just "Add to Cart"

Best practices:
- Use contrasting colors (orange/red on white)
- Make buttons large enough for mobile
- Place above the fold
- Use compelling copy`
  }

  private generateCTACode(): string {
    return `<!-- Enhanced Add to Cart Button -->
<button type="submit" 
        name="add" 
        class="btn-primary btn-add-to-cart"
        {% unless product.available %}disabled{% endunless %}>
  {% if product.available %}
    <span class="btn-text">Add to Cart - {{ product.price | money }}</span>
    <span class="btn-icon">🛒</span>
  {% else %}
    <span class="btn-text">Sold Out</span>
  {% endif %}
</button>

<!-- Secondary CTA Buttons -->
<div class="cta-buttons">
  <button class="btn-secondary">
    ❤️ Add to Wishlist
  </button>
  <button class="btn-secondary">
    📧 Email When Available
  </button>
</div>

<!-- Homepage CTA -->
<div class="homepage-cta">
  <h2>Ready to Transform Your Style?</h2>
  <p>Join 10,000+ satisfied customers</p>
  <a href="/collections/all" class="btn-hero">
    Shop Now - Free Shipping ✨
  </a>
</div>

<!-- CSS -->
<style>
.btn-add-to-cart {
  background: linear-gradient(45deg, #ff6b6b, #ff5722);
  color: white;
  border: none;
  padding: 15px 30px;
  font-size: 1.1rem;
  font-weight: bold;
  border-radius: 50px;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  width: 100%;
  margin: 1rem 0;
}

.btn-add-to-cart:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(255, 107, 107, 0.3);
}

.btn-add-to-cart:disabled {
  background: #ccc;
  cursor: not-allowed;
  transform: none;
}

.btn-secondary {
  background: transparent;
  color: #333;
  border: 2px solid #ddd;
  padding: 10px 20px;
  margin: 0.5rem;
  border-radius: 25px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.btn-secondary:hover {
  border-color: #ff6b6b;
  color: #ff6b6b;
}

.btn-hero {
  background: linear-gradient(45deg, #28a745, #20c997);
  color: white;
  text-decoration: none;
  padding: 20px 40px;
  font-size: 1.3rem;
  font-weight: bold;
  border-radius: 50px;
  display: inline-block;
  transition: all 0.3s ease;
  box-shadow: 0 4px 15px rgba(40, 167, 69, 0.3);
}

.btn-hero:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 25px rgba(40, 167, 69, 0.4);
  color: white;
  text-decoration: none;
}

.homepage-cta {
  text-align: center;
  padding: 4rem 2rem;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  margin: 2rem 0;
}

.homepage-cta h2 {
  font-size: 2.5rem;
  margin-bottom: 1rem;
}

@media (max-width: 768px) {
  .btn-add-to-cart {
    font-size: 1rem;
    padding: 12px 24px;
  }
  
  .btn-hero {
    font-size: 1.1rem;
    padding: 15px 30px;
  }
  
  .homepage-cta h2 {
    font-size: 2rem;
  }
}
</style>`
  }

  private generateSSLInstructions(): string {
    return `
To enable SSL certificate:

**For Shopify stores:**
1. Go to **Online Store → Preferences**
2. Scroll to **SSL certificate**
3. Click **Enable SSL** (usually free)
4. Wait for activation (can take up to 24 hours)

**For other platforms:**
1. Contact your hosting provider
2. Request free SSL certificate (Let's Encrypt)
3. Enable HTTPS redirect
4. Update all internal links to HTTPS

SSL is required for:
- Customer trust and security
- Google search rankings
- Payment processing`
  }

  private generateSSLCode(): string {
    return `<!-- Force HTTPS redirect (.htaccess for non-Shopify sites) -->
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteCond %{HTTPS} off
  RewriteRule ^(.*)$ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]
</IfModule>

<!-- Update all links to use HTTPS -->
<!-- Before -->
<link rel="stylesheet" href="http://yoursite.com/style.css">
<img src="http://yoursite.com/image.jpg">

<!-- After -->
<link rel="stylesheet" href="https://yoursite.com/style.css">
<img src="https://yoursite.com/image.jpg">

<!-- Use protocol-relative URLs -->
<img src="//yoursite.com/image.jpg">

<!-- For Shopify - add to theme.liquid -->
{% comment %} Shopify automatically handles SSL, but you can force it {% endcomment %}
<script>
if (location.protocol !== 'https:' && location.hostname !== 'localhost') {
  location.replace('https:' + window.location.href.substring(window.location.protocol.length));
}
</script>

<!-- Add security headers (advanced) -->
<script>
  // Add to theme.liquid head section
  var meta = document.createElement('meta');
  meta.httpEquiv = 'Content-Security-Policy';
  meta.content = 'upgrade-insecure-requests';
  document.getElementsByTagName('head')[0].appendChild(meta);
</script>`
  }

  private generateMixedContentInstructions(): string {
    return `
To fix mixed content warnings:

1. **Find HTTP Resources**: Search theme files for "http://"
2. **Update to HTTPS**: Change all HTTP links to HTTPS
3. **Use Protocol-Relative URLs**: Use "//" instead of "http://"
4. **Check External Resources**: Ensure all external scripts/images use HTTPS

Common mixed content sources:
- External fonts (Google Fonts)
- Social media widgets
- Analytics scripts
- Image CDNs
- External stylesheets`
  }

  private generateMixedContentCode(): string {
    return `<!-- Fix mixed content issues -->

<!-- Before (causes mixed content warning) -->
<script src="http://example.com/script.js"></script>
<img src="http://images.example.com/photo.jpg">
<link href="http://fonts.googleapis.com/css?family=Open+Sans" rel="stylesheet">

<!-- After (secure HTTPS) -->
<script src="https://example.com/script.js"></script>
<img src="https://images.example.com/photo.jpg">
<link href="https://fonts.googleapis.com/css?family=Open+Sans" rel="stylesheet">

<!-- Protocol-relative URLs (best practice) -->
<script src="//example.com/script.js"></script>
<img src="//images.example.com/photo.jpg">
<link href="//fonts.googleapis.com/css?family=Open+Sans" rel="stylesheet">

<!-- Update Shopify asset URLs -->
<!-- Before -->
{{ 'style.css' | asset_url }}

<!-- After (Shopify auto-handles HTTPS) -->
{{ 'style.css' | asset_url }}

<!-- For external images in Liquid -->
{% assign image_url = 'http://example.com/image.jpg' %}
{% assign secure_image_url = image_url | replace: 'http://', 'https://' %}
<img src="{{ secure_image_url }}" alt="Product image">

<!-- Content Security Policy to enforce HTTPS -->
<meta http-equiv="Content-Security-Policy" content="upgrade-insecure-requests">

<!-- Check for mixed content with JavaScript -->
<script>
// Add to theme.liquid to detect mixed content
if (location.protocol === 'https:') {
  // Find all HTTP resources
  const httpLinks = document.querySelectorAll('a[href^="http:"], img[src^="http:"], script[src^="http:"]');
  if (httpLinks.length > 0) {
    console.warn('Mixed content detected:', httpLinks);
  }
}
</script>`
  }

  // ========== UTILITY METHODS ==========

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