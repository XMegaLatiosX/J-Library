import { cn } from '../utils'

/**
 * Passo a passo horizontal (vira vertical no mobile).
 * <Steps items={[{title, text}]} current={1} />  current opcional: marca concluídos
 */
export default function Steps({ items, current }) {
  return (
    <ol className="grid gap-6 md:grid-cols-[repeat(auto-fit,minmax(0,1fr))]">
      {items.map((s, i) => {
        const done = current != null && i < current
        const now = current === i
        return (
          <li key={i} className="relative flex gap-4 md:block">
            {i < items.length - 1 && <span className={cn('absolute left-5 top-11 h-[calc(100%-1rem)] w-0.5 md:left-11 md:top-5 md:h-0.5 md:w-[calc(100%-2rem)]', done ? 'bg-brand' : 'bg-line')} />}
            <span className={cn('relative z-10 grid size-10 shrink-0 place-items-center rounded-full font-bold transition', done || now ? 'bg-brand text-white' : 'border-2 border-line bg-surface text-mute', now && 'ring-4 ring-brand/20')}>{done ? '✓' : i + 1}</span>
            <div className="md:mt-4">
              <h3 className="font-display font-semibold">{s.title}</h3>
              <p className="mt-1 text-sm text-mute">{s.text}</p>
            </div>
          </li>
        )
      })}
    </ol>
  )
}

/** Linha do tempo vertical. items: [{date, title, text}] */
export function Timeline({ items }) {
  return (
    <ol className="relative ml-3 border-l-2 border-line">
      {items.map((it, i) => (
        <li key={i} className="mb-8 ml-6 last:mb-0">
          <span className="absolute -left-[9px] mt-1.5 size-4 rounded-full border-4 border-bg bg-brand" />
          <time className="text-sm font-semibold text-brand">{it.date}</time>
          <h3 className="font-display font-semibold">{it.title}</h3>
          <p className="mt-1 text-mute">{it.text}</p>
        </li>
      ))}
    </ol>
  )
}
