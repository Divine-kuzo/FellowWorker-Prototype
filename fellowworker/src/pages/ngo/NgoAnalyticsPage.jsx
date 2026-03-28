import { useEffect } from 'react'
import { useWorkers } from '../../hooks/useWorkers'
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend,
} from 'recharts'
import Spinner from '../../components/ui/Spinner'

const SCORE_BUCKETS = [
  { label: '0–20',  min: 0,  max: 20  },
  { label: '21–40', min: 21, max: 40  },
  { label: '41–60', min: 41, max: 60  },
  { label: '61–80', min: 61, max: 80  },
  { label: '81–100',min: 81, max: 100 },
]

const PIE_COLORS = ['#22c55e', '#86efac', '#fbbf24', '#f97316', '#ef4444']

export default function NgoAnalyticsPage() {
  const { workers, loading, fetchAll } = useWorkers()

  useEffect(() => { fetchAll() }, [])

  const scoreData = SCORE_BUCKETS.map(b => ({
    name:  b.label,
    count: workers.filter(w => {
      const s = w.trust_scores?.[0]?.score ?? 0
      return s >= b.min && s <= b.max
    }).length,
  }))

  const regionCounts = workers.reduce((acc, w) => {
    const r = w.region || 'Unknown'
    acc[r] = (acc[r] ?? 0) + 1
    return acc
  }, {})
  const regionData = Object.entries(regionCounts)
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value)
    .slice(0, 6)

  const availabilityMap = workers.reduce((acc, w) => {
    const a = w.availability || 'Not set'
    acc[a] = (acc[a] ?? 0) + 1
    return acc
  }, {})
  const availData = Object.entries(availabilityMap).map(([name, value]) => ({ name, value }))

  if (loading) return <div className="flex justify-center py-20"><Spinner className="w-8 h-8" /></div>

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="page-title">Analytics</h1>
        <p className="page-subtitle">Aggregated workforce data — no personal identifiers</p>
      </div>

      <div className="card p-5">
        <h2 className="text-sm font-semibold text-surface-700 mb-4">Trust score distribution</h2>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={scoreData} barCategoryGap="30%">
            <XAxis dataKey="name" tick={{ fontSize: 12 }} />
            <YAxis tick={{ fontSize: 12 }} allowDecimals={false} />
            <Tooltip contentStyle={{ fontSize: 12 }} />
            <Bar dataKey="count" fill="#16a34a" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="card p-5">
          <h2 className="text-sm font-semibold text-surface-700 mb-4">Workers by region</h2>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={regionData} layout="vertical" barCategoryGap="25%">
              <XAxis type="number" tick={{ fontSize: 11 }} allowDecimals={false} />
              <YAxis dataKey="name" type="category" tick={{ fontSize: 11 }} width={80} />
              <Tooltip contentStyle={{ fontSize: 12 }} />
              <Bar dataKey="value" fill="#15803d" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="card p-5">
          <h2 className="text-sm font-semibold text-surface-700 mb-4">Availability breakdown</h2>
          {availData.length === 0 ? (
            <p className="text-xs text-surface-400 text-center py-12">No data</p>
          ) : (
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie data={availData} dataKey="value" nameKey="name" outerRadius={70} label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`} labelLine={false} fontSize={11}>
                  {availData.map((_, i) => (
                    <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ fontSize: 12 }} />
              </PieChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>
    </div>
  )
}
