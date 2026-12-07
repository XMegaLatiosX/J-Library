import { useState } from 'react'
import { cn } from '../utils'
import Icon from '../icons'

/**
 * FAQ / sanfona. Altura anima com grid-rows (sem medir).
 * <Accordion items={[{q:'Pergunta', a:'Resposta'}]} multiple />
 */
export default function Accordion({ items, multiple = false, defaultOpen = [] }) {
  const [open, setOpen] = useState(defaultOpen)
  const toggle = (i) => setOpen((o) => o.includes(i) ? o.filter((x) => x !== i) : multiple ? [...o, i] : [i])
  return (
    <div className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-surface">
      {items.map((it, i) => {
        const on = open.includes(i)
        return (
          <div key={i}>
            <button onClick={() => toggle(i)} aria-expanded={on} className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left font-semibold hover:text-brand">
              {it.q}
              <Icon name="plus" className={cn('size-5 shrink-0 transition duration-300', on && 'rotate-45 text-brand')} />
            </button>
            <div className={cn('grid transition-all duration-300', on ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0')}>
              <div className="overflow-hidden"><p className="px-5 pb-5 text-mute">{it.a}</p></div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
