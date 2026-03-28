import { useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import { useVerifications } from '../../hooks/useVerifications'
import StatusBadge from '../../components/ui/StatusBadge'
import EmptyState from '../../components/ui/EmptyState'
import Spinner from '../../components/ui/Spinner'

export default function PendingVerificationsPage() {
  const { profile }                                            = useAuth()
  const { pending, loading, approveVerification, rejectVerification } = useVerifications(profile?.id)
  const [rejectId, setRejectId]   = useState(null)
  const [reason, setReason]       = useState('')
  const [processing, setProcessing] = useState(null)

  async function approve(id) {
    setProcessing(id)
    await approveVerification(id)
    setProcessing(null)
  }

  async function reject(id) {
    setProcessing(id)
    await rejectVerification(id, reason)
    setRejectId(null)
    setReason('')
    setProcessing(null)
  }

  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-6">
        <h1 className="page-title">Pending requests</h1>
        <p className="page-subtitle">{pending.length} awaiting your review</p>
      </div>

      {loading ? (
        <div className="flex justify-center py-16"><Spinner className="w-8 h-8" /></div>
      ) : pending.length === 0 ? (
        <div className="card">
          <EmptyState title="All caught up" description="No verification requests at the moment." />
        </div>
      ) : (
        <div className="space-y-3">
          {pending.map(v => (
            <div key={v.id} className="card p-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-semibold text-surface-900">{v.tasks?.title ?? 'Untitled task'}</p>
                  <p className="text-sm text-surface-500 mt-0.5">
                    by {v.tasks?.profiles?.full_name ?? 'Unknown worker'}
                  </p>
                  {v.tasks?.description && (
                    <p className="text-xs text-surface-400 mt-1">{v.tasks.description}</p>
                  )}
                  <p className="text-xs text-surface-400 mt-1">
                    {v.tasks?.location && `${v.tasks.location} · `}
                    {new Date(v.created_at).toLocaleDateString()}
                  </p>
                </div>
                <StatusBadge status={v.status} />
              </div>

              {rejectId === v.id ? (
                <div className="mt-4 space-y-2">
                  <textarea
                    className="input resize-none"
                    rows={2}
                    placeholder="Reason for rejection (optional)"
                    value={reason}
                    onChange={e => setReason(e.target.value)}
                  />
                  <div className="flex gap-2">
                    <button className="btn-danger flex-1" onClick={() => reject(v.id)} disabled={processing === v.id}>
                      {processing === v.id ? 'Rejecting...' : 'Confirm rejection'}
                    </button>
                    <button className="btn-secondary" onClick={() => setRejectId(null)}>Cancel</button>
                  </div>
                </div>
              ) : (
                <div className="flex gap-2 mt-4">
                  <button
                    className="btn-primary flex-1"
                    onClick={() => approve(v.id)}
                    disabled={processing === v.id}
                  >
                    {processing === v.id ? 'Processing...' : 'Approve'}
                  </button>
                  <button
                    className="btn-danger"
                    onClick={() => setRejectId(v.id)}
                    disabled={!!processing}
                  >
                    Reject
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
