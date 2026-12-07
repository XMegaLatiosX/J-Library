import { createContext, useContext, useState, useCallback } from 'react'
import { createPortal } from 'react-dom'
import { cn } from '../utils'
import Icon from '../icons'

const Ctx = createContext(() => {})

const POS = {
  'bottom-center': 'bottom-4 left-1/2 -translate-x-1/2 items-center',
  'bottom-right': 'bottom-4 right-4 items-end',
  'bottom-left': 'bottom-4 left-4 items-start',
  'top-center': 'top-4 left-1/2 -translate-x-1/2 items-center flex-col-reverse',
  'top-right': 'top-4 right-4 items-end flex-col-reverse',
  'top-left': 'top-4 left-4 items-start flex-col-reverse',
}
const ENTER = { bottom: 'animate-[toast-up_300ms_cubic-bezier(.16,1,.3,1)_both]', top: 'animate-[toast-down_300ms_cubic-bezier(.16,1,.3,1)_both]' }

/**
 * Envolva o app com <ToastProvider position="bottom-right" max={3}>.
 * Em qualquer lugar: const toast = useToast()
 *   toast('Salvo!', 'ok')                                   // tone: ok | err | info | warn
 *   toast({ title: 'Agendado', text: 'Terça 14h', tone: 'ok', ms: 5000 })
 * max = quantos aparecem ao mesmo tempo (os mais velhos saem). width = largura máxima.
 */
export function ToastProvider({ children, position = 'bottom-center', max = 3, width = 360 }) {
  const [list, setList] = useState([])
  const remove = useCallback((id) => setList((l) => l.filter((t) => t.id !== id)), [])
  const push = useCallback((a, tone = 'info', ms = 3500) => {
    const t = typeof a === 'string' ? { title: a, tone, ms } : { tone: 'info', ms: 3500, ...a }
    const id = Math.random()
    setList((l) => [...l, { ...t, id }].slice(-max))
    if (t.ms) setTimeout(() => remove(id), t.ms)
  }, [max, remove])
  const edge = position.startsWith('top') ? 'top' : 'bottom'
  return (
    <Ctx.Provider value={push}>
      {children}
      {createPortal(
        <div className={cn('pointer-events-none fixed z-[60] flex flex-col gap-2', POS[position])} style={{ width: `min(92vw, ${width}px)` }} aria-live="polite">
          <style>{'@keyframes toast-up{from{opacity:0;transform:translateY(16px) scale(.97)}to{opacity:1;transform:none}}@keyframes toast-down{from{opacity:0;transform:translateY(-16px) scale(.97)}to{opacity:1;transform:none}}'}</style>
          {list.map((t) => (
            <div key={t.id} className={cn(ENTER[edge], 'pointer-events-auto flex w-full items-start gap-3 rounded-2xl border px-4 py-3 shadow-xl',
              { ok: 'border-ok/30 bg-surface', err: 'border-err/30 bg-surface', warn: 'border-warn/30 bg-surface', info: 'border-line bg-surface' }[t.tone])}>
              <span className={cn('mt-0.5 grid size-6 shrink-0 place-items-center rounded-full text-white', { ok: 'bg-ok', err: 'bg-err', warn: 'bg-warn', info: 'bg-ink' }[t.tone])}>
                <Icon name={{ ok: 'check', err: 'alert', warn: 'alert', info: 'info' }[t.tone]} className="size-3.5" strokeWidth={3} />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold">{t.title}</p>
                {t.text && <p className="mt-0.5 text-sm text-mute">{t.text}</p>}
              </div>
              <button onClick={() => remove(t.id)} aria-label="Fechar" className="-mr-1 cursor-pointer rounded-full p-1 text-mute hover:text-ink"><Icon name="close" className="size-4" /></button>
            </div>
          ))}
        </div>,
        document.body
      )}
    </Ctx.Provider>
  )
}

export const useToast = () => useContext(Ctx)
