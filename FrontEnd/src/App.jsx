import { Routes, Route, NavLink } from 'react-router-dom'
import Home from './pages/Home'
import Favoritos from './pages/Favoritos'
import ProductoDetalle from './pages/ProductoDetalle'
import ProductoFormulario from './pages/ProductoFormulario'
import './App.css'

function App() {
  return (
    <>
      <nav className="navbar">
        <NavLink to="/" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
          Tienda
        </NavLink>
        <NavLink to="/favoritos" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
          Favoritos
        </NavLink>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/favoritos" element={<Favoritos />} />
        <Route path="/producto/nuevo" element={<ProductoFormulario />} />
        <Route path="/producto/editar/:id" element={<ProductoFormulario />} />
        <Route path="/producto/:id" element={<ProductoDetalle />} />
      </Routes>
    </>
  )
}

export default App
