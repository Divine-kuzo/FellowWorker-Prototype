import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import ProtectedRoute from './components/layout/ProtectedRoute'
import AppShell from './components/layout/AppShell'

import LoginPage    from './pages/auth/LoginPage'
import RegisterPage from './pages/auth/RegisterPage'

import WorkerOverview    from './pages/worker/WorkerOverview'
import LogTaskPage       from './pages/worker/LogTaskPage'
import WorkHistoryPage   from './pages/worker/WorkHistoryPage'
import WorkerProfilePage from './pages/worker/WorkerProfilePage'

import EmployerDashboard  from './pages/employer/EmployerDashboard'
import WorkerSearchPage   from './pages/employer/WorkerSearchPage'
import SavedProfilesPage  from './pages/employer/SavedProfilesPage'

import VerifierDashboard         from './pages/verifier/VerifierDashboard'
import PendingVerificationsPage  from './pages/verifier/PendingVerificationsPage'
import VerifierHistoryPage       from './pages/verifier/VerifierHistoryPage'

import NgoOverview       from './pages/ngo/NgoOverview'
import NgoAnalyticsPage  from './pages/ngo/NgoAnalyticsPage'
import WorkforceDataPage from './pages/ngo/WorkforceDataPage'

function Shell({ children, roles }) {
  return (
    <ProtectedRoute allowedRoles={roles}>
      <AppShell>{children}</AppShell>
    </ProtectedRoute>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/"         element={<Navigate to="/login" replace />} />
          <Route path="/login"    element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />

          <Route path="/worker"         element={<Shell roles={['worker']}><WorkerOverview /></Shell>} />
          <Route path="/worker/log"     element={<Shell roles={['worker']}><LogTaskPage /></Shell>} />
          <Route path="/worker/history" element={<Shell roles={['worker']}><WorkHistoryPage /></Shell>} />
          <Route path="/worker/profile" element={<Shell roles={['worker']}><WorkerProfilePage /></Shell>} />

          <Route path="/employer"        element={<Shell roles={['employer']}><EmployerDashboard /></Shell>} />
          <Route path="/employer/search" element={<Shell roles={['employer']}><WorkerSearchPage /></Shell>} />
          <Route path="/employer/saved"  element={<Shell roles={['employer']}><SavedProfilesPage /></Shell>} />

          <Route path="/verifier"         element={<Shell roles={['verifier']}><VerifierDashboard /></Shell>} />
          <Route path="/verifier/pending" element={<Shell roles={['verifier']}><PendingVerificationsPage /></Shell>} />
          <Route path="/verifier/history" element={<Shell roles={['verifier']}><VerifierHistoryPage /></Shell>} />

          <Route path="/ngo"           element={<Shell roles={['ngo']}><NgoOverview /></Shell>} />
          <Route path="/ngo/analytics" element={<Shell roles={['ngo']}><NgoAnalyticsPage /></Shell>} />
          <Route path="/ngo/workforce" element={<Shell roles={['ngo']}><WorkforceDataPage /></Shell>} />

          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  )
}
