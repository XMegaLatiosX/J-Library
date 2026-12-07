import { useEffect, useState } from 'react'
import { cn } from '../utils'
import Badge from './Badge'

const NAMES = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado']

/**
 * Horário de funcionamento com selo "Aberto agora / Fechado" e o dia de hoje destacado.
 * hours: índice 0=domingo … 6=sábado → ['08:00','18:00'] ou null (fechado)
 */
export default function OpeningHours({ hours }) {
  const [now, setNow] = useState(new Date())
  useEffect(() => { const t = setInterval(() => setNow(new Date()), 60000); return () => clearInterval(t) }, [])
  const today = now.getDay()
  const h = hours[today]
  const mins = now.getHours() * 60 + now.getMinutes()
  const toM = (s) => +s.slice(0, 2) * 60 + +s.slice(3)
  const open = h && mins >= toM(h[0]) && mins < toM(h[1])
  return (
    <div className="rounded-2xl border border-line bg-surface p-5">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="font-display font-semibold">Horários</h3>
        <Badge tone={open ? 'ok' : 'err'} dot>{open ? `Aberto até ${h[1]}` : 'Fechado agora'}</Badge>
      </div>
      <ul className="divide-y divide-line text-sm">
        {[1, 2, 3, 4, 5, 6, 0].map((d) => (
          <li key={d} className={cn('flex justify-between py-2', d === today && 'font-bold text-brand')}>
            <span>{NAMES[d]}</span><span>{hours[d] ? `${hours[d][0]} – ${hours[d][1]}` : 'Fechado'}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
