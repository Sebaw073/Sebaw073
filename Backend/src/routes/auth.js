import { Router } from 'express'
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import { User } from '../models/index.js'
import authMiddleware from '../middleware/auth.js'

const router = Router()

router.post('/register', async (req, res) => {
  const { nombre, email, password } = req.body

  if (!nombre || !email || !password) {
    return res.status(400).json({ error: 'Todos los campos son obligatorios' })
  }

  if (password.length < 6) {
    return res.status(400).json({ error: 'La contraseña debe tener al menos 6 caracteres' })
  }

  const existing = await User.findOne({ where: { email } })
  if (existing) {
    return res.status(409).json({ error: 'Este email ya está registrado' })
  }

  const isAdmin = email === process.env.ADMIN_EMAIL
  const role = isAdmin ? 'admin' : 'user'

  const hashedPassword = await bcrypt.hash(password, 10)
  const user = await User.create({ nombre, email, password: hashedPassword, role })

  res.status(201).json({ id: user.id, nombre: user.nombre, email: user.email, role: user.role })
})

router.post('/login', async (req, res) => {
  const { email, password } = req.body

  if (!email || !password) {
    return res.status(400).json({ error: 'Email y contraseña son obligatorios' })
  }

  const user = await User.findOne({ where: { email } })
  if (!user) {
    return res.status(401).json({ error: 'Credenciales inválidas' })
  }

  const valid = await bcrypt.compare(password, user.password)
  if (!valid) {
    return res.status(401).json({ error: 'Credenciales inválidas' })
  }

  const token = jwt.sign(
    { id: user.id, email: user.email, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  )

  res.json({
    token,
    user: { id: user.id, nombre: user.nombre, email: user.email, role: user.role },
  })
})

router.get('/me', authMiddleware, async (req, res) => {
  const user = await User.findByPk(req.userId, { attributes: { exclude: ['password'] } })
  if (!user) {
    return res.status(404).json({ error: 'Usuario no encontrado' })
  }
  res.json(user)
})

export default router
