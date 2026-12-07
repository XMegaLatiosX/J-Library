import { useState, useEffect, useCallback } from 'react'
import { createPortal } from 'react-dom'
import { cn } from '../utils'
import { useScrollLock } from '../hooks'
import Photo from './Photo'
import Icon from '../icons'

/**
 * Grade de fotos + lightbox (setas do teclado, ESC, swipe).
 * layout: "bento" (tamanhos mistos com w:2 / h:2) | "square" (tudo quadrado) | "masonry" (alturas naturais)
 * <Gallery layout="square" images={[{src, alt, w?:2, h?:2}]} />
 */
export default function Gallery({ images, layout = 'bento', cols = 'grid-cols-2 md:grid-cols-3' }) {
  const [open, setOpen] = useState(-1)
  const close = useCallback(() => setOpen(-1), [])
  const step = useCallback((d) => setOpen((i) => (i + d + images.length) % images.length), [images.length])
  useScrollLock(open >= 0)
  useEffect(() => {
    if (open < 0) return
    const on = (e) => { if (e.key === 'Escape') close(); if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1) }
    window.addEventListener('keydown', on)
    return () => window.removeEventListener('keydown', on)
  }, [open, close, step])

  let x0 = 0
  return (
    <>
      <div className={cn(layout === 'masonry' ? 'columns-2 gap-3 md:columns-3 [&>*]:mb-3' : cn('grid gap-3', cols, layout === 'bento' && 'auto-rows-[180px] md:auto-rows-[220px]'))}>
        {images.map((im, i) => (
          <button key={i} onClick={() => setOpen(i)}
            className={cn('group relative block w-full cursor-zoom-in overflow-hidden rounded-2xl',
              layout === 'bento' && cn(im.w === 2 && 'col-span-2', im.h === 2 && 'row-span-2'),
              layout === 'square' && 'aspect-square',
              layout === 'masonry' && 'break-inside-avoid')}>
            <Photo src={im.src} alt={im.alt}
              className={cn('w-full object-cover group-hover:scale-[1.06] group-focus-visible:scale-[1.06]', layout === 'masonry' ? 'h-auto' : 'h-full')} />
            {im.alt && <span className="absolute inset-x-0 bottom-0 translate-y-full bg-gradient-to-t from-black/70 to-transparent p-3 pt-8 text-left text-sm font-semibold text-white transition duration-500 group-hover:translate-y-0">{im.alt}</span>}
          </button>
        ))}
      </div>
      {open >= 0 && createPortal(
        <div className="animate-fade-in fixed inset-0 z-50 grid place-items-center bg-black/90 p-4"
          onClick={close}
          onTouchStart={(e) => (x0 = e.touches[0].clientX)}
          onTouchEnd={(e) => { const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1) }}>
          <img key={open} src={images[open].src} alt={images[open].alt} onClick={(e) => e.stopPropagation()} className="animate-pop-in max-h-[85vh] max-w-full rounded-xl object-contain" />
          <p className="absolute bottom-5 text-sm text-white/70">{open + 1} / {images.length}{images[open].alt && ` · ${images[open].alt}`}</p>
          <button onClick={(e) => { e.stopPropagation(); step(-1) }} aria-label="Anterior" className="absolute left-3 cursor-pointer rounded-full bg-white/10 p-3 text-white hover:bg-white/20"><Icon name="chevronLeft" /></button>
          <button onClick={(e) => { e.stopPropagation(); step(1) }} aria-label="Próxima" className="absolute right-3 cursor-pointer rounded-full bg-white/10 p-3 text-white hover:bg-white/20"><Icon name="chevronRight" /></button>
          <button onClick={close} aria-label="Fechar" className="absolute right-4 top-4 cursor-pointer text-white"><Icon name="close" className="size-7" /></button>
        </div>,
        document.body
      )}
    </>
  )
}
