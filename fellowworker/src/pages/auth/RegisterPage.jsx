import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import Alert from '../../components/ui/Alert'

const ROLES = [
  { value: 'worker',   label: 'Worker',                description: 'Log tasks and build your work history' },
  { value: 'employer', label: 'Employer',              description: 'Find and hire verified workers' },
  { value: 'ngo',      label: 'NGO / Government',      description: 'Access workforce analytics and reports' },
  { value: 'verifier', label: 'Community Verifier',    description: 'Confirm task completion for workers' },
]

export default function RegisterPage() {
  const { signUp }      = useAuth()
  const navigate        = useNavigate()
  const [form, setForm] = useState({ full_name: '', email: '', password: '', phone: '', role: '' })
  const [error, setError]   = useState('')
  const [loading, setLoading] = useState(false)

  function set(field) {
    return e => setForm(f => ({ ...f, [field]: e.target.value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    if (!form.role) { setError('Please select a role.'); return }
    setError('')
    setLoading(true)
    try {
      await signUp(form)
      navigate('/login')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-surface-50 px-4 py-12">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <h1 className="text-3xl text-brand-700 font-display">Create account</h1>
          <p className="text-surface-500 text-sm mt-2">Join FellowWorker today</p>
        </div>

        <div className="card p-6">
          {error && <div className="mb-4"><Alert variant="error">{error}</Alert></div>}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="label">Full name</label>
              <input className="input" placeholder="Grace Uwimana" value={form.full_name} onChange={set('full_name')} required />
            </div>

            <div>
              <label className="label">Email</label>
              <input type="email" className="input" placeholder="you@example.com" value={form.email} onChange={set('email')} required />
            </div>

            <div>
              <label className="label">Phone (optional)</label>
              <input type="tel" className="input" placeholder="+250 7XX XXX XXX" value={form.phone} onChange={set('phone')} />
            </div>

            <div>
              <label className="label">Password</label>
              <input type="password" className="input" placeholder="Min. 8 characters" value={form.password} onChange={set('password')} required minLength={8} />
            </div>

            <div>
              <label className="label">I am a...</label>
              <div className="grid grid-cols-1 gap-2 mt-1">
                {ROLES.map(r => (
                  <label
                    key={r.value}
                    className={`flex items-start gap-3 p-3 rounded border cursor-pointer transition-colors ${
                      form.role === r.value
                        ? 'border-brand-500 bg-brand-50'
                        : 'border-surface-200 hover:border-surface-300'
                    }`}
                  >
                    <input
                      type="radio"
                      name="role"
                      value={r.value}
                      checked={form.role === r.value}
                      onChange={set('role')}
                      className="mt-0.5 accent-brand-600"
                    />
                    <div>
                      <p className="text-sm font-medium text-surface-800">{r.label}</p>
                      <p className="text-xs text-surface-400">{r.description}</p>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            <button type="submit" className="btn-primary w-full mt-2" disabled={loading}>
              {loading ? 'Creating account...' : 'Create account'}
            </button>
          </form>
        </div>

        <p className="text-center text-sm text-surface-500 mt-4">
          Already have an account?{' '}
          <Link to="/login" className="text-brand-600 font-medium hover:underline">Sign in</Link>
        </p>
      </div>
    </div>
  )
}
