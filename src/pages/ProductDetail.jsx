import { useState, useEffect } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ChevronLeft, Heart, ShoppingCart, Zap, Shield, Truck,
  Star, Check, ChevronRight, Package
} from 'lucide-react'
import { getProductBySlug, getRelatedProducts } from '../data/products'
import { useCart } from '../context/CartContext'
import { useFavorites } from '../context/FavoritesContext'
import { formatPrice } from '../config'
import ProductCard from '../components/ui/ProductCard'

export default function ProductDetail() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const product = getProductBySlug(slug)

  const { addItem } = useCart()
  const { isFavorite, toggleFavorite } = useFavorites()

  const [activeImg, setActiveImg] = useState(0)
  const [qty, setQty] = useState(1)
  const [activeVariants, setActiveVariants] = useState({})
  const [activeTab, setActiveTab] = useState('descripcion')
  const [added, setAdded] = useState(false)

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    setActiveImg(0)
    setQty(1)
    setAdded(false)
  }, [slug])

  if (!product) {
    return (
      <div className="min-h-screen bg-dark flex flex-col items-center justify-center text-center px-6">
        <Package size={48} className="text-dark-600 mb-4" />
        <h1 className="text-white text-2xl font-bold mb-2">Producto no encontrado</h1>
        <p className="text-light-subtle mb-6">El producto que buscás no existe o fue dado de baja.</p>
        <Link to="/catalogo" className="btn-primary">Ver catálogo</Link>
      </div>
    )
  }

  const related = getRelatedProducts(product.relatedProducts).slice(0, 4)
  const fav = isFavorite(product.id)
  const savings = product.originalPrice ? product.originalPrice - product.price : 0

  const handleAdd = () => {
    addItem(product, qty)
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  const handleBuyNow = () => {
    addItem(product, qty)
    navigate('/checkout')
  }

  return (
    <div className="min-h-screen bg-dark py-8">
      <div className="section-container">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs text-light-subtle mb-8">
          <Link to="/" className="hover:text-white transition-colors">Inicio</Link>
          <ChevronRight size={12} />
          <Link to="/catalogo" className="hover:text-white transition-colors">Catálogo</Link>
          <ChevronRight size={12} />
          <Link to={`/catalogo?categoria=${product.category}`} className="hover:text-white transition-colors capitalize">
            {product.category.replace('-', ' ')}
          </Link>
          <ChevronRight size={12} />
          <span className="text-white line-clamp-1">{product.name}</span>
        </nav>

        {/* Main grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 mb-16">
          {/* ── Gallery ─────────────────────────────────────────────────────── */}
          <div className="space-y-3">
            {/* Main image */}
            <div className="relative aspect-square bg-dark-200 rounded-2xl overflow-hidden border border-dark-400">
              <motion.img
                key={activeImg}
                initial={{ opacity: 0, scale: 1.02 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
                src={product.images[activeImg]}
                alt={product.name}
                className="w-full h-full object-cover"
              />

              {/* Badges */}
              <div className="absolute top-4 left-4 flex gap-2">
                {product.discount && <span className="badge-sale">-{product.discount}%</span>}
                {product.isNew && <span className="badge-new">Nuevo</span>}
              </div>

              {/* Fav button */}
              <button
                onClick={() => toggleFavorite(product.id)}
                className={`absolute top-4 right-4 w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300 ${
                  fav ? 'bg-brand-red' : 'bg-dark-100/80 backdrop-blur-sm hover:bg-brand-red'
                }`}
              >
                <Heart size={16} className={fav ? 'fill-white text-white' : 'text-white'} />
              </button>

              {/* Nav arrows if multiple images */}
              {product.images.length > 1 && (
                <>
                  <button
                    onClick={() => setActiveImg((i) => (i - 1 + product.images.length) % product.images.length)}
                    className="absolute left-4 top-1/2 -translate-y-1/2 w-9 h-9 rounded-xl bg-dark-100/80 backdrop-blur-sm flex items-center justify-center hover:bg-dark-300 transition-colors"
                  >
                    <ChevronLeft size={16} className="text-white" />
                  </button>
                  <button
                    onClick={() => setActiveImg((i) => (i + 1) % product.images.length)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 w-9 h-9 rounded-xl bg-dark-100/80 backdrop-blur-sm flex items-center justify-center hover:bg-dark-300 transition-colors"
                  >
                    <ChevronRight size={16} className="text-white" />
                  </button>
                </>
              )}
            </div>

            {/* Thumbnails */}
            {product.images.length > 1 && (
              <div className="flex gap-3">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImg(i)}
                    className={`w-20 h-20 rounded-xl overflow-hidden border-2 transition-all ${
                      activeImg === i ? 'border-brand-red' : 'border-dark-400 hover:border-dark-600'
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* ── Info ────────────────────────────────────────────────────────── */}
          <div>
            <p className="text-light-subtle text-xs uppercase tracking-widest mb-2">{product.brand}</p>
            <h1 className="text-white font-display font-bold text-2xl md:text-3xl leading-tight mb-4">
              {product.name}
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-3 mb-5">
              <div className="flex gap-0.5">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star
                    key={s}
                    size={14}
                    className={s <= Math.floor(product.rating) ? 'fill-amber-400 text-amber-400' : 'text-dark-500'}
                  />
                ))}
              </div>
              <span className="text-amber-400 font-semibold text-sm">{product.rating}</span>
              <span className="text-light-subtle text-sm">({product.reviewCount} reseñas)</span>
            </div>

            {/* Price */}
            <div className="flex items-end gap-3 mb-2">
              <span className="text-white font-bold text-4xl leading-none">{formatPrice(product.price)}</span>
              {product.originalPrice && (
                <span className="text-light-subtle text-xl line-through leading-none">
                  {formatPrice(product.originalPrice)}
                </span>
              )}
            </div>
            {savings > 0 && (
              <p className="text-green-400 text-sm font-medium mb-5">
                Ahorrás {formatPrice(savings)} ({product.discount}% OFF)
              </p>
            )}

            {/* Stock */}
            <div className="flex items-center gap-2 mb-6 py-3 border-y border-dark-400">
              {product.stock > 0 ? (
                <>
                  <span className="w-2 h-2 bg-green-400 rounded-full" />
                  <span className="text-green-400 text-sm font-medium">
                    {product.stock <= 10 ? `¡Solo ${product.stock} disponibles!` : 'En stock'}
                  </span>
                </>
              ) : (
                <>
                  <span className="w-2 h-2 bg-red-400 rounded-full" />
                  <span className="text-red-400 text-sm font-medium">Sin stock</span>
                </>
              )}
            </div>

            {/* Variants */}
            {product.variants?.map((v) => (
              <div key={v.type} className="mb-5">
                <p className="text-light-muted text-sm font-medium mb-2 capitalize">
                  {v.type}: <span className="text-white">{activeVariants[v.type] || v.options[0]}</span>
                </p>
                <div className="flex flex-wrap gap-2">
                  {v.options.map((opt) => (
                    <button
                      key={opt}
                      onClick={() => setActiveVariants((prev) => ({ ...prev, [v.type]: opt }))}
                      className={`px-3 py-1.5 rounded-lg text-sm border transition-all duration-200 ${
                        (activeVariants[v.type] || v.options[0]) === opt
                          ? 'border-brand-red bg-brand-red/15 text-white'
                          : 'border-dark-500 text-light-muted hover:border-dark-600 hover:text-white'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            ))}

            {/* Quantity */}
            <div className="flex items-center gap-4 mb-6">
              <p className="text-light-muted text-sm">Cantidad:</p>
              <div className="flex items-center gap-1 bg-dark-300 rounded-xl p-1">
                <button
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="w-9 h-9 rounded-lg hover:bg-dark-400 flex items-center justify-center transition-colors"
                >
                  <span className="text-white text-lg leading-none">−</span>
                </button>
                <span className="text-white font-semibold w-8 text-center">{qty}</span>
                <button
                  onClick={() => setQty((q) => Math.min(product.stock, q + 1))}
                  className="w-9 h-9 rounded-lg hover:bg-dark-400 flex items-center justify-center transition-colors"
                >
                  <span className="text-white text-lg leading-none">+</span>
                </button>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3 mb-8">
              <button
                onClick={handleAdd}
                disabled={product.stock === 0}
                className={`flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl font-semibold text-sm transition-all ${
                  added
                    ? 'bg-green-600 text-white'
                    : 'btn-secondary'
                } disabled:opacity-40 disabled:cursor-not-allowed`}
              >
                {added ? <><Check size={16} />Agregado</> : <><ShoppingCart size={16} />Agregar al carrito</>}
              </button>
              <button
                onClick={handleBuyNow}
                disabled={product.stock === 0}
                className="flex-1 btn-primary justify-center py-3.5 text-sm disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <Zap size={16} />
                Comprar ahora
              </button>
            </div>

            {/* Trust badges */}
            <div className="grid grid-cols-3 gap-3">
              {[
                { icon: Truck, label: 'Envío a todo el país' },
                { icon: Shield, label: 'Garantía 12 meses' },
                { icon: Package, label: 'Embalaje protegido' },
              ].map(({ icon: Icon, label }) => (
                <div key={label} className="flex flex-col items-center gap-1.5 bg-dark-200 rounded-xl p-3 text-center">
                  <Icon size={16} className="text-brand-red" />
                  <span className="text-light-subtle text-xs">{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── Tabs: Descripción / Especificaciones ──────────────────────── */}
        <div className="mb-16">
          <div className="flex border-b border-dark-400 mb-8">
            {['descripcion', 'especificaciones'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-3 text-sm font-medium capitalize transition-all border-b-2 -mb-px ${
                  activeTab === tab
                    ? 'border-brand-red text-white'
                    : 'border-transparent text-light-subtle hover:text-white'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {activeTab === 'descripcion' && (
            <div className="max-w-2xl">
              <p className="text-light-muted leading-relaxed mb-6">{product.description}</p>
              {product.features && (
                <ul className="space-y-2.5">
                  {product.features.map((f) => (
                    <li key={f} className="flex items-start gap-3">
                      <Check size={15} className="text-brand-red mt-0.5 flex-shrink-0" />
                      <span className="text-light-muted text-sm">{f}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}

          {activeTab === 'especificaciones' && product.specs && (
            <div className="max-w-lg">
              <table className="w-full">
                <tbody>
                  {Object.entries(product.specs).map(([key, val], i) => (
                    <tr key={key} className={i % 2 === 0 ? 'bg-dark-200' : ''}>
                      <td className="px-4 py-2.5 text-sm text-light-muted w-2/5 rounded-l-lg">{key}</td>
                      <td className="px-4 py-2.5 text-sm text-white rounded-r-lg">{val}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* ── Related products ─────────────────────────────────────────── */}
        {related.length > 0 && (
          <div>
            <h2 className="section-heading mb-8">Productos relacionados</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
