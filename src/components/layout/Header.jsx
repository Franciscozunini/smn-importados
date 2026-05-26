import { useState, useRef, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Search, Heart, ShoppingBag, Menu, X, ChevronDown, ChevronRight
} from 'lucide-react'
import { useCart } from '../../context/CartContext'
import { useFavorites } from '../../context/FavoritesContext'
import { useScrolled } from '../../hooks/useScrolled'
import { categories } from '../../data/categories'
import SearchModal from './SearchModal'

const Logo = () => (
  <Link to="/" className="flex flex-col select-none group">
    <span className="text-white font-black text-2xl tracking-[0.12em] leading-none group-hover:text-brand-red transition-colors duration-300">
      SMN
    </span>
    <span className="text-brand-red font-light text-[10px] tracking-[0.45em] leading-none mt-0.5">
      IMPORTA2
    </span>
  </Link>
)

function MegaMenu({ onClose }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 4 }}
      transition={{ duration: 0.2 }}
      className="absolute top-full left-0 w-full bg-dark-100 border-b border-dark-400 shadow-2xl z-50"
    >
      <div className="max-w-7xl mx-auto px-8 py-8">
        <div className="grid grid-cols-6 gap-6">
          {categories.map((cat) => (
            <div key={cat.id}>
              <Link
                to={`/catalogo?categoria=${cat.slug}`}
                onClick={onClose}
                className="group/cat block mb-3"
              >
                <div className="aspect-square rounded-xl overflow-hidden mb-2 bg-dark-300 relative">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover/cat:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark/80 to-transparent" />
                </div>
                <p className="text-white font-semibold text-sm group-hover/cat:text-brand-red transition-colors">
                  {cat.name}
                </p>
              </Link>
              <ul className="space-y-1">
                {cat.subcategories.slice(0, 4).map((sub) => (
                  <li key={sub}>
                    <Link
                      to={`/catalogo?categoria=${cat.slug}`}
                      onClick={onClose}
                      className="text-light-subtle text-xs hover:text-brand-red transition-colors block py-0.5"
                    >
                      {sub}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-8 pt-5 border-t border-dark-400 flex gap-4">
          <Link
            to="/catalogo?tag=ofertas"
            onClick={onClose}
            className="flex items-center gap-2 bg-brand-red/10 border border-brand-red/30 rounded-xl px-4 py-2 text-brand-red text-sm font-medium hover:bg-brand-red/20 transition-colors"
          >
            🔥 Ver todas las ofertas
          </Link>
          <Link
            to="/catalogo?tag=nuevo"
            onClick={onClose}
            className="flex items-center gap-2 bg-dark-300 border border-dark-500 rounded-xl px-4 py-2 text-light-muted text-sm font-medium hover:text-white transition-colors"
          >
            ✨ Novedades
          </Link>
        </div>
      </div>
    </motion.div>
  )
}

function MobileMenu({ isOpen, onClose }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, x: '-100%' }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: '-100%' }}
          transition={{ type: 'tween', duration: 0.3 }}
          className="fixed inset-0 z-50 bg-dark-100 flex flex-col"
        >
          <div className="flex items-center justify-between px-5 py-4 border-b border-dark-400">
            <Logo />
            <button onClick={onClose} className="w-9 h-9 rounded-xl bg-dark-300 flex items-center justify-center">
              <X size={18} className="text-light-muted" />
            </button>
          </div>

          <nav className="flex-1 overflow-y-auto py-4">
            <div className="px-5 mb-6">
              <p className="text-light-subtle text-[11px] uppercase tracking-widest font-medium mb-3">
                Categorías
              </p>
              {categories.map((cat) => (
                <Link
                  key={cat.id}
                  to={`/catalogo?categoria=${cat.slug}`}
                  onClick={onClose}
                  className="flex items-center justify-between py-3 border-b border-dark-400 group"
                >
                  <span className="text-white font-medium group-hover:text-brand-red transition-colors">
                    {cat.name}
                  </span>
                  <ChevronRight size={16} className="text-dark-600 group-hover:text-brand-red transition-colors" />
                </Link>
              ))}
            </div>

            <div className="px-5 space-y-3">
              <Link
                to="/catalogo?tag=ofertas"
                onClick={onClose}
                className="block py-3 text-brand-red font-semibold border-b border-dark-400"
              >
                🔥 Ofertas
              </Link>
              <Link
                to="/catalogo?tag=nuevo"
                onClick={onClose}
                className="block py-3 text-light-muted border-b border-dark-400"
              >
                ✨ Novedades
              </Link>
              <Link
                to="/catalogo"
                onClick={onClose}
                className="block py-3 text-light-muted"
              >
                Todo el catálogo
              </Link>
            </div>
          </nav>

          <div className="px-5 py-5 border-t border-dark-400 space-y-2">
            <p className="text-light-subtle text-xs">SMN IMPORTA2 · Importación directa con garantía local</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default function Header() {
  const scrolled = useScrolled(10)
  const { itemCount, openCart } = useCart()
  const { favorites } = useFavorites()
  const [megaOpen, setMegaOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const megaTimerRef = useRef(null)
  const navigate = useNavigate()

  const openMega = () => {
    clearTimeout(megaTimerRef.current)
    setMegaOpen(true)
  }
  const closeMega = () => {
    megaTimerRef.current = setTimeout(() => setMegaOpen(false), 150)
  }

  useEffect(() => {
    const handler = (e) => {
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        setSearchOpen(true)
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [])

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-dark-100/95 backdrop-blur-md border-b border-dark-400 shadow-xl'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center h-[68px] gap-6">
            {/* Mobile hamburger */}
            <button
              onClick={() => setMobileOpen(true)}
              className="lg:hidden w-9 h-9 rounded-xl bg-dark-300 flex items-center justify-center flex-shrink-0"
            >
              <Menu size={18} className="text-light-muted" />
            </button>

            {/* Logo */}
            <div className="flex-shrink-0">
              <Logo />
            </div>

            {/* Desktop nav */}
            <nav className="hidden lg:flex items-center gap-1 ml-4">
              {/* Categorías mega */}
              <div
                className="relative"
                onMouseEnter={openMega}
                onMouseLeave={closeMega}
              >
                <button
                  className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                    megaOpen
                      ? 'bg-dark-300 text-white'
                      : 'text-light-muted hover:text-white hover:bg-dark-300'
                  }`}
                >
                  Categorías
                  <ChevronDown
                    size={14}
                    className={`transition-transform duration-200 ${megaOpen ? 'rotate-180' : ''}`}
                  />
                </button>

                <AnimatePresence>
                  {megaOpen && (
                    <div onMouseEnter={openMega} onMouseLeave={closeMega}>
                      <MegaMenu onClose={() => setMegaOpen(false)} />
                    </div>
                  )}
                </AnimatePresence>
              </div>

              <Link
                to="/catalogo?tag=ofertas"
                className="px-4 py-2 rounded-xl text-sm font-medium text-brand-red hover:bg-brand-red/10 transition-colors"
              >
                Ofertas
              </Link>
              <Link
                to="/catalogo?tag=nuevo"
                className="px-4 py-2 rounded-xl text-sm font-medium text-light-muted hover:text-white hover:bg-dark-300 transition-colors"
              >
                Novedades
              </Link>
              <Link
                to="/catalogo"
                className="px-4 py-2 rounded-xl text-sm font-medium text-light-muted hover:text-white hover:bg-dark-300 transition-colors"
              >
                Catálogo
              </Link>
            </nav>

            <div className="flex-1" />

            {/* Actions */}
            <div className="flex items-center gap-1.5">
              {/* Search */}
              <button
                onClick={() => setSearchOpen(true)}
                className="hidden sm:flex items-center gap-2 bg-dark-300 hover:bg-dark-400 border border-dark-500 rounded-xl px-3 py-2 text-light-subtle hover:text-white transition-all duration-200 text-sm"
              >
                <Search size={15} />
                <span className="hidden md:block">Buscar</span>
                <span className="hidden lg:flex items-center gap-1 text-dark-600 text-xs">
                  <kbd className="bg-dark-500 rounded px-1 py-0.5">⌘</kbd>
                  <kbd className="bg-dark-500 rounded px-1 py-0.5">K</kbd>
                </span>
              </button>
              <button
                onClick={() => setSearchOpen(true)}
                className="sm:hidden w-9 h-9 rounded-xl bg-dark-300 flex items-center justify-center"
              >
                <Search size={17} className="text-light-muted" />
              </button>

              {/* Favorites */}
              <Link
                to="/favoritos"
                className="relative w-9 h-9 rounded-xl bg-dark-300 hover:bg-dark-400 flex items-center justify-center transition-colors group"
              >
                <Heart size={17} className="text-light-muted group-hover:text-brand-red transition-colors" />
                {favorites.length > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 bg-brand-red rounded-full text-white text-[10px] font-bold flex items-center justify-center">
                    {favorites.length}
                  </span>
                )}
              </Link>

              {/* Cart */}
              <button
                onClick={openCart}
                className="relative w-9 h-9 rounded-xl bg-dark-300 hover:bg-brand-red flex items-center justify-center transition-all duration-200 group"
              >
                <ShoppingBag size={17} className="text-light-muted group-hover:text-white transition-colors" />
                {itemCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 bg-brand-red group-hover:bg-white group-hover:text-brand-red rounded-full text-white text-[10px] font-bold flex items-center justify-center transition-colors">
                    {itemCount > 9 ? '9+' : itemCount}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Spacer */}
      <div className="h-[68px]" />

      <MobileMenu isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  )
}
