import { useState, useEffect } from 'react'
import { cn } from '../utils'
import { useScrollLock } from '../hooks'
import Icon from '../icons'
import Button from './Button'

/**
 * Navbar fixa: fica sólida ao rolar, destaca a seção ativa e tem menu mobile.
 * <Navbar brand="Marca" links={[{href:'#sobre',label:'Sobre'}]} cta={{label:'Agendar', href:'#contato'}} />
 * `contained` = usa position sticky (pra preview dentro de caixas)
 * `indicator` = "pill" (fundo) | "underline" (linha na cor principal + negrito sublinhado)
 * `onNavigate(href)` = se passar, os links não saem da página (SPA / demo): só muda o ativo
 */
export default function Navbar({ brand = 'Marca', links = [], cta, contained, indicator = 'underline', onNavigate, initial = '' }) {
  const [open, setOpen] = useState(false)
  const [solid, setSolid] = useState(false)
  const [active, setActive] = useState(initial)
  const go = (href) => (e) => {
    setOpen(false)
    if (onNavigate) { e.preventDefault(); setActive(href); onNavigate(href) }
  }
  useScrollLock(open && !contained)

  useEffect(() => {
    const on = () => setSolid(window.scrollY > 20)
    on(); window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  // seção ativa (só quando os links são âncoras reais da página)
  useEffect(() => {
    if (onNavigate) return
    const els = links.map((l) => document.querySelector(l.href)).filter(Boolean)
    if (!els.length) return
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive('#' + e.target.id)), { rootMargin: '-45% 0px -50% 0px' })
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [links, onNavigate])

  return (
    <header className={cn(contained ? 'sticky' : 'fixed inset-x-0', 'top-0 z-40 transition', solid || contained ? 'bg-surface/85 backdrop-blur border-b border-line' : 'bg-transparent')}>
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <a href="#" className="font-display text-xl font-bold">{brand}</a>
        <ul className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} onClick={go(l.href)} aria-current={active === l.href ? 'page' : undefined}
                className={cn('relative block px-4 py-2 text-sm transition hover:text-brand',
                  indicator === 'pill' && cn('rounded-full font-semibold', active === l.href && 'bg-brand-soft text-brand'),
                  indicator === 'underline' && (active === l.href ? 'font-bold underline decoration-2 underline-offset-[6px]' : 'font-medium text-ink-2'))}>
                {l.label}
                {indicator === 'underline' && <span className={cn('absolute inset-x-4 -bottom-[13px] h-[3px] rounded-full bg-brand transition-transform duration-300', active === l.href ? 'scale-x-100' : 'scale-x-0')} />}
              </a>
            </li>
          ))}
          {cta && <li className="ml-2"><Button size="sm" href={cta.href} onClick={go(cta.href)}>{cta.label}</Button></li>}
        </ul>
        <button className="md:hidden cursor-pointer" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>
          <Icon name={open ? 'close' : 'menu'} className="size-6" />
        </button>
      </nav>
      {open && (
        <div className="animate-fade-in border-t border-line bg-surface px-5 pb-6 md:hidden">
          {links.map((l) => <a key={l.href} href={l.href} onClick={go(l.href)} className={cn('flex items-center justify-between border-b border-line py-4', active === l.href ? 'font-bold text-brand' : 'font-semibold')}>{l.label}{active === l.href && <span className="size-2 rounded-full bg-brand" />}</a>)}
          {cta && <Button full className="mt-5" href={cta.href} onClick={go(cta.href)}>{cta.label}</Button>}
        </div>
      )}
    </header>
  )
}
