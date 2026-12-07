import { useState, useRef, useCallback } from 'react'
import { cn } from '../utils'
import { useClickOutside, useEscape } from '../hooks'
import Icon from '../icons'

/**
 * Menu suspenso. items: [{label, onClick, icon?, danger?}]
 * animation: "unfold" (desdobra do botão, itens saindo em sequência) | "pop" | "slide" (itens deslizam da lateral)
 * <Dropdown label="Opções" items={[...]} align="left|right" animation="unfold" />
 */
export default function Dropdown({ label, items, align = 'left', animation = 'unfold', trigger }) {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)
  const close = useCallback(() => setOpen(false), [])
  useClickOutside(ref, close)
  useEscape(close, open)
  const menuAnim = {
    unfold: 'origin-top animate-[unfold_320ms_cubic-bezier(.16,1,.3,1)_both]',
    pop: 'animate-pop-in',
    slide: 'animate-fade-in',
  }[animation]
  const itemAnim = {
    unfold: 'animate-drop',
    pop: '',
    slide: 'animate-[item-slide_380ms_cubic-bezier(.16,1,.3,1)_both]',
  }[animation]
  return (
    <div ref={ref} className="relative inline-block">
      <style>{`
        @keyframes unfold { from { opacity: 0; transform: scaleY(.3) translateY(-10px) } to { opacity: 1; transform: none } }
        @keyframes item-slide { from { opacity: 0; transform: translateX(-14px) } to { opacity: 1; transform: none } }
      `}</style>
      {trigger ? trigger({ open, toggle: () => setOpen(!open) }) : (
        <button onClick={() => setOpen(!open)} aria-expanded={open} aria-haspopup="menu" className={cn('inline-flex h-11 cursor-pointer items-center gap-2 rounded-full border bg-surface px-4 font-semibold transition', open ? 'border-brand text-brand' : 'border-line hover:border-brand')}>
          {label}<Icon name="chevronDown" className={cn('size-4 transition duration-300', open && 'rotate-180')} />
        </button>
      )}
      {open && (
        <ul role="menu" className={cn('absolute z-30 mt-2 min-w-52 overflow-hidden rounded-2xl border border-line bg-surface p-1.5 shadow-xl', align === 'right' ? 'right-0' : 'left-0', menuAnim)}>
          {items.map((it, i) => (
            <li key={it.label} className={itemAnim} style={{ animationDelay: `${60 + i * 45}ms` }}>
              <button role="menuitem" onClick={() => { it.onClick?.(); close() }}
                className={cn('flex w-full cursor-pointer items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-sm font-semibold transition hover:translate-x-0.5 hover:bg-brand-soft', it.danger && 'text-err')}>
                {it.icon && <Icon name={it.icon} className="size-4" />}{it.label}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

/**
 * Botão redondo que solta ações em leque (tipo "speed dial").
 * actions: [{icon, label, onClick}]
 */
export function SpeedDial({ actions, icon = 'plus' }) {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)
  const close = useCallback(() => setOpen(false), [])
  useClickOutside(ref, close)
  return (
    <div ref={ref} className="relative inline-flex flex-col-reverse items-center gap-3">
      <button onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Ações" className="grid size-14 cursor-pointer place-items-center rounded-full bg-brand text-white shadow-xl transition hover:brightness-110">
        <Icon name={icon} className={cn('size-6 transition duration-300', open && 'rotate-45')} />
      </button>
      {actions.map((a, i) => (
        <button key={a.label} onClick={() => { a.onClick?.(); close() }} title={a.label} aria-label={a.label}
          className={cn('grid size-11 cursor-pointer place-items-center rounded-full border border-line bg-surface shadow-lg transition-all duration-300 hover:text-brand', open ? 'translate-y-0 scale-100 opacity-100' : 'pointer-events-none translate-y-6 scale-50 opacity-0')}
          style={{ transitionDelay: open ? `${i * 50}ms` : '0ms' }}>
          <Icon name={a.icon} />
        </button>
      ))}
    </div>
  )
}
