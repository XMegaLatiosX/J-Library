import { createPortal } from 'react-dom'
import { useEffect, useRef, useState } from 'react'
import { cn } from '../utils'
import { useScrollLock, useEscape } from '../hooks'
import Icon from '../icons'

/**
 * Modal via portal: ESC fecha, clique fora fecha, trava scroll, foca no painel.
 * <Modal open={o} onClose={() => setO(false)} title="Título">...</Modal>
 */
export default function Modal({ open, onClose, title, children, size = 'md' }) {
  const panel = useRef(null)
  useScrollLock(open)
  useEscape(onClose, open)
  useEffect(() => { if (open) panel.current?.focus() }, [open])
  if (!open) return null
  return createPortal(
    <div className="fixed inset-0 z-50 grid place-items-center p-4">
      <div className="animate-fade-in absolute inset-0 bg-ink/50 backdrop-blur-sm" onClick={onClose} />
      <div ref={panel} tabIndex={-1} role="dialog" aria-modal="true" aria-label={title}
        className={cn('animate-pop-in relative w-full rounded-3xl bg-surface p-6 shadow-2xl outline-none', { sm: 'max-w-sm', md: 'max-w-lg', lg: 'max-w-3xl' }[size])}>
        <div className="mb-4 flex items-start justify-between gap-4">
          <h2 className="font-display text-xl font-semibold">{title}</h2>
          <button onClick={onClose} aria-label="Fechar" className="-m-1 cursor-pointer rounded-full p-1 hover:bg-brand-soft"><Icon name="close" /></button>
        </div>
        {children}
      </div>
    </div>,
    document.body
  )
}

/**
 * Gaveta: side="right|left|top|bottom" (bottom é ótimo pra mobile).
 */
export function Drawer({ open, onClose, title, side = 'right', children }) {
  useScrollLock(open)
  useEscape(onClose, open)
  if (!open) return null
  const pos = {
    right: 'right-0 inset-y-0 w-[min(420px,90vw)] animate-slide-left',
    left: 'left-0 inset-y-0 w-[min(420px,90vw)] animate-slide-right',
    bottom: 'inset-x-0 bottom-0 max-h-[85vh] rounded-t-3xl animate-slide-up',
    top: 'inset-x-0 top-0 max-h-[85vh] rounded-b-3xl animate-[slide-down_320ms_cubic-bezier(.16,1,.3,1)_both]',
  }[side]
  return createPortal(
    <div className="fixed inset-0 z-50">
      <div className="animate-fade-in absolute inset-0 bg-ink/50" onClick={onClose} />
      <aside role="dialog" aria-modal="true" aria-label={title} className={cn('absolute flex flex-col overflow-auto bg-surface p-6 shadow-2xl', pos)}>
        <style>{'@keyframes slide-down { from { transform: translateY(-100%) } to { transform: none } }'}</style>
        {side === 'bottom' && <span className="mx-auto -mt-2 mb-4 h-1.5 w-12 rounded-full bg-line" />}
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-display text-xl font-semibold">{title}</h2>
          <button onClick={onClose} aria-label="Fechar" className="cursor-pointer rounded-full p-1 hover:bg-brand-soft"><Icon name="close" /></button>
        </div>
        {children}
      </aside>
    </div>,
    document.body
  )
}

/* ---------------- Modelos prontos ---------------- */

/** Só a imagem, grande. <ImageModal open src alt onClose /> */
export function ImageModal({ open, onClose, src, alt = '' }) {
  useScrollLock(open)
  useEscape(onClose, open)
  if (!open) return null
  return createPortal(
    <div className="animate-fade-in fixed inset-0 z-50 grid place-items-center bg-black/85 p-4" onClick={onClose}>
      <img src={src} alt={alt} onClick={(e) => e.stopPropagation()} className="animate-pop-in max-h-[88vh] max-w-full rounded-2xl object-contain shadow-2xl" />
      <button onClick={onClose} aria-label="Fechar" className="absolute right-4 top-4 cursor-pointer rounded-full bg-white/10 p-2 text-white hover:bg-white/20"><Icon name="close" /></button>
    </div>,
    document.body
  )
}

/** Imagem de um lado, texto e ações do outro (vira coluna no mobile). */
export function MediaModal({ open, onClose, image, eyebrow, title, children, actions }) {
  useScrollLock(open)
  useEscape(onClose, open)
  if (!open) return null
  return createPortal(
    <div className="fixed inset-0 z-50 grid place-items-center p-4">
      <div className="animate-fade-in absolute inset-0 bg-ink/60 backdrop-blur-sm" onClick={onClose} />
      <div role="dialog" aria-modal="true" aria-label={title} className="animate-pop-in relative grid max-h-[90vh] w-full max-w-3xl overflow-hidden rounded-3xl bg-surface shadow-2xl md:grid-cols-2">
        <img src={image} alt="" className="h-56 w-full object-cover md:h-full" />
        <div className="flex flex-col overflow-auto p-6 md:p-8">
          {eyebrow && <p className="text-sm font-semibold text-brand">{eyebrow}</p>}
          <h2 className="font-display text-2xl font-bold">{title}</h2>
          <div className="mt-3 text-mute">{children}</div>
          {actions && <div className="mt-auto flex flex-wrap gap-2 pt-6">{actions}</div>}
        </div>
        <button onClick={onClose} aria-label="Fechar" className="absolute right-3 top-3 cursor-pointer rounded-full bg-surface/80 p-1.5 backdrop-blur hover:bg-surface"><Icon name="close" /></button>
      </div>
    </div>,
    document.body
  )
}

