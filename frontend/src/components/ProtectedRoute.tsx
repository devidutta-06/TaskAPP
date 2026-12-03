import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function ProtectedRoute() {
  const { session, loading } = useAuth()

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 text-sm text-gray-500 dark:bg-slate-950 dark:text-slate-400">
        Loading...
      </div>
    )
  }

  if (!session) return <Navigate to="/login" replace />
  return <Outlet />
}

export default ProtectedRoute