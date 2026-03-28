import { useAuth } from '../../context/AuthContext'
import { useVerifications } from '../../hooks/useVerifications'
import StatusBadge from '../../components/ui/StatusBadge'
import EmptyState from '../../components/ui/EmptyState'
import Spinner from '../../components/ui/Spinner'

export default function VerifierHistoryPage() {
  const { profile }            = useAuth()
  const { history, loading }   = useVerifications(profile?.id)

  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-6">
        <h1 className="page-title">Verification history</h1>
        <p className="page-subtitle">{history.length} completed</p>
      </div>

      {loading ? (
        <div className="flex justify-center py-16"><Spinner className="w-8 h-8" /></div>
      ) : history.length === 0 ? (
        <div className="card">
          <EmptyState title="No history yet" description="Approved and rejected verifications will appear here." />
        </div>
      ) : (
        <div className="card overflow-hidden">
          <table className="table-base">
            <thead>
              <tr><th>Task</th><th>Worker</th><th>Responded</th><th>Status</th></tr>
            </thead>
            <tbody>
              {history.map(v => (
                <tr key={v.id}>
                  <td className="font-medium">{v.tasks?.title ?? '—'}</td>
                  <td className="text-surface-500">{v.tasks?.profiles?.full_name ?? '—'}</td>
                  <td className="text-surface-400">
                    {v.responded_at ? new Date(v.responded_at).toLocaleDateString() : '—'}
                  </td>
                  <td><StatusBadge status={v.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
