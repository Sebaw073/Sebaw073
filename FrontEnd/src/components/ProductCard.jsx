import './ProductCard.css'

function ProductCard({ product, isFavorite, onToggleFavorite }) {
  const { nombre, precio, descripcion, categoria, imagen } = product

  const formatPrice = (price) =>
    new Intl.NumberFormat('es-AR', {
      style: 'currency',
      currency: 'ARS',
    }).format(price)

  return (
    <article className="product-card">
      <button
        className={`favorite-btn ${isFavorite ? 'active' : ''}`}
        onClick={() => onToggleFavorite(product.id)}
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
        <button className="details-btn">Ver más detalles</button>
      </div>
    </article>
  )
}

export default ProductCard
