import { useAuth } from '../../context/AuthContext'
import { useVerifications } from '../../hooks/useVerifications'
import { Link } from 'react-router-dom'
import Spinner from '../../components/ui/Spinner'
import StatusBadge from '../../components/ui/StatusBadge'

export default function VerifierDashboard() {
  const { profile }              = useAuth()
  const { pending, history, loading } = useVerifications(profile?.id)

  if (loading) return <div className="flex justify-center py-20"><Spinner className="w-8 h-8" /></div>

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="page-title">Verifier dashboard</h1>
        <p className="page-subtitle">Review and confirm task completion requests</p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="stat-card">
          <p className="stat-value">{pending.length}</p>
          <p className="stat-label">Pending requests</p>
        </div>
        <div className="stat-card">
          <p className="stat-value">{history.filter(v => v.status === 'approved').length}</p>
          <p className="stat-label">Tasks verified</p>
        </div>
      </div>

      {pending.length > 0 && (
        <div className="card">
          <div className="flex items-center justify-between px-5 py-4 border-b border-surface-100">
            <h2 className="text-base font-semibold text-surface-800">Pending requests</h2>
            <Link to="/verifier/pending" className="text-xs text-brand-600 hover:underline">View all</Link>
          </div>
          <table className="table-base">
            <thead>
              <tr><th>Worker</th><th>Task</th><th>Date</th><th>Status</th></tr>
            </thead>
            <tbody>
              {pending.slice(0, 5).map(v => (
                <tr key={v.id}>
                  <td className="font-medium">{v.tasks?.profiles?.full_name ?? '—'}</td>
                  <td className="text-surface-600">{v.tasks?.title ?? '—'}</td>
                  <td className="text-surface-400">{new Date(v.created_at).toLocaleDateString()}</td>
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
