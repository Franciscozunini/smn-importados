import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import ProductCard from '../ui/ProductCard'
import { getFeaturedProducts } from '../../data/products'

const featured = getFeaturedProducts()

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
}
const item = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.25, 0.46, 0.45, 0.94] } },
}

export default function FeaturedProducts() {
  return (
    <section className="py-20 bg-dark-100">
      <div className="section-container">
        {/* Header */}
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-brand-red text-xs font-semibold uppercase tracking-widest mb-2">
              Selección premium
            </p>
            <h2 className="section-heading">Destacados</h2>
          </div>
          <Link
            to="/catalogo"
            className="hidden sm:flex items-center gap-2 text-light-subtle hover:text-white text-sm transition-colors group"
          >
            Ver catálogo completo
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Grid */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5"
        >
          {featured.slice(0, 8).map((product) => (
            <motion.div key={product.id} variants={item}>
              <ProductCard product={product} />
            </motion.div>
          ))}
        </motion.div>

        {/* Mobile CTA */}
        <div className="mt-8 text-center sm:hidden">
          <Link to="/catalogo" className="btn-outline-red">
            Ver catálogo completo <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  )
}
