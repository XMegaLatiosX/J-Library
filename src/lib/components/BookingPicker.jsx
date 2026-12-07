import { useMemo, useState } from 'react'
import { cn, hash, waLink } from '../utils'
import Button from './Button'

const DOW = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb']

/**
 * Agenda: escolhe dia + horário (alguns "ocupados" de mentira, estáveis) e manda pro WhatsApp.
 * <BookingPicker phone="55..." days={21} slots={{weekday:['09:00',...], saturday:[...]}} service="Limpeza" />
 * Domingo fechado. Já vem com o 1º dia e horário livres selecionados.
 */
export default function BookingPicker({ phone, days = 21, service = '', slots = {
  weekday: ['08:00', '09:00', '10:00', '11:00', '14:00', '15:00', '16:00', '17:00'],
  saturday: ['08:00', '09:00', '10:00', '11:00'],
}, takenRatio = 0.35 }) {
  const list = useMemo(() => {
    const out = []
    const d = new Date(); d.setHours(0, 0, 0, 0)
    for (let i = 1; out.length < days; i++) {
      const day = new Date(d); day.setDate(d.getDate() + i)
      const w = day.getDay()
      if (w === 0) continue
      const base = w === 6 ? slots.saturday : slots.weekday
      const key = day.toISOString().slice(0, 10)
      out.push({ key, day, times: base.map((t) => ({ t, taken: (hash(key + t) % 100) / 100 < takenRatio })) })
    }
    return out
  }, [days, slots, takenRatio])

  const firstFree = list.find((d) => d.times.some((x) => !x.taken))
  const [sel, setSel] = useState(firstFree?.key)
  const [time, setTime] = useState(firstFree?.times.find((x) => !x.taken)?.t)
  const cur = list.find((d) => d.key === sel)

  const pickDay = (d) => { setSel(d.key); setTime(d.times.find((x) => !x.taken)?.t) }
  const label = cur && cur.day.toLocaleDateString('pt-BR', { weekday: 'long', day: '2-digit', month: 'long' })

  return (
    <div className="rounded-3xl border border-line bg-surface p-5">
      <div className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-2">
        {list.map((d) => {
          const free = d.times.filter((x) => !x.taken).length
          return (
            <button key={d.key} onClick={() => pickDay(d)} disabled={!free}
              className={cn('grid w-16 shrink-0 cursor-pointer place-items-center rounded-2xl border py-2.5 transition disabled:opacity-35', sel === d.key ? 'border-brand bg-brand text-white' : 'border-line hover:border-brand')}>
              <span className="text-xs font-semibold opacity-80">{DOW[d.day.getDay()]}</span>
              <span className="font-display text-xl font-bold">{d.day.getDate()}</span>
              <span className="text-[10px] opacity-70">{free ? `${free} livres` : 'lotado'}</span>
            </button>
          )
        })}
      </div>
      <div className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-4">
        {cur?.times.map(({ t, taken }) => (
          <button key={t} disabled={taken} onClick={() => setTime(t)}
            className={cn('cursor-pointer rounded-xl border py-2.5 text-sm font-semibold transition disabled:cursor-not-allowed disabled:border-transparent disabled:bg-line/40 disabled:text-mute disabled:line-through', time === t ? 'border-brand bg-brand-soft text-brand' : 'border-line hover:border-brand')}>
            {t}
          </button>
        ))}
      </div>
      <div className="mt-5 flex flex-col items-start justify-between gap-3 border-t border-line pt-5 sm:flex-row sm:items-center">
        <p className="text-sm text-mute">{time ? <>Selecionado: <b className="text-ink">{label}, {time}</b></> : 'Escolha um horário'}</p>
        <Button variant="wa" iconLeft="whatsapp" disabled={!time}
          href={time ? waLink(phone, `Oi! Quero agendar${service ? ` ${service}` : ''} para ${label} às ${time}.`) : undefined} target="_blank">
          Confirmar no WhatsApp
        </Button>
      </div>
    </div>
  )
}
