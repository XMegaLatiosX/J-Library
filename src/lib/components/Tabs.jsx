import { useState, useRef, useLayoutEffect } from 'react'
import { cn } from '../utils'

/**
 * Abas com indicador deslizante.
 * <Tabs tabs={[{label:'A', content:<div/>}]} variant="pill|line" />
 */
export default function Tabs({ tabs, variant = 'pill', initial = 0, onChange }) {
  const [i, setI] = useState(initial)
  const refs = useRef([])
  const [ind, setInd] = useState({ left: 0, width: 0 })
  useLayoutEffect(() => {
    const el = refs.current[i]
    if (el) setInd({ left: el.offsetLeft, width: el.offsetWidth })
  }, [i, tabs.length])
  const pick = (n) => { setI(n); onChange?.(n) }
  const onKey = (e) => {
    if (e.key === 'ArrowRight') pick((i + 1) % tabs.length)
    if (e.key === 'ArrowLeft') pick((i - 1 + tabs.length) % tabs.length)
  }
  return (
    <div>
      <div role="tablist" onKeyDown={onKey} className={cn('no-scrollbar relative flex overflow-x-auto', variant === 'pill' ? 'w-fit max-w-full rounded-full bg-brand-soft p-1' : 'border-b border-line')}>
        <span className={cn('absolute transition-all duration-300', variant === 'pill' ? 'inset-y-1 rounded-full bg-surface shadow' : 'bottom-0 h-0.5 bg-brand')} style={ind} />
        {tabs.map((t, n) => (
          <button key={t.label} ref={(el) => (refs.current[n] = el)} role="tab" aria-selected={i === n} tabIndex={i === n ? 0 : -1}
            onClick={() => pick(n)}
            className={cn('relative z-10 shrink-0 cursor-pointer px-5 py-2.5 text-sm font-semibold transition', i === n ? (variant === 'pill' ? 'text-ink' : 'text-brand') : 'text-mute hover:text-ink')}>
            {t.label}
          </button>
        ))}
      </div>
      <div key={i} role="tabpanel" className="animate-fade-in pt-6">{tabs[i]?.content}</div>
    </div>
  )
}
