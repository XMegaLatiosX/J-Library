import { useRef, useState } from 'react'

/**
 * Comparador antes/depois arrastável (mouse, toque e setas do teclado).
 * <BeforeAfter before={url} after={url} labels={['Antes','Depois']} />
 */
export default function BeforeAfter({ before, after, labels = ['Antes', 'Depois'], ratio = 'aspect-[4/3]' }) {
  const box = useRef(null)
  const [pos, setPos] = useState(50)
  const move = (clientX) => {
    const r = box.current.getBoundingClientRect()
    setPos(Math.min(100, Math.max(0, ((clientX - r.left) / r.width) * 100)))
  }
  const down = (e) => {
    e.currentTarget.setPointerCapture(e.pointerId)
    move(e.clientX)
  }
  return (
    <div ref={box} className={`relative select-none overflow-hidden rounded-2xl touch-pan-y ${ratio}`}
      onPointerDown={down} onPointerMove={(e) => e.buttons && move(e.clientX)}>
      <img src={after} alt={labels[1]} draggable={false} className="pointer-events-none absolute inset-0 size-full object-cover" />
      <img src={before} alt={labels[0]} draggable={false} className="pointer-events-none absolute inset-0 size-full object-cover" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }} />
      <span className="absolute left-3 top-3 rounded-full bg-black/55 px-3 py-1 text-xs font-semibold text-white">{labels[0]}</span>
      <span className="absolute right-3 top-3 rounded-full bg-black/55 px-3 py-1 text-xs font-semibold text-white">{labels[1]}</span>
      <div className="pointer-events-none absolute inset-y-0 w-0.5 bg-white" style={{ left: `${pos}%` }}>
        <span className="absolute top-1/2 left-1/2 grid size-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-ink shadow-lg">⇆</span>
      </div>
      <input type="range" min="0" max="100" value={pos} onChange={(e) => setPos(+e.target.value)} aria-label="Comparar antes e depois" className="absolute inset-0 opacity-0 pointer-events-none" />
    </div>
  )
}
