    // components/dashboard/QuickWins.tsx
import { ClockIcon, CurrencyDollarIcon, CodeBracketIcon } from '@heroicons/react/24/outline'

// Helper to parse AI quick wins from ai_analysis string
function parseAIQuickWins(ai_analysis: string | undefined): string[] {
  if (!ai_analysis) return [];
  const quickWinsMatch = ai_analysis.match(/\*\*Quick Wins.*?\*\*([\s\S]*?)(?=\*\*Implementation Timeline|\*\*|$)/);
  if (!quickWinsMatch) return [];
  return quickWinsMatch[1]
    .split(/\n\s*\d+\.|\n\s*\*|\n\s*-/)
    .map(s => s.trim())
    .filter(Boolean);
}

interface QuickWinsProps {
  latestAudit: any
}

export default function QuickWins({ latestAudit }: QuickWinsProps) {
  // Prefer AI quick wins if available
  const aiQuickWins = parseAIQuickWins(latestAudit?.ai_analysis);

  // Get quick wins from the latest audit (easy fixes with high impact)
  const getQuickWins = () => {
    if (aiQuickWins.length > 0) {
      return aiQuickWins.map((desc) => ({ description: desc }));
    }
    if (!latestAudit?.audit_data?.issues) return [];
    return latestAudit.audit_data.issues
      .filter((issue: any) => issue.effort_level === 'easy' && issue.revenue_impact > 100)
      .sort((a: any, b: any) => b.revenue_impact - a.revenue_impact)
      .slice(0, 3);
  }

  const quickWins = getQuickWins()

  const getEffortColor = (effort: string) => {
    switch (effort) {
      case 'easy': return 'bg-green-100 text-green-800'
      case 'medium': return 'bg-yellow-100 text-yellow-800'
      case 'hard': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'text-red-600'
      case 'high': return 'text-orange-600'
      case 'medium': return 'text-yellow-600'
      case 'low': return 'text-green-600'
      default: return 'text-gray-600'
    }
  }

  return (
    <div className="bg-white shadow rounded-lg">
      <div className="px-6 py-5">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Quick Wins</h3>
        
        {quickWins.length > 0 ? (
          <div className="space-y-4">
            <p className="text-sm text-gray-600 mb-4">
              Easy fixes that will make the biggest impact on your revenue:
            </p>
            {aiQuickWins.length > 0 ? (
              quickWins.map((q: { description: string }, idx: number) => (
                <div key={idx} className="border border-gray-200 rounded-lg p-4">
                  <p className="text-sm text-gray-800 mb-1">{q.description}</p>
                </div>
              ))
            ) : (
              quickWins.map((issue: any, index: number) => (
                <div key={index} className="border border-gray-200 rounded-lg p-4 hover:border-indigo-300 transition-colors">
                  <div className="flex items-start justify-between mb-2">
                    <h4 className={`font-medium ${getSeverityColor(issue.severity)}`}>
                      {issue.title}
                    </h4>
                    <div className="flex items-center space-x-2">
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getEffortColor(issue.effort_level)}`}>
                        {issue.effort_level}
                      </span>
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 mb-3">
                    {issue.description}
                  </p>
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center text-green-600">
                        <CurrencyDollarIcon className="w-4 h-4 mr-1" />
                        <span className="font-medium">${issue.revenue_impact}/mo</span>
                      </div>
                      <div className="flex items-center text-gray-500">
                        <ClockIcon className="w-4 h-4 mr-1" />
                        <span>{issue.implementation_time || 15} min</span>
                      </div>
                    </div>
                    {issue.fix_code && (
                      <button className="inline-flex items-center text-indigo-600 hover:text-indigo-800 transition-colors">
                        <CodeBracketIcon className="w-4 h-4 mr-1" />
                        <span className="text-xs font-medium">Show Fix</span>
                      </button>
                    )}
                  </div>
                  {/* Fix Instructions */}
                  {issue.fix_instructions && (
                    <div className="mt-3 p-3 bg-gray-50 rounded-md">
                      <p className="text-xs text-gray-700">
                        <strong>How to fix:</strong> {issue.fix_instructions}
                      </p>
                      {issue.fix_code && (
                        <div className="mt-2">
                          <pre className="text-xs bg-gray-800 text-green-400 p-2 rounded overflow-x-auto">
                            <code>{issue.fix_code}</code>
                          </pre>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ))
            )}
            <div className="mt-4 p-3 bg-green-50 rounded-lg border border-green-200">
              <p className="text-sm text-green-800">
                💡 <strong>Pro Tip:</strong> Implement these fixes in order of revenue impact for maximum results!
              </p>
            </div>
          </div>
        ) : (
          <div className="text-center py-8">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">⚡</span>
            </div>
            <h4 className="text-lg font-medium text-gray-900 mb-2">No Quick Wins Yet</h4>
            <p className="text-gray-600 mb-4">
              {latestAudit ? 
                "Great job! Your store doesn't have any easy, high-impact fixes right now." :
                "Run an audit to discover quick wins for your store."
              }
            </p>
          </div>
        )}
      </div>
    </div>
  )
}