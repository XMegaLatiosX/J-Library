import { useState } from 'react'
import { cn } from '../utils'
import Icon from '../icons'

// <img> com lazy, fade-in ao carregar e bloco de fallback se a URL falhar.
// A transição fica no style (opacidade 500ms + zoom 150ms) pra não brigar com classes de fora:
// é só colocar group-hover:scale-[1.06] que o zoom já anima.
const TRANSITION = 'opacity .5s ease, scale .15s ease-out, transform .15s ease-out'

export default function Photo({ src, alt = '', className, style, ...rest }) {
  const [state, setState] = useState('loading')
  if (state === 'error') {
    return <div className={cn('grid place-items-center bg-brand-soft text-brand', className)} role="img" aria-label={alt}><Icon name="image" className="size-8 opacity-60" /></div>
  }
  return (
    <img src={src} alt={alt} loading="lazy" draggable={false}
      onLoad={() => setState('ok')} onError={() => setState('error')}
      style={{ transition: TRANSITION, ...style }}
      className={cn(state === 'loading' ? 'opacity-0 bg-brand-soft' : 'opacity-100', className)} {...rest} />
  )
}
