import { useEffect, useRef, useState, useCallback } from 'react'

// Dispara uma vez quando o elemento entra na tela. const [ref, seen] = useInView()
export function useInView({ threshold = 0.15, rootMargin = '0px 0px -10% 0px', once = true } = {}) {
  const ref = useRef(null)
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setSeen(true); if (once) io.disconnect() }
      else if (!once) setSeen(false)
    }, { threshold, rootMargin })
    io.observe(el)
    return () => io.disconnect()
  }, [threshold, rootMargin, once])
  return [ref, seen]
}

// Conta de 0 até `to` quando `start` vira true
export function useCountUp(to, { start = true, duration = 1400 } = {}) {
  const [v, setV] = useState(0)
  useEffect(() => {
    if (!start) return
    let raf, t0
    const tick = (t) => {
      t0 ??= t
      const p = Math.min(1, (t - t0) / duration)
      setV(to * (1 - Math.pow(1 - p, 3)))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [to, start, duration])
  return v
}

export function useMediaQuery(query) {
  const [m, setM] = useState(() => typeof window !== 'undefined' && window.matchMedia(query).matches)
  useEffect(() => {
    const mq = window.matchMedia(query)
    const on = () => setM(mq.matches)
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [query])
  return m
}

// Trava o scroll do body (modais/menus)
export function useScrollLock(locked) {
  useEffect(() => {
    if (!locked) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = prev }
  }, [locked])
}

// Fecha ao clicar fora (dropdowns)
export function useClickOutside(ref, onOutside) {
  useEffect(() => {
    const on = (e) => { if (ref.current && !ref.current.contains(e.target)) onOutside() }
    document.addEventListener('pointerdown', on)
    return () => document.removeEventListener('pointerdown', on)
  }, [ref, onOutside])
}

// Tecla ESC
export function useEscape(onEsc, active = true) {
  useEffect(() => {
    if (!active) return
    const on = (e) => e.key === 'Escape' && onEsc()
    window.addEventListener('keydown', on)
    return () => window.removeEventListener('keydown', on)
  }, [onEsc, active])
}

export function useScrollY() {
  const [y, setY] = useState(0)
  useEffect(() => {
    const on = () => setY(window.scrollY)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  return y
}

// useState que persiste no localStorage (com try/catch)
export function useLocalStorage(key, initial) {
  const [v, setV] = useState(() => {
    try { const s = localStorage.getItem(key); return s != null ? JSON.parse(s) : initial } catch { return initial }
  })
  const set = useCallback((nv) => {
    setV((old) => {
      const val = typeof nv === 'function' ? nv(old) : nv
      try { localStorage.setItem(key, JSON.stringify(val)) } catch { /* sem storage */ }
      return val
    })
  }, [key])
  return [v, set]
}

// true se a pessoa pediu menos animação no sistema
export function useReducedMotion() {
  return useMediaQuery('(prefers-reduced-motion: reduce)')
}

// Índice que gira sozinho (palavras trocando, depoimentos, banners). Para se reduced motion.
// const i = useCycle(words.length, 2200)
export function useCycle(length, ms = 2500, { paused = false } = {}) {
  const [i, setI] = useState(0)
  const reduce = useReducedMotion()
  useEffect(() => {
    if (paused || reduce || length < 2) return
    const t = setInterval(() => setI((n) => (n + 1) % length), ms)
    return () => clearInterval(t)
  }, [length, ms, paused, reduce])
  return i
}

// Escuta um evento disparado com emit() (ver utils). Ex.: o botão flutuante de WhatsApp
// pega a mensagem do plano escolhido: useEvent('wa-message', (msg) => setMsg(msg))
export function useEvent(name, handler) {
  const ref = useRef(handler)
  ref.current = handler
  useEffect(() => {
    const on = (e) => ref.current(e.detail)
    window.addEventListener(name, on)
    return () => window.removeEventListener(name, on)
  }, [name])
}
