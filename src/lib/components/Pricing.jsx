import { useState } from 'react'
import { cn, money } from '../utils'
import Icon from '../icons'
import Button from './Button'

/**
 * Tabela de preços com alternância mensal/anual.
 * plans: [{name, monthly, yearly, desc, features:[], highlight?, cta}]
 */
export default function Pricing({ plans, currency = 'BRL', locale = 'pt-BR', onPick }) {
  const [yearly, setYearly] = useState(false)
  return (
    <div>
      <div className="mb-8 flex items-center justify-center gap-3 text-sm font-semibold">
        <span className={cn(!yearly && 'text-brand')}>Mensal</span>
        <button onClick={() => setYearly(!yearly)} role="switch" aria-checked={yearly} aria-label="Cobrança anual" className={cn('relative h-7 w-12 cursor-pointer rounded-full transition', yearly ? 'bg-brand' : 'bg-line')}>
          <span className={cn('absolute top-1 size-5 rounded-full bg-white shadow transition-all', yearly ? 'left-6' : 'left-1')} />
        </button>
        <span className={cn(yearly && 'text-brand')}>Anual <span className="text-ok">−2 meses</span></span>
      </div>
      <div className="grid gap-5 md:grid-cols-3">
        {plans.map((p) => (
          <div key={p.name} className={cn('relative flex flex-col rounded-3xl border p-6', p.highlight ? 'border-brand bg-brand text-white shadow-2xl shadow-brand/30 md:-translate-y-3' : 'border-line bg-surface')}>
            {p.highlight && <span className="absolute -top-3 left-6 rounded-full bg-accent px-3 py-1 text-xs font-bold text-ink">Mais escolhido</span>}
            <h3 className="font-display text-lg font-semibold">{p.name}</h3>
            <p className={cn('mt-1 text-sm', p.highlight ? 'text-white/80' : 'text-mute')}>{p.desc}</p>
            <p className="mt-5 font-display text-4xl font-bold">
              {money(yearly ? p.yearly / 12 : p.monthly, currency, locale)}<span className="text-base font-medium opacity-70">/mês</span>
            </p>
            <ul className="my-6 grid gap-2.5 text-sm">
              {p.features.map((f) => <li key={f} className="flex gap-2"><Icon name="check" className="size-5 shrink-0" />{f}</li>)}
            </ul>
            <Button className="mt-auto" variant={p.highlight ? 'outline' : 'solid'} full onClick={() => onPick?.(p, yearly)}>{p.cta ?? 'Quero esse'}</Button>
          </div>
        ))}
      </div>
    </div>
  )
}
