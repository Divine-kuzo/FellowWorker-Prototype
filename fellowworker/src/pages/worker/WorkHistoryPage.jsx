import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { useTasks } from '../../hooks/useTasks'
import StatusBadge from '../../components/ui/StatusBadge'
import EmptyState from '../../components/ui/EmptyState'
import Spinner from '../../components/ui/Spinner'

const FILTERS = ['All', 'Pending', 'Verified', 'Rejected']

export default function WorkHistoryPage() {
  const { profile }        = useAuth()
  const { tasks, loading } = useTasks(profile?.id)
  const [filter, setFilter] = useState('All')

  const filtered = tasks.filter(t => {
    if (filter === 'All')      return true
    if (filter === 'Verified') return t.status === 'approved'
    if (filter === 'Pending')  return t.status === 'pending'
    if (filter === 'Rejected') return t.status === 'rejected'
    return true
  })

  return (
    <div className="max-w-3xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="page-title">Work history</h1>
          <p className="page-subtitle">{tasks.length} task{tasks.length !== 1 ? 's' : ''} recorded</p>
        </div>
        <Link to="/worker/log" className="btn-primary">Log task</Link>
      </div>

      <div className="flex gap-2 mb-4">
        {FILTERS.map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`text-xs px-3 py-1.5 rounded-full font-medium border transition-colors ${
              filter === f
                ? 'bg-brand-600 text-white border-brand-600'
                : 'bg-white text-surface-600 border-surface-200 hover:border-surface-300'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="flex justify-center py-16"><Spinner className="w-8 h-8" /></div>
      ) : filtered.length === 0 ? (
        <div className="card">
          <EmptyState
            title="No tasks found"
            description="Try a different filter or log a new task."
            action={<Link to="/worker/log" className="btn-primary">Log task</Link>}
          />
        </div>
      ) : (
        <div className="card overflow-hidden">
          <table className="table-base">
            <thead>
              <tr>
                <th>Task</th>
                <th>Category</th>
                <th>Location</th>
                <th>Date</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(task => (
                <tr key={task.id}>
                  <td>
                    <p className="font-medium text-surface-800">{task.title}</p>
                    {task.description && (
                      <p className="text-xs text-surface-400 mt-0.5 line-clamp-1">{task.description}</p>
                    )}
                  </td>
                  <td><span className="badge-gray">{task.category}</span></td>
                  <td className="text-surface-500">{task.location || '—'}</td>
                  <td className="text-surface-500 whitespace-nowrap">
                    {new Date(task.created_at).toLocaleDateString()}
                  </td>
                  <td><StatusBadge status={task.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
