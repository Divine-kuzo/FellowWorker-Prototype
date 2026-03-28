import { useState, useEffect } from 'react'
import { useAuth } from '../../context/AuthContext'
import { useTrustScore } from '../../hooks/useTrustScore'
import { supabase } from '../../lib/supabase'
import TrustScoreBadge from '../../components/ui/TrustScoreBadge'
import Alert from '../../components/ui/Alert'

export default function WorkerProfilePage() {
  const { profile }          = useAuth()
  const { score }            = useTrustScore(profile?.id)
  const [wp, setWp]          = useState(null)
  const [form, setForm]      = useState({ bio: '', skills: '', region: '', availability: '' })
  const [saving, setSaving]  = useState(false)
  const [saved, setSaved]    = useState(false)

  useEffect(() => {
    if (!profile?.id) return
    supabase
      .from('worker_profiles')
      .select('*')
      .eq('id', profile.id)
      .single()
      .then(({ data }) => {
        if (data) {
          setWp(data)
          setForm({ bio: data.bio ?? '', skills: data.skills ?? '', region: data.region ?? '', availability: data.availability ?? '' })
        }
      })
  }, [profile?.id])

  function set(field) {
    return e => setForm(f => ({ ...f, [field]: e.target.value }))
  }

  async function handleSave(e) {
    e.preventDefault()
    setSaving(true)
    const payload = { id: profile.id, ...form }
    if (wp) {
      await supabase.from('worker_profiles').update(payload).eq('id', profile.id)
    } else {
      await supabase.from('worker_profiles').insert(payload)
    }
    setSaving(false)
    setSaved(true)
    setTimeout(() => setSaved(false), 2500)
  }

  return (
    <div className="max-w-xl mx-auto">
      <div className="mb-6">
        <h1 className="page-title">My profile</h1>
        <p className="page-subtitle">Visible to employers who search for workers</p>
      </div>

      <div className="card p-6 mb-4 flex items-center gap-4">
        <TrustScoreBadge score={score?.score} size="lg" />
        <div>
          <p className="text-lg font-semibold text-surface-900">{profile?.full_name}</p>
          <p className="text-sm text-surface-400">{profile?.phone || 'No phone on file'}</p>
          <p className="text-xs text-surface-400 mt-0.5">Trust score: {score?.score != null ? Math.round(score.score) : 'Not yet calculated'}</p>
        </div>
      </div>

      <div className="card p-6">
        {saved && <div className="mb-4"><Alert variant="success">Profile saved.</Alert></div>}

        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <label className="label">Bio</label>
            <textarea
              className="input resize-none"
              rows={3}
              placeholder="Tell employers about yourself and your work experience..."
              value={form.bio}
              onChange={set('bio')}
            />
          </div>

          <div>
            <label className="label">Skills</label>
            <input
              className="input"
              placeholder="e.g. Carpentry, Plumbing, Electrical"
              value={form.skills}
              onChange={set('skills')}
            />
            <p className="text-xs text-surface-400 mt-1">Separate multiple skills with commas</p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="label">Region</label>
              <input className="input" placeholder="e.g. Kigali" value={form.region} onChange={set('region')} />
            </div>
            <div>
              <label className="label">Availability</label>
              <select className="input" value={form.availability} onChange={set('availability')}>
                <option value="">Select...</option>
                <option value="full-time">Full-time</option>
                <option value="part-time">Part-time</option>
                <option value="weekends">Weekends only</option>
                <option value="contract">Contract / project</option>
              </select>
            </div>
          </div>

          <button type="submit" className="btn-primary w-full" disabled={saving}>
            {saving ? 'Saving...' : 'Save profile'}
          </button>
        </form>
      </div>
    </div>
  )
}
