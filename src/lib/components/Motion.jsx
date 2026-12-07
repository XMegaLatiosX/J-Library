import { useEffect, useRef, useState, Children } from 'react'
import { useInView } from '../hooks'
import { cn } from '../utils'

/**
 * Aparece ao entrar na tela. Com stagger, cada filho entra um pouco depois.
 * from: "up" (padrão) | "down" | "left" | "right" | "zoom" | "blur"
 * <Reveal from="left" stagger={90}>{cards}</Reveal>
 */
export function Reveal({ children, stagger = 0, delay = 0, from, as: Tag = 'div', className }) {
  const [ref, seen] = useInView()
  const dir = from && from !== 'up' ? from : undefined
  if (!stagger) return <Tag ref={ref} data-from={dir} className={cn('reveal', seen && 'in', className)} style={{ '--d': `${delay}ms` }}>{children}</Tag>
  return (
    <Tag ref={ref} className={className}>
      {Children.map(children, (c, i) => <div data-from={dir} className={cn('reveal', seen && 'in')} style={{ '--d': `${delay + i * stagger}ms` }}>{c}</div>)}
    </Tag>
  )
}

/** Fica flutuando devagar (sobe e desce). Varie `delay` pra vários não andarem juntos. */
export function Float({ children, delay = 0, duration = 4, distance = 12, className }) {
  return (
    <div className={cn('animate-float', className)} style={{ animationDelay: `${delay}s`, animationDuration: `${duration}s`, '--fd': `${distance}px` }}>
      {children}
    </div>
  )
}

/**
 * Conteúdo que rola sozinho de cima a baixo e volta (print de site dentro de um aparelho).
 * Passe `src` (print comprido) ou children. hover=true: só rola ao passar o mouse.
 */
export function AutoScroll({ src, children, speed = 40, hover = false, className }) {
  const box = useRef(null)
  const inner = useRef(null)
  const [dist, setDist] = useState(0)
  useEffect(() => {
    const calc = () => box.current && inner.current && setDist(Math.max(0, inner.current.scrollHeight - box.current.clientHeight))
    calc()
    const ro = new ResizeObserver(calc)
    inner.current && ro.observe(inner.current)
    return () => ro.disconnect()
  }, [])
  const dur = Math.max(4, dist / speed)
  return (
    <div ref={box} className={cn('group relative h-full overflow-hidden', className)}>
      <style>{'@keyframes autoscroll{0%,8%{transform:translateY(0)}46%,54%{transform:translateY(var(--dist))}92%,100%{transform:translateY(0)}}'}</style>
      <div ref={inner}
        className={cn(hover ? 'transition-transform ease-in-out group-hover:[transform:translateY(var(--dist))]' : '')}
        style={{ '--dist': `-${dist}px`, ...(hover ? { transitionDuration: `${dur / 2}s` } : { animation: dist ? `autoscroll ${dur * 2}s ease-in-out infinite` : 'none' }) }}>
        {src ? <img src={src} alt="" className="block w-full" draggable={false} /> : children}
      </div>
    </div>
  )
}

/** Moldura de aparelho. type: "phone" | "laptop" | "browser" */
export function DeviceFrame({ type = 'phone', children, className }) {
  if (type === 'phone')
    return (
      <div className={cn('relative mx-auto aspect-[9/19] w-56 rounded-[2.6rem] border-[10px] border-ink bg-ink shadow-2xl', className)}>
        <span className="absolute left-1/2 top-2 z-10 h-5 w-20 -translate-x-1/2 rounded-full bg-ink" />
        <div className="size-full overflow-hidden rounded-[2rem] bg-surface">{children}</div>
      </div>
    )
  if (type === 'laptop')
    return (
      <div className={cn('mx-auto w-full max-w-xl', className)}>
        <div className="aspect-[16/10] rounded-t-2xl border-[10px] border-b-[14px] border-ink bg-ink"><div className="size-full overflow-hidden rounded-md bg-surface">{children}</div></div>
        <div className="relative mx-[-6%] h-4 rounded-b-2xl bg-gradient-to-b from-[#c9d1dc] to-[#9aa4b2]"><span className="absolute left-1/2 top-0 h-1.5 w-20 -translate-x-1/2 rounded-b-lg bg-[#7d8694]" /></div>
      </div>
    )
  return (
    <div className={cn('overflow-hidden rounded-2xl border border-line bg-surface shadow-2xl', className)}>
      <div className="flex items-center gap-1.5 border-b border-line bg-bg px-4 py-2.5">
        <span className="size-3 rounded-full bg-[#ff5f57]" /><span className="size-3 rounded-full bg-[#febc2e]" /><span className="size-3 rounded-full bg-[#28c840]" />
        <span className="ml-3 h-6 flex-1 rounded-md bg-surface" />
      </div>
      <div className="aspect-[16/10]">{children}</div>
    </div>
  )
}

/** Card que inclina seguindo o mouse (efeito 3D) */
export function TiltCard({ children, max = 10, className }) {
  const ref = useRef(null)
  const [t, setT] = useState('')
  const move = (e) => {
    const r = ref.current.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    setT(`perspective(800px) rotateX(${-y * max}deg) rotateY(${x * max}deg) scale(1.02)`)
  }
  return (
    <div ref={ref} onPointerMove={move} onPointerLeave={() => setT('')} className={cn('transition-transform duration-200 ease-out will-change-transform', className)} style={{ transform: t }}>
      {children}
    </div>
  )
}

/** Texto digitando e apagando entre palavras. <TypingText words={['sites','lojas']} /> */
export function TypingText({ words, speed = 70, pause = 1400, className }) {
  const [i, setI] = useState(0)
  const [txt, setTxt] = useState('')
  const [del, setDel] = useState(false)
  useEffect(() => {
    const w = words[i % words.length]
    const t = setTimeout(() => {
      if (!del && txt === w) return setDel(true)
      if (del && !txt) { setDel(false); return setI(i + 1) }
      setTxt(del ? w.slice(0, txt.length - 1) : w.slice(0, txt.length + 1))
    }, !del && txt === w ? pause : del ? speed / 2 : speed)
    return () => clearTimeout(t)
  }, [txt, del, i, words, speed, pause])
  return <span className={className}>{txt}<span className="ml-0.5 inline-block w-[2px] animate-pulse bg-current">&nbsp;</span></span>
}

/** Fundo que se move devagar ao rolar (parallax simples) */
export function Parallax({ src, speed = 0.3, className, children }) {
  const ref = useRef(null)
  const [off, setOff] = useState(0)
  useEffect(() => {
    const on = () => { const r = ref.current?.getBoundingClientRect(); if (r) setOff(-r.top * speed) }
    on(); window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [speed])
  return (
    <div ref={ref} className={cn('relative overflow-hidden', className)}>
      <img src={src} alt="" aria-hidden className="absolute inset-x-0 -top-1/4 h-[150%] w-full object-cover" style={{ transform: `translateY(${off}px)` }} />
      <div className="relative">{children}</div>
    </div>
  )
}
