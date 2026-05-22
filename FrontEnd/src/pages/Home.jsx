import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { api } from '../services/api'
import ProductCard from '../components/ProductCard'
import './Home.css'

function Home() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await api.get('/productos')
        setProducts(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchProducts()
  }, [])

  if (loading) {
    return (
      <section className="home">
        <p className="home-subtitle">Cargando...</p>
      </section>
    )
  }

  if (error) {
    return (
      <section className="home">
        <p className="home-subtitle">{error}</p>
      </section>
    )
  }

  return (
    <section className="home">
      <div className="home-header">
        <div>
          <h1 className="home-title">Tienda Milu</h1>
          <p className="home-subtitle">Descubrí nuestra colección</p>
        </div>
        <button
          className="home-add-btn"
          onClick={() => navigate('/producto/nuevo')}
        >
          + Nuevo Producto
        </button>
      </div>
      <div className="products-grid">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  )
}

export default Home
