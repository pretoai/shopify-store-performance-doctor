'use client';
import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import {
  CalendarIcon,
  ChartBarIcon,
  ExclamationTriangleIcon,
  CurrencyDollarIcon,
  EyeIcon
} from '@heroicons/react/24/outline';

function ReportsContent() {
  const [audits, setAudits] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const searchParams = useSearchParams();
  const shop = searchParams.get('shop');

  useEffect(() => {
    if (shop) {
      fetchAudits();
    }
  }, [shop]);

  const fetchAudits = async () => {
    try {
      const response = await fetch(`/api/user/profile?shop=${shop}`);
      if (!response.ok) {
        throw new Error('Failed to fetch audits');
      }
      const data = await response.json();
      setAudits(data.audits || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error');
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getHealthScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'text-green-600 bg-green-100';
      case 'running': return 'text-blue-600 bg-blue-100';
      case 'failed': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-md bg-red-50 p-4">
        <div className="text-sm text-red-700">
          Error: {error}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="border-b border-gray-200 pb-5">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold leading-7 text-gray-900 sm:text-3xl">
              Audit Reports
            </h1>
            <p className="mt-1 text-sm text-gray-500">
              Complete history of all store audits and performance reports
            </p>
          </div>
          <Link
            href={`/dashboard?shop=${shop}`}
            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700"
          >
            Back to Dashboard
          </Link>
        </div>
      </div>

      {/* Reports List */}
      {audits.length > 0 ? (
        <div className="bg-white shadow overflow-hidden sm:rounded-md">
          <ul className="divide-y divide-gray-200">
            {audits.map((audit: any) => (
              <li key={audit.id}>
                <Link
                  href={`/dashboard/reports/${audit.id}?shop=${shop}`}
                  className="block hover:bg-gray-50 px-6 py-4"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="flex-shrink-0">
                        <CalendarIcon className="h-8 w-8 text-gray-400" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center space-x-3 mb-1">
                          <p className="text-sm font-medium text-gray-900">
                            {formatDate(audit.created_at)}
                          </p>
                          <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(audit.status)}`}>
                            {audit.status}
                          </span>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-2">
                          <div className="flex items-center text-sm text-gray-500">
                            <ChartBarIcon className="h-4 w-4 mr-2" />
                            <span>Health Score: </span>
                            <span className={`ml-1 font-medium ${getHealthScoreColor(audit.health_score)}`}>
                              {audit.health_score || 0}/100
                            </span>
                          </div>
                          <div className="flex items-center text-sm text-gray-500">
                            <ExclamationTriangleIcon className="h-4 w-4 mr-2" />
                            <span>Issues: {audit.issues_found || 0}</span>
                          </div>
                          <div className="flex items-center text-sm text-gray-500">
                            <CurrencyDollarIcon className="h-4 w-4 mr-2" />
                            <span>Impact: ${audit.revenue_impact_estimate || 0}/mo</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center">
                      <EyeIcon className="h-5 w-5 text-gray-400" />
                    </div>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <div className="text-center py-12">
          <ChartBarIcon className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-sm font-medium text-gray-900">No reports yet</h3>
          <p className="mt-1 text-sm text-gray-500">
            Run your first audit to generate reports.
          </p>
          <div className="mt-6">
            <Link
              href={`/dashboard?shop=${shop}`}
              className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700"
            >
              Run New Audit
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}

export default function ReportsClient() {
  return (
    <Suspense fallback={<div className="flex items-center justify-center h-64"><div className="animate-spin rounded-full h-32 w-32 border-b-2 border-indigo-600"></div></div>}>
      <ReportsContent />
    </Suspense>
  );
} 