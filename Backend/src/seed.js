import 'dotenv/config'
import sequelize from './config/database.js'
import { Product } from './models/index.js'

async function seed() {
  try {
    await sequelize.sync({ force: true })
    console.log('Base de datos sincronizada')

    const res = await fetch('https://fakestoreapi.com/products')
    const external = await res.json()

    const products = external.map((p) => ({
      nombre: p.title,
      precio: p.price,
      descripcion: p.description,
      categoria: p.category,
      stock: p.rating?.count ?? 0,
      imagen: p.image,
    }))

    await Product.bulkCreate(products)
    console.log(`${products.length} productos insertados`)

    process.exit(0)
  } catch (err) {
    console.error('Error en seed:', err)
    process.exit(1)
  }
}

seed()
