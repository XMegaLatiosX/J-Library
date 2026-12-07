import { useState } from 'react'
import { cn } from '../utils'
import Icon from '../icons'

// Estrelas. Só leitura: <Rating value={4.5} />  |  Editável: <Rating value={v} onChange={setV} />
export default function Rating({ value = 0, onChange, max = 5, size = 'size-5' }) {
  const [hover, setHover] = useState(0)
  const shown = hover || value
  return (
    <div className="inline-flex items-center gap-0.5" onMouseLeave={() => setHover(0)} aria-label={`${value} de ${max}`}>
      {Array.from({ length: max }, (_, i) => {
        const fill = Math.max(0, Math.min(1, shown - i))
        const Star = (
          <span className={cn('relative inline-block', size)}>
            <Icon name="star" className={cn('absolute inset-0 text-line', size)} fill="currentColor" />
            <span className="absolute inset-0 overflow-hidden" style={{ width: `${fill * 100}%` }}>
              <Icon name="star" className={cn('text-accent', size)} fill="currentColor" />
            </span>
          </span>
        )
        return onChange
          ? <button key={i} type="button" className="cursor-pointer" onMouseEnter={() => setHover(i + 1)} onClick={() => onChange(i + 1)} aria-label={`${i + 1} estrelas`}>{Star}</button>
          : <span key={i}>{Star}</span>
      })}
    </div>
  )
}
