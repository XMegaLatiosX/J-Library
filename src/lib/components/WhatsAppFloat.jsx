import { useState, useEffect } from 'react'
import { cn, waLink } from '../utils'
import Icon from '../icons'

/**
 * Botão flutuante de WhatsApp com balãozinho que aparece depois de X segundos.
 * <WhatsAppFloat phone="5519999999999" text="Oi! Vim pelo site" bubble="Dúvidas? Chama aqui" />
 */
export default function WhatsAppFloat({ phone, text = 'Oi! Vim pelo site', bubble, delay = 4000, contained }) {
  const [show, setShow] = useState(false)
  useEffect(() => { if (!bubble) return; const t = setTimeout(() => setShow(true), delay); return () => clearTimeout(t) }, [bubble, delay])
  return (
    <div className={cn(contained ? 'absolute' : 'fixed', 'bottom-5 right-5 z-40 flex items-end gap-3')}>
      {show && (
        <div className="animate-pop-in relative max-w-56 rounded-2xl bg-surface px-4 py-3 text-sm shadow-xl">
          {bubble}
          <button onClick={() => setShow(false)} className="absolute -right-2 -top-2 grid size-6 cursor-pointer place-items-center rounded-full bg-ink text-surface" aria-label="Fechar"><Icon name="close" className="size-3.5" /></button>
        </div>
      )}
      <a href={waLink(phone, text)} target="_blank" rel="noreferrer" aria-label="Falar no WhatsApp"
        className="relative grid size-14 place-items-center rounded-full bg-wa text-white shadow-xl transition hover:scale-110">
        <span className="absolute inset-0 animate-ping rounded-full bg-wa opacity-30" />
        <Icon name="whatsapp" className="relative size-7" />
      </a>
    </div>
  )
}
