import { Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { useTasks } from '../../hooks/useTasks'
import { useTrustScore } from '../../hooks/useTrustScore'
import TrustScoreBadge from '../../components/ui/TrustScoreBadge'
import StatusBadge from '../../components/ui/StatusBadge'
import Spinner from '../../components/ui/Spinner'

export default function WorkerOverview() {
  const { profile }              = useAuth()
  const { tasks, loading }       = useTasks(profile?.id)
  const { score, loading: sl }   = useTrustScore(profile?.id)

  const verified  = tasks.filter(t => t.status === 'approved').length
  const pending   = tasks.filter(t => t.status === 'pending').length
  const recent    = tasks.slice(0, 5)

  if (loading || sl) {
    return <div className="flex justify-center py-20"><Spinner className="w-8 h-8" /></div>
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="page-title">Welcome back, {profile?.full_name?.split(' ')[0]}</h1>
        <p className="page-subtitle">Here is your work summary</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="stat-card flex items-center gap-4">
          <TrustScoreBadge score={score?.score} size="md" />
          <div>
            <p className="stat-value">{score?.score != null ? Math.round(score.score) : '—'}</p>
            <p className="stat-label">Trust Score</p>
          </div>
        </div>

        <div className="stat-card">
          <p className="stat-value">{verified}</p>
          <p className="stat-label">Verified Tasks</p>
        </div>

        <div className="stat-card">
          <p className="stat-value">{pending}</p>
          <p className="stat-label">Pending Review</p>
        </div>
      </div>

      <div className="card">
        <div className="flex items-center justify-between px-5 py-4 border-b border-surface-100">
          <h2 className="text-base font-semibold text-surface-800">Recent tasks</h2>
          <Link to="/worker/history" className="text-xs text-brand-600 hover:underline">View all</Link>
        </div>

        {recent.length === 0 ? (
          <div className="px-5 py-10 text-center">
            <p className="text-sm text-surface-500">No tasks logged yet.</p>
            <Link to="/worker/log" className="btn-primary mt-4 inline-flex">Log your first task</Link>
          </div>
        ) : (
          <table className="table-base">
            <thead>
              <tr>
                <th>Task</th>
                <th>Date</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {recent.map(task => (
                <tr key={task.id}>
                  <td className="font-medium text-surface-800">{task.title}</td>
                  <td className="text-surface-500">{new Date(task.created_at).toLocaleDateString()}</td>
                  <td><StatusBadge status={task.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <div className="card p-5 bg-brand-50 border-brand-200">
        <p className="text-sm font-semibold text-brand-800 mb-1">Build your record faster</p>
        <p className="text-xs text-brand-700 mb-3">
          Ask a client or community leader to verify your completed tasks. Every verified task improves your trust score.
        </p>
        <Link to="/worker/log" className="btn-primary text-xs px-3 py-1.5">Log a task</Link>
      </div>
    </div>
  )
}
