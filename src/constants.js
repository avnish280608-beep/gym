// Gym contact constants
export const GYM_PHONE = '08005554782'
export const GYM_PHONE_DISPLAY = '0800 555 4782'
export const GYM_WHATSAPP = '918005554782' // country code 91 + number without leading 0

/**
 * Build a wa.me URL with an optional pre-filled message.
 * @param {string} message - plain-text message (will be URI-encoded)
 */
export function whatsappUrl(message = '') {
  const base = `https://wa.me/${GYM_WHATSAPP}`
  return message ? `${base}?text=${encodeURIComponent(message)}` : base
}
