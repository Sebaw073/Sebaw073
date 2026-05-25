import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { selectIsAdmin } from '../store/authSlice'
import { api } from '../services/api'
import ProductCard from '../components/ProductCard'
import './Home.css'

function Home() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const isAdmin = useSelector(selectIsAdmin)
  const navigate = useNavigate()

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

  useEffect(() => {
    fetchProducts()
  }, [])

  const handleDelete = async (id) => {
    if (!window.confirm('¿Estás seguro de eliminar este producto?')) return
    try {
      await api.del(`/productos/${id}`)
      setProducts((prev) => prev.filter((p) => p.id !== id))
    } catch (err) {
      setError(err.message)
    }
  }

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
          <p className="home-subtitle">Descubrí nuestra colección</p>
        </div>
        {isAdmin && (
          <button
            className="home-add-btn"
            onClick={() => navigate('/producto/nuevo')}
          >
            + Nuevo Producto
          </button>
        )}
      </div>
      <div className="products-grid">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} onDelete={handleDelete} />
        ))}
      </div>
    </section>
  )
}

export default Home
