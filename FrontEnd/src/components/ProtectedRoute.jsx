import { Navigate, useLocation } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { selectIsAuthenticated, selectIsAdmin, selectAuthLoading } from '../store/authSlice'

function ProtectedRoute({ children, adminOnly }) {
  const isAuthenticated = useSelector(selectIsAuthenticated)
  const isAdmin = useSelector(selectIsAdmin)
  const authLoading = useSelector(selectAuthLoading)
  const location = useLocation()

  if (authLoading) {
    return <p style={{ textAlign: 'center', marginTop: '2rem' }}>Cargando...</p>
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location.pathname }} replace />
  }

  if (adminOnly && !isAdmin) {
    return <Navigate to="/" replace />
  }

  return children
}

export default ProtectedRoute
