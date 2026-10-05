// Everything a visitor can use to reach Thomas lives here.
// Empty string = that channel is hidden on the page (nothing broken, nothing invented).

export const site = {
  name: 'Thomas Beckford',
  url: 'https://tebeck.vercel.app', // TODO: swap for a real domain (e.g. thomasbeckford.co.uk) when bought
  email: 'tebeckford@gmail.com',
  // TODO: UK mobile in international format, digits only, e.g. '447700900123'.
  // Fills the WhatsApp buttons, the click-to-call link and the form's WhatsApp option.
  whatsapp: '',
  // TODO: same number as you want it displayed, e.g. '07700 900123'.
  phoneDisplay: '',
  linkedin: 'https://www.linkedin.com/in/thomas-beckford-07520775/',
  priceFrom: 399, // TODO: confirm
  turnaround: '7 days', // TODO: confirm the turnaround you can actually keep
}

export const waLink = (text: string) =>
  site.whatsapp ? `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}` : ''

export const quoteMessage = "Hi Thomas, I'd like a quote for a website. My business is "
