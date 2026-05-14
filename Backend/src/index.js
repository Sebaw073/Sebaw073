import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import productosRouter from './routes/productos.js'

const app = express()
const PORT = process.env.PORT || 5000

app.use(cors())
app.use(express.json())

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() })
})

app.use('/api/productos', productosRouter)

app.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT}`)
})
