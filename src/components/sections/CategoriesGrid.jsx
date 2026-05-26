import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { categories } from '../../data/categories'

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
}
const item = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] } },
}

export default function CategoriesGrid() {
  return (
    <section className="py-20 bg-dark">
      <div className="section-container">
        {/* Header */}
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-brand-red text-xs font-semibold uppercase tracking-widest mb-2">
              Explorá por rubro
            </p>
            <h2 className="section-heading">Categorías</h2>
          </div>
          <Link
            to="/catalogo"
            className="hidden sm:flex items-center gap-2 text-light-subtle hover:text-white text-sm transition-colors group"
          >
            Ver todo
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Grid */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4"
        >
          {categories.map((cat) => (
            <motion.div key={cat.id} variants={item}>
              <Link
                to={`/catalogo?categoria=${cat.slug}`}
                className="group block"
              >
                <div className="relative aspect-square rounded-2xl overflow-hidden bg-dark-300 mb-3">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark/80 via-dark/20 to-transparent" />
                  <div className="absolute inset-0 bg-brand-red/0 group-hover:bg-brand-red/15 transition-colors duration-300" />

                  {/* Arrow */}
                  <div className="absolute top-3 right-3 w-7 h-7 rounded-full bg-dark/60 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 -translate-y-1 group-hover:translate-y-0">
                    <ArrowRight size={13} className="text-white" />
                  </div>

                  {/* Name inside */}
                  <div className="absolute bottom-3 left-3 right-3">
                    <p className="text-white font-semibold text-sm leading-tight group-hover:text-brand-red transition-colors duration-300">
                      {cat.name}
                    </p>
                  </div>
                </div>

                <p className="text-light-subtle text-xs leading-tight line-clamp-2 group-hover:text-light-muted transition-colors">
                  {cat.description}
                </p>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
