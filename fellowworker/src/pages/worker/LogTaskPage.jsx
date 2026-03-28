import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { useTasks } from '../../hooks/useTasks'
import Alert from '../../components/ui/Alert'

const CATEGORIES = [
  'Agriculture', 'Construction', 'Crafts & Artisan', 'Domestic Work',
  'Food & Catering', 'Retail & Vending', 'Transport', 'Technology',
  'Teaching & Training', 'Healthcare', 'Other',
]

export default function LogTaskPage() {
  const { profile }    = useAuth()
  const { logTask }    = useTasks(profile?.id)
  const navigate       = useNavigate()
  const [form, setForm] = useState({
    title: '', category: '', description: '', location: '',
    duration_days: '', verifier_email: '',
  })
  const [error, setError]     = useState('')
  const [success, setSuccess] = useState(false)
  const [loading, setLoading] = useState(false)

  function set(field) {
    return e => setForm(f => ({ ...f, [field]: e.target.value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      await logTask({
        title:         form.title,
        category:      form.category,
        description:   form.description,
        location:      form.location,
        duration_days: form.duration_days ? Number(form.duration_days) : null,
        verifier_email: form.verifier_email || null,
      })
      setSuccess(true)
      setTimeout(() => navigate('/worker/history'), 1500)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-xl mx-auto">
      <div className="mb-6">
        <h1 className="page-title">Log a task</h1>
        <p className="page-subtitle">Record a completed piece of work to build your history</p>
      </div>

      <div className="card p-6">
        {error   && <div className="mb-4"><Alert variant="error">{error}</Alert></div>}
        {success && <div className="mb-4"><Alert variant="success">Task logged. Redirecting...</Alert></div>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="label">Task title <span className="text-red-500">*</span></label>
            <input className="input" placeholder="e.g. Repaired roof for Mr. Ndayishimiye" value={form.title} onChange={set('title')} required />
          </div>

          <div>
            <label className="label">Category <span className="text-red-500">*</span></label>
            <select className="input" value={form.category} onChange={set('category')} required>
              <option value="">Select a category</option>
              {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>

          <div>
            <label className="label">Description</label>
            <textarea
              className="input resize-none"
              rows={3}
              placeholder="Briefly describe the work done..."
              value={form.description}
              onChange={set('description')}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="label">Location</label>
              <input className="input" placeholder="e.g. Kigali, Nyarugenge" value={form.location} onChange={set('location')} />
            </div>
            <div>
              <label className="label">Duration (days)</label>
              <input type="number" min={1} className="input" placeholder="3" value={form.duration_days} onChange={set('duration_days')} />
            </div>
          </div>

          <div>
            <label className="label">Verifier email (optional)</label>
            <input
              type="email"
              className="input"
              placeholder="client or community leader's email"
              value={form.verifier_email}
              onChange={set('verifier_email')}
            />
            <p className="text-xs text-surface-400 mt-1">
              They will receive a request to confirm this task, which boosts your trust score.
            </p>
          </div>

          <div className="pt-2 flex gap-3">
            <button type="submit" className="btn-primary flex-1" disabled={loading}>
              {loading ? 'Saving...' : 'Log task'}
            </button>
            <button type="button" className="btn-secondary" onClick={() => navigate('/worker')}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
