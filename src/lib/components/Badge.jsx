import { cn } from '../utils'

const tones = {
  brand: 'bg-brand-soft text-brand',
  ok: 'bg-ok/15 text-ok',
  warn: 'bg-warn/15 text-warn',
  err: 'bg-err/15 text-err',
  neutral: 'bg-line/60 text-ink-2',
  solid: 'bg-brand text-white',
}

// <Badge tone="ok" dot>Aberto agora</Badge>
export default function Badge({ tone = 'brand', dot, className, children }) {
  return (
    <span className={cn('inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold', tones[tone], className)}>
      {dot && <span className="size-1.5 rounded-full bg-current" />}
      {children}
    </span>
  )
}
