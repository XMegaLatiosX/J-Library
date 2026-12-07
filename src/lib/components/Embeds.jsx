import { useState } from 'react'
import Icon from '../icons'
import { cn } from '../utils'

/** Mapa do Google sem API key. <MapEmbed query="Av. Brasil 100, Americana SP" /> */
export function MapEmbed({ query, zoom = 15, className = 'aspect-[16/10]' }) {
  return (
    <iframe title={`Mapa: ${query}`} loading="lazy" referrerPolicy="no-referrer-when-downgrade"
      src={`https://maps.google.com/maps?q=${encodeURIComponent(query)}&z=${zoom}&output=embed`}
      className={`w-full rounded-2xl border border-line ${className}`} />
  )
}

/**
 * YouTube "leve": mostra a capa e só carrega o player ao clicar (site fica rápido).
 * <VideoEmbed id="dQw4w9WgXcQ" title="..." />
 */
export function VideoEmbed({ id, title = 'Vídeo' }) {
  const [play, setPlay] = useState(false)
  return (
    <div className="relative aspect-video overflow-hidden rounded-2xl bg-black">
      {play
        ? <iframe className="absolute inset-0 size-full" src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1`} title={title} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen />
        : (
          <button onClick={() => setPlay(true)} className="group absolute inset-0 cursor-pointer" aria-label={`Assistir: ${title}`}>
            <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" className="size-full object-cover opacity-80 transition group-hover:opacity-100" />
            <span className="absolute left-1/2 top-1/2 grid size-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-ink shadow-xl transition group-hover:scale-110"><Icon name="play" className="ml-1 size-6" /></span>
          </button>
        )}
    </div>
  )
}

const gmapsDir = (q) => `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(q)}`
const waze = (q) => `https://waze.com/ul?q=${encodeURIComponent(q)}&navigate=yes`

/** Mapa com cartão flutuante: endereço, telefone e botões Google Maps / Waze. */
export function MapCard({ query, name, address, phone, hours }) {
  return (
    <div className="relative overflow-hidden rounded-3xl border border-line">
      <MapEmbed query={query} className="aspect-[4/3] md:aspect-[16/8] rounded-none border-0" />
      <div className="relative -mt-16 mx-4 mb-4 rounded-2xl bg-surface p-5 shadow-xl md:absolute md:left-5 md:top-5 md:m-0 md:w-80">
        <p className="font-display text-lg font-semibold">{name}</p>
        <p className="mt-1 flex gap-2 text-sm text-mute"><Icon name="pin" className="mt-0.5 size-4 shrink-0" />{address}</p>
        {phone && <p className="mt-1 flex gap-2 text-sm text-mute"><Icon name="phone" className="mt-0.5 size-4 shrink-0" />{phone}</p>}
        {hours && <p className="mt-1 flex gap-2 text-sm text-mute"><Icon name="clock" className="mt-0.5 size-4 shrink-0" />{hours}</p>}
        <div className="mt-4 grid grid-cols-2 gap-2">
          <a href={gmapsDir(query)} target="_blank" rel="noreferrer" className="rounded-full bg-brand py-2.5 text-center text-sm font-semibold text-white hover:bg-brand-dark">Google Maps</a>
          <a href={waze(query)} target="_blank" rel="noreferrer" className="rounded-full border border-line py-2.5 text-center text-sm font-semibold hover:border-brand">Waze</a>
        </div>
      </div>
    </div>
  )
}

/** Várias unidades: lista à esquerda, mapa troca ao clicar. units: [{name, address, query}] */
export function MapLocations({ units }) {
  const [i, setI] = useState(0)
  return (
    <div className="grid overflow-hidden rounded-3xl border border-line bg-surface md:grid-cols-[280px_1fr]">
      <ul className="divide-y divide-line">
        {units.map((u, k) => (
          <li key={u.name}>
            <button onClick={() => setI(k)} className={cn('w-full cursor-pointer border-l-4 p-4 text-left transition', k === i ? 'border-brand bg-brand-soft' : 'border-transparent hover:bg-bg')}>
              <p className={cn('font-semibold', k === i && 'text-brand')}>{u.name}</p>
              <p className="text-sm text-mute">{u.address}</p>
            </button>
          </li>
        ))}
      </ul>
      <MapEmbed key={i} query={units[i].query ?? units[i].address} className="h-72 rounded-none border-0 md:h-full md:min-h-80" />
    </div>
  )
}

/** Mapa "discreto": cinza até passar o mouse; botão de abrir no Maps por cima. */
export function MapMuted({ query, label = 'Abrir no Google Maps' }) {
  return (
    <div className="group relative overflow-hidden rounded-3xl">
      <MapEmbed query={query} className="aspect-[16/9] rounded-none border-0 grayscale transition duration-700 group-hover:grayscale-0" />
      <a href={gmapsDir(query)} target="_blank" rel="noreferrer" className="absolute bottom-4 left-1/2 inline-flex -translate-x-1/2 items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-surface shadow-xl transition group-hover:-translate-y-1">
        <Icon name="pin" className="size-4" />{label}
      </a>
    </div>
  )
}
