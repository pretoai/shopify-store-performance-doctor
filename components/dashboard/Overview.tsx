// components/dashboard/Overview.tsx
import { 
    ChartBarIcon, 
    ExclamationTriangleIcon, 
    CurrencyDollarIcon,
    ClockIcon 
  } from '@heroicons/react/24/outline'
  
  interface OverviewProps {
    user: any
    latestAudit: any
    stats: any
  }
  
  export default function Overview({ user, latestAudit, stats }: OverviewProps) {
    const formatDate = (dateString: string) => {
      return new Date(dateString).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      })
    }
  
    const overviewStats = [
      {
        name: 'Health Score',
        value: latestAudit?.health_score || 0,
        unit: '/100',
        icon: ChartBarIcon,
        color: latestAudit?.health_score >= 80 ? 'text-green-600' : latestAudit?.health_score >= 60 ? 'text-yellow-600' : 'text-red-600',
        bgColor: latestAudit?.health_score >= 80 ? 'bg-green-100' : latestAudit?.health_score >= 60 ? 'bg-yellow-100' : 'bg-red-100'
      },
      {
        name: 'Issues Found',
        value: latestAudit?.issues_found || 0,
        unit: '',
        icon: ExclamationTriangleIcon,
        color: 'text-orange-600',
        bgColor: 'bg-orange-100'
      },
      {
        name: 'Revenue Opportunity',
        value: `$${latestAudit?.revenue_impact_estimate || 0}`,
        unit: '/month',
        icon: CurrencyDollarIcon,
        color: 'text-green-600',
        bgColor: 'bg-green-100'
      },
      {
        name: 'Total Audits',
        value: stats?.total_audits || 0,
        unit: '',
        icon: ClockIcon,
        color: 'text-blue-600',
        bgColor: 'bg-blue-100'
      }
    ]
  
    return (
      <div className="space-y-6">
        {/* Welcome Header */}
        <div className="bg-white shadow rounded-lg">
          <div className="px-6 py-4">
            <h1 className="text-2xl font-bold text-gray-900">
              Welcome back, {user.shop_name || user.shop_domain}
            </h1>
            <p className="mt-1 text-sm text-gray-500">
              {latestAudit 
                ? `Last audit: ${formatDate(latestAudit.created_at)}`
                : 'Ready for your first audit?'
              }
            </p>
          </div>
        </div>
  
        {/* Stats Grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {overviewStats.map((stat) => (
            <div key={stat.name} className="bg-white overflow-hidden shadow rounded-lg">
              <div className="p-5">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <div className={`w-8 h-8 rounded-md flex items-center justify-center ${stat.bgColor}`}>
                      <stat.icon className={`w-5 h-5 ${stat.color}`} />
                    </div>
                  </div>
                  <div className="ml-5 w-0 flex-1">
                    <dl>
                      <dt className="text-sm font-medium text-gray-500 truncate">
                        {stat.name}
                      </dt>
                      <dd className="flex items-baseline">
                        <div className="text-2xl font-semibold text-gray-900">
                          {stat.value}
                        </div>
                        {stat.unit && (
                          <div className="ml-1 text-sm text-gray-500">
                            {stat.unit}
                          </div>
                        )}
                      </dd>
                    </dl>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
  
        {/* Quick Actions */}
        {!latestAudit && (
          <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <ChartBarIcon className="h-8 w-8 text-indigo-600" />
              </div>
              <div className="ml-3 flex-1">
                <h3 className="text-sm font-medium text-indigo-800">
                  Ready to optimize your store?
                </h3>
                <div className="mt-2 text-sm text-indigo-700">
                  <p>Run your first audit to discover hidden revenue opportunities in your Shopify store.</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    )
  }