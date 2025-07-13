'use client'
import { useState } from 'react'
import AuditModal from './AuditModal'

interface AuditButtonProps {
  canRunAudit: boolean
  shopDomain: string
  onAuditComplete?: (results: any) => void
}

export default function AuditButton({ canRunAudit, shopDomain, onAuditComplete }: AuditButtonProps) {
  const [isModalOpen, setIsModalOpen] = useState(false)

  const handleAuditComplete = (results: any) => {
    if (onAuditComplete) {
      onAuditComplete(results)
    }
    // Refresh the page to show new audit
    window.location.reload()
  }

  return (
    <>
      <button
        onClick={() => setIsModalOpen(true)}
        disabled={!canRunAudit}
        className={`w-full py-3 px-4 rounded-md font-medium ${
          canRunAudit 
            ? 'bg-indigo-600 text-white hover:bg-indigo-700' 
            : 'bg-gray-300 text-gray-500 cursor-not-allowed'
        }`}
      >
        {!canRunAudit 
          ? 'Upgrade to Run More Audits' 
          : 'Run Store Audit'
        }
      </button>

      <AuditModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAuditComplete={handleAuditComplete}
        shopDomain={shopDomain}
      />
    </>
  )
} 