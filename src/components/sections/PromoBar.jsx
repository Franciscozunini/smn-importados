const items = [
  '🚀 Envíos a todo el país',
  '✅ Garantía 12 meses en todos los productos',
  '💬 Soporte por WhatsApp',
  '🔒 Compra 100% segura',
  '🎁 Regalos y sorpresas en pedidos +$100.000',
  '📦 Embalaje protegido anti-golpes',
]

// Duplicar para loop continuo
const marqueeItems = [...items, ...items]

export default function PromoBar() {
  return (
    <div className="bg-dark-300 border-b border-dark-400 overflow-hidden">
      <div
        className="flex whitespace-nowrap animate-marquee"
        style={{ width: 'max-content' }}
      >
        {marqueeItems.map((item, i) => (
          <span key={i} className="inline-flex items-center gap-6 px-8 py-2.5 text-xs font-medium text-light-muted">
            {item}
            <span className="w-1 h-1 rounded-full bg-dark-600 flex-shrink-0" />
          </span>
        ))}
      </div>
    </div>
  )
}
