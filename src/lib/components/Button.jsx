import { cn } from '../utils'
import Icon from '../icons'

const variants = {
  solid: 'bg-brand text-white hover:bg-brand-dark shadow-sm',
  soft: 'bg-brand-soft text-brand hover:brightness-95',
  outline: 'border border-line text-ink hover:border-brand hover:text-brand bg-surface',
  ghost: 'text-ink hover:bg-brand-soft',
  link: 'text-brand underline-offset-4 hover:underline px-0!',
  danger: 'bg-err text-white hover:brightness-110',
  wa: 'bg-wa text-white hover:brightness-105 shadow-sm',
}
const sizes = { sm: 'h-9 px-3 text-sm gap-1.5', md: 'h-11 px-5 gap-2', lg: 'h-13 px-7 text-lg gap-2.5' }

/**
 * <Button variant="solid|soft|outline|ghost|link|danger|wa" size="sm|md|lg"
 *   icon="arrowRight" iconLeft="whatsapp" loading full href="..." />
 * Com href vira <a>.
 */
export default function Button({ variant = 'solid', size = 'md', icon, iconLeft, loading, full, href, className, children, ...rest }) {
  const Tag = href ? 'a' : 'button'
  return (
    <Tag href={href} disabled={loading || rest.disabled}
      className={cn('inline-flex items-center justify-center rounded-full font-semibold transition active:scale-[.97] disabled:opacity-50 disabled:pointer-events-none cursor-pointer',
        variants[variant], sizes[size], full && 'w-full', className)} {...rest}>
      {loading ? <span className="size-4 rounded-full border-2 border-current border-r-transparent animate-spin" /> : iconLeft && <Icon name={iconLeft} className="size-[1.1em]" />}
      {children}
      {icon && !loading && <Icon name={icon} className="size-[1.1em]" />}
    </Tag>
  )
}

export function IconButton({ name, label, className, variant = 'ghost', ...rest }) {
  return (
    <button aria-label={label} title={label}
      className={cn('inline-grid place-items-center size-10 rounded-full transition cursor-pointer', variants[variant], className)} {...rest}>
      <Icon name={name} />
    </button>
  )
}

/* ---------------- Botões animados ---------------- */

/** Brilho que atravessa o botão no hover/foco. <ShineButton>Agendar</ShineButton> */
export function ShineButton({ className, children, ...rest }) {
  return (
    <button className={cn('group relative inline-flex h-12 cursor-pointer items-center justify-center overflow-hidden rounded-full bg-brand px-7 font-semibold text-white shadow-lg shadow-brand/30 transition active:scale-[.97]', className)} {...rest}>
      <span className="absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/50 to-transparent transition-all duration-700 ease-out group-hover:left-[120%] group-focus-visible:left-[120%]" />
      <span className="relative">{children}</span>
    </button>
  )
}

/** Contorno que enche de cor por dentro (from: left | bottom | center). */
export function FillButton({ from = 'left', className, children, ...rest }) {
  const fill = {
    left: 'origin-left scale-x-0 group-hover:scale-x-100 group-focus-visible:scale-x-100',
    bottom: 'origin-bottom scale-y-0 group-hover:scale-y-100 group-focus-visible:scale-y-100',
    center: 'scale-0 rounded-full group-hover:scale-150 group-focus-visible:scale-150',
  }[from]
  return (
    <button className={cn('group relative inline-flex h-12 cursor-pointer items-center justify-center overflow-hidden rounded-full border-2 border-brand px-7 font-semibold text-brand transition-colors duration-300 hover:text-white focus-visible:text-white active:scale-[.97]', className)} {...rest}>
      <span className={cn('absolute inset-0 bg-brand transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)]', fill)} />
      <span className="relative">{children}</span>
    </button>
  )
}

/** Seta que aparece girando dentro de um círculo no hover. */
export function ArrowButton({ className, children, href, ...rest }) {
  const Tag = href ? 'a' : 'button'
  return (
    <Tag href={href} className={cn('group inline-flex h-12 cursor-pointer items-center gap-3 rounded-full bg-ink pl-6 pr-1.5 font-semibold text-surface transition active:scale-[.97]', className)} {...rest}>
      {children}
      <span className="grid size-9 place-items-center rounded-full bg-brand text-white transition-all duration-500 group-hover:rotate-[360deg] group-hover:bg-accent group-hover:text-ink group-focus-visible:rotate-[360deg]">
        <Icon name="arrowRight" className="size-4 -rotate-45 transition-transform duration-500 group-hover:rotate-0 group-focus-visible:rotate-0" />
      </span>
    </Tag>
  )
}

/** Texto que troca deslizando por outro no hover (o de baixo sobe). */
export function SwapButton({ hoverText, className, children, ...rest }) {
  return (
    <button className={cn('group relative inline-flex h-12 cursor-pointer items-center justify-center overflow-hidden rounded-full bg-brand px-7 font-semibold text-white active:scale-[.97]', className)} {...rest}>
      <span className="transition-transform duration-300 group-hover:-translate-y-[150%] group-focus-visible:-translate-y-[150%]">{children}</span>
      <span className="absolute inset-0 grid translate-y-[150%] place-items-center transition-transform duration-300 group-hover:translate-y-0 group-focus-visible:translate-y-0">{hoverText ?? children}</span>
    </button>
  )
}

/** Botão "ímã": puxa levemente na direção do mouse. */
export function MagneticButton({ strength = 0.35, className, children, ...rest }) {
  const move = (e) => {
    const b = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.transform = `translate(${(e.clientX - b.left - b.width / 2) * strength}px, ${(e.clientY - b.top - b.height / 2) * strength}px)`
  }
  return (
    <button onPointerMove={move} onPointerLeave={(e) => (e.currentTarget.style.transform = '')}
      className={cn('inline-flex h-12 cursor-pointer items-center justify-center rounded-full bg-brand px-7 font-semibold text-white transition-transform duration-200 ease-out', className)} {...rest}>
      {children}
    </button>
  )
}

/** Borda com gradiente girando (fica bonito no tema neon). */
export function GlowButton({ className, children, ...rest }) {
  return (
    <button className={cn('group relative inline-flex h-12 cursor-pointer items-center justify-center overflow-hidden rounded-full p-[2px] font-semibold active:scale-[.97]', className)} {...rest}>
      <span className="absolute inset-[-100%] animate-[spin_3s_linear_infinite] bg-[conic-gradient(from_0deg,var(--color-brand),var(--color-accent),var(--color-brand))] opacity-70 transition group-hover:opacity-100" />
      <span className="relative inline-flex h-full items-center rounded-full bg-surface px-7 text-ink transition group-hover:bg-transparent group-hover:text-white">{children}</span>
    </button>
  )
}

/** Seta que entra pela direita no hover/foco e empurra o texto (a largura não muda). */
export function RevealArrowButton({ className, children, href, ...rest }) {
  const Tag = href ? 'a' : 'button'
  return (
    <Tag href={href} className={cn('group relative inline-flex h-12 cursor-pointer items-center overflow-hidden rounded-full bg-brand px-7 font-semibold text-white transition-all duration-300 ease-out hover:pl-4 hover:pr-10 focus-visible:pl-4 focus-visible:pr-10 active:scale-[.97]', className)} {...rest}>
      {children}
      <Icon name="arrowRight" className="absolute right-4 size-4 translate-x-8 opacity-0 transition duration-300 ease-out group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100" />
    </Tag>
  )
}
