// components/dashboard/AuditHistory.tsx
import Link from 'next/link'
import { 
  CalendarIcon, 
  ChartBarIcon, 
  ExclamationTriangleIcon,
  CurrencyDollarIcon,
  EyeIcon
} from '@heroicons/react/24/outline'

interface AuditHistoryProps {
  audits: any[]
  shop: string
}

export default function AuditHistory({ audits, shop }: AuditHistoryProps) {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const getHealthScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600 bg-green-100'
    if (score >= 60) return 'text-yellow-600 bg-yellow-100'
    return 'text-red-600 bg-red-100'
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'text-green-600 bg-green-100'
      case 'running': return 'text-blue-600 bg-blue-100'
      case 'failed': return 'text-red-600 bg-red-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  return (
    <div className="bg-white shadow rounded-lg">
      <div className="px-6 py-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-medium text-gray-900">Audit History</h3>
          {audits.length > 0 && (
            <Link
              href={`/dashboard/reports?shop=${shop}`}
              className="text-sm text-indigo-600 hover:text-indigo-800 font-medium"
            >
              View All Reports →
            </Link>
          )}
        </div>
        
        {audits.length > 0 ? (
          <div className="space-y-4">
            {audits.slice(0, 5).map((audit: any) => (
              <div key={audit.id} className="border border-gray-200 rounded-lg p-4 hover:border-indigo-300 transition-colors">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <CalendarIcon className="w-5 h-5 text-gray-400" />
                    <span className="text-sm text-gray-600">
                      {formatDate(audit.created_at)}
                    </span>
                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(audit.status)}`}>
                      {audit.status}
                    </span>
                  </div>
                  
                  <Link
                    href={`/dashboard/reports/${audit.id}`}
                    className="inline-flex items-center text-indigo-600 hover:text-indigo-800 transition-colors"
                  >
                    <EyeIcon className="w-4 h-4 mr-1" />
                    <span className="text-sm font-medium">View</span>
                  </Link>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="flex items-center">
                    <ChartBarIcon className="w-5 h-5 text-gray-400 mr-2" />
                    <div>
                      <p className="text-xs text-gray-500">Health Score</p>
                      <p className={`text-sm font-medium ${audit.health_score >= 80 ? 'text-green-600' : audit.health_score >= 60 ? 'text-yellow-600' : 'text-red-600'}`}>
                        {audit.health_score || 0}/100
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-center">
                    <ExclamationTriangleIcon className="w-5 h-5 text-gray-400 mr-2" />
                    <div>
                      <p className="text-xs text-gray-500">Issues Found</p>
                      <p className="text-sm font-medium text-gray-900">
                        {audit.issues_found || 0}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-center">
                    <CurrencyDollarIcon className="w-5 h-5 text-gray-400 mr-2" />
                    <div>
                      <p className="text-xs text-gray-500">Revenue Impact</p>
                      <p className="text-sm font-medium text-green-600">
                        ${audit.revenue_impact_estimate || 0}/mo
                      </p>
                    </div>
                  </div>
                </div>
                
                {/* Progress indicator for health score */}
                <div className="mt-3">
                  <div className="flex items-center justify-between text-xs text-gray-500 mb-1">
                    <span>Health Score Progress</span>
                    <span>{audit.health_score || 0}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full transition-all duration-300 ${
                        audit.health_score >= 80 ? 'bg-green-500' : 
                        audit.health_score >= 60 ? 'bg-yellow-500' : 
                        'bg-red-500'
                      }`}
                      style={{ width: `${audit.health_score || 0}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
            
            {audits.length > 5 && (
              <div className="text-center pt-4">
                <Link
                  href={`/dashboard/reports?shop=${shop}`}
                  className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
                >
                  View All {audits.length} Audits
                </Link>
              </div>
            )}
          </div>
        ) : (
          <div className="text-center py-8">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <ChartBarIcon className="w-8 h-8 text-gray-400" />
            </div>
            <h4 className="text-lg font-medium text-gray-900 mb-2">No Audits Yet</h4>
            <p className="text-gray-600 mb-4">
              Your audit history will appear here once you run your first store audit.
            </p>
            <button 
              onClick={() => {
                // Dispatch a custom event to trigger the modal
                window.dispatchEvent(new CustomEvent('openAuditModal'))
              }}
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700"
            >
              Run First Audit
            </button>
          </div>
        )}
      </div>
    </div>
  )
}