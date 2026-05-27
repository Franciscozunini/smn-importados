export const WHATSAPP_NUMBER = '5491122602753'
export const COMPANY_NAME = 'SMN IMPORTA2'
export const INSTAGRAM_URL = 'https://instagram.com/smnimporta2'

export const formatPrice = (price) =>
  new Intl.NumberFormat('es-AR', {
    style: 'currency',
    currency: 'ARS',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price)

export const generateWhatsAppLink = (cartItems, total) => {
  const lines = cartItems
    .map(
      (item) =>
        `• ${item.name} x${item.quantity} — ${formatPrice(item.price * item.quantity)}`
    )
    .join('\n')

  const msg =
    `Hola, quiero consultar por este pedido:\n\n` +
    `${lines}\n\n` +
    `*Total estimado: ${formatPrice(total)}*`

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`
}
