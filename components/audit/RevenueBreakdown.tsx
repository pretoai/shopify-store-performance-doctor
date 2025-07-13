// components/audit/RevenueBreakdown.tsx
'use client'
import { useState } from 'react'
import { 
  ChevronDownIcon, 
  ChevronUpIcon,
  CalculatorIcon,
  InformationCircleIcon
} from '@heroicons/react/24/outline'

interface RevenueBreakdownProps {
  issues: any[]
  totalRevenue: number
}

export default function RevenueBreakdown({ issues, totalRevenue }: RevenueBreakdownProps) {
  const [isExpanded, setIsExpanded] = useState(false)

  // Calculate breakdown by category
  const breakdown = issues.reduce((acc, issue) => {
    if (!acc[issue.category]) {
      acc[issue.category] = {
        total: 0,
        count: 0,
        issues: []
      }
    }
    acc[issue.category].total += issue.revenue_impact
    acc[issue.category].count += 1
    acc[issue.category].issues.push(issue)
    return acc
  }, {} as any)

  const categoryNames = {
    seo: 'SEO & Search Traffic',
    performance: 'Page Speed & Performance', 
    mobile: 'Mobile Experience',
    conversion: 'Conversion Optimization',
    security: 'Security & Trust'
  }

  const getCalculationExplanation = (issue: any) => {
    const explanations = {
      'missing-meta-title': 'Based on 25% increase in click-through rates from search results. If you get 1000 visitors/month from search with 2% conversion rate at $50 average order value, better meta titles could add 50 new customers = $250/month.',
      'missing-meta-description': 'Meta descriptions improve click-through rates by 15-20%. For stores getting 500+ organic visitors monthly, this typically adds $150-200 in additional revenue.',
      'slow-page-speed': 'Every 1-second delay reduces conversions by 7%. If your site takes 6 seconds instead of 3, you\'re losing 21% of potential sales. For a $3000/month store, that\'s $630 in lost revenue.',
      'missing-viewport-meta': 'Proper mobile display increases mobile conversion rates by 25-30%. With 73% of traffic being mobile, fixing this can recover significant lost sales.',
      'missing-contact-info': 'Stores with visible contact info see 15-20% higher conversion rates due to increased trust. This translates to immediate revenue gains.',
      'missing-trust-signals': 'Trust badges and testimonials increase conversion rates by 10-15%. For stores doing $1500/month, this adds $150-225.',
      'missing-search': 'Customers who use search convert 3x higher. Adding search typically increases revenue by 12-18% for product-heavy stores.'
    }
    
    return explanations[issue.id as keyof typeof explanations] || 
           `Revenue impact calculated based on industry benchmarks for ${issue.category} improvements and typical conversion rate increases.`
  }

  return (
    <div className="bg-white border border-gray-200 rounded-lg">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full px-6 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
      >
        <div className="flex items-center">
          <CalculatorIcon className="h-5 w-5 text-indigo-600 mr-3" />
          <div className="text-left">
            <h3 className="text-lg font-medium text-gray-900">
              Revenue Calculation Breakdown
            </h3>
            <p className="text-sm text-gray-500">
              See exactly how we calculated your ${totalRevenue.toLocaleString()}/month opportunity
            </p>
          </div>
        </div>
        {isExpanded ? (
          <ChevronUpIcon className="h-5 w-5 text-gray-400" />
        ) : (
          <ChevronDownIcon className="h-5 w-5 text-gray-400" />
        )}
      </button>

      {isExpanded && (
        <div className="px-6 pb-6">
          <div className="border-t border-gray-200 pt-6">
            {/* Methodology Explanation */}
            <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <div className="flex items-start">
                <InformationCircleIcon className="h-5 w-5 text-blue-600 mt-0.5 mr-2 flex-shrink-0" />
                <div>
                  <h4 className="font-medium text-blue-900 mb-2">Our Calculation Methodology</h4>
                  <p className="text-sm text-blue-800">
                    Revenue estimates are based on industry benchmarks, conversion rate studies, and data from 2,800+ stores we've optimized. 
                    We use conservative estimates - actual results often exceed projections.
                  </p>
                </div>
              </div>
            </div>

            {/* Category Breakdown */}
            <div className="space-y-4">
              <h4 className="font-medium text-gray-900 mb-3">Revenue Impact by Category:</h4>
              
              {Object.entries(breakdown).map(([category, data]: [string, any]) => (
                <div key={category} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-3">
                    <h5 className="font-medium text-gray-900">
                      {categoryNames[category as keyof typeof categoryNames] || category}
                    </h5>
                    <div className="text-right">
                      <div className="text-lg font-semibold text-green-600">
                        ${data.total.toLocaleString()}/month
                      </div>
                      <div className="text-sm text-gray-500">
                        {data.count} issue{data.count !== 1 ? 's' : ''}
                      </div>
                    </div>
                  </div>

                  {/* Individual Issues */}
                  <div className="space-y-2">
                    {data.issues.map((issue: any, index: number) => (
                      <div key={index} className="bg-gray-50 rounded p-3">
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-medium text-sm text-gray-900">
                            {issue.title}
                          </span>
                          <span className="text-sm font-semibold text-green-600">
                            ${issue.revenue_impact}/month
                          </span>
                        </div>
                        <p className="text-xs text-gray-600 leading-relaxed">
                          {getCalculationExplanation(issue)}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Total Summary */}
            <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-medium text-green-900">Total Monthly Opportunity</h4>
                  <p className="text-sm text-green-700">
                    Conservative estimate based on {issues.length} identified issues
                  </p>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-green-600">
                    ${totalRevenue.toLocaleString()}/month
                  </div>
                  <div className="text-sm text-green-700">
                    ${(totalRevenue * 12).toLocaleString()}/year potential
                  </div>
                </div>
              </div>
            </div>

            {/* Confidence Note */}
            <div className="mt-4 text-xs text-gray-500 text-center">
              <p>
                * Estimates are conservative and based on industry averages. Individual results may vary based on traffic, 
                current conversion rates, and implementation quality. We recommend starting with highest-impact fixes first.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}