import { useState } from 'react'
import products from '../data/products'
import ProductCard from '../components/ProductCard'
import './Home.css'

function Home() {
  const [favorites, setFavorites] = useState([])

  const handleToggleFavorite = (productId) => {
    setFavorites((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    )
  }

  return (
    <section className="home">
      <h1 className="home-title">Tienda Milu</h1>
      <p className="home-subtitle">Descubrí nuestra colección</p>
      <div className="products-grid">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            isFavorite={favorites.includes(product.id)}
            onToggleFavorite={handleToggleFavorite}
          />
        ))}
      </div>
    </section>
  )
}

export default Home
