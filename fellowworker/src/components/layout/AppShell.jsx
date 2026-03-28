import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

const NAV = {
  worker: [
    { to: '/worker',          label: 'Overview' },
    { to: '/worker/log',      label: 'Log Task' },
    { to: '/worker/history',  label: 'Work History' },
    { to: '/worker/profile',  label: 'My Profile' },
  ],
  employer: [
    { to: '/employer',         label: 'Dashboard' },
    { to: '/employer/search',  label: 'Find Workers' },
    { to: '/employer/saved',   label: 'Saved Profiles' },
  ],
  ngo: [
    { to: '/ngo',             label: 'Overview' },
    { to: '/ngo/analytics',   label: 'Analytics' },
    { to: '/ngo/workforce',   label: 'Workforce Data' },
  ],
  verifier: [
    { to: '/verifier',          label: 'Dashboard' },
    { to: '/verifier/pending',  label: 'Pending Requests' },
    { to: '/verifier/history',  label: 'History' },
  ],
}

const ROLE_COLORS = {
  worker:   'bg-brand-600',
  employer: 'bg-blue-600',
  ngo:      'bg-purple-600',
  verifier: 'bg-amber-600',
}

export default function AppShell({ children }) {
  const { profile, signOut } = useAuth()
  const location             = useLocation()
  const navigate             = useNavigate()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const role  = profile?.role ?? 'worker'
  const links = NAV[role] ?? []

  async function handleSignOut() {
    await signOut()
    navigate('/login')
  }

  const Sidebar = () => (
    <aside className="w-56 shrink-0 bg-white border-r border-surface-200 flex flex-col h-full">
      <div className="p-4 border-b border-surface-200">
        <span className="font-display text-lg text-brand-700">FellowWorker</span>
      </div>

      <nav className="flex-1 p-3 space-y-0.5">
        {links.map(link => (
          <Link
            key={link.to}
            to={link.to}
            className={`sidebar-link ${location.pathname === link.to ? 'active' : ''}`}
            onClick={() => setSidebarOpen(false)}
          >
            {link.label}
          </Link>
        ))}
      </nav>

      <div className="p-3 border-t border-surface-200">
        <div className="flex items-center gap-2 px-3 py-2 mb-1">
          <div className={`w-7 h-7 rounded-full ${ROLE_COLORS[role]} flex items-center justify-center text-white text-xs font-semibold shrink-0`}>
            {profile?.full_name?.[0]?.toUpperCase() ?? '?'}
          </div>
          <div className="min-w-0">
            <p className="text-xs font-medium text-surface-900 truncate">{profile?.full_name}</p>
            <p className="text-xs text-surface-400 capitalize">{role}</p>
          </div>
        </div>
        <button onClick={handleSignOut} className="btn-ghost w-full text-left text-xs">
          Sign out
        </button>
      </div>
    </aside>
  )

  return (
    <div className="flex h-screen overflow-hidden bg-surface-50">
      <div className="hidden md:flex md:flex-col md:w-56 shrink-0">
        <Sidebar />
      </div>

      {sidebarOpen && (
        <div className="fixed inset-0 z-40 flex md:hidden">
          <div className="w-56 flex flex-col bg-white border-r border-surface-200 h-full z-50">
            <Sidebar />
          </div>
          <div className="flex-1 bg-black/30" onClick={() => setSidebarOpen(false)} />
        </div>
      )}

      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <header className="md:hidden flex items-center gap-3 px-4 py-3 bg-white border-b border-surface-200">
          <button onClick={() => setSidebarOpen(true)} className="btn-ghost p-1">
            <span className="sr-only">Menu</span>
            <div className="space-y-1">
              <div className="w-5 h-0.5 bg-surface-700" />
              <div className="w-5 h-0.5 bg-surface-700" />
              <div className="w-5 h-0.5 bg-surface-700" />
            </div>
          </button>
          <span className="font-display text-brand-700">FellowWorker</span>
        </header>

        <main className="flex-1 overflow-y-auto p-6">
          {children}
        </main>
      </div>
    </div>
  )
}
