import { useState } from 'react'
import { useNavigate, useLocation, Link } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { login } from '../store/authSlice'
import './Login.css'

function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(null)
  const navigate = useNavigate()
  const location = useLocation()
  const dispatch = useDispatch()
  const from = location.state?.from || '/'

  const handleSubmit = (e) => {
    e.preventDefault()
    setError(null)

    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setError('Ingresá un email válido')
      return
    }

    if (!password) {
      setError('Ingresá tu contraseña')
      return
    }

    const usuarios = JSON.parse(localStorage.getItem('usuarios') || '[]')
    const user = usuarios.find((u) => u.email === email && u.password === password)

    if (!user) {
      setError('Credenciales inválidas')
      return
    }

    dispatch(login({ nombre: user.nombre, email: user.email }))
    navigate(from, { replace: true })
  }

  return (
    <section className="auth-container">
      <h1 className="auth-title">Iniciar Sesión</h1>
      <form className="auth-form" onSubmit={handleSubmit}>
        <label className="auth-label">
          Email
          <input
            type="email"
            className="auth-input"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="usuario@email.com"
            required
          />
        </label>

        <label className="auth-label">
          Contraseña
          <input
            type="password"
            className="auth-input"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••"
            required
          />
        </label>

        {error && <p className="auth-error">{error}</p>}

        <button type="submit" className="auth-submit-btn">
          Ingresar
        </button>
      </form>

      <p className="auth-footer">
        ¿No tenés cuenta? <Link to="/register" className="auth-link">Registrate</Link>
      </p>
    </section>
  )
}

export default Login
