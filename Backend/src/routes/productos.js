import { Router } from 'express'
import fs from 'fs/promises'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const DATA_PATH = path.join(__dirname, '..', 'data', 'productos.json')

const router = Router()

async function readProducts() {
  try {
    const data = await fs.readFile(DATA_PATH, 'utf-8')
    return JSON.parse(data)
  } catch {
    const res = await fetch('https://fakestoreapi.com/products')
    if (!res.ok) {
      throw new Error('Error al obtener productos de la API externa')
    }
    const external = await res.json()
    const products = external.map((p) => ({
      id: p.id,
      nombre: p.title,
      precio: p.price,
      descripcion: p.description,
      categoria: p.category,
      stock: p.rating?.count ?? 0,
      imagen: p.image,
    }))
    await writeProducts(products)
    return products
  }
}

async function writeProducts(products) {
  await fs.writeFile(DATA_PATH, JSON.stringify(products, null, 2), 'utf-8')
}

router.get('/', async (_req, res) => {
  const products = await readProducts()
  res.json(products)
})

router.get('/favoritos', async (req, res) => {
  const idsParam = req.query.ids

  if (!idsParam) {
    return res.json([])
  }

  const ids = idsParam
    .split(',')
    .map(Number)
    .filter((n) => !isNaN(n))

  const products = await readProducts()
  const favoritos = products.filter((p) => ids.includes(p.id))

  res.json(favoritos)
})

router.post('/', async (req, res) => {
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

  const products = await readProducts()
  const maxId = products.reduce((max, p) => Math.max(max, p.id), 0)
  const newProduct = {
    id: maxId + 1,
    nombre,
    precio: price,
    descripcion,
    categoria,
    stock: stockNum,
    imagen,
  }

  products.push(newProduct)
  await writeProducts(products)

  res.status(201).json(newProduct)
})

router.get('/:id', async (req, res) => {
  const id = Number(req.params.id)

  if (isNaN(id)) {
    return res.status(400).json({ error: 'ID inválido' })
  }

  const products = await readProducts()
  const producto = products.find((p) => p.id === id)

  if (!producto) {
    return res.status(404).json({ error: 'Producto no encontrado' })
  }

  res.json(producto)
})

router.put('/:id', async (req, res) => {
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

  const products = await readProducts()
  const index = products.findIndex((p) => p.id === id)

  if (index === -1) {
    return res.status(404).json({ error: 'Producto no encontrado' })
  }

  const updatedProduct = {
    id,
    nombre,
    precio: price,
    descripcion,
    categoria,
    stock: stockNum,
    imagen,
  }

  products[index] = updatedProduct
  await writeProducts(products)

  res.json(updatedProduct)
})

export default router
