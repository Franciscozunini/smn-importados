import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Heart, ShoppingCart, Check, Star } from 'lucide-react'
import { useCart } from '../../context/CartContext'
import { useFavorites } from '../../context/FavoritesContext'
import { formatPrice } from '../../config'

export default function ProductCard({ product }) {
  const { addItem } = useCart()
  const { isFavorite, toggleFavorite } = useFavorites()
  const [added, setAdded] = useState(false)
  const [imgError, setImgError] = useState(false)

  const handleAdd = (e) => {
    e.preventDefault()
    e.stopPropagation()
    addItem(product)
    setAdded(true)
    setTimeout(() => setAdded(false), 1800)
  }

  const handleFav = (e) => {
    e.preventDefault()
    e.stopPropagation()
    toggleFavorite(product.id)
  }

  const fav = isFavorite(product.id)

  return (
    <Link to={`/producto/${product.slug}`} className="group block">
      <div className="bg-dark-100 rounded-2xl overflow-hidden border border-dark-400 transition-all duration-500 hover:border-dark-600 hover:shadow-card-hover hover:-translate-y-1">
        {/* Image */}
        <div className="relative aspect-square overflow-hidden bg-dark-300">
          {!imgError ? (
            <img
              src={product.images[0]}
              alt={product.name}
              onError={() => setImgError(true)}
              className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <ShoppingCart size={40} className="text-dark-600" />
            </div>
          )}

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
            {product.discount && (
              <span className="badge-sale">-{product.discount}%</span>
            )}
            {product.isNew && !product.discount && (
              <span className="badge-new">Nuevo</span>
            )}
            {product.isBestseller && (
              <span className="badge-top">Top</span>
            )}
          </div>

          {/* Favorite button */}
          <button
            onClick={handleFav}
            aria-label={fav ? 'Quitar de favoritos' : 'Agregar a favoritos'}
            className={`absolute top-3 right-3 z-10 w-8 h-8 rounded-full flex items-center justify-center
              transition-all duration-300
              ${fav
                ? 'bg-brand-red opacity-100'
                : 'bg-dark-100/70 backdrop-blur-sm opacity-0 group-hover:opacity-100'
              }`}
          >
            <Heart
              size={14}
              className={fav ? 'fill-white text-white' : 'text-white'}
            />
          </button>

          {/* Quick add — slides up on hover */}
          <div className="absolute bottom-0 left-0 right-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300 z-10">
            <button
              onClick={handleAdd}
              className={`w-full py-3 flex items-center justify-center gap-2 text-sm font-semibold
                transition-colors duration-200
                ${added
                  ? 'bg-green-600 text-white'
                  : 'bg-brand-red hover:bg-brand-red-dark text-white'
                }`}
            >
              {added ? (
                <><Check size={15} /> Agregado</>
              ) : (
                <><ShoppingCart size={15} /> Agregar al carrito</>
              )}
            </button>
          </div>
        </div>

        {/* Info */}
        <div className="p-4">
          <p className="text-light-subtle text-[11px] uppercase tracking-widest mb-1 font-medium">
            {product.brand}
          </p>
          <h3 className="text-white text-sm font-medium leading-snug mb-2 line-clamp-2">
            {product.name}
          </h3>

          {/* Stars */}
          <div className="flex items-center gap-1.5 mb-3">
            <div className="flex gap-0.5">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star
                  key={s}
                  size={11}
                  className={
                    s <= Math.floor(product.rating)
                      ? 'fill-amber-400 text-amber-400'
                      : 'text-dark-600'
                  }
                />
              ))}
            </div>
            <span className="text-light-subtle text-xs">({product.reviewCount})</span>
          </div>

          {/* Price */}
          <div className="flex items-end gap-2 flex-wrap">
            <span className="text-white font-bold text-lg leading-none">
              {formatPrice(product.price)}
            </span>
            {product.originalPrice && (
              <span className="text-light-subtle text-sm line-through leading-none">
                {formatPrice(product.originalPrice)}
              </span>
            )}
          </div>

          {product.stock > 0 && product.stock <= 10 && (
            <p className="text-amber-400 text-xs mt-2">
              ¡Últimas {product.stock} unidades!
            </p>
          )}
        </div>
      </div>
    </Link>
  )
}
