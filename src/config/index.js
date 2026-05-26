export const WHATSAPP_NUMBER = '5491112345678'
export const COMPANY_NAME = 'SMN IMPORTA2'
export const INSTAGRAM_URL = 'https://instagram.com/smnimporta2'

export const formatPrice = (price) =>
  new Intl.NumberFormat('es-AR', {
    style: 'currency',
    currency: 'ARS',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price)

export const generateWhatsAppLink = (cartItems, formData, total) => {
  const lines = cartItems
    .map(
      (item) =>
        `• ${item.name} x${item.quantity} — ${formatPrice(item.price * item.quantity)}`
    )
    .join('\n')

  const msg =
    `¡Hola! Quiero realizar el siguiente pedido 🛍️\n\n` +
    `*PRODUCTOS:*\n${lines}\n\n` +
    `*TOTAL ESTIMADO: ${formatPrice(total)}*\n\n` +
    `*MIS DATOS:*\n` +
    `• Nombre: ${formData.name}\n` +
    `• Teléfono: ${formData.phone}\n` +
    (formData.email ? `• Email: ${formData.email}\n` : '') +
    `• Provincia: ${formData.province}\n` +
    `• Ciudad: ${formData.city}\n` +
    `• Dirección: ${formData.address}\n` +
    (formData.notes ? `• Notas: ${formData.notes}\n` : '') +
    `\n¡Aguardo su respuesta para coordinar el envío. ¡Gracias!`

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`
}
