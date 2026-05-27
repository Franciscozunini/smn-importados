import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ShoppingBag, MessageCircle, ArrowLeft } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { formatPrice, generateWhatsAppLink } from '../config'

export default function Checkout() {
  const { items, subtotal, clearCart } = useCart()

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-dark flex flex-col items-center justify-center text-center px-6">
        <ShoppingBag size={48} className="text-dark-600 mb-4" />
        <h1 className="text-white text-2xl font-bold mb-2">Tu carrito está vacío</h1>
        <p className="text-light-subtle mb-6">Agregá productos antes de continuar.</p>
        <Link to="/catalogo" className="btn-primary">Explorar catálogo</Link>
      </div>
    )
  }

  const handleWhatsApp = () => {
    const link = generateWhatsAppLink(items, subtotal)
    clearCart()
    window.open(link, '_blank')
  }

  return (
    <div className="min-h-screen bg-dark py-10">
      <div className="section-container max-w-2xl">

        {/* Header */}
        <div className="mb-8">
          <Link
            to="/catalogo"
            className="inline-flex items-center gap-2 text-light-subtle hover:text-white text-sm transition-colors mb-6"
          >
            <ArrowLeft size={14} /> Seguir comprando
          </Link>
          <h1 className="text-white font-display font-bold text-2xl">Tu pedido</h1>
          <p className="text-light-muted text-sm mt-1">
            Revisá los productos y coordinamos el resto por WhatsApp.
          </p>
        </div>

        {/* Cart items */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-dark-100 rounded-2xl border border-dark-400 divide-y divide-dark-400 mb-5"
        >
          {items.map((item) => (
            <div key={item.id} className="flex gap-4 p-4">
              <div className="w-16 h-16 rounded-xl overflow-hidden bg-dark-300 flex-shrink-0">
                <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-white text-sm font-medium line-clamp-2">{item.name}</p>
                <p className="text-light-subtle text-xs mt-0.5">{item.brand}</p>
                <p className="text-light-muted text-xs mt-1">Cantidad: {item.quantity}</p>
              </div>
              <div className="text-right flex-shrink-0">
                <p className="text-white font-semibold">{formatPrice(item.price * item.quantity)}</p>
                {item.quantity > 1 && (
                  <p className="text-light-subtle text-xs">{formatPrice(item.price)} c/u</p>
                )}
              </div>
            </div>
          ))}
        </motion.div>

        {/* Total + CTA */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-dark-100 rounded-2xl border border-dark-400 p-5 space-y-4"
        >
          <div className="flex items-center justify-between">
            <span className="text-light-muted">Total estimado</span>
            <span className="text-white font-bold text-2xl">{formatPrice(subtotal)}</span>
          </div>

          <div className="bg-dark-200 rounded-xl p-4 text-xs text-light-subtle leading-relaxed">
            Al iniciar el pedido se abre WhatsApp con el detalle. Ahí coordinamos pago y entrega.
          </div>

          <button
            onClick={handleWhatsApp}
            className="w-full btn-primary justify-center py-4 text-base"
          >
            <MessageCircle size={18} />
            Iniciar pedido por WhatsApp
          </button>
        </motion.div>

      </div>
    </div>
  )
}
