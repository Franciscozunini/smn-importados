import { AnimatePresence, motion } from 'framer-motion'
import { X, Trash2, ShoppingBag, Plus, Minus, ArrowRight } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../../context/CartContext'
import { formatPrice } from '../../config'

export default function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, updateQuantity, clearCart, subtotal, itemCount } =
    useCart()
  const navigate = useNavigate()

  const handleCheckout = () => {
    closeCart()
    navigate('/checkout')
  }

  return (
    <>
      {/* Backdrop */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 bg-black/70 z-40 backdrop-blur-sm"
            onClick={closeCart}
          />
        )}
      </AnimatePresence>

      {/* Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.aside
            key="drawer"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="fixed right-0 top-0 h-full w-full max-w-[420px] bg-dark-100 z-50 flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-dark-400">
              <div className="flex items-center gap-3">
                <ShoppingBag size={20} className="text-brand-red" />
                <h2 className="text-white font-semibold text-lg">
                  Mi carrito
                  {itemCount > 0 && (
                    <span className="ml-2 bg-brand-red text-white text-xs font-bold px-2 py-0.5 rounded-full">
                      {itemCount}
                    </span>
                  )}
                </h2>
              </div>
              <button
                onClick={closeCart}
                className="w-9 h-9 rounded-xl bg-dark-300 hover:bg-dark-400 flex items-center justify-center transition-colors"
                aria-label="Cerrar carrito"
              >
                <X size={18} className="text-light-muted" />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto py-4 px-6 space-y-4">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full gap-4 text-center">
                  <div className="w-20 h-20 rounded-full bg-dark-300 flex items-center justify-center">
                    <ShoppingBag size={32} className="text-dark-600" />
                  </div>
                  <div>
                    <p className="text-white font-semibold mb-1">Tu carrito está vacío</p>
                    <p className="text-light-subtle text-sm">
                      Agregá productos para comenzar
                    </p>
                  </div>
                  <button
                    onClick={() => { closeCart(); navigate('/catalogo') }}
                    className="btn-primary text-sm px-5 py-2.5"
                  >
                    Ver catálogo
                  </button>
                </div>
              ) : (
                items.map((item) => (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: 50 }}
                    className="flex gap-3 bg-dark-200 rounded-xl p-3"
                  >
                    {/* Image */}
                    <Link
                      to={`/producto/${item.slug}`}
                      onClick={closeCart}
                      className="flex-shrink-0 w-16 h-16 rounded-lg overflow-hidden bg-dark-400"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </Link>

                    {/* Info */}
                    <div className="flex-1 min-w-0">
                      <Link
                        to={`/producto/${item.slug}`}
                        onClick={closeCart}
                        className="text-white text-sm font-medium line-clamp-2 hover:text-brand-red transition-colors block"
                      >
                        {item.name}
                      </Link>
                      <p className="text-light-subtle text-xs mt-0.5">{item.brand}</p>

                      <div className="flex items-center justify-between mt-2">
                        {/* Qty controls */}
                        <div className="flex items-center gap-1 bg-dark-400 rounded-lg p-0.5">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="w-7 h-7 rounded-md flex items-center justify-center hover:bg-dark-500 transition-colors"
                          >
                            <Minus size={13} className="text-light-muted" />
                          </button>
                          <span className="text-white text-sm font-medium w-6 text-center">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="w-7 h-7 rounded-md flex items-center justify-center hover:bg-dark-500 transition-colors"
                          >
                            <Plus size={13} className="text-light-muted" />
                          </button>
                        </div>

                        {/* Price + delete */}
                        <div className="flex items-center gap-2">
                          <span className="text-white font-semibold text-sm">
                            {formatPrice(item.price * item.quantity)}
                          </span>
                          <button
                            onClick={() => removeItem(item.id)}
                            className="w-7 h-7 rounded-lg flex items-center justify-center hover:bg-brand-red/20 hover:text-brand-red text-dark-600 transition-colors"
                            aria-label="Eliminar"
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="px-6 py-5 border-t border-dark-400 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-light-muted text-sm">Subtotal</span>
                  <span className="text-white font-bold text-xl">{formatPrice(subtotal)}</span>
                </div>
                <p className="text-light-subtle text-xs">
                  Envío y descuentos se calculan en el checkout.
                </p>
                <button
                  onClick={handleCheckout}
                  className="w-full btn-primary justify-center py-3.5"
                >
                  Iniciar pedido <ArrowRight size={16} />
                </button>
                <button
                  onClick={clearCart}
                  className="w-full text-center text-light-subtle text-xs hover:text-brand-red transition-colors py-1"
                >
                  Vaciar carrito
                </button>
              </div>
            )}
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  )
}
