import { useState, useEffect } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { toggleFavorite, selectIsFavorite } from '../store/favoritesSlice'
import './ProductoDetalle.css'

function ProductoDetalle() {
  const { id } = useParams()
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const isFavorite = useSelector(selectIsFavorite(Number(id)))
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await fetch(`http://localhost:5000/api/productos/${id}`)
        if (!res.ok) throw new Error('Producto no encontrado')
        const data = await res.json()
        setProduct(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchProduct()
  }, [id])

  if (loading) {
    return (
      <section className="detalle">
        <p className="detalle-loading">Cargando...</p>
      </section>
    )
  }

  if (error || !product) {
    return (
      <section className="detalle">
        <h1 className="detalle-title">Producto no encontrado</h1>
        <Link to="/" className="detalle-back">← Volver a Tienda</Link>
      </section>
    )
  }

  const { nombre, precio, descripcion, categoria, imagen, stock } = product

  const formatPrice = (price) =>
    new Intl.NumberFormat('es-AR', {
      style: 'currency',
      currency: 'ARS',
    }).format(price)

  return (
    <section className="detalle">
      <Link to="/" className="detalle-back">← Volver a Tienda</Link>
      <div className="detalle-content">
        <img src={imagen} alt={nombre} className="detalle-image" />
        <div className="detalle-info">
          <span className="detalle-category">{categoria}</span>
          <h1 className="detalle-name">{nombre}</h1>
          <span className="detalle-price">{formatPrice(precio)}</span>
          <p className="detalle-description">{descripcion}</p>
          <p className="detalle-stock">
            Stock: <strong>{stock} unidades</strong>
          </p>
          <div className="detalle-buttons">
            <button
              className={`detalle-favorite-btn ${isFavorite ? 'active' : ''}`}
              onClick={() => dispatch(toggleFavorite(product.id))}
            >
              {isFavorite ? '❤️ Quitar de favoritos' : '🤍 Agregar a favoritos'}
            </button>
            <button
              className="detalle-edit-btn"
              onClick={() => navigate(`/producto/editar/${id}`)}
            >
              ✏️ Editar producto
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ProductoDetalle
