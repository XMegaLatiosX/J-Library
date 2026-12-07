import { useRef, useState, useEffect, Children, useCallback } from 'react'
import { cn } from '../utils'
import Icon from '../icons'
import { useMediaQuery } from '../hooks'

// Arrastar com o mouse em qualquer faixa com overflow-x (no toque já é nativo)
function useDragScroll(ref) {
  const st = useRef({ down: false, x: 0, left: 0, moved: false })
  const [dragging, setDragging] = useState(false)
  const onPointerDown = (e) => {
    if (e.pointerType !== 'mouse') return
    st.current = { down: true, x: e.clientX, left: ref.current.scrollLeft, moved: false }
  }
  const onPointerMove = (e) => {
    const s = st.current
    if (!s.down) return
    const dx = e.clientX - s.x
    if (Math.abs(dx) > 5 && !s.moved) { s.moved = true; setDragging(true); ref.current.setPointerCapture(e.pointerId) }
    if (s.moved) ref.current.scrollLeft = s.left - dx
  }
  const end = () => { st.current.down = false; setDragging(false) }
  // se arrastou, cancela o clique nos itens
  const onClickCapture = (e) => { if (st.current.moved) { e.preventDefault(); e.stopPropagation(); st.current.moved = false } }
  return { dragging, handlers: { onPointerDown, onPointerMove, onPointerUp: end, onPointerCancel: end, onClickCapture } }
}

/**
 * Carrossel com scroll-snap: arrasta no celular E no mouse, setas, bolinhas e autoplay.
 * <Carousel itemClass="w-[80%] sm:w-[45%] lg:w-[31%]" autoplay={4000}>{cards}</Carousel>
 */
export default function Carousel({ children, itemClass = 'w-[85%] sm:w-[48%] lg:w-[32%]', autoplay = 0, arrows = true, dots = true, gap = 'gap-4' }) {
  const track = useRef(null)
  const items = Children.toArray(children)
  const [idx, setIdx] = useState(0)
  const [edge, setEdge] = useState({ start: true, end: false })
  const [paused, setPaused] = useState(false)
  const { dragging, handlers } = useDragScroll(track)

  const onScroll = () => {
    const el = track.current
    const kids = [...el.children]
    const i = kids.reduce((best, k, n) => Math.abs(k.offsetLeft - kids[0].offsetLeft - el.scrollLeft) < Math.abs(kids[best].offsetLeft - kids[0].offsetLeft - el.scrollLeft) ? n : best, 0)
    setIdx(i)
    setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 8 })
  }
  const go = (i) => {
    const el = track.current
    const k = el.children[Math.max(0, Math.min(items.length - 1, i))]
    k && el.scrollTo({ left: k.offsetLeft - el.children[0].offsetLeft, behavior: 'smooth' })
  }
  useEffect(() => { onScroll() }, [])
  useEffect(() => {
    if (!autoplay || paused) return
    const t = setInterval(() => go(edge.end ? 0 : idx + 1), autoplay)
    return () => clearInterval(t)
  })

  return (
    <div className="relative" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div ref={track} onScroll={onScroll} {...handlers}
        className={cn('no-scrollbar flex overflow-x-auto pb-2 select-none', gap, dragging ? 'cursor-grabbing' : 'cursor-grab snap-x snap-mandatory scroll-smooth')}>
        {items.map((c, i) => <div key={i} className={cn('shrink-0 snap-start [&_img]:pointer-events-none', itemClass)}>{c}</div>)}
      </div>
      {arrows && (
        <>
          <button onClick={() => go(idx - 1)} disabled={edge.start} aria-label="Anterior" className="absolute -left-3 top-1/2 hidden -translate-y-1/2 cursor-pointer rounded-full border border-line bg-surface p-2.5 shadow-lg transition hover:text-brand disabled:opacity-0 md:block"><Icon name="chevronLeft" /></button>
          <button onClick={() => go(idx + 1)} disabled={edge.end} aria-label="Próximo" className="absolute -right-3 top-1/2 hidden -translate-y-1/2 cursor-pointer rounded-full border border-line bg-surface p-2.5 shadow-lg transition hover:text-brand disabled:opacity-0 md:block"><Icon name="chevronRight" /></button>
        </>
      )}
      {dots && (
        <div className="mt-4 flex justify-center gap-1.5">
          {items.map((_, i) => <button key={i} onClick={() => go(i)} aria-label={`Ir para ${i + 1}`} className={cn('h-2 cursor-pointer rounded-full transition-all', i === idx ? 'w-6 bg-brand' : 'w-2 bg-line')} />)}
        </div>
      )}
    </div>
  )
}

