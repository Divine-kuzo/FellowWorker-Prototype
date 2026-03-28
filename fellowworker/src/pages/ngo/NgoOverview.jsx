import { Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { useWorkers } from '../../hooks/useWorkers'
import { useEffect } from 'react'

export default function NgoOverview() {
  const { profile }          = useAuth()
  const { workers, fetchAll } = useWorkers()

  useEffect(() => { fetchAll() }, [])

  const regions = [...new Set(workers.map(w => w.region).filter(Boolean))]
  const avgScore = workers.length
    ? Math.round(workers.reduce((sum, w) => sum + (w.trust_scores?.[0]?.score ?? 0), 0) / workers.length)
    : 0

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="page-title">NGO / Government overview</h1>
        <p className="page-subtitle">{profile?.full_name} · Workforce analytics</p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="stat-card">
          <p className="stat-value">{workers.length}</p>
          <p className="stat-label">Total workers</p>
        </div>
        <div className="stat-card">
          <p className="stat-value">{avgScore}</p>
          <p className="stat-label">Avg trust score</p>
        </div>
        <div className="stat-card">
          <p className="stat-value">{regions.length}</p>
          <p className="stat-label">Regions covered</p>
        </div>
        <div className="stat-card">
          <p className="stat-value">{workers.filter(w => (w.trust_scores?.[0]?.score ?? 0) >= 70).length}</p>
          <p className="stat-label">High-trust workers</p>
        </div>
      </div>

      <div className="card p-5">
        <p className="text-sm font-semibold text-surface-800 mb-3">Quick links</p>
        <div className="flex gap-3 flex-wrap">
          <Link to="/ngo/analytics"  className="btn-primary">Analytics</Link>
          <Link to="/ngo/workforce"  className="btn-secondary">Workforce data</Link>
        </div>
      </div>
    </div>
  )
}
