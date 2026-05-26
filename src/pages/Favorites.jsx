import { Link } from 'react-router-dom'
import { Heart, ArrowRight } from 'lucide-react'
import { useFavorites } from '../context/FavoritesContext'
import { products } from '../data/products'
import ProductCard from '../components/ui/ProductCard'

export default function Favorites() {
  const { favorites } = useFavorites()
  const favProducts = products.filter((p) => favorites.includes(p.id))

  return (
    <div className="min-h-screen bg-dark py-12">
      <div className="section-container">
        <div className="flex items-end justify-between mb-10">
          <div>
            <h1 className="text-3xl font-display font-bold text-white mb-1">Mis favoritos</h1>
            <p className="text-light-subtle text-sm">
              {favProducts.length} producto{favProducts.length !== 1 ? 's' : ''} guardado{favProducts.length !== 1 ? 's' : ''}
            </p>
          </div>
        </div>

        {favProducts.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <div className="w-20 h-20 rounded-full bg-dark-300 flex items-center justify-center mb-4">
              <Heart size={32} className="text-dark-600" />
            </div>
            <h2 className="text-white font-semibold text-lg mb-2">Sin favoritos aún</h2>
            <p className="text-light-subtle text-sm mb-6">
              Tocá el corazón en cualquier producto para guardarlo acá.
            </p>
            <Link to="/catalogo" className="btn-primary">
              Explorar catálogo <ArrowRight size={16} />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
            {favProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