/**
 * Slider de 1 por vez, largura total (banner/hero). effect: "slide" | "fade" | "zoom"
 * slides: [{src, title?, text?}]  — barras de progresso do autoplay, swipe e arrastar.
 */
export function Slider({ slides, effect = 'slide', autoplay = 5000, className = 'aspect-[16/9] md:aspect-[21/9]' }) {
  const [i, setI] = useState(0)
  const [paused, setPaused] = useState(false)
  const n = slides.length
  const go = useCallback((k) => setI((k + n) % n), [n])
  useEffect(() => {
    if (!autoplay || paused) return
    const t = setTimeout(() => go(i + 1), autoplay)
    return () => clearTimeout(t)
  }, [i, paused, autoplay, go])
  const x0 = useRef(null)
  return (
    <div className={cn('group relative overflow-hidden rounded-3xl bg-ink select-none', className)}
      onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
      onPointerDown={(e) => (x0.current = e.clientX)}
      onPointerUp={(e) => { if (x0.current == null) return; const dx = e.clientX - x0.current; if (Math.abs(dx) > 50) go(i + (dx < 0 ? 1 : -1)); x0.current = null }}>
      <style>{'@keyframes slider-bar{from{transform:scaleX(0)}to{transform:scaleX(1)}}'}</style>
      {effect === 'slide' ? (
        <div className="flex h-full transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)]" style={{ transform: `translateX(-${i * 100}%)` }}>
          {slides.map((s, k) => <img key={k} src={s.src} alt={s.title ?? ''} draggable={false} className="h-full w-full shrink-0 object-cover" />)}
        </div>
      ) : slides.map((s, k) => (
        <img key={k} src={s.src} alt={s.title ?? ''} draggable={false}
          className={cn('absolute inset-0 size-full object-cover transition-all duration-1000', k === i ? 'opacity-100' : 'opacity-0', effect === 'zoom' && (k === i ? 'scale-100' : 'scale-110'))} />
      ))}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
      {slides[i].title && (
        <div key={i} className="enter absolute bottom-14 left-6 right-6 text-white md:left-10">
          <h3 className="font-display text-2xl font-bold md:text-4xl">{slides[i].title}</h3>
          {slides[i].text && <p className="mt-1 max-w-lg text-white/80">{slides[i].text}</p>}
        </div>
      )}
      <button onClick={() => go(i - 1)} aria-label="Anterior" className="absolute left-3 top-1/2 -translate-y-1/2 cursor-pointer rounded-full bg-white/15 p-2.5 text-white opacity-0 backdrop-blur transition group-hover:opacity-100 hover:bg-white/30"><Icon name="chevronLeft" /></button>
      <button onClick={() => go(i + 1)} aria-label="Próximo" className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer rounded-full bg-white/15 p-2.5 text-white opacity-0 backdrop-blur transition group-hover:opacity-100 hover:bg-white/30"><Icon name="chevronRight" /></button>
      <div className="absolute bottom-5 left-6 right-6 flex gap-1.5 md:left-10">
        {slides.map((_, k) => (
          <button key={k} onClick={() => go(k)} aria-label={`Slide ${k + 1}`} className="h-1 flex-1 cursor-pointer overflow-hidden rounded-full bg-white/30">
            <span className={cn('block h-full origin-left bg-white', k < i && 'scale-x-100', k > i && 'scale-x-0')}
              style={k === i ? { animation: autoplay ? `slider-bar ${autoplay}ms linear both` : 'none', animationPlayState: paused ? 'paused' : 'running', transform: autoplay ? undefined : 'scaleX(1)' } : undefined} />
          </button>
        ))}
      </div>
    </div>
  )
}

