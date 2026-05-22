import { useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { selectFavoriteProducts, fetchFavorites } from '../store/favoritesSlice'
import ProductCard from '../components/ProductCard'
import './Favoritos.css'

function Favoritos() {
  const dispatch = useDispatch()
  const products = useSelector(selectFavoriteProducts)

  useEffect(() => {
    dispatch(fetchFavorites())
  }, [dispatch])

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
