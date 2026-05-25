import { useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { toggleFavorite, selectIsFavorite } from '../store/favoritesSlice'
import { selectIsAdmin } from '../store/authSlice'
import './ProductCard.css'

function ProductCard({ product, onDelete }) {
  const { id, nombre, precio, descripcion, categoria, imagen } = product
  const dispatch = useDispatch()
  const isFavorite = useSelector(selectIsFavorite(id))
  const isAdmin = useSelector(selectIsAdmin)
  const navigate = useNavigate()

  const formatPrice = (price) =>
    new Intl.NumberFormat('es-AR', {
      style: 'currency',
      currency: 'ARS',
    }).format(price)

  return (
    <article className="product-card">
      {isAdmin && (
        <button
          className="edit-btn"
          onClick={() => navigate(`/producto/editar/${id}`)}
          aria-label="Editar producto"
        >
          ✏️
        </button>
      )}
      <button
        className={`favorite-btn ${isFavorite ? 'active' : ''}`}
        onClick={() => dispatch(toggleFavorite(id))}
        aria-label={isFavorite ? 'Quitar de favoritos' : 'Agregar a favoritos'}
      >
        {isFavorite ? '❤️' : '🤍'}
      </button>
      <img src={imagen} alt={nombre} className="product-image" />
      <div className="product-info">
        <span className="product-category">{categoria}</span>
        <h3 className="product-name">{nombre}</h3>
        <p className="product-description">{descripcion}</p>
        <span className="product-price">{formatPrice(precio)}</span>
        <button
          className="details-btn"
          onClick={() => navigate(`/producto/${id}`)}
        >
          Ver más detalles
        </button>
        {isAdmin && (
          <button
            className="delete-btn"
            onClick={() => onDelete(id)}
          >
            🗑️ Eliminar
          </button>
        )}
      </div>
    </article>
  )
}

export default ProductCard
