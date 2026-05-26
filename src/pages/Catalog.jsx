import { useState, useMemo, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { SlidersHorizontal, X, ChevronDown, Search } from 'lucide-react'
import ProductCard from '../components/ui/ProductCard'
import { PageSkeleton } from '../components/ui/Skeleton'
import { products } from '../data/products'
import { categories } from '../data/categories'

const SORT_OPTIONS = [
  { value: 'featured', label: 'Destacados' },
  { value: 'price-asc', label: 'Precio: menor a mayor' },
  { value: 'price-desc', label: 'Precio: mayor a menor' },
  { value: 'rating', label: 'Mejor calificados' },
  { value: 'newest', label: 'Novedades' },
]

const PAGE_SIZE = 12

export default function Catalog() {
  const [params, setParams] = useSearchParams()
  const [loading, setLoading] = useState(true)
  const [filtersOpen, setFiltersOpen] = useState(false)
  const [page, setPage] = useState(1)

  const activeCategory = params.get('categoria') || ''
  const activeTag = params.get('tag') || ''
  const searchQ = params.get('q') || ''
  const sort = params.get('sort') || 'featured'

  // Price range
  const [minPrice, setMinPrice] = useState('')
  const [maxPrice, setMaxPrice] = useState('')

  useEffect(() => {
    setLoading(true)
    const t = setTimeout(() => setLoading(false), 500)
    return () => clearTimeout(t)
  }, [activeCategory, activeTag, searchQ, sort])

  useEffect(() => {
    setPage(1)
  }, [activeCategory, activeTag, searchQ, sort, minPrice, maxPrice])

  const filtered = useMemo(() => {
    let list = [...products]

    if (activeCategory) list = list.filter((p) => p.category === activeCategory)

    if (activeTag === 'ofertas') list = list.filter((p) => p.discount)
    else if (activeTag === 'nuevo') list = list.filter((p) => p.isNew)
    else if (activeTag === 'bestseller') list = list.filter((p) => p.isBestseller)

    if (searchQ) {
      const q = searchQ.toLowerCase()
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      )
    }

    if (minPrice) list = list.filter((p) => p.price >= Number(minPrice))
    if (maxPrice) list = list.filter((p) => p.price <= Number(maxPrice))

    switch (sort) {
      case 'price-asc': list.sort((a, b) => a.price - b.price); break
      case 'price-desc': list.sort((a, b) => b.price - a.price); break
      case 'rating': list.sort((a, b) => b.rating - a.rating); break
      case 'newest': list.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0)); break
      default: list.sort((a, b) => (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0))
    }

    return list
  }, [activeCategory, activeTag, searchQ, sort, minPrice, maxPrice])

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE)
  const paginated = filtered.slice(0, page * PAGE_SIZE)
  const hasMore = page < totalPages

  const setCategory = (slug) => {
    const next = new URLSearchParams(params)
    if (slug) next.set('categoria', slug)
    else next.delete('categoria')
    next.delete('tag')
    setParams(next)
  }

  const setSort = (v) => {
    const next = new URLSearchParams(params)
    next.set('sort', v)
    setParams(next)
  }

  const clearFilters = () => {
    setParams({})
    setMinPrice('')
    setMaxPrice('')
  }

  const activeFilterCount =
    (activeCategory ? 1 : 0) +
    (activeTag ? 1 : 0) +
    (minPrice ? 1 : 0) +
    (maxPrice ? 1 : 0) +
    (searchQ ? 1 : 0)

  const pageTitle = activeCategory
    ? categories.find((c) => c.slug === activeCategory)?.name || 'Catálogo'
    : activeTag === 'ofertas'
    ? '🔥 Ofertas'
    : activeTag === 'nuevo'
    ? '✨ Novedades'
    : searchQ
    ? `Resultados para "${searchQ}"`
    : 'Todo el catálogo'

  return (
    <div className="min-h-screen bg-dark py-10">
      <div className="section-container">
        {/* Page header */}
        <div className="mb-8">
          <h1 className="text-3xl font-display font-bold text-white mb-1">{pageTitle}</h1>
          <p className="text-light-subtle text-sm">
            {loading ? '...' : `${filtered.length} producto${filtered.length !== 1 ? 's' : ''}`}
          </p>
        </div>

        <div className="flex gap-8">
          {/* ── Sidebar filters (desktop) ─────────────────────────────────── */}
          <aside className="hidden lg:block w-56 flex-shrink-0 space-y-6">
            <div>
              <h3 className="text-white font-semibold text-sm mb-3">Categorías</h3>
              <ul className="space-y-1">
                <li>
                  <button
                    onClick={() => setCategory('')}
                    className={`w-full text-left text-sm px-3 py-2 rounded-lg transition-colors ${
                      !activeCategory
                        ? 'bg-brand-red/15 text-brand-red'
                        : 'text-light-subtle hover:text-white hover:bg-dark-300'
                    }`}
                  >
                    Todos
                  </button>
                </li>
                {categories.map((cat) => (
                  <li key={cat.id}>
                    <button
                      onClick={() => setCategory(cat.slug)}
                      className={`w-full text-left text-sm px-3 py-2 rounded-lg transition-colors ${
                        activeCategory === cat.slug
                          ? 'bg-brand-red/15 text-brand-red'
                          : 'text-light-subtle hover:text-white hover:bg-dark-300'
                      }`}
                    >
                      {cat.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="divider" />

            <div>
              <h3 className="text-white font-semibold text-sm mb-3">Filtrar por precio</h3>
              <div className="space-y-2">
                <input
                  type="number"
                  placeholder="Precio mínimo"
                  value={minPrice}
                  onChange={(e) => setMinPrice(e.target.value)}
                  className="input-field text-sm py-2"
                />
                <input
                  type="number"
                  placeholder="Precio máximo"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(e.target.value)}
                  className="input-field text-sm py-2"
                />
              </div>
            </div>

            {activeFilterCount > 0 && (
              <>
                <div className="divider" />
                <button onClick={clearFilters} className="text-brand-red text-sm hover:underline flex items-center gap-1.5">
                  <X size={13} /> Limpiar filtros
                </button>
              </>
            )}
          </aside>

          {/* ── Main content ───────────────────────────────────────────────── */}
          <div className="flex-1 min-w-0">
            {/* Toolbar */}
            <div className="flex items-center justify-between gap-4 mb-6">
              {/* Mobile filter toggle */}
              <button
                onClick={() => setFiltersOpen(true)}
                className="lg:hidden flex items-center gap-2 bg-dark-300 border border-dark-500 rounded-xl px-4 py-2 text-light-muted text-sm hover:text-white transition-colors"
              >
                <SlidersHorizontal size={15} />
                Filtros
                {activeFilterCount > 0 && (
                  <span className="bg-brand-red text-white text-xs px-1.5 rounded-full">
                    {activeFilterCount}
                  </span>
                )}
              </button>

              <div className="flex-1" />

              {/* Sort */}
              <div className="relative">
                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                  className="select-field text-sm py-2 pr-8 appearance-none min-w-[180px]"
                >
                  {SORT_OPTIONS.map((o) => (
                    <option key={o.value} value={o.value}>
                      {o.label}
                    </option>
                  ))}
                </select>
                <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-light-subtle pointer-events-none" />
              </div>
            </div>

            {/* Products */}
            {loading ? (
              <PageSkeleton count={PAGE_SIZE} />
            ) : filtered.length === 0 ? (
              <div className="text-center py-24">
                <Search size={40} className="text-dark-600 mx-auto mb-4" />
                <p className="text-white font-semibold text-lg mb-2">Sin resultados</p>
                <p className="text-light-subtle mb-6">
                  Probá con otros filtros o explorá el catálogo completo.
                </p>
                <button onClick={clearFilters} className="btn-primary">
                  Ver todo el catálogo
                </button>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-5">
                  {paginated.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>

                {hasMore && (
                  <div className="mt-12 text-center">
                    <button
                      onClick={() => setPage((p) => p + 1)}
                      className="btn-secondary px-8"
                    >
                      Cargar más productos
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>

      {/* Mobile filters drawer */}
      <AnimatePresence>
        {filtersOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/70 z-40"
              onClick={() => setFiltersOpen(false)}
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className="fixed left-0 top-0 h-full w-72 bg-dark-100 z-50 p-6 overflow-y-auto"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-white font-semibold">Filtros</h3>
                <button onClick={() => setFiltersOpen(false)}>
                  <X size={18} className="text-light-muted" />
                </button>
              </div>

              <div className="space-y-6">
                <div>
                  <h4 className="text-light-subtle text-xs uppercase tracking-widest mb-3">Categorías</h4>
                  <ul className="space-y-1">
                    <li>
                      <button onClick={() => { setCategory(''); setFiltersOpen(false) }}
                        className={`w-full text-left text-sm px-3 py-2 rounded-lg transition-colors ${!activeCategory ? 'bg-brand-red/15 text-brand-red' : 'text-light-muted'}`}>
                        Todos
                      </button>
                    </li>
                    {categories.map((cat) => (
                      <li key={cat.id}>
                        <button
                          onClick={() => { setCategory(cat.slug); setFiltersOpen(false) }}
                          className={`w-full text-left text-sm px-3 py-2 rounded-lg transition-colors ${activeCategory === cat.slug ? 'bg-brand-red/15 text-brand-red' : 'text-light-muted'}`}
                        >
                          {cat.name}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="divider" />

                <div>
                  <h4 className="text-light-subtle text-xs uppercase tracking-widest mb-3">Precio</h4>
                  <div className="space-y-2">
                    <input type="number" placeholder="Mínimo" value={minPrice}
                      onChange={(e) => setMinPrice(e.target.value)} className="input-field text-sm" />
                    <input type="number" placeholder="Máximo" value={maxPrice}
                      onChange={(e) => setMaxPrice(e.target.value)} className="input-field text-sm" />
                  </div>
                </div>

                <button onClick={() => { clearFilters(); setFiltersOpen(false) }}
                  className="btn-primary w-full justify-center">
                  Aplicar
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  )
}
