// Junta classes ignorando falsy: cn('a', cond && 'b')
export const cn = (...c) => c.filter(Boolean).join(' ')

// Link de WhatsApp com texto pronto. Número só com dígitos (ex.: 5519999999999)
export const waLink = (phone, text = '') =>
  `https://wa.me/${String(phone).replace(/\D/g, '')}${text ? `?text=${encodeURIComponent(text)}` : ''}`

// Dinheiro: money(1500) → "R$ 1.500,00" | money(4500, 'ZAR', 'en-ZA')
export const money = (v, currency = 'BRL', locale = 'pt-BR') =>
  new Intl.NumberFormat(locale, { style: 'currency', currency }).format(v)

// Imagem do Unsplash pelo id da foto
export const unsplash = (id, w = 1200, q = 70) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=${q}`

// Hash simples e estável (útil pra "aleatório" fixo, ex.: horários ocupados)
export const hash = (s) => [...String(s)].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7)

export const clamp = (n, min, max) => Math.min(max, Math.max(min, n))

// "Recado" entre componentes sem prop drilling: emit('book-treatment', 'limpeza')
// e do outro lado useEvent('book-treatment', (id) => ...)
export const emit = (name, detail) => window.dispatchEvent(new CustomEvent(name, { detail }))

// Rola suave até uma seção (respeita scroll-mt do elemento). scrollToId('agendar')
export const scrollToId = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