/** Carrossel com o item do meio em destaque (os lados menores e apagados). */
export function CenterCarousel({ items, render }) {
  const [i, setI] = useState(Math.floor(items.length / 2))
  return (
    <div className="relative overflow-hidden py-6">
      <div className="flex items-center justify-center" style={{ perspective: 1200 }}>
        {items.map((it, k) => {
          const d = k - i
          if (Math.abs(d) > 2) return null
          return (
            <button key={k} onClick={() => setI(k)} className="absolute w-[58%] cursor-pointer transition-all duration-500 ease-[cubic-bezier(.16,1,.3,1)] sm:w-[40%]"
              style={{ transform: `translateX(${d * 62}%) scale(${1 - Math.abs(d) * 0.18}) rotateY(${d * -18}deg)`, zIndex: 10 - Math.abs(d), opacity: 1 - Math.abs(d) * 0.35 }}>
              {render(it, k === i)}
            </button>
          )
        })}
        <div className="invisible w-[58%] sm:w-[40%]">{render(items[0], false)}</div>
      </div>
      <div className="mt-6 flex justify-center gap-2">
        <button onClick={() => setI(Math.max(0, i - 1))} aria-label="Anterior" className="cursor-pointer rounded-full border border-line bg-surface p-2.5 hover:text-brand"><Icon name="chevronLeft" /></button>
        <button onClick={() => setI(Math.min(items.length - 1, i + 1))} aria-label="Próximo" className="cursor-pointer rounded-full border border-line bg-surface p-2.5 hover:text-brand"><Icon name="chevronRight" /></button>
      </div>
    </div>
  )
}

/** Imagem grande + miniaturas embaixo (estilo página de produto). */
export function ThumbCarousel({ images }) {
  const [i, setI] = useState(0)
  return (
    <div>
      <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-brand-soft">
        {images.map((src, k) => <img key={k} src={src} alt="" className={cn('absolute inset-0 size-full object-cover transition-opacity duration-500', k === i ? 'opacity-100' : 'opacity-0')} />)}
        <span className="absolute bottom-3 right-3 rounded-full bg-black/50 px-3 py-1 text-xs font-semibold text-white">{i + 1}/{images.length}</span>
      </div>
      <div className="no-scrollbar mt-3 flex gap-2 overflow-x-auto">
        {images.map((src, k) => (
          <button key={k} onClick={() => setI(k)} className={cn('aspect-square w-20 shrink-0 cursor-pointer overflow-hidden rounded-xl ring-2 transition', k === i ? 'ring-brand' : 'opacity-60 ring-transparent hover:opacity-100')}>
            <img src={src} alt="" className="size-full object-cover" />
          </button>
        ))}
      </div>
    </div>
  )
}

/**
 * Carrossel infinito: depois do último vem o primeiro, sem voltar rebobinando.
 * perView: número fixo ou {base, sm, lg}. Arrasta (mouse e toque), setas, bolinhas e autoplay (pausa no hover).
 * <InfiniteCarousel perView={{ base: 1, sm: 2, lg: 3 }} autoplay={3000}>{cards}</InfiniteCarousel>
 */
