// components/audit/AuditResults.tsx - Enhanced with proper code display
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
  ArrowPathIcon,
  DocumentDuplicateIcon,
  CheckIcon
} from '@heroicons/react/24/outline'

interface AuditResultsProps {
  results: any
  onRunAnother: () => void
}

export default function AuditResults({ results, onRunAnother }: AuditResultsProps) {
  const [expandedIssue, setExpandedIssue] = useState<string | null>(null)
  const [copiedCode, setCopiedCode] = useState<string | null>(null)

  const copyToClipboard = async (text: string, issueId: string) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopiedCode(issueId)
      setTimeout(() => setCopiedCode(null), 2000)
    } catch (err) {
      console.error('Failed to copy text: ', err)
    }
  }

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

  const formatCodeForDisplay = (code: string) => {
    if (!code) return ''
    
    // Basic syntax highlighting classes
    return code
      .replace(/(&lt;[^&]*&gt;)/g, '<span class="code-tag">$1</span>')
      .replace(/(\/\*[^*]*\*\/)/g, '<span class="code-comment">$1</span>')
      .replace(/(@media|\.[\w-]+\s*{)/g, '<span class="code-selector">$1</span>')
      .replace(/(background|color|font-size|padding|margin):/g, '<span class="code-property">$1</span>:')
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
            🚀 Ready for the full power?
          </h3>
          <p className="text-indigo-700 mb-4">
            Connect your store to get AI insights, one-click fixes, and automated monitoring.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/api/auth/shopify"
              className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 transition-colors"
            >
              🔗 Connect Store & Get Full Report
            </Link>
            <button
              onClick={onRunAnother}
              className="inline-flex items-center px-6 py-3 border border-indigo-300 text-base font-medium rounded-md text-indigo-700 bg-white hover:bg-indigo-50 transition-colors"
            >
              <ArrowPathIcon className="w-4 h-4 mr-2" />
              Audit Another Store
            </button>
          </div>
        </div>
      </div>

      {/* Revenue Breakdown */}
      <RevenueBreakdown issues={results.issues} totalRevenue={results.revenue_impact} />

      {/* Issues List with Enhanced Code Display */}
      <div className="bg-white rounded-2xl shadow-xl p-8">
        <h3 className="text-2xl font-bold text-gray-900 mb-6">Issues Found & Fixes</h3>
        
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
              
              {/* Expanded Fix Instructions with Enhanced Code Display */}
              {expandedIssue === issue.id && issue.fix_instructions && (
                <div className="mt-4 p-4 bg-white rounded-lg border border-gray-200">
                  <h5 className="font-medium text-gray-900 mb-3 flex items-center">
                    🛠️ How to implement this fix:
                  </h5>
                  
                  {/* Instructions */}
                  <div className="prose prose-sm max-w-none mb-4">
                    <div className="whitespace-pre-line text-sm text-gray-700 bg-blue-50 p-3 rounded border-l-4 border-blue-400">
                      {issue.fix_instructions}
                    </div>
                  </div>
                  
                  {/* Code Block */}
                  {issue.fix_code && (
                    <div className="mb-4">
                      <div className="flex items-center justify-between mb-2">
                        <h6 className="text-sm font-medium text-gray-800">📋 Copy-paste code:</h6>
                        <button
                          onClick={() => copyToClipboard(issue.fix_code, issue.id)}
                          className="inline-flex items-center px-3 py-1 border border-gray-300 text-xs font-medium rounded text-gray-700 bg-white hover:bg-gray-50 transition-colors"
                        >
                          {copiedCode === issue.id ? (
                            <>
                              <CheckIcon className="w-3 h-3 mr-1 text-green-600" />
                              Copied!
                            </>
                          ) : (
                            <>
                              <DocumentDuplicateIcon className="w-3 h-3 mr-1" />
                              Copy Code
                            </>
                          )}
                        </button>
                      </div>
                      
                      <div className="bg-gray-900 rounded-lg p-4 overflow-x-auto">
                        <pre className="text-sm text-green-400">
                          <code>{issue.fix_code}</code>
                        </pre>
                      </div>
                    </div>
                  )}
                  
                  {/* Implementation Steps */}
                  <div className="bg-green-50 rounded-lg p-4 border-l-4 border-green-400">
                    <h6 className="text-sm font-medium text-green-800 mb-2">✅ Implementation checklist:</h6>
                    <div className="text-sm text-green-700 space-y-1">
                      <div className="flex items-center">
                        <input type="checkbox" className="mr-2" disabled />
                        <span>Copy the code above</span>
                      </div>
                      <div className="flex items-center">
                        <input type="checkbox" className="mr-2" disabled />
                        <span>Follow the step-by-step instructions</span>
                      </div>
                      <div className="flex items-center">
                        <input type="checkbox" className="mr-2" disabled />
                        <span>Test the fix on mobile and desktop</span>
                      </div>
                      <div className="flex items-center">
                        <input type="checkbox" className="mr-2" disabled />
                        <span>Monitor impact after 24-48 hours</span>
                      </div>
                    </div>
                  </div>
                  
                  {/* Pro Tip */}
                  <div className="mt-3 p-3 bg-yellow-50 rounded border-l-4 border-yellow-400">
                    <p className="text-xs text-yellow-800">
                      <strong>💡 Pro Tip:</strong> Want personalized guidance and automated implementation? 
                      <Link href="/api/auth/shopify" className="text-yellow-900 underline font-medium ml-1">
                        Connect your store for AI-powered assistance
                      </Link>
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
        <h3 className="text-2xl font-bold text-gray-900 mb-6">🎯 AI Recommendations</h3>
        
        <div className="space-y-3">
          {results.recommendations.map((rec: string, index: number) => (
            <div key={index} className="flex items-start">
              <CheckCircleIcon className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
              <p className="text-gray-700">{rec}</p>
            </div>
          ))}
        </div>
        
        <div className="mt-8 p-6 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-lg border border-indigo-200">
          <h4 className="font-medium text-indigo-900 mb-2 flex items-center">
            🚀 Ready to transform your store?
          </h4>
          <p className="text-indigo-700 mb-4">
            Get AI-powered insights, automated monitoring, and step-by-step implementation guides.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <Link
              href="/api/auth/shopify"
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 transition-colors"
            >
              🔗 Connect Store - Get Full Access
            </Link>
            <Link
              href="/pricing"
              className="inline-flex items-center px-4 py-2 border border-indigo-300 text-sm font-medium rounded-md text-indigo-700 bg-white hover:bg-indigo-50 transition-colors"
            >
              📋 View Pricing Plans
            </Link>
          </div>
        </div>
      </div>

      {/* Custom CSS for Code Syntax Highlighting */}
      <style jsx>{`
        .code-tag {
          color: #e06c75;
          font-weight: bold;
        }
        .code-comment {
          color: #5c6370;
          font-style: italic;
        }
        .code-selector {
          color: #d19a66;
        }
        .code-property {
          color: #56b6c2;
        }
      `}</style>
    </div>
  )
}