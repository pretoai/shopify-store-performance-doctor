// app/dashboard/reports/[id]/page.tsx
import { Suspense } from 'react'
import ReportContent from './ReportContent'

export const dynamic = 'force-dynamic'

interface ReportDetailProps {
  params: Promise<{ id: string }>
}

export default async function ReportDetailPage({ params }: ReportDetailProps) {
  const { id } = await params
  
  return (
    <Suspense fallback={
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-indigo-600"></div>
      </div>
    }>
      <ReportContent id={id} />
    </Suspense>
  )
}