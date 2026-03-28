import { useEffect } from 'react'
import { useWorkers } from '../../hooks/useWorkers'
import TrustScoreBadge from '../../components/ui/TrustScoreBadge'
import EmptyState from '../../components/ui/EmptyState'
import Spinner from '../../components/ui/Spinner'

export default function WorkforceDataPage() {
  const { workers, loading, fetchAll } = useWorkers()

  useEffect(() => { fetchAll() }, [])

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-6">
        <h1 className="page-title">Workforce data</h1>
        <p className="page-subtitle">Aggregated worker profiles — {workers.length} total</p>
      </div>

      {loading ? (
        <div className="flex justify-center py-16"><Spinner className="w-8 h-8" /></div>
      ) : workers.length === 0 ? (
        <div className="card"><EmptyState title="No worker data yet" /></div>
      ) : (
        <div className="card overflow-hidden">
          <table className="table-base">
            <thead>
              <tr>
                <th>Name</th>
                <th>Skills</th>
                <th>Region</th>
                <th>Availability</th>
                <th>Trust</th>
              </tr>
            </thead>
            <tbody>
              {workers.map(w => (
                <tr key={w.id}>
                  <td className="font-medium text-surface-800">{w.profiles?.full_name ?? '—'}</td>
                  <td>
                    <div className="flex flex-wrap gap-1">
                      {(w.skills || '').split(',').filter(Boolean).map(s => (
                        <span key={s} className="badge-gray">{s.trim()}</span>
                      ))}
                    </div>
                  </td>
                  <td className="text-surface-500">{w.region || '—'}</td>
                  <td className="text-surface-500 capitalize">{w.availability || '—'}</td>
                  <td><TrustScoreBadge score={w.trust_scores?.[0]?.score} size="sm" /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
