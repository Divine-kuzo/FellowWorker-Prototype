import { Navigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

export default function ProtectedRoute({ children, allowedRoles }) {
  const { session, profile, loading } = useAuth()

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-surface-500 text-sm">Loading...</div>
      </div>
    )
  }

  if (!session) return <Navigate to="/login" replace />

  if (allowedRoles && profile && !allowedRoles.includes(profile.role)) {
    const roleHome = {
      worker:   '/worker',
      employer: '/employer',
      ngo:      '/ngo',
      verifier: '/verifier',
    }
    return <Navigate to={roleHome[profile.role] ?? '/login'} replace />
  }

  return children
}
