import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import sequelize from './config/database.js'
import './models/index.js'
import productosRouter from './routes/productos.js'
import authRouter from './routes/auth.js'
import favoritosRouter from './routes/favoritos.js'

const app = express()
const PORT = process.env.PORT || 5000

app.use(cors())
app.use(express.json())

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() })
})

app.use('/api/productos', productosRouter)
app.use('/api/auth', authRouter)
app.use('/api/favoritos', favoritosRouter)

async function start() {
  try {
    await sequelize.sync({ alter: true })
    console.log('Base de datos conectada')

    app.listen(PORT, () => {
      console.log(`Servidor corriendo en puerto ${PORT}`)
    })
  } catch (err) {
    console.error('Error al conectar la base de datos:', err)
    process.exit(1)
  }
}

start()
