import { useEffect } from 'react'
import { Routes, Route, NavLink } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { selectIsAuthenticated, selectUser, selectAuthLoading, logout, initializeAuth } from './store/authSlice'
import { clearFavorites, fetchFavorites } from './store/favoritesSlice'
import Home from './pages/Home'
import Favoritos from './pages/Favoritos'
import ProductoDetalle from './pages/ProductoDetalle'
import ProductoFormulario from './pages/ProductoFormulario'
import Login from './pages/Login'
import Register from './pages/Register'
import ProtectedRoute from './components/ProtectedRoute'
import './App.css'

function App() {
  const isAuthenticated = useSelector(selectIsAuthenticated)
  const user = useSelector(selectUser)
  const authLoading = useSelector(selectAuthLoading)
  const dispatch = useDispatch()

  useEffect(() => {
    dispatch(initializeAuth())
  }, [dispatch])

  useEffect(() => {
    if (isAuthenticated) {
      dispatch(fetchFavorites())
    }
  }, [isAuthenticated, dispatch])

  const handleLogout = () => {
    dispatch(logout())
    dispatch(clearFavorites())
  }

  if (authLoading) {
    return <p style={{ textAlign: 'center', marginTop: '2rem' }}>Cargando...</p>
  }

  return (
    <>
      <nav className="navbar">
        <div className="navbar-top">
          <span className="navbar-brand">Tienda Milu</span>
          <div className="navbar-auth">
            {isAuthenticated ? (
              <>
                <span className="nav-user">{user.nombre}</span>
                <button className="nav-logout-btn" onClick={handleLogout}>
                  Cerrar sesión
                </button>
              </>
            ) : (
              <>
                <NavLink to="/login" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
                  Iniciar sesión
                </NavLink>
                <NavLink to="/register" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
                  Registrarse
                </NavLink>
              </>
            )}
          </div>
        </div>
        {isAuthenticated && (
          <>
            <div className="navbar-divider" />
            <div className="navbar-bottom">
              <NavLink to="/" end className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
                Tienda
              </NavLink>
              <NavLink to="/favoritos" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
                Favoritos
              </NavLink>
            </div>
          </>
        )}
      </nav>
      <Routes>
        <Route path="/" element={<ProtectedRoute><Home /></ProtectedRoute>} />
        <Route path="/favoritos" element={<ProtectedRoute><Favoritos /></ProtectedRoute>} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route
          path="/producto/nuevo"
          element={
            <ProtectedRoute adminOnly>
              <ProductoFormulario />
            </ProtectedRoute>
          }
        />
        <Route
          path="/producto/editar/:id"
          element={
            <ProtectedRoute adminOnly>
              <ProductoFormulario />
            </ProtectedRoute>
          }
        />
        <Route path="/producto/:id" element={<ProductoDetalle />}/>
      </Routes>
    </>
  )
}

export default App
