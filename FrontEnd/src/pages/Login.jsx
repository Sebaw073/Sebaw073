import { useState } from 'react'
import { useNavigate, useLocation, Link } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { login } from '../store/authSlice'
import { authService } from '../services/authService'
import './Login.css'

function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(null)
  const navigate = useNavigate()
  const location = useLocation()
  const dispatch = useDispatch()
  const from = location.state?.from || '/'

  const handleSubmit = async (e) => {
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

    try {
      const data = await authService.login({ email, password })
      dispatch(login({ user: data.user, token: data.token }))
      navigate(from, { replace: true })
    } catch (err) {
      setError(err.message)
    }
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
