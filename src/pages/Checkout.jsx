import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ChevronRight, ShoppingBag, MessageCircle, Check, User, MapPin, FileText } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { formatPrice, generateWhatsAppLink } from '../config'

const PROVINCES = [
  'Buenos Aires', 'CABA', 'Córdoba', 'Santa Fe', 'Mendoza', 'Tucumán',
  'Entre Ríos', 'Salta', 'Misiones', 'Chaco', 'Corrientes', 'Santiago del Estero',
  'San Juan', 'Jujuy', 'Río Negro', 'Neuquén', 'Formosa', 'Chubut',
  'San Luis', 'Catamarca', 'La Rioja', 'La Pampa', 'Santa Cruz', 'Tierra del Fuego',
]

const STEPS = ['Carrito', 'Datos', 'Confirmar']

export default function Checkout() {
  const { items, subtotal, clearCart } = useCart()
  const navigate = useNavigate()

  const [step, setStep] = useState(1)
  const [submitted, setSubmitted] = useState(false)

  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    province: '',
    city: '',
    address: '',
    notes: '',
  })
  const [errors, setErrors] = useState({})

  if (items.length === 0 && !submitted) {
    return (
      <div className="min-h-screen bg-dark flex flex-col items-center justify-center text-center px-6">
        <ShoppingBag size={48} className="text-dark-600 mb-4" />
        <h1 className="text-white text-2xl font-bold mb-2">Tu carrito está vacío</h1>
        <p className="text-light-subtle mb-6">Agregá productos antes de continuar al checkout.</p>
        <Link to="/catalogo" className="btn-primary">Explorar catálogo</Link>
      </div>
    )
  }

  const update = (field, value) => {
    setForm((f) => ({ ...f, [field]: value }))
    if (errors[field]) setErrors((e) => ({ ...e, [field]: '' }))
  }

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Requerido'
    if (!form.phone.trim()) e.phone = 'Requerido'
    if (!form.province) e.province = 'Requerido'
    if (!form.city.trim()) e.city = 'Requerido'
    if (!form.address.trim()) e.address = 'Requerido'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleContinue = () => {
    if (step === 1) { setStep(2); return }
    if (step === 2) {
      if (!validate()) return
      setStep(3)
    }
  }

  const handleConfirm = () => {
    const link = generateWhatsAppLink(items, form, subtotal)
    setSubmitted(true)
    clearCart()
    window.open(link, '_blank')
  }

  if (submitted) {
    return (
      <div className="min-h-screen bg-dark flex flex-col items-center justify-center text-center px-6">
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 15 }}
          className="w-20 h-20 rounded-full bg-green-500/20 border border-green-500/40 flex items-center justify-center mx-auto mb-6"
        >
          <Check size={36} className="text-green-400" />
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          <h1 className="text-white text-3xl font-display font-bold mb-2">¡Pedido enviado!</h1>
          <p className="text-light-muted text-lg mb-2">
            Se abrió WhatsApp con tu pedido pre-armado.
          </p>
          <p className="text-light-subtle text-sm mb-8">
            Si no se abrió automáticamente, volvé a intentar.
          </p>
          <div className="flex gap-3 justify-center">
            <Link to="/" className="btn-secondary">Volver al inicio</Link>
            <Link to="/catalogo" className="btn-primary">Seguir comprando</Link>
          </div>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-dark py-10">
      <div className="section-container max-w-5xl">
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-3xl font-display font-bold text-white mb-6">Finalizar pedido</h1>

          {/* Steps */}
          <div className="flex items-center justify-center gap-0">
            {STEPS.map((s, i) => (
              <div key={s} className="flex items-center">
                <div className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                  i + 1 === step
                    ? 'bg-brand-red text-white'
                    : i + 1 < step
                    ? 'text-green-400'
                    : 'text-dark-600'
                }`}>
                  {i + 1 < step ? <Check size={14} /> : <span>{i + 1}</span>}
                  {s}
                </div>
                {i < STEPS.length - 1 && (
                  <ChevronRight size={14} className={`mx-1 ${i + 1 < step ? 'text-green-400' : 'text-dark-500'}`} />
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* ── Main ─────────────────────────────────────────────────────────── */}
          <div className="lg:col-span-2">
            {/* Step 1: Cart review */}
            {step === 1 && (
              <div className="bg-dark-100 rounded-2xl border border-dark-400 p-6">
                <h2 className="text-white font-semibold text-lg mb-5 flex items-center gap-2">
                  <ShoppingBag size={18} className="text-brand-red" />
                  Revisá tu pedido
                </h2>
                <div className="space-y-4">
                  {items.map((item) => (
                    <div key={item.id} className="flex gap-4 py-4 border-b border-dark-400 last:border-0">
                      <div className="w-16 h-16 rounded-xl overflow-hidden bg-dark-300 flex-shrink-0">
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-white text-sm font-medium line-clamp-2">{item.name}</p>
                        <p className="text-light-subtle text-xs mt-0.5">{item.brand}</p>
                        <p className="text-light-muted text-xs mt-1">Cantidad: {item.quantity}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-white font-semibold">{formatPrice(item.price * item.quantity)}</p>
                        <p className="text-light-subtle text-xs">{formatPrice(item.price)} c/u</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Step 2: Form */}
            {step === 2 && (
              <div className="bg-dark-100 rounded-2xl border border-dark-400 p-6 space-y-6">
                {/* Personal */}
                <div>
                  <h2 className="text-white font-semibold text-lg mb-4 flex items-center gap-2">
                    <User size={16} className="text-brand-red" />
                    Datos personales
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-light-muted text-xs mb-1.5 uppercase tracking-wide">
                        Nombre completo *
                      </label>
                      <input
                        value={form.name}
                        onChange={(e) => update('name', e.target.value)}
                        placeholder="Juan García"
                        className={`input-field ${errors.name ? 'border-red-500' : ''}`}
                      />
                      {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
                    </div>
                    <div>
                      <label className="block text-light-muted text-xs mb-1.5 uppercase tracking-wide">
                        Teléfono *
                      </label>
                      <input
                        value={form.phone}
                        onChange={(e) => update('phone', e.target.value)}
                        placeholder="11 1234-5678"
                        className={`input-field ${errors.phone ? 'border-red-500' : ''}`}
                      />
                      {errors.phone && <p className="text-red-400 text-xs mt-1">{errors.phone}</p>}
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-light-muted text-xs mb-1.5 uppercase tracking-wide">
                        Email (opcional)
                      </label>
                      <input
                        type="email"
                        value={form.email}
                        onChange={(e) => update('email', e.target.value)}
                        placeholder="juan@email.com"
                        className="input-field"
                      />
                    </div>
                  </div>
                </div>

                <div className="divider" />

                {/* Address */}
                <div>
                  <h2 className="text-white font-semibold text-lg mb-4 flex items-center gap-2">
                    <MapPin size={16} className="text-brand-red" />
                    Dirección de entrega
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-light-muted text-xs mb-1.5 uppercase tracking-wide">
                        Provincia *
                      </label>
                      <select
                        value={form.province}
                        onChange={(e) => update('province', e.target.value)}
                        className={`select-field ${errors.province ? 'border-red-500' : ''}`}
                      >
                        <option value="">Seleccioná tu provincia</option>
                        {PROVINCES.map((p) => (
                          <option key={p} value={p}>{p}</option>
                        ))}
                      </select>
                      {errors.province && <p className="text-red-400 text-xs mt-1">{errors.province}</p>}
                    </div>
                    <div>
                      <label className="block text-light-muted text-xs mb-1.5 uppercase tracking-wide">
                        Ciudad / Localidad *
                      </label>
                      <input
                        value={form.city}
                        onChange={(e) => update('city', e.target.value)}
                        placeholder="Ej: Palermo"
                        className={`input-field ${errors.city ? 'border-red-500' : ''}`}
                      />
                      {errors.city && <p className="text-red-400 text-xs mt-1">{errors.city}</p>}
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-light-muted text-xs mb-1.5 uppercase tracking-wide">
                        Dirección completa *
                      </label>
                      <input
                        value={form.address}
                        onChange={(e) => update('address', e.target.value)}
                        placeholder="Av. Corrientes 1234, Piso 3, Dto A"
                        className={`input-field ${errors.address ? 'border-red-500' : ''}`}
                      />
                      {errors.address && <p className="text-red-400 text-xs mt-1">{errors.address}</p>}
                    </div>
                  </div>
                </div>

                <div className="divider" />

                {/* Notes */}
                <div>
                  <h2 className="text-white font-semibold text-base mb-3 flex items-center gap-2">
                    <FileText size={15} className="text-brand-red" />
                    Notas adicionales
                  </h2>
                  <textarea
                    value={form.notes}
                    onChange={(e) => update('notes', e.target.value)}
                    placeholder="Horario de entrega, instrucciones especiales, etc."
                    rows={3}
                    className="input-field resize-none"
                  />
                </div>
              </div>
            )}

            {/* Step 3: Confirm */}
            {step === 3 && (
              <div className="bg-dark-100 rounded-2xl border border-dark-400 p-6 space-y-5">
                <h2 className="text-white font-semibold text-lg mb-2">Confirmá tu pedido</h2>

                <div className="bg-dark-200 rounded-xl p-4 space-y-2">
                  <p className="text-light-subtle text-xs uppercase tracking-wider mb-3">Tus datos</p>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <span className="text-light-muted">Nombre</span>
                    <span className="text-white">{form.name}</span>
                    <span className="text-light-muted">Teléfono</span>
                    <span className="text-white">{form.phone}</span>
                    {form.email && <>
                      <span className="text-light-muted">Email</span>
                      <span className="text-white">{form.email}</span>
                    </>}
                    <span className="text-light-muted">Provincia</span>
                    <span className="text-white">{form.province}</span>
                    <span className="text-light-muted">Ciudad</span>
                    <span className="text-white">{form.city}</span>
                    <span className="text-light-muted">Dirección</span>
                    <span className="text-white">{form.address}</span>
                    {form.notes && <>
                      <span className="text-light-muted">Notas</span>
                      <span className="text-white">{form.notes}</span>
                    </>}
                  </div>
                </div>

                <div className="bg-green-500/10 border border-green-500/30 rounded-xl p-4">
                  <div className="flex items-start gap-3">
                    <MessageCircle size={18} className="text-green-400 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-white font-medium text-sm">Pedido por WhatsApp</p>
                      <p className="text-light-muted text-xs mt-1">
                        Al confirmar, se abrirá WhatsApp con tu pedido pre-armado. Coordinamos el pago y envío por ese canal.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Navigation buttons */}
            <div className="flex justify-between mt-5">
              {step > 1 ? (
                <button onClick={() => setStep((s) => s - 1)} className="btn-secondary">
                  Atrás
                </button>
              ) : (
                <Link to="/catalogo" className="btn-secondary">
                  Seguir comprando
                </Link>
              )}

              {step < 3 ? (
                <button onClick={handleContinue} className="btn-primary">
                  Continuar <ChevronRight size={16} />
                </button>
              ) : (
                <button onClick={handleConfirm} className="btn-primary bg-green-600 hover:bg-green-700 shadow-none">
                  <MessageCircle size={16} />
                  Confirmar por WhatsApp
                </button>
              )}
            </div>
          </div>

          {/* ── Order summary ─────────────────────────────────────────────────── */}
          <div className="lg:col-span-1">
            <div className="bg-dark-100 rounded-2xl border border-dark-400 p-5 sticky top-24">
              <h3 className="text-white font-semibold mb-4">Resumen del pedido</h3>
              <div className="space-y-3 mb-4">
                {items.map((item) => (
                  <div key={item.id} className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg overflow-hidden bg-dark-300 flex-shrink-0">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-white text-xs font-medium line-clamp-1">{item.name}</p>
                      <p className="text-light-subtle text-xs">x{item.quantity}</p>
                    </div>
                    <p className="text-white text-sm font-semibold flex-shrink-0">
                      {formatPrice(item.price * item.quantity)}
                    </p>
                  </div>
                ))}
              </div>

              <div className="divider mb-4" />

              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-light-muted">Subtotal</span>
                  <span className="text-white">{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-light-muted">Envío</span>
                  <span className="text-light-subtle">A coordinar</span>
                </div>
              </div>

              <div className="divider my-4" />

              <div className="flex justify-between">
                <span className="text-white font-semibold">Total estimado</span>
                <span className="text-white font-bold text-xl">{formatPrice(subtotal)}</span>
              </div>

              <p className="text-light-subtle text-xs mt-3 text-center">
                El envío se coordina por WhatsApp según tu ubicación.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
