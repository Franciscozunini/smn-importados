import { useState, useEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Search, X, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { products } from '../../data/products'
import { formatPrice } from '../../config'

export default function SearchModal({ isOpen, onClose }) {
  const [query, setQuery] = useState('')
  const inputRef = useRef(null)

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100)
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
      setQuery('')
    }
    return () => { document.body.style.overflow = '' }
  }, [isOpen])

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [onClose])

  const results = query.trim().length >= 2
    ? products.filter((p) =>
        p.name.toLowerCase().includes(query.toLowerCase()) ||
        p.brand.toLowerCase().includes(query.toLowerCase()) ||
        p.category.toLowerCase().includes(query.toLowerCase())
      ).slice(0, 6)
    : []

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            key="search-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black/80 z-50 backdrop-blur-sm"
            onClick={onClose}
          />

          <motion.div
            key="search-modal"
            initial={{ opacity: 0, y: -20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="fixed top-8 left-1/2 -translate-x-1/2 z-50 w-full max-w-2xl px-4"
          >
            <div className="bg-dark-100 rounded-2xl border border-dark-400 shadow-2xl overflow-hidden">
              {/* Input */}
              <div className="flex items-center gap-3 px-5 py-4 border-b border-dark-400">
                <Search size={20} className="text-light-subtle flex-shrink-0" />
                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Buscar productos, marcas, categorías..."
                  className="flex-1 bg-transparent text-white placeholder-light-subtle text-base focus:outline-none"
                />
                {query && (
                  <button onClick={() => setQuery('')} className="text-light-subtle hover:text-white">
                    <X size={18} />
                  </button>
                )}
                <button
                  onClick={onClose}
                  className="ml-2 text-light-subtle hover:text-white text-sm border border-dark-500 rounded-lg px-2 py-1"
                >
                  ESC
                </button>
              </div>

              {/* Results */}
              {results.length > 0 ? (
                <div className="py-2">
                  {results.map((product) => (
                    <Link
                      key={product.id}
                      to={`/producto/${product.slug}`}
                      onClick={onClose}
                      className="flex items-center gap-4 px-5 py-3 hover:bg-dark-300 transition-colors group"
                    >
                      <div className="w-12 h-12 rounded-lg overflow-hidden bg-dark-400 flex-shrink-0">
                        <img
                          src={product.images[0]}
                          alt={product.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-white text-sm font-medium line-clamp-1 group-hover:text-brand-red transition-colors">
                          {product.name}
                        </p>
                        <p className="text-light-subtle text-xs">{product.brand}</p>
                      </div>
                      <span className="text-white font-semibold text-sm flex-shrink-0">
                        {formatPrice(product.price)}
                      </span>
                      <ArrowRight size={14} className="text-dark-600 group-hover:text-brand-red transition-colors flex-shrink-0" />
                    </Link>
                  ))}
                  {query.trim().length >= 2 && (
                    <Link
                      to={`/catalogo?q=${encodeURIComponent(query)}`}
                      onClick={onClose}
                      className="flex items-center gap-2 px-5 py-3 text-brand-red hover:bg-dark-300 transition-colors text-sm font-medium border-t border-dark-400"
                    >
                      <Search size={14} />
                      Ver todos los resultados para &quot;{query}&quot;
                    </Link>
                  )}
                </div>
              ) : query.trim().length >= 2 ? (
                <div className="px-5 py-8 text-center">
                  <p className="text-light-muted text-sm">
                    Sin resultados para &quot;<span className="text-white">{query}</span>&quot;
                  </p>
                  <p className="text-light-subtle text-xs mt-1">
                    Probá con otra palabra clave
                  </p>
                </div>
              ) : (
                <div className="px-5 py-6">
                  <p className="text-light-subtle text-xs uppercase tracking-widest mb-3 font-medium">
                    Categorías populares
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {['Auriculares', 'Gaming', 'Laptops', 'Smart Home', 'Accesorios'].map((term) => (
                      <Link
                        key={term}
                        to={`/catalogo?q=${term}`}
                        onClick={onClose}
                        className="bg-dark-300 hover:bg-brand-red text-light-muted hover:text-white text-sm px-3 py-1.5 rounded-lg transition-colors"
                      >
                        {term}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
