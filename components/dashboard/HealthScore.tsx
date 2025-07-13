// components/dashboard/HealthScore.tsx
interface HealthScoreProps {
    latestAudit: any
  }
  
  export default function HealthScore({ latestAudit }: HealthScoreProps) {
    const score = latestAudit?.health_score || 0
    
    const getScoreColor = (score: number) => {
      if (score >= 80) return 'text-green-600'
      if (score >= 60) return 'text-yellow-600'
      return 'text-red-600'
    }
  
    const getScoreBgColor = (score: number) => {
      if (score >= 80) return 'from-green-400 to-green-600'
      if (score >= 60) return 'from-yellow-400 to-yellow-600'
      return 'from-red-400 to-red-600'
    }
  
    const getScoreLabel = (score: number) => {
      if (score >= 90) return 'Excellent'
      if (score >= 80) return 'Good'
      if (score >= 60) return 'Fair'
      if (score >= 40) return 'Poor'
      return 'Critical'
    }
  
    const getScoreDescription = (score: number) => {
      if (score >= 90) return 'Your store is performing excellently! Keep up the great work.'
      if (score >= 80) return 'Your store is in good shape with minor optimization opportunities.'
      if (score >= 60) return 'Your store has some issues that could impact revenue.'
      if (score >= 40) return 'Your store needs attention to improve performance and revenue.'
      return 'Your store has critical issues that are likely costing significant revenue.'
    }
  
    return (
      <div className="bg-white shadow rounded-lg">
        <div className="px-6 py-5">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Store Health Score</h3>
          
          {latestAudit ? (
            <div className="text-center">
              {/* Circular Progress */}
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
                    strokeDashoffset={`${2 * Math.PI * 56 * (1 - score / 100)}`}
                    className={`${getScoreColor(score)} transition-all duration-1000 ease-in-out`}
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className={`text-3xl font-bold ${getScoreColor(score)}`}>
                      {score}
                    </div>
                    <div className="text-xs text-gray-500">/ 100</div>
                  </div>
                </div>
              </div>
  
              {/* Score Label */}
              <div className="mb-2">
                <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                  score >= 80 ? 'bg-green-100 text-green-800' : 
                  score >= 60 ? 'bg-yellow-100 text-yellow-800' : 
                  'bg-red-100 text-red-800'
                }`}>
                  {getScoreLabel(score)}
                </span>
              </div>
  
              {/* Description */}
              <p className="text-sm text-gray-600 mb-4">
                {getScoreDescription(score)}
              </p>
  
              {/* Action Items */}
              <div className="bg-gray-50 rounded-lg p-4 text-left">
                <h4 className="text-sm font-medium text-gray-900 mb-2">Breakdown:</h4>
                <div className="space-y-1 text-sm text-gray-600">
                  <div className="flex justify-between">
                    <span>Issues Found:</span>
                    <span className="font-medium">{latestAudit.issues_found}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Critical Issues:</span>
                    <span className="font-medium text-red-600">{latestAudit.critical_issues || 0}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Revenue Impact:</span>
                    <span className="font-medium text-green-600">${latestAudit.revenue_impact_estimate}/mo</span>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center py-8">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl text-gray-400">?</span>
              </div>
              <h4 className="text-lg font-medium text-gray-900 mb-2">No Audit Data</h4>
              <p className="text-gray-600 mb-4">Run your first audit to see your store's health score.</p>
            </div>
          )}
        </div>
      </div>
    )
  }