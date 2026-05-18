import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import './Register.css'

function Register() {
  const [nombre, setNombre] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [error, setError] = useState(null)
  const [success, setSuccess] = useState(false)
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    setError(null)

    if (!nombre.trim()) {
      setError('El nombre es obligatorio')
      return
    }

    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setError('Ingresá un email válido (ej: usuario@email.com)')
      return
    }

    if (password.length < 6) {
      setError('La contraseña debe tener al menos 6 caracteres')
      return
    }

    if (password !== confirm) {
      setError('Las contraseñas no coinciden')
      return
    }

    const usuarios = JSON.parse(localStorage.getItem('usuarios') || '[]')

    if (usuarios.some((u) => u.email === email)) {
      setError('Este email ya está registrado')
      return
    }

    usuarios.push({ nombre: nombre.trim(), email, password })
    localStorage.setItem('usuarios', JSON.stringify(usuarios))
    setSuccess(true)

    setTimeout(() => navigate('/login'), 2000)
  }

  if (success) {
    return (
      <section className="auth-container">
        <h1 className="auth-title">Registro exitoso</h1>
        <p className="auth-success-msg">Redirigiendo al inicio de sesión...</p>
      </section>
    )
  }

  return (
    <section className="auth-container">
      <h1 className="auth-title">Crear Cuenta</h1>
      <form className="auth-form" onSubmit={handleSubmit}>
        <label className="auth-label">
          Nombre
          <input
            type="text"
            className="auth-input"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            placeholder="Tu nombre"
            required
          />
        </label>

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
            placeholder="Mínimo 6 caracteres"
            required
          />
        </label>

        <label className="auth-label">
          Confirmar Contraseña
          <input
            type="password"
            className="auth-input"
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            placeholder="Repetí tu contraseña"
            required
          />
        </label>

        {error && <p className="auth-error">{error}</p>}

        <button type="submit" className="auth-submit-btn">
          Registrarse
        </button>
      </form>

      <p className="auth-footer">
        ¿Ya tenés cuenta? <Link to="/login" className="auth-link">Iniciá sesión</Link>
      </p>
    </section>
  )
}

export default Register