/** Várias imagens com setas, legenda e miniaturas. images: [{src, caption}] */
export function GalleryModal({ open, onClose, images, start = 0 }) {
  const [i, setI] = useState(start)
  useEffect(() => { if (open) setI(start) }, [open, start])
  useScrollLock(open)
  useEscape(onClose, open)
  useEffect(() => {
    if (!open) return
    const on = (e) => { if (e.key === 'ArrowRight') setI((n) => (n + 1) % images.length); if (e.key === 'ArrowLeft') setI((n) => (n - 1 + images.length) % images.length) }
    window.addEventListener('keydown', on)
    return () => window.removeEventListener('keydown', on)
  }, [open, images.length])
  if (!open) return null
  const step = (d) => setI((n) => (n + d + images.length) % images.length)
  return createPortal(
    // clicar no fundo fecha; foto, setas, legenda e miniaturas param o clique
    <div onClick={onClose} className="animate-fade-in fixed inset-0 z-50 flex flex-col items-center justify-center gap-4 bg-black/90 p-4">
      <div className="relative w-full max-w-4xl">
        <img key={i} src={images[i].src} alt={images[i].caption ?? ''} onClick={(e) => e.stopPropagation()} className="animate-pop-in mx-auto max-h-[68vh] rounded-2xl object-contain" />
        <button onClick={(e) => { e.stopPropagation(); step(-1) }} aria-label="Anterior" className="absolute left-0 top-1/2 -translate-y-1/2 cursor-pointer rounded-full bg-white/15 p-3 text-white hover:bg-white/25"><Icon name="chevronLeft" /></button>
        <button onClick={(e) => { e.stopPropagation(); step(1) }} aria-label="Próxima" className="absolute right-0 top-1/2 -translate-y-1/2 cursor-pointer rounded-full bg-white/15 p-3 text-white hover:bg-white/25"><Icon name="chevronRight" /></button>
      </div>
      {images[i].caption && <p onClick={(e) => e.stopPropagation()} className="text-center text-white/80">{images[i].caption}</p>}
      <div onClick={(e) => e.stopPropagation()} className="flex max-w-full gap-2 overflow-x-auto">
        {images.map((im, n) => (
          <button key={n} onClick={() => setI(n)} className={cn('size-16 shrink-0 cursor-pointer overflow-hidden rounded-xl border-2 transition', n === i ? 'border-white' : 'border-transparent opacity-50 hover:opacity-100')}>
            <img src={im.src} alt="" className="size-full object-cover" />
          </button>
        ))}
      </div>
      <button onClick={onClose} aria-label="Fechar" className="absolute right-4 top-4 cursor-pointer text-white"><Icon name="close" className="size-7" /></button>
    </div>,
    document.body
  )
}

/** Confirmação com ícone (tone: danger | ok | info). */
export function ConfirmModal({ open, onClose, onConfirm, tone = 'danger', title, text, confirmLabel = 'Confirmar', cancelLabel = 'Cancelar' }) {
  const t = { danger: ['bg-err/15 text-err', 'alert', 'bg-err hover:brightness-110'], ok: ['bg-ok/15 text-ok', 'check', 'bg-ok hover:brightness-110'], info: ['bg-brand-soft text-brand', 'info', 'bg-brand hover:bg-brand-dark'] }[tone]
  return (
    <Modal open={open} onClose={onClose} size="sm" title="">
      <div className="-mt-6 text-center">
        <span className={cn('mx-auto grid size-14 place-items-center rounded-full', t[0])}><Icon name={t[1]} className="size-7" /></span>
        <h3 className="mt-4 font-display text-xl font-semibold">{title}</h3>
        <p className="mt-2 text-mute">{text}</p>
        <div className="mt-6 grid grid-cols-2 gap-2">
          <button onClick={onClose} className="h-11 cursor-pointer rounded-full border border-line font-semibold hover:border-brand">{cancelLabel}</button>
          <button onClick={() => { onConfirm?.(); onClose() }} className={cn('h-11 cursor-pointer rounded-full font-semibold text-white', t[2])}>{confirmLabel}</button>
        </div>
      </div>
    </Modal>
  )
}

/** Ocupa a tela inteira (bom pra menu, busca, formulário longo no celular). */
export function FullscreenModal({ open, onClose, title, children }) {
  useScrollLock(open)
  useEscape(onClose, open)
  if (!open) return null
  return createPortal(
    <div role="dialog" aria-modal="true" aria-label={title} className="animate-slide-up fixed inset-0 z-50 flex flex-col bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-4">
        <h2 className="font-display text-xl font-semibold">{title}</h2>
        <button onClick={onClose} aria-label="Fechar" className="cursor-pointer rounded-full p-1.5 hover:bg-brand-soft"><Icon name="close" /></button>
      </div>
      <div className="flex-1 overflow-auto p-5">{children}</div>
    </div>,
    document.body
  )
}
