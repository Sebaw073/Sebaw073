import { Routes, Route, NavLink } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { selectIsAuthenticated, selectUser, logout } from './store/authSlice'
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
  const dispatch = useDispatch()

  return (
    <>
      <nav className="navbar">
        <div className="navbar-left">
          <NavLink to="/" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
            Tienda
          </NavLink>
          <NavLink to="/favoritos" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
            Favoritos
          </NavLink>
        </div>
        <div className="navbar-right">
          {isAuthenticated ? (
            <>
              <span className="nav-user">{user.nombre}</span>
              <button className="nav-logout-btn" onClick={() => dispatch(logout())}>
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
      </nav>
      <Routes>
        <Route path="/" element={<ProtectedRoute><Home /></ProtectedRoute>} />
        <Route path="/favoritos" element={<ProtectedRoute><Favoritos /></ProtectedRoute>} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route
          path="/producto/nuevo"
          element={
            <ProtectedRoute>
              <ProductoFormulario />
            </ProtectedRoute>
          }
        />
        <Route
          path="/producto/editar/:id"
          element={
            <ProtectedRoute>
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
