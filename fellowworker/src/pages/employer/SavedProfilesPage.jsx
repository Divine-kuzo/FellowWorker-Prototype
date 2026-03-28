import EmptyState from '../../components/ui/EmptyState'
import { Link } from 'react-router-dom'

export default function SavedProfilesPage() {
  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-6">
        <h1 className="page-title">Saved profiles</h1>
        <p className="page-subtitle">Workers you have bookmarked</p>
      </div>
      <div className="card">
        <EmptyState
          title="No saved profiles yet"
          description="Search for workers and save their profiles here for quick access."
          action={<Link to="/employer/search" className="btn-primary">Find workers</Link>}
        />
      </div>
    </div>
  )
}
