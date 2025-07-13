'use client'
import { useState, useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { 
  ArrowLeftIcon,
  ChartBarIcon, 
  ExclamationTriangleIcon,
  CurrencyDollarIcon,
  ClockIcon,
  CodeBracketIcon,
  CheckCircleIcon
} from '@heroicons/react/24/outline'
import RevenueBreakdown from '@/components/audit/RevenueBreakdown'

interface ReportContentProps {
  id: string
}

// Utility function to parse AI analysis into sections
function parseAIAnalysis(analysis: string) {
  // Simple regex-based parsing for known section headers
  const execSummaryMatch = analysis.match(/\*\*Executive Summary:.*?\*\*([\s\S]*?)(?=\*\*Top 3 Priority Issues|\*\*|$)/);
  const topIssuesMatch = analysis.match(/\*\*Top 3 Priority Issues:.*?\*\*([\s\S]*?)(?=\*\*Quick Wins|\*\*|$)/);
  const quickWinsMatch = analysis.match(/\*\*Quick Wins.*?\*\*([\s\S]*?)(?=\*\*Implementation Timeline|\*\*|$)/);
  const timelineMatch = analysis.match(/\*\*Implementation Timeline:.*?\*\*([\s\S]*)/);

  // Helper to extract bullet points
  const extractBullets = (text: string | undefined) => {
    if (!text) return [];
    return text.split(/\n\s*\d+\.|\n\s*\*|\n\s*-/).map(s => s.trim()).filter(Boolean);
  };

  return {
    executiveSummary: execSummaryMatch ? execSummaryMatch[1].trim() : '',
    topIssues: extractBullets(topIssuesMatch ? topIssuesMatch[1] : ''),
    quickWins: extractBullets(quickWinsMatch ? quickWinsMatch[1] : ''),
    timeline: extractBullets(timelineMatch ? timelineMatch[1] : ''),
  };
}

// Helper to render markdown-style **bold** as <strong>
function renderWithBold(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) => {
    const match = part.match(/^\*\*([^*]+)\*\*$/);
    if (match) {
      return <strong key={idx}>{match[1]}</strong>;
    }
    return <span key={idx}>{part}</span>;
  });
}

