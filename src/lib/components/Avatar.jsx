import { useState } from 'react'
import { cn } from '../utils'

// <Avatar src={url} name="Ana Souza" size="md" /> — sem foto mostra as iniciais
export default function Avatar({ src, name = '', size = 'md', className }) {
  const [err, setErr] = useState(false)
  const s = { sm: 'size-8 text-xs', md: 'size-11 text-sm', lg: 'size-16 text-lg' }[size]
  const initials = name.split(' ').filter(Boolean).slice(0, 2).map((p) => p[0]).join('').toUpperCase()
  return src && !err
    ? <img src={src} alt={name} onError={() => setErr(true)} className={cn('rounded-full object-cover ring-2 ring-surface', s, className)} />
    : <span className={cn('inline-grid place-items-center rounded-full bg-brand-soft font-bold text-brand ring-2 ring-surface', s, className)}>{initials || '?'}</span>
}

// <AvatarGroup people={[{src,name}]} max={4} />
export function AvatarGroup({ people, max = 4, size = 'md' }) {
  const rest = people.length - max
  return (
    <div className="flex -space-x-3">
      {people.slice(0, max).map((p, i) => <Avatar key={i} {...p} size={size} />)}
      {rest > 0 && <span className="inline-grid size-11 place-items-center rounded-full bg-ink text-sm font-bold text-surface ring-2 ring-surface">+{rest}</span>}
    </div>
  )
}
