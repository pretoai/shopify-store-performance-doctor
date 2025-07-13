// components/audit/AuditResults.tsx
'use client'
import { useState } from 'react'
import Link from 'next/link'
import RevenueBreakdown from './RevenueBreakdown'
import { 
  CheckCircleIcon, 
  ExclamationTriangleIcon,
  CurrencyDollarIcon,
  ClockIcon,
  CodeBracketIcon,
  ArrowPathIcon
} from '@heroicons/react/24/outline'

interface AuditResultsProps {
  results: any
  onRunAnother: () => void
}

export default function AuditResults({ results, onRunAnother }: AuditResultsProps) {
  const [expandedIssue, setExpandedIssue] = useState<string | null>(null)

  const getHealthScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600'
    if (score >= 60) return 'text-yellow-600'
    return 'text-red-600'
  }

  const getHealthScoreBg = (score: number) => {
    if (score >= 80) return 'from-green-400 to-green-600'
    if (score >= 60) return 'from-yellow-400 to-yellow-600'
    return 'from-red-400 to-red-600'
  }

  const getHealthScoreLabel = (score: number) => {
    if (score >= 90) return 'Excellent'
    if (score >= 80) return 'Good'
    if (score >= 60) return 'Fair'
    if (score >= 40) return 'Poor'
    return 'Critical'
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'bg-red-100 text-red-800 border-red-200'
      case 'high': return 'bg-orange-100 text-orange-800 border-orange-200'
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200'
      case 'low': return 'bg-green-100 text-green-800 border-green-200'
      default: return 'bg-gray-100 text-gray-800 border-gray-200'
    }
  }

  const getEffortColor = (effort: string) => {
    switch (effort) {
      case 'easy': return 'bg-green-100 text-green-800'
      case 'medium': return 'bg-yellow-100 text-yellow-800'
      case 'hard': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-white rounded-2xl shadow-xl p-8 text-center">
        <div className="mb-6">
          <div className="relative inline-flex items-center justify-center w-32 h-32 mb-4">
            <svg className="transform -rotate-90 w-32 h-32">
              <circle
                cx="64"
                cy="64"
                r="56"
                stroke="currentColor"
                strokeWidth="8"
                fill="transparent"
                className="text-gray-200"
              />
              <circle
                cx="64"
                cy="64"
                r="56"
                stroke="currentColor"
                strokeWidth="8"
                fill="transparent"
                strokeDasharray={`${2 * Math.PI * 56}`}
                strokeDashoffset={`${2 * Math.PI * 56 * (1 - results.health_score / 100)}`}
                className={`${getHealthScoreColor(results.health_score)} transition-all duration-1000 ease-in-out`}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div className={`text-4xl font-bold ${getHealthScoreColor(results.health_score)}`}>
                  {results.health_score}
                </div>
                <div className="text-sm text-gray-500">/ 100</div>
              </div>
            </div>
          </div>
          
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            Store Health: {getHealthScoreLabel(results.health_score)}
          </h2>
          <p className="text-lg text-gray-600">
            Analysis of <span className="font-medium">{results.store_url}</span>
          </p>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
          <div className="bg-red-50 rounded-lg p-4">
            <div className="flex items-center justify-center mb-2">
              <ExclamationTriangleIcon className="w-6 h-6 text-red-600 mr-2" />
              <span className="text-2xl font-bold text-red-600">{results.issues_found}</span>
            </div>
            <p className="text-sm text-red-700">Issues Found</p>
          </div>
          
          <div className="bg-green-50 rounded-lg p-4">
            <div className="flex items-center justify-center mb-2">
              <CurrencyDollarIcon className="w-6 h-6 text-green-600 mr-2" />
              <span className="text-2xl font-bold text-green-600">${results.revenue_impact}</span>
            </div>
            <p className="text-sm text-green-700">Monthly Revenue Opportunity</p>
          </div>
          
          <div className="bg-blue-50 rounded-lg p-4">
            <div className="flex items-center justify-center mb-2">
              <ClockIcon className="w-6 h-6 text-blue-600 mr-2" />
              <span className="text-2xl font-bold text-blue-600">{results.completion_time}s</span>
            </div>
            <p className="text-sm text-blue-700">Analysis Time</p>
          </div>
        </div>

        {/* CTA */}
        <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-6">
          <h3 className="text-lg font-medium text-indigo-900 mb-2">
            Want detailed fix instructions?
          </h3>
          <p className="text-indigo-700 mb-4">
            Connect your Shopify store to get AI-powered insights and one-click fixes.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/api/auth/shopify"
              className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700"
            >
              Connect Store & Get Full Report
            </Link>
            <button
              onClick={onRunAnother}
              className="inline-flex items-center px-6 py-3 border border-indigo-300 text-base font-medium rounded-md text-indigo-700 bg-white hover:bg-indigo-50"
            >
              <ArrowPathIcon className="w-4 h-4 mr-2" />
              Audit Another Store
            </button>
          </div>
        </div>
      </div>

      {/* Revenue Breakdown */}
      <RevenueBreakdown issues={results.issues} totalRevenue={results.revenue_impact} />

      {/* Issues List */}
      <div className="bg-white rounded-2xl shadow-xl p-8">
        <h3 className="text-2xl font-bold text-gray-900 mb-6">Issues Found</h3>
        
        <div className="space-y-4">
          {results.issues.map((issue: any) => (
            <div key={issue.id} className={`border rounded-lg p-6 ${getSeverityColor(issue.severity)}`}>
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center mb-2">
                    <h4 className="text-lg font-medium text-gray-900 mr-3">
                      {issue.title}
                    </h4>
                    <div className="flex items-center space-x-2">
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getSeverityColor(issue.severity)}`}>
                        {issue.severity}
                      </span>
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getEffortColor(issue.effort_level)}`}>
                        {issue.effort_level} fix
                      </span>
                    </div>
                  </div>
                  <p className="text-gray-700 mb-3">{issue.description}</p>
                  
                  <div className="flex items-center space-x-4 text-sm">
                    <div className="flex items-center text-green-600">
                      <CurrencyDollarIcon className="w-4 h-4 mr-1" />
                      <span className="font-medium">${issue.revenue_impact}/mo impact</span>
                    </div>
                    <div className="flex items-center text-gray-500">
                      <ClockIcon className="w-4 h-4 mr-1" />
                      <span>{issue.implementation_time} min to fix</span>
                    </div>
                  </div>
                </div>
                
                {issue.fix_instructions && (
                  <button
                    onClick={() => setExpandedIssue(expandedIssue === issue.id ? null : issue.id)}
                    className="ml-4 inline-flex items-center text-indigo-600 hover:text-indigo-800 transition-colors"
                  >
                    <CodeBracketIcon className="w-4 h-4 mr-1" />
                    <span className="text-sm font-medium">
                      {expandedIssue === issue.id ? 'Hide' : 'Show'} Fix
                    </span>
                  </button>
                )}
              </div>
              
              {/* Expanded Fix Instructions */}
              {expandedIssue === issue.id && issue.fix_instructions && (
                <div className="mt-4 p-4 bg-white rounded-lg border border-gray-200">
                  <h5 className="font-medium text-gray-900 mb-2">How to fix:</h5>
                  <p className="text-sm text-gray-700 mb-3">{issue.fix_instructions}</p>
                  
                  <div className="bg-gray-50 rounded p-3">
                    <p className="text-xs text-gray-600 mb-2">
                      <strong>💡 Pro Tip:</strong> This is a preview. Connect your store for detailed step-by-step instructions and ready-to-paste code.
                    </p>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Recommendations */}
      <div className="bg-white rounded-2xl shadow-xl p-8">
        <h3 className="text-2xl font-bold text-gray-900 mb-6">Recommendations</h3>
        
        <div className="space-y-3">
          {results.recommendations.map((rec: string, index: number) => (
            <div key={index} className="flex items-start">
              <CheckCircleIcon className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
              <p className="text-gray-700">{rec}</p>
            </div>
          ))}
        </div>
        
        <div className="mt-8 p-6 bg-indigo-50 rounded-lg border border-indigo-200">
          <h4 className="font-medium text-indigo-900 mb-2">
            Ready to implement these fixes?
          </h4>
          <p className="text-indigo-700 mb-4">
            Connect your Shopify store to get detailed implementation guides, code snippets, and AI-powered insights.
          </p>
          <Link
            href="/api/auth/shopify"
            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700"
          >
            Get Full Access - Connect Store
          </Link>
        </div>
      </div>
    </div>
  )
}