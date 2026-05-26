import { Link } from 'react-router-dom'
import { Mail, ArrowUpRight } from 'lucide-react'
import { categories } from '../../data/categories'
import { WHATSAPP_NUMBER, INSTAGRAM_URL } from '../../config'

const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
)

const WhatsAppIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
)

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-dark-100 border-t border-dark-400 mt-auto">
      {/* CTA Band */}
      <div className="bg-gradient-to-r from-brand-red-dark via-brand-red to-brand-red-light">
        <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <p className="text-white font-display font-bold text-xl">
              ¿Tenés dudas? Escribinos
            </p>
            <p className="text-white/80 text-sm">
              Respondemos por WhatsApp al instante
            </p>
          </div>
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Hola, quiero consultar sobre sus productos.')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-white text-brand-red font-semibold px-5 py-2.5 rounded-xl hover:bg-light-100 transition-colors flex-shrink-0"
          >
            <WhatsAppIcon />
            Chatear ahora
          </a>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-6 py-14">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex flex-col mb-4">
              <span className="text-white font-black text-2xl tracking-[0.12em] leading-none">SMN</span>
              <span className="text-brand-red font-light text-[10px] tracking-[0.45em] leading-none mt-0.5">IMPORTA2</span>
            </div>
            <p className="text-light-subtle text-sm leading-relaxed mb-5">
              Importadora multirubro con más de 500 productos de tecnología, audio, gaming, hogar y más. Garantía local en todos nuestros productos.
            </p>
            <div className="flex gap-3">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-xl bg-dark-300 hover:bg-brand-red flex items-center justify-center transition-colors group"
              >
                <InstagramIcon />
              </a>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-xl bg-dark-300 hover:bg-green-600 flex items-center justify-center transition-colors group"
              >
                <span className="text-light-muted group-hover:text-white transition-colors">
                  <WhatsAppIcon />
                </span>
              </a>
              <a
                href="mailto:contacto@smnimporta2.com"
                className="w-9 h-9 rounded-xl bg-dark-300 hover:bg-brand-red flex items-center justify-center transition-colors group"
              >
                <Mail size={16} className="text-light-muted group-hover:text-white transition-colors" />
              </a>
            </div>
          </div>

          {/* Categorías */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Categorías</h4>
            <ul className="space-y-2.5">
              {categories.map((cat) => (
                <li key={cat.id}>
                  <Link
                    to={`/catalogo?categoria=${cat.slug}`}
                    className="text-light-subtle text-sm hover:text-brand-red transition-colors flex items-center gap-1 group"
                  >
                    {cat.name}
                    <ArrowUpRight size={11} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Links útiles */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Tienda</h4>
            <ul className="space-y-2.5">
              {[
                { label: 'Todo el catálogo', to: '/catalogo' },
                { label: 'Ofertas', to: '/catalogo?tag=ofertas' },
                { label: 'Novedades', to: '/catalogo?tag=nuevo' },
                { label: 'Más vendidos', to: '/catalogo?tag=bestseller' },
                { label: 'Mis favoritos', to: '/favoritos' },
              ].map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-light-subtle text-sm hover:text-brand-red transition-colors flex items-center gap-1 group"
                  >
                    {link.label}
                    <ArrowUpRight size={11} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contacto */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Contacto</h4>
            <ul className="space-y-3">
              <li>
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2 text-light-subtle text-sm hover:text-green-400 transition-colors"
                >
                  <WhatsAppIcon />
                  <span>WhatsApp<br />Respuesta inmediata</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:contacto@smnimporta2.com"
                  className="flex items-center gap-2 text-light-subtle text-sm hover:text-brand-red transition-colors"
                >
                  <Mail size={14} />
                  contacto@smnimporta2.com
                </a>
              </li>
            </ul>

            <div className="mt-5 pt-5 border-t border-dark-400">
              <p className="text-light-subtle text-xs mb-1">Comprá con confianza</p>
              <div className="flex flex-wrap gap-2 mt-2">
                {['🔒 Pago seguro', '✅ Garantía', '🚚 Envíos'].map((t) => (
                  <span key={t} className="text-xs bg-dark-300 text-light-muted px-2 py-1 rounded-lg">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-dark-400">
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-light-subtle text-xs">
            © {year} SMN IMPORTA2. Todos los derechos reservados.
          </p>
          <div className="flex gap-4">
            <Link to="/terminos" className="text-light-subtle text-xs hover:text-white transition-colors">
              Términos y condiciones
            </Link>
            <Link to="/privacidad" className="text-light-subtle text-xs hover:text-white transition-colors">
              Privacidad
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