export function InfiniteCarousel({ children, perView = { base: 1, sm: 2, lg: 3 }, gap = 16, autoplay = 0, arrows = true, dots = true, duration = 500 }) {
  const items = Children.toArray(children)
  const n = items.length
  const sm = useMediaQuery('(min-width: 640px)')
  const lg = useMediaQuery('(min-width: 1024px)')
  const pv = typeof perView === 'number' ? perView : (lg ? perView.lg : sm ? perView.sm : perView.base) ?? 1
  // 3 cópias: começa na do meio e, quando sai dela, pula sem animação pro item igual no meio
  const [i, setI] = useState(n)
  const [anim, setAnim] = useState(true)
  const [dx, setDx] = useState(0)
  const [paused, setPaused] = useState(false)
  const busy = useRef(false)
  const drag = useRef(null)

  const go = useCallback((d) => {
    if (busy.current) return
    busy.current = true
    setAnim(true)
    setI((x) => x + d)
  }, [])
  const onEnd = (e) => {
    if (e.target !== e.currentTarget) return
    busy.current = false
    if (i < n || i >= 2 * n) { setAnim(false); setI((x) => (((x - n) % n) + n) % n + n) }
  }
  // religa a animação no frame seguinte ao pulo
  useEffect(() => {
    if (anim) return
    const r = requestAnimationFrame(() => requestAnimationFrame(() => setAnim(true)))
    return () => cancelAnimationFrame(r)
  }, [anim])
  useEffect(() => {
    if (!autoplay || paused) return
    const t = setInterval(() => go(1), autoplay)
    return () => clearInterval(t)
  }, [autoplay, paused, go])

  const down = (e) => { drag.current = { x: e.clientX, moved: false }; e.currentTarget.setPointerCapture(e.pointerId) }
  const move = (e) => {
    if (!drag.current) return
    const d = e.clientX - drag.current.x
    if (Math.abs(d) > 5) drag.current.moved = true
    setAnim(false); setDx(d)
  }
  const up = () => {
    if (!drag.current) return
    const d = dx
    drag.current = null
    setAnim(true); setDx(0)
    if (Math.abs(d) > 50) { busy.current = false; go(d < 0 ? 1 : -1) }
  }
  const active = (((i - n) % n) + n) % n
  const list = [...items, ...items, ...items]

  return (
    <div className="relative" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="overflow-hidden">
        <div onTransitionEnd={onEnd} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}
          onClickCapture={(e) => { if (drag.current?.moved) { e.preventDefault(); e.stopPropagation() } }}
          className={cn('flex touch-pan-y select-none', drag.current ? 'cursor-grabbing' : 'cursor-grab')}
          style={{
            gap,
            transform: `translateX(calc(${-i} * (100% + ${gap}px) / ${pv} + ${dx}px))`,
            transition: anim && !dx ? `transform ${duration}ms cubic-bezier(.16,1,.3,1)` : 'none',
          }}>
          {list.map((c, k) => (
            <div key={k} aria-hidden={k < n || k >= 2 * n} className="shrink-0 [&_img]:pointer-events-none" style={{ width: `calc((100% - ${gap * (pv - 1)}px) / ${pv})` }}>{c}</div>
          ))}
        </div>
      </div>
      {arrows && (
        <>
          <button onClick={() => go(-1)} aria-label="Anterior" className="absolute -left-3 top-1/2 hidden -translate-y-1/2 cursor-pointer rounded-full border border-line bg-surface p-2.5 shadow-lg transition hover:text-brand md:block"><Icon name="chevronLeft" /></button>
          <button onClick={() => go(1)} aria-label="Próximo" className="absolute -right-3 top-1/2 hidden -translate-y-1/2 cursor-pointer rounded-full border border-line bg-surface p-2.5 shadow-lg transition hover:text-brand md:block"><Icon name="chevronRight" /></button>
        </>
      )}
      {dots && (
        <div className="mt-4 flex justify-center gap-1.5">
          {items.map((_, k) => <button key={k} onClick={() => { busy.current = false; setAnim(true); setI(n + k) }} aria-label={`Ir para ${k + 1}`} className={cn('h-2 cursor-pointer rounded-full transition-all', k === active ? 'w-6 bg-brand' : 'w-2 bg-line')} />)}
        </div>
      )}
    </div>
  )
}