export default function ReportContent({ id }: ReportContentProps) {
  const [reportData, setReportData] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [expandedIssue, setExpandedIssue] = useState<string | null>(null)
  const searchParams = useSearchParams()
  const shop = searchParams.get('shop')

  useEffect(() => {
    fetchReportData()
  }, [id])

  const fetchReportData = async () => {
    try {
      const response = await fetch(`/api/audit/results/${id}`)
      if (!response.ok) {
        throw new Error('Failed to fetch report data')
      }
      const data = await response.json()
      setReportData(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error')
    } finally {
      setLoading(false)
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const getHealthScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600'
    if (score >= 60) return 'text-yellow-600'
    return 'text-red-600'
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

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-indigo-600"></div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="rounded-md bg-red-50 p-4">
        <div className="text-sm text-red-700">
          Error: {error}
        </div>
      </div>
    )
  }

  if (!reportData) {
    return (
      <div className="text-center py-12">
        <h3 className="text-lg font-medium text-gray-900">Report not found</h3>
        <p className="mt-1 text-sm text-gray-500">
          The requested audit report could not be found.
        </p>
      </div>
    )
  }

  const { audit, issues = [], summary } = reportData

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="border-b border-gray-200 pb-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Link
              href={`/dashboard/reports?shop=${shop}`}
              className="inline-flex items-center text-sm text-gray-500 hover:text-gray-700"
            >
              <ArrowLeftIcon className="h-4 w-4 mr-1" />
              Back to Reports
            </Link>
          </div>
        </div>
        <div className="mt-4">
          <h1 className="text-2xl font-bold leading-7 text-gray-900 sm:text-3xl">
            Store Audit Report
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Generated on {formatDate(audit.created_at)}
          </p>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <ChartBarIcon className="h-6 w-6 text-gray-400" />
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">
                    Health Score
                  </dt>
                  <dd className={`text-lg font-medium ${getHealthScoreColor(summary.health_score)}`}>
                    {summary.health_score}/100
                  </dd>
                  <dd className="text-xs text-gray-500">
                    {getHealthScoreLabel(summary.health_score)}
                  </dd>
                </dl>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <ExclamationTriangleIcon className="h-6 w-6 text-orange-400" />
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">
                    Issues Found
                  </dt>
                  <dd className="text-lg font-medium text-gray-900">
                    {summary.issues_found}
                  </dd>
                  <dd className="text-xs text-gray-500">
                    {summary.critical_issues} critical
                  </dd>
                </dl>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <CurrencyDollarIcon className="h-6 w-6 text-green-400" />
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">
                    Revenue Impact
                  </dt>
                  <dd className="text-lg font-medium text-green-600">
                    ${summary.revenue_impact}/mo
                  </dd>
                  <dd className="text-xs text-gray-500">
                    Estimated opportunity
                  </dd>
                </dl>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <ClockIcon className="h-6 w-6 text-blue-400" />
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">
                    Completion Time
                  </dt>
                  <dd className="text-lg font-medium text-gray-900">
                    {summary.completion_time}s
                  </dd>
                  <dd className="text-xs text-gray-500">
                    Analysis time
                  </dd>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Issues List */}
      <div className="bg-white shadow rounded-lg">
        <div className="px-6 py-5 border-b border-gray-200">
          <h3 className="text-lg font-medium text-gray-900">Issues Found</h3>
        </div>
        <div className="px-6 py-5">
          {issues.length > 0 ? (
            <div className="space-y-4">
              {issues.map((issue: any) => (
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
                      
                      {issue.fix_code && (
                        <div className="bg-gray-800 rounded p-3">
                          <pre className="text-sm text-green-400 overflow-x-auto">
                            <code>{issue.fix_code}</code>
                          </pre>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <CheckCircleIcon className="mx-auto h-12 w-12 text-green-400" />
              <h3 className="mt-2 text-sm font-medium text-gray-900">No issues found</h3>
              <p className="mt-1 text-sm text-gray-500">
                Your store is performing well!
              </p>
            </div>
          )}
        </div>
      </div>

      {/* AI Analysis */}
      {audit.ai_analysis && (() => {
        const {
          executiveSummary,
          topIssues,
          quickWins,
          timeline
        } = parseAIAnalysis(audit.ai_analysis);
        return (
          <div className="space-y-6">
            {/* Executive Summary */}
            {executiveSummary && (
              <div className="bg-blue-50 border-l-4 border-blue-400 p-5 rounded-lg shadow flex items-start">
                <span className="mr-3 mt-1 text-blue-400">
                  <ChartBarIcon className="h-6 w-6" />
                </span>
                <div>
                  <h4 className="font-semibold text-blue-800 mb-1">Executive Summary</h4>
                  <p className="text-gray-700 whitespace-pre-line">{executiveSummary}</p>
                </div>
              </div>
            )}
            {/* Top 3 Priority Issues */}
            {topIssues.length > 0 && (
              <div className="bg-yellow-50 border-l-4 border-yellow-400 p-5 rounded-lg shadow">
                <div className="flex items-center mb-2">
                  <ExclamationTriangleIcon className="h-5 w-5 text-yellow-400 mr-2" />
                  <h4 className="font-semibold text-yellow-800">Top 3 Priority Issues</h4>
                </div>
                <ol className="list-decimal ml-6 space-y-2">
                  {topIssues.map((issue, idx) => (
                    <li key={idx} className="bg-white rounded p-3 shadow-sm border border-yellow-100">
                      <span className="text-gray-800">{renderWithBold(issue)}</span>
                    </li>
                  ))}
                </ol>
              </div>
            )}
            {/* Quick Wins */}
            {quickWins.length > 0 && (
              <div className="bg-green-50 border-l-4 border-green-400 p-5 rounded-lg shadow">
                <div className="flex items-center mb-2">
                  <CheckCircleIcon className="h-5 w-5 text-green-400 mr-2" />
                  <h4 className="font-semibold text-green-800">Quick Wins (under 30 minutes)</h4>
                </div>
                <ul className="list-disc ml-6 space-y-1">
                  {quickWins.map((win, idx) => (
                    <li key={idx} className="flex items-center">
                      <input type="checkbox" className="mr-2" disabled />
                      <span className="text-gray-800">{renderWithBold(win)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {/* Implementation Timeline */}
            {timeline.length > 0 && (
              <div className="bg-indigo-50 border-l-4 border-indigo-400 p-5 rounded-lg shadow">
                <div className="flex items-center mb-2">
                  <ClockIcon className="h-5 w-5 text-indigo-400 mr-2" />
                  <h4 className="font-semibold text-indigo-800">Implementation Timeline</h4>
                </div>
                <ol className="list-decimal ml-6 space-y-1">
                  {timeline.map((step, idx) => (
                    <li key={idx} className="text-gray-800">{renderWithBold(step)}</li>
                  ))}
                </ol>
              </div>
            )}
            {/* Motivational Footer */}
            <div className="bg-green-100 border-l-4 border-green-500 p-4 rounded flex items-center mt-2">
              <CurrencyDollarIcon className="h-6 w-6 text-green-600 mr-2" />
              <span className="text-green-900 font-medium">Completing these steps could boost your revenue by <span className="font-bold">${summary.revenue_impact}/month</span>!</span>
            </div>
          </div>
        );
      })()}

      {/* Revenue Breakdown */}
      <RevenueBreakdown issues={issues} totalRevenue={summary.revenue_impact} />
    </div>
  )
} 