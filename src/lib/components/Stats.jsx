import { useInView, useCountUp } from '../hooks'
import { cn, clamp } from '../utils'
import Icon from '../icons'

const fmt = (v, d = 0) => v.toLocaleString('pt-BR', { minimumFractionDigits: d, maximumFractionDigits: d })
// quanto "enche": value/max. Sem max: % vai até 100, o resto enche inteiro
const pctOf = (s) => clamp(s.value / (s.max ?? (s.suffix === '%' ? 100 : s.value)), 0, 1)
const EASE = 'cubic-bezier(.16,1,.3,1)'

function Num({ s, start, className }) {
  const v = useCountUp(s.value, { start })
  return <span className={cn('font-display font-bold tabular-nums', className)}>{s.prefix}{fmt(v, s.decimals)}{s.suffix}</span>
}

/** Barras horizontais enchendo. */
function Bars({ items, start }) {
  return (
    <div className="grid gap-5">
      {items.map((s, k) => (
        <div key={s.label}>
          <div className="mb-2 flex items-end justify-between gap-4"><span className="font-semibold">{s.label}</span><Num s={s} start={start} className="text-xl text-brand" /></div>
          <div className="h-3 overflow-hidden rounded-full bg-brand-soft">
            <div className="h-full rounded-full bg-brand" style={{ width: start ? `${pctOf(s) * 100}%` : 0, transition: `width 1.4s ${EASE} ${k * 120}ms` }} />
          </div>
        </div>
      ))}
    </div>
  )
}

/** Anéis que fecham ao redor do número. */
function Rings({ items, start }) {
  const C = 2 * Math.PI * 42
  return (
    <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
      {items.map((s, k) => (
        <div key={s.label} className="text-center">
          <div className="relative mx-auto size-32">
            <svg viewBox="0 0 100 100" className="size-full -rotate-90">
              <circle cx="50" cy="50" r="42" fill="none" strokeWidth="8" className="stroke-brand-soft" />
              <circle cx="50" cy="50" r="42" fill="none" strokeWidth="8" strokeLinecap="round" className="stroke-brand"
                strokeDasharray={C} strokeDashoffset={start ? C * (1 - pctOf(s)) : C} style={{ transition: `stroke-dashoffset 1.6s ${EASE} ${k * 150}ms` }} />
            </svg>
            <div className="absolute inset-0 grid place-items-center"><Num s={s} start={start} className="text-2xl" /></div>
          </div>
          <p className="mt-3 text-mute">{s.label}</p>
        </div>
      ))}
    </div>
  )
}

/** Círculo enchendo de "líquido" com onda. O número fica branco onde o líquido passa. */
function Liquid({ items, start }) {
  const wave = <svg viewBox="0 0 200 20" preserveAspectRatio="none" className="absolute -top-3 left-0 h-4 w-[200%] fill-brand [animation:wave_3s_linear_infinite]"><path d="M0 10 Q25 0 50 10 T100 10 T150 10 T200 10 V20 H0Z" /></svg>
  return (
    <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
      {items.map((s, k) => (
        <div key={s.label} className="text-center">
          <div className="relative mx-auto size-36 overflow-hidden rounded-full border-4 border-brand-soft bg-surface">
            <div className="absolute inset-0 grid place-items-center"><Num s={s} start={start} className="text-3xl text-brand" /></div>
            <div className="absolute inset-x-0 bottom-0 bg-brand" style={{ height: start ? `${pctOf(s) * 100}%` : 0, transition: `height 1.8s ${EASE} ${k * 150}ms` }}>
              {wave}
              <div className="absolute inset-0 overflow-hidden">
                <div className="absolute inset-x-0 bottom-0 grid h-[136px] place-items-center"><Num s={s} start={start} className="text-3xl text-white" /></div>
              </div>
            </div>
          </div>
          <p className="mt-3 text-mute">{s.label}</p>
        </div>
      ))}
    </div>
  )
}

/** Colunas subindo (gráfico de barras simples). */
function Columns({ items, start }) {
  return (
    <div className="flex justify-around gap-3">
      {items.map((s, k) => (
        <div key={s.label} className="flex w-full max-w-24 flex-col items-center">
          <div className="flex h-56 w-full flex-col items-center justify-end border-b border-line">
            <Num s={s} start={start} className="mb-2 text-lg" />
            <div className="w-full rounded-t-xl bg-gradient-to-t from-brand-dark to-brand" style={{ height: start ? `${pctOf(s) * 80}%` : 0, transition: `height 1.4s ${EASE} ${k * 120}ms` }} />
          </div>
          <p className="mt-2 text-center text-sm text-mute">{s.label}</p>
        </div>
      ))}
    </div>
  )
}

/** Cartões com ícone e uma barrinha enchendo no rodapé. */
function Tiles({ items, start }) {
  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
      {items.map((s, k) => (
        <div key={s.label} className="relative overflow-hidden rounded-2xl border border-line bg-surface p-5">
          {s.icon && <span className="mb-4 grid size-10 place-items-center rounded-xl bg-brand-soft text-brand"><Icon name={s.icon} className="size-5" /></span>}
          <Num s={s} start={start} className="block text-3xl" />
          <p className="mt-1 text-sm text-mute">{s.label}</p>
          <div className="absolute inset-x-0 bottom-0 h-1 bg-brand-soft">
            <div className="h-full bg-brand" style={{ width: start ? `${pctOf(s) * 100}%` : 0, transition: `width 1.4s ${EASE} ${k * 120}ms` }} />
          </div>
        </div>
      ))}
    </div>
  )
}

function Numbers({ items, start }) {
  return (
    <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
      {items.map((s) => (
        <div key={s.label} className="text-center">
          <Num s={s} start={start} className="text-4xl text-brand md:text-5xl" />
          <p className="mt-1 text-mute">{s.label}</p>
        </div>
      ))}
    </div>
  )
}

const VARIANTS = { number: Numbers, bars: Bars, rings: Rings, liquid: Liquid, columns: Columns, tiles: Tiles }

/**
 * Números que contam (e enchem) quando aparecem na tela.
 * variant: "number" | "bars" | "rings" | "liquid" | "columns" | "tiles"
 * items: [{ value: 98, suffix: '%', label: 'Voltam', max?: 100, decimals?, prefix?, icon? }]
 * Quanto enche = value / max (com suffix "%" o max já é 100).
 */
export default function Stats({ items, variant = 'number' }) {
  const [ref, seen] = useInView()
  const V = VARIANTS[variant] ?? Numbers
  return <div ref={ref}><V items={items} start={seen} /></div>
}
