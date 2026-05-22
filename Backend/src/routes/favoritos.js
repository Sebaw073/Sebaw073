import { Router } from 'express'
import { Product, Favorite } from '../models/index.js'
import authMiddleware from '../middleware/auth.js'

const router = Router()

router.use(authMiddleware)

router.get('/', async (req, res) => {
  const favorites = await Favorite.findAll({
    where: { userId: req.userId },
    include: [{ model: Product }],
  })

  const products = favorites.map((f) => f.Product)

  res.json(products)
})

router.post('/:productId', async (req, res) => {
  const productId = Number(req.params.productId)

  if (isNaN(productId)) {
    return res.status(400).json({ error: 'ID de producto inválido' })
  }

  const product = await Product.findByPk(productId)
  if (!product) {
    return res.status(404).json({ error: 'Producto no encontrado' })
  }

  const [favorite, created] = await Favorite.findOrCreate({
    where: { userId: req.userId, productId },
    defaults: { userId: req.userId, productId },
  })

  res.status(created ? 201 : 200).json(product)
})

router.delete('/:productId', async (req, res) => {
  const productId = Number(req.params.productId)

  if (isNaN(productId)) {
    return res.status(400).json({ error: 'ID de producto inválido' })
  }

  const deleted = await Favorite.destroy({
    where: { userId: req.userId, productId },
  })

  if (!deleted) {
    return res.status(404).json({ error: 'Favorito no encontrado' })
  }

  res.json({ message: 'Producto eliminado de favoritos' })
})

export default router
