// app/dashboard/settings/page.tsx
import { Suspense } from 'react'
import SettingsContent from './SettingsContent'

export const dynamic = 'force-dynamic'

export default async function SettingsPage() {
  return (
    <Suspense fallback={
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-indigo-600"></div>
      </div>
    }>
      <SettingsContent />
    </Suspense>
  )
}