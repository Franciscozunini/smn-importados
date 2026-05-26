import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, Shield, Star, Zap } from 'lucide-react'

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94], delay },
  }),
}

export default function Hero() {
  return (
    <section className="relative min-h-[92vh] flex items-center overflow-hidden bg-dark">
      {/* Background layers */}
      <div className="absolute inset-0 bg-gradient-to-br from-dark via-dark to-dark-200" />
      <div className="absolute inset-0 bg-gradient-radial from-brand-red/8 via-transparent to-transparent" style={{ backgroundPosition: '80% 50%' }} />

      {/* Decorative grid */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,.5) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,.5) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
        }}
      />

      {/* Red accent blob */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-red/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="section-container relative z-10 w-full py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* ── Left: Copy ─────────────────────────────────────────────────── */}
          <div>
            {/* Badge */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.1}
              className="inline-flex items-center gap-2.5 bg-brand-red/10 border border-brand-red/30 rounded-full px-4 py-2 mb-8"
            >
              <span className="w-2 h-2 bg-brand-red rounded-full animate-pulse" />
              <span className="text-brand-red text-xs font-semibold uppercase tracking-widest">
                Importación directa · Garantía local
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.2}
              className="font-display font-bold text-white leading-[0.95] mb-6"
              style={{ fontSize: 'clamp(3rem, 7vw, 6rem)' }}
            >
              Equipate
              <br />
              <span className="text-gradient-red">diferente.</span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.35}
              className="text-light-muted text-lg leading-relaxed mb-10 max-w-md"
            >
              Tecnología, audio, gaming y hogar al mejor precio. Los productos que querés, con garantía y soporte real.
            </motion.p>

            {/* CTAs */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.5}
              className="flex flex-col sm:flex-row gap-3 mb-12"
            >
              <Link to="/catalogo" className="btn-primary text-base px-7 py-3.5">
                Explorar catálogo <ArrowRight size={18} />
              </Link>
              <Link
                to="/catalogo?tag=ofertas"
                className="btn-secondary text-base px-7 py-3.5"
              >
                🔥 Ver ofertas
              </Link>
            </motion.div>

            {/* Stats */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.65}
              className="flex gap-8 pt-8 border-t border-dark-400"
            >
              {[
                { value: '500+', label: 'Productos' },
                { value: '3k+', label: 'Clientes' },
                { value: '4.9★', label: 'Calificación' },
              ].map(({ value, label }) => (
                <div key={label}>
                  <p className="text-white font-bold text-2xl leading-none mb-1">{value}</p>
                  <p className="text-light-subtle text-xs uppercase tracking-wider">{label}</p>
                </div>
              ))}
            </motion.div>
          </div>

          {/* ── Right: Visual ───────────────────────────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="relative hidden lg:flex items-center justify-center"
          >
            {/* Main product card */}
            <div className="relative">
              <div className="w-[380px] h-[420px] rounded-3xl overflow-hidden border border-dark-400 shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80"
                  alt="Auriculares premium"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark/60 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <div className="flex items-center gap-1 mb-1">
                    {[1,2,3,4,5].map(s => <Star key={s} size={12} className="fill-amber-400 text-amber-400" />)}
                    <span className="text-white/70 text-xs ml-1">(318)</span>
                  </div>
                  <p className="text-white font-semibold">Auriculares Noise Cancel Pro X1</p>
                  <p className="text-brand-red font-bold text-xl mt-0.5">$129.999</p>
                </div>
              </div>

              {/* Floating cards */}
              <motion.div
                animate={{ y: [-6, 6, -6] }}
                transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
                className="absolute -top-6 -right-8 bg-dark-200 border border-dark-400 rounded-2xl p-4 shadow-2xl w-48"
              >
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-7 h-7 rounded-lg bg-green-500/20 flex items-center justify-center">
                    <Shield size={13} className="text-green-400" />
                  </div>
                  <span className="text-white text-xs font-semibold">Garantía incluida</span>
                </div>
                <p className="text-light-subtle text-xs">12 meses en todos los productos</p>
              </motion.div>

              <motion.div
                animate={{ y: [6, -6, 6] }}
                transition={{ repeat: Infinity, duration: 5, ease: 'easeInOut' }}
                className="absolute -bottom-6 -left-8 bg-dark-200 border border-dark-400 rounded-2xl p-4 shadow-2xl w-44"
              >
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-7 h-7 rounded-lg bg-brand-red/20 flex items-center justify-center">
                    <Zap size={13} className="text-brand-red" />
                  </div>
                  <span className="text-white text-xs font-semibold">Envío rápido</span>
                </div>
                <p className="text-light-subtle text-xs">A todo el país</p>
              </motion.div>

              {/* Glow */}
              <div className="absolute inset-0 rounded-3xl shadow-glow-red pointer-events-none" />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
          className="w-5 h-8 border border-dark-500 rounded-full flex items-start justify-center pt-1.5"
        >
          <div className="w-1 h-1.5 bg-brand-red rounded-full" />
        </motion.div>
      </div>
    </section>
  )
}
