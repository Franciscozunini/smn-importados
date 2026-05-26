import { motion } from 'framer-motion'
import { Truck, ShieldCheck, MessageCircle, RotateCcw, Star } from 'lucide-react'

const benefits = [
  {
    icon: Truck,
    title: 'Envíos a todo el país',
    desc: 'Despachamos por correo y transporte con seguimiento en tiempo real.',
    color: 'text-blue-400',
    bg: 'bg-blue-400/10 border-blue-400/20',
  },
  {
    icon: ShieldCheck,
    title: 'Garantía 12 meses',
    desc: 'Todos nuestros productos tienen garantía local. Sin letra chica.',
    color: 'text-green-400',
    bg: 'bg-green-400/10 border-green-400/20',
  },
  {
    icon: MessageCircle,
    title: 'Soporte por WhatsApp',
    desc: 'Respondemos al instante. Asesoramiento real antes y después de la compra.',
    color: 'text-emerald-400',
    bg: 'bg-emerald-400/10 border-emerald-400/20',
  },
  {
    icon: RotateCcw,
    title: 'Cambios sin drama',
    desc: 'Producto con defecto de fábrica: lo cambiamos o devolvemos el dinero.',
    color: 'text-amber-400',
    bg: 'bg-amber-400/10 border-amber-400/20',
  },
  {
    icon: Star,
    title: 'Productos certificados',
    desc: 'Importamos directamente. Calidad verificada antes del despacho.',
    color: 'text-brand-red',
    bg: 'bg-brand-red/10 border-brand-red/20',
  },
]

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
}
const item = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
}

export default function Benefits() {
  return (
    <section className="py-20 bg-dark-100">
      <div className="section-container">
        <div className="text-center mb-12">
          <p className="text-brand-red text-xs font-semibold uppercase tracking-widest mb-2">
            Por qué elegirnos
          </p>
          <h2 className="section-heading">Comprá con confianza</h2>
          <p className="text-light-muted mt-3 max-w-md mx-auto">
            Más de 3.000 clientes ya confían en SMN IMPORTA2. Estos son los motivos.
          </p>
        </div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-40px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4"
        >
          {benefits.map((b) => {
            const Icon = b.icon
            return (
              <motion.div
                key={b.title}
                variants={item}
                className={`p-5 rounded-2xl border ${b.bg} flex flex-col gap-3`}
              >
                <div className={`w-10 h-10 rounded-xl ${b.bg} border flex items-center justify-center`}>
                  <Icon size={18} className={b.color} />
                </div>
                <div>
                  <h3 className="text-white font-semibold text-sm mb-1">{b.title}</h3>
                  <p className="text-light-subtle text-xs leading-relaxed">{b.desc}</p>
                </div>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
