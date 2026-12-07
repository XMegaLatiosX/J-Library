import { useEffect, useState } from 'react'
import { cn } from '../utils'

const UNITS = [['dias', 86400000], ['horas', 3600000], ['min', 60000], ['seg', 1000]]
const MAXV = { dias: 99, horas: 24, min: 60, seg: 60 }

function useLeft(target, onEnd) {
  const [left, setLeft] = useState(Math.max(0, target - Date.now()))
  useEffect(() => {
    const t = setInterval(() => {
      const l = Math.max(0, target - Date.now())
      setLeft(l)
      if (!l) { clearInterval(t); onEnd?.() }
    }, 1000)
    return () => clearInterval(t)
  }, [target, onEnd])
  return left
}
const split = (ms) => { let r = ms; return UNITS.map(([k, u]) => { const v = Math.floor(r / u); r -= v * u; return [k, v] }) }
const pad = (n) => String(n).padStart(2, '0')

/**
 * Contagem regressiva. variant: "boxes" | "inline" | "minimal" | "rings" | "flip" | "bar"
 * <Countdown to="2026-12-31T23:59:59" variant="rings" />
 * "bar" usa `from` (início da oferta) pra mostrar quanto do prazo já passou.
 */
export default function Countdown({ to, from, variant = 'boxes', onEnd, label = 'Oferta termina em' }) {
  const target = new Date(to).getTime()
  const left = useLeft(target, onEnd)
  const parts = split(left)

  if (variant === 'inline')
    return <span className="font-semibold tabular-nums">{parts[0][1]}d {pad(parts[1][1])}h {pad(parts[2][1])}m {pad(parts[3][1])}s</span>

  if (variant === 'minimal')
    return (
      <div className="flex items-baseline gap-1 font-display text-5xl font-bold tabular-nums">
        {parts.map(([k, v], i) => <span key={k} className="flex items-baseline">{i > 0 && <span className="mx-1 animate-pulse text-brand">:</span>}{pad(v)}</span>)}
      </div>
    )

  if (variant === 'rings')
    return (
      <div className="flex flex-wrap gap-4">
        {parts.map(([k, v]) => {
          const p = v / MAXV[k]
          return (
            <div key={k} className="relative grid size-24 place-items-center">
              <svg viewBox="0 0 100 100" className="absolute inset-0 -rotate-90">
                <circle cx="50" cy="50" r="44" fill="none" stroke="var(--color-line)" strokeWidth="7" />
                <circle cx="50" cy="50" r="44" fill="none" stroke="var(--color-brand)" strokeWidth="7" strokeLinecap="round"
                  strokeDasharray={276.5} strokeDashoffset={276.5 * (1 - Math.min(1, p))} className="transition-[stroke-dashoffset] duration-1000" />
              </svg>
              <div className="text-center"><p className="font-display text-2xl font-bold tabular-nums">{pad(v)}</p><p className="text-xs text-mute">{k}</p></div>
            </div>
          )
        })}
      </div>
    )

  if (variant === 'flip')
    return (
      <div className="flex gap-3">
        <style>{'@keyframes flip-in{from{transform:rotateX(90deg);opacity:.2}to{transform:none;opacity:1}}'}</style>
        {parts.map(([k, v]) => (
          <div key={k} className="text-center">
            <div className="relative grid h-20 w-16 place-items-center overflow-hidden rounded-xl bg-ink text-surface shadow-lg [perspective:400px]">
              <span key={v} className="font-display text-4xl font-bold tabular-nums [animation:flip-in_.45s_ease-out]">{pad(v)}</span>
              <span className="absolute inset-x-0 top-1/2 h-px bg-black/40" />
            </div>
            <p className="mt-1.5 text-xs text-mute">{k}</p>
          </div>
        ))}
      </div>
    )

  if (variant === 'bar') {
    const start = from ? new Date(from).getTime() : target - 7 * 86400000
    const pct = Math.min(100, Math.max(0, ((Date.now() - start) / (target - start)) * 100))
    return (
      <div className="rounded-2xl border border-line bg-surface p-5">
        <div className="flex items-center justify-between gap-3">
          <p className="font-semibold">{label}</p>
          <p className="font-display font-bold tabular-nums text-err">{parts[0][1]}d {pad(parts[1][1])}:{pad(parts[2][1])}:{pad(parts[3][1])}</p>
        </div>
        <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-line/70"><div className="h-full rounded-full bg-gradient-to-r from-brand to-err transition-all duration-1000" style={{ width: `${pct}%` }} /></div>
        <p className="mt-2 text-xs text-mute">{Math.round(100 - pct)}% do prazo restante</p>
      </div>
    )
  }

  return (
    <div className="flex gap-3">
      {parts.map(([k, v]) => (
        <div key={k} className={cn('grid w-18 place-items-center rounded-2xl bg-ink py-3 text-surface')}>
          <span className="font-display text-3xl font-bold tabular-nums">{pad(v)}</span>
          <span className="text-xs opacity-70">{k}</span>
        </div>
      ))}
    </div>
  )
}
