import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, TrendingUp } from 'lucide-react'
import ProductCard from '../ui/ProductCard'
import { getBestsellerProducts, getProductsByCategory } from '../../data/products'
import { categories } from '../../data/categories'

const tabs = [
  { id: 'all', label: 'Todos' },
  ...categories.map((c) => ({ id: c.slug, label: c.name })),
]

export default function BestSellers() {
  const [activeTab, setActiveTab] = useState('all')

  const products =
    activeTab === 'all'
      ? getBestsellerProducts()
      : getProductsByCategory(activeTab).filter((p) => p.isBestseller || true).slice(0, 4)

  const shown = products.slice(0, 4)

  return (
    <section className="py-20 bg-dark">
      <div className="section-container">
        {/* Header */}
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="text-brand-red text-xs font-semibold uppercase tracking-widest mb-2 flex items-center gap-2">
              <TrendingUp size={12} />
              Los más elegidos
            </p>
            <h2 className="section-heading">Más vendidos</h2>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-10 overflow-x-auto hide-scrollbar pb-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-shrink-0 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                activeTab === tab.id
                  ? 'bg-brand-red text-white shadow-glow-sm'
                  : 'bg-dark-300 text-light-muted hover:text-white hover:bg-dark-400'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5"
          >
            {shown.length > 0 ? (
              shown.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))
            ) : (
              <div className="col-span-full py-16 text-center">
                <p className="text-light-subtle">Sin productos en esta categoría</p>
                <Link to="/catalogo" className="text-brand-red text-sm mt-2 inline-block hover:underline">
                  Ver todo el catálogo
                </Link>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        <div className="mt-10 text-center">
          <Link to="/catalogo" className="btn-secondary inline-flex">
            Ver todo el catálogo <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  )
}
