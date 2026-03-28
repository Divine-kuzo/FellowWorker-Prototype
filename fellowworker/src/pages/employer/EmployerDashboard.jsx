import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { useWorkers } from '../../hooks/useWorkers'
import TrustScoreBadge from '../../components/ui/TrustScoreBadge'
import Spinner from '../../components/ui/Spinner'

export default function EmployerDashboard() {
  const { profile }          = useAuth()
  const { workers, loading, fetchAll } = useWorkers()

  useEffect(() => { fetchAll() }, [])

  const topWorkers = [...workers]
    .sort((a, b) => (b.trust_scores?.[0]?.score ?? 0) - (a.trust_scores?.[0]?.score ?? 0))
    .slice(0, 5)

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="page-title">Employer dashboard</h1>
        <p className="page-subtitle">Welcome, {profile?.full_name}</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="stat-card">
          <p className="stat-value">{workers.length}</p>
          <p className="stat-label">Workers on platform</p>
        </div>
        <div className="stat-card">
          <p className="stat-value">{workers.filter(w => (w.trust_scores?.[0]?.score ?? 0) >= 70).length}</p>
          <p className="stat-label">High-trust workers (&ge;70)</p>
        </div>
      </div>

      <div className="card">
        <div className="flex items-center justify-between px-5 py-4 border-b border-surface-100">
          <h2 className="text-base font-semibold text-surface-800">Top workers by trust score</h2>
          <Link to="/employer/search" className="text-xs text-brand-600 hover:underline">Search all</Link>
        </div>

        {loading ? (
          <div className="flex justify-center py-12"><Spinner className="w-8 h-8" /></div>
        ) : (
          <table className="table-base">
            <thead>
              <tr>
                <th>Worker</th>
                <th>Skills</th>
                <th>Region</th>
                <th>Trust</th>
              </tr>
            </thead>
            <tbody>
              {topWorkers.map(w => (
                <tr key={w.id}>
                  <td className="font-medium text-surface-800">{w.profiles?.full_name ?? '—'}</td>
                  <td className="text-surface-500 text-xs">{w.skills || '—'}</td>
                  <td className="text-surface-500">{w.region || '—'}</td>
                  <td>
                    <TrustScoreBadge score={w.trust_scores?.[0]?.score} size="sm" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <div className="card p-5">
        <p className="text-sm font-semibold text-surface-800 mb-1">Find the right worker</p>
        <p className="text-xs text-surface-500 mb-3">Search by skill, region, or minimum trust score.</p>
        <Link to="/employer/search" className="btn-primary">Search workers</Link>
      </div>
    </div>
  )
}
