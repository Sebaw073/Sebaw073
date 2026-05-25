import { Router } from 'express'
import { Product } from '../models/index.js'
import authMiddleware from '../middleware/auth.js'
import adminMiddleware from '../middleware/admin.js'

const router = Router()

router.get('/', async (_req, res) => {
  const products = await Product.findAll({ order: [['id', 'ASC']] })
  res.json(products)
})

router.get('/:id', async (req, res) => {
  const id = Number(req.params.id)

  if (isNaN(id)) {
    return res.status(400).json({ error: 'ID inválido' })
  }

  const product = await Product.findByPk(id)

  if (!product) {
    return res.status(404).json({ error: 'Producto no encontrado' })
  }

  res.json(product)
})

router.post('/', authMiddleware, adminMiddleware, async (req, res) => {
  const { nombre, precio, descripcion, categoria, stock, imagen } = req.body

  if (!nombre || !precio || !descripcion || !categoria || stock === undefined || stock === '' || !imagen) {
    return res.status(400).json({ error: 'Todos los campos son obligatorios' })
  }

  const price = Number(precio)
  const stockNum = Number(stock)

  if (isNaN(price) || price <= 0) {
    return res.status(400).json({ error: 'El precio debe ser un número positivo' })
  }

  if (isNaN(stockNum) || stockNum < 0) {
    return res.status(400).json({ error: 'El stock debe ser un número válido' })
  }

  const product = await Product.create({
    nombre,
    precio: price,
    descripcion,
    categoria,
    stock: stockNum,
    imagen,
  })

  res.status(201).json(product)
})

router.put('/:id', authMiddleware, adminMiddleware, async (req, res) => {
  const id = Number(req.params.id)

  if (isNaN(id)) {
    return res.status(400).json({ error: 'ID inválido' })
  }

  const { nombre, precio, descripcion, categoria, stock, imagen } = req.body

  if (!nombre || !precio || !descripcion || !categoria || stock === undefined || stock === '' || !imagen) {
    return res.status(400).json({ error: 'Todos los campos son obligatorios' })
  }

  const price = Number(precio)
  const stockNum = Number(stock)

  if (isNaN(price) || price <= 0) {
    return res.status(400).json({ error: 'El precio debe ser un número positivo' })
  }

  if (isNaN(stockNum) || stockNum < 0) {
    return res.status(400).json({ error: 'El stock debe ser un número válido' })
  }

  const product = await Product.findByPk(id)

  if (!product) {
    return res.status(404).json({ error: 'Producto no encontrado' })
  }

  await product.update({
    nombre,
    precio: price,
    descripcion,
    categoria,
    stock: stockNum,
    imagen,
  })

  res.json(product)
})

router.delete('/:id', authMiddleware, adminMiddleware, async (req, res) => {
  const id = Number(req.params.id)

  if (isNaN(id)) {
    return res.status(400).json({ error: 'ID inválido' })
  }

  const product = await Product.findByPk(id)

  if (!product) {
    return res.status(404).json({ error: 'Producto no encontrado' })
  }

  await product.destroy()

  res.json({ message: 'Producto eliminado correctamente' })
})

export default router
