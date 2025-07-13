import { Suspense } from 'react';
import ReportsClient from './ReportsClient';

export const dynamic = 'force-dynamic'

export default function ReportsPage() {
  return (
    <Suspense fallback={<div className="flex items-center justify-center h-64"><div className="animate-spin rounded-full h-32 w-32 border-b-2 border-indigo-600"></div></div>}>
      <ReportsClient />
    </Suspense>
  );
}