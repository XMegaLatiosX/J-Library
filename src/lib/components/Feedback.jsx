import { cn } from '../utils'
import Icon from '../icons'
import Button from './Button'

export function Spinner({ className = 'size-6' }) {
  return <span role="status" aria-label="Carregando" className={cn('inline-block animate-spin rounded-full border-[3px] border-brand border-r-transparent', className)} />
}

/** Bloco cinza pulsando enquanto carrega. <Skeleton className="h-4 w-1/2" /> */
export function Skeleton({ className }) {
  return <div className={cn('animate-pulse rounded-lg bg-line/70', className)} />
}

const tone = {
  info: ['bg-brand-soft text-brand border-brand/20', 'info'],
  ok: ['bg-ok/10 text-ok border-ok/25', 'check'],
  warn: ['bg-warn/10 text-warn border-warn/25', 'alert'],
  err: ['bg-err/10 text-err border-err/25', 'alert'],
}
/** <Alert tone="ok" title="Pronto">Texto</Alert> */
export function Alert({ tone: t = 'info', title, children }) {
  const [cls, icon] = tone[t]
  return (
    <div role="alert" className={cn('flex gap-3 rounded-2xl border p-4', cls)}>
      <Icon name={icon} className="mt-0.5 size-5 shrink-0" />
      <div>{title && <p className="font-semibold">{title}</p>}<div className="text-sm text-ink-2">{children}</div></div>
    </div>
  )
}

/** Barra de progresso. <Progress value={60} /> */
export function Progress({ value, label }) {
  return (
    <div>
      {label && <div className="mb-1.5 flex justify-between text-sm font-semibold"><span>{label}</span><span>{value}%</span></div>}
      <div className="h-2.5 overflow-hidden rounded-full bg-line/70"><div className="h-full rounded-full bg-brand transition-all duration-700" style={{ width: `${value}%` }} /></div>
    </div>
  )
}

/** Tela vazia que convida a agir */
export function EmptyState({ icon = 'search', title, text, action, onAction }) {
  return (
    <div className="grid place-items-center rounded-3xl border-2 border-dashed border-line p-10 text-center">
      <span className="grid size-14 place-items-center rounded-full bg-brand-soft text-brand"><Icon name={icon} className="size-7" /></span>
      <h3 className="mt-4 font-display text-lg font-semibold">{title}</h3>
      {text && <p className="mt-1 max-w-sm text-mute">{text}</p>}
      {action && <Button className="mt-5" onClick={onAction}>{action}</Button>}
    </div>
  )
}

/**
 * Loaders mais chamativos. variant: "dots" | "bars" | "pulse" | "orbit" | "grid" | "draw" | "bounce-logo"
 * <Loader variant="orbit" /> — tudo na cor principal do tema.
 */
export function Loader({ variant = 'orbit', size = 48, text = 'J' }) {
  const s = { width: size, height: size }
  const css = `
    @keyframes ld-bounce{0%,80%,100%{transform:scale(0);opacity:.3}40%{transform:scale(1);opacity:1}}
    @keyframes ld-bar{0%,100%{transform:scaleY(.3)}50%{transform:scaleY(1)}}
    @keyframes ld-pulse{0%{transform:scale(.2);opacity:1}100%{transform:scale(1);opacity:0}}
    @keyframes ld-grid{0%,70%,100%{transform:scale(1);opacity:1}35%{transform:scale(.2);opacity:.3}}
    @keyframes ld-draw{0%{stroke-dashoffset:140}50%{stroke-dashoffset:0}100%{stroke-dashoffset:-140}}
    @keyframes ld-logo{0%,100%{transform:translateY(0) rotate(0)}40%{transform:translateY(-35%) rotate(-12deg)}60%{transform:translateY(-35%) rotate(12deg)}}
    @keyframes ld-shadow{0%,100%{transform:scaleX(1);opacity:.35}50%{transform:scaleX(.5);opacity:.15}}`
  const wrap = (el) => <span role="status" aria-label="Carregando" className="inline-grid place-items-center"><style>{css}</style>{el}</span>
  if (variant === 'dots') return wrap(
    <span className="flex gap-1.5" style={{ height: size / 3 }}>{[0, 1, 2].map((i) => <span key={i} className="rounded-full bg-brand" style={{ width: size / 3.5, height: size / 3.5, animation: `ld-bounce 1.2s ${i * 0.16}s infinite ease-in-out both` }} />)}</span>)
  if (variant === 'bars') return wrap(
    <span className="flex items-center gap-1" style={s}>{[0, 1, 2, 3, 4].map((i) => <span key={i} className="h-full flex-1 origin-center rounded-full bg-brand" style={{ animation: `ld-bar 1s ${i * 0.12}s infinite ease-in-out` }} />)}</span>)
  if (variant === 'pulse') return wrap(
    <span className="relative" style={s}>{[0, 1].map((i) => <span key={i} className="absolute inset-0 rounded-full border-4 border-brand" style={{ animation: `ld-pulse 1.6s ${i * 0.8}s infinite cubic-bezier(.2,.6,.4,1)` }} />)}<span className="absolute inset-[38%] rounded-full bg-brand" /></span>)
  if (variant === 'grid') return wrap(
    <span className="grid grid-cols-3 gap-1" style={s}>{Array.from({ length: 9 }, (_, i) => <span key={i} className="rounded-sm bg-brand" style={{ animation: `ld-grid 1.3s ${((i % 3) + Math.floor(i / 3)) * 0.1}s infinite ease-in-out` }} />)}</span>)
  if (variant === 'draw') return wrap(
    <svg viewBox="0 0 50 50" style={s}><circle cx="25" cy="25" r="20" fill="none" stroke="var(--color-line)" strokeWidth="5" /><circle cx="25" cy="25" r="20" fill="none" stroke="var(--color-brand)" strokeWidth="5" strokeLinecap="round" strokeDasharray="70 140" style={{ animation: 'ld-draw 1.6s ease-in-out infinite, spin 1.6s linear infinite', transformOrigin: 'center' }} /></svg>)
  if (variant === 'bounce-logo') return wrap(
    <span className="grid justify-items-center gap-1">
      <span className="grid place-items-center rounded-2xl bg-brand font-display font-bold text-white shadow-lg" style={{ ...s, fontSize: size / 2, animation: 'ld-logo 1.1s ease-in-out infinite' }}>{text}</span>
      <span className="h-1.5 rounded-full bg-ink" style={{ width: size * 0.8, animation: 'ld-shadow 1.1s ease-in-out infinite' }} />
    </span>)
  // orbit
  return wrap(
    <span className="relative animate-spin" style={{ ...s, animationDuration: '1.4s' }}>
      <span className="absolute inset-0 rounded-full border-[3px] border-brand/20" />
      <span className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand shadow-[0_0_12px_var(--color-brand)]" style={{ width: size / 4, height: size / 4 }} />
      <span className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 rounded-full bg-accent" style={{ width: size / 6, height: size / 6 }} />
    </span>)
}
