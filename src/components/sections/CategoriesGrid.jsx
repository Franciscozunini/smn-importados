import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Zap, Headphones, Sparkles, Home, Sun, ArrowRight } from 'lucide-react'
import { categories } from '../../data/categories'

// ── Clean minimal icons ───────────────────────────────────────────────────────

const IconTermos = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"
    strokeLinecap="round" strokeLinejoin="round" className="w-[26px] h-[26px]">
    <path d="M7 3h10v2a5 5 0 0 1-5 5 5 5 0 0 1-5-5V3z" />
    <path d="M7 5v12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2V5" />
    <line x1="9" y1="11" x2="15" y2="11" />
  </svg>
)

const IconJoystick = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"
    strokeLinecap="round" strokeLinejoin="round" className="w-[26px] h-[26px]">
    <path d="M6 12H4a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-4a2 2 0 0 0-2-2h-2" />
    <path d="M12 3v9" />
    <path d="M9 6l3-3 3 3" />
    <circle cx="16.5" cy="16.5" r="1" fill="currentColor" stroke="none" />
    <line x1="6" y1="15" x2="6" y2="18" />
    <line x1="4.5" y1="16.5" x2="7.5" y2="16.5" />
  </svg>
)

const ICONS = {
  cargadores:  <Zap       className="w-[26px] h-[26px]" strokeWidth={1.5} />,
  auriculares: <Headphones className="w-[26px] h-[26px]" strokeWidth={1.5} />,
  belleza:     <Sparkles  className="w-[26px] h-[26px]" strokeWidth={1.5} />,
  hogar:       <Home      className="w-[26px] h-[26px]" strokeWidth={1.5} />,
  iluminacion: <Sun       className="w-[26px] h-[26px]" strokeWidth={1.5} />,
  termos:      <IconTermos />,
  joystick:    <IconJoystick />,
}

// ── Animation variants ────────────────────────────────────────────────────────
const container = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.055 } },
}
const itemV = {
  hidden:  { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] } },
}

// ── Component ─────────────────────────────────────────────────────────────────
export default function CategoriesGrid() {
  return (
    <section className="py-12 bg-dark border-t border-dark-400">
      <div className="section-container">

        {/* Header — compact */}
        <div className="flex items-center justify-between mb-5">
          <div>
            <p className="text-brand-red text-[10px] font-semibold uppercase tracking-widest mb-1">
              Explorá por rubro
            </p>
            <h2 className="text-white font-bold text-xl">Categorías</h2>
          </div>
          <Link
            to="/catalogo"
            className="flex items-center gap-1.5 text-light-subtle hover:text-white text-sm transition-colors group"
          >
            Ver todo
            <ArrowRight size={13} className="group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>

        {/* Grid — compact, commercial */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-40px' }}
          className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-7 gap-2.5"
        >
          {categories.map((cat) => (
            <motion.div key={cat.id} variants={itemV}>
              <Link to={`/catalogo?categoria=${cat.slug}`} className="group block">
                <motion.div
                  whileHover={{ y: -2 }}
                  transition={{ duration: 0.15, ease: 'easeOut' }}
                  className="
                    relative bg-dark-200 rounded-xl border border-dark-400
                    group-hover:border-brand-red/35 group-hover:bg-dark-300
                    transition-colors duration-200
                    flex flex-col items-center justify-center gap-2.5
                    py-5 px-3
                  "
                >
                  {/* Icon — subtle color shift on hover */}
                  <div className="text-light-muted group-hover:text-brand-red transition-colors duration-200">
                    {ICONS[cat.slug]}
                  </div>

                  {/* Category name */}
                  <span className="text-white/75 group-hover:text-white text-xs font-medium text-center leading-tight transition-colors duration-200">
                    {cat.name}
                  </span>

                  {/* Subtle red underline on hover */}
                  <div className="absolute bottom-0 left-1/2 -translate-x-1/2 h-[2px] w-0 group-hover:w-8 bg-brand-red rounded-full transition-all duration-300" />
                </motion.div>
              </Link>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  )
}
