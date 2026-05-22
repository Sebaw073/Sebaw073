import { Navigate, useLocation } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { selectIsAuthenticated, selectAuthLoading } from '../store/authSlice'

function ProtectedRoute({ children }) {
  const isAuthenticated = useSelector(selectIsAuthenticated)
  const authLoading = useSelector(selectAuthLoading)
  const location = useLocation()

  if (authLoading) {
    return <p style={{ textAlign: 'center', marginTop: '2rem' }}>Cargando...</p>
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location.pathname }} replace />
  }

  return children
}

export default ProtectedRoute
