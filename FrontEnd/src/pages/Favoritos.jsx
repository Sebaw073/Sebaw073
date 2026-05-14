import { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import { selectFavoriteIds } from '../store/favoritesSlice'
import ProductCard from '../components/ProductCard'
import './Favoritos.css'

function Favoritos() {
  const favoriteIds = useSelector(selectFavoriteIds)
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const fetchFavorites = async () => {
      if (favoriteIds.length === 0) {
        setProducts([])
        return
      }

      setLoading(true)
      try {
        const res = await fetch(
          `http://localhost:5000/api/productos/favoritos?ids=${favoriteIds.join(',')}`
        )
        if (!res.ok) throw new Error('Error al obtener favoritos')
        const data = await res.json()
        setProducts(data)
      } catch {
        setProducts([])
      } finally {
        setLoading(false)
      }
    }

    fetchFavorites()
  }, [favoriteIds])

  if (loading) {
    return (
      <section className="favoritos">
        <h1 className="favoritos-title">Mis Favoritos</h1>
        <p className="favoritos-empty">Cargando...</p>
      </section>
    )
  }

  return (
    <section className="favoritos">
      <h1 className="favoritos-title">Mis Favoritos</h1>
      {products.length === 0 ? (
        <p className="favoritos-empty">
          No tenés productos favoritos todavía.
        </p>
      ) : (
        <div className="products-grid">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </section>
  )
}

export default Favoritos
