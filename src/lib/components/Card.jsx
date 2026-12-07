import { cn } from '../utils'
import Photo from './Photo'
import Icon from '../icons'

const RATIOS = { '4/3': 'aspect-[4/3]', '16/9': 'aspect-video', '1/1': 'aspect-square', '3/4': 'aspect-[3/4]', '4/5': 'aspect-[4/5]', '21/9': 'aspect-[21/9]' }

/**
 * Card genérico.
 * layout: "stack" foto em cima | "side" foto ao lado | "cover" foto de fundo, texto embaixo | "cover-side" foto de fundo, texto num lado
 * shape:  proporção do CARD INTEIRO ("1/1" | "3/4" | "4/5" | "4/3" | "16/9"). Sem shape o card cresce com o conteúdo.
 * ratio:  proporção só da imagem no "stack" sem shape.   reverse: foto/texto do outro lado (side e cover-side)
 * <Card layout="cover" shape="3/4" image={url} eyebrow="..." title="..." text="..." footer={<Button/>} hover />
 */
export default function Card({ image, imageAlt = '', ratio = '4/3', shape, layout, horizontal, reverse, title, eyebrow, text, footer, hover, className, children }) {
  const lay = layout ?? (horizontal ? 'side' : 'stack')
  const cover = lay === 'cover' || lay === 'cover-side'
  const pic = image && <Photo src={image} alt={imageAlt} className="size-full object-cover group-hover:scale-[1.06] group-focus-within:scale-[1.06]" />
  const body = (
    <>
      {eyebrow && <p className={cn('mb-1 text-sm font-semibold', cover ? 'text-white/75' : 'text-brand')}>{eyebrow}</p>}
      {title && <h3 className={cn('font-display font-semibold', cover ? 'text-2xl font-bold' : 'text-lg')}>{title}</h3>}
      {text && <p className={cn('mt-1.5', cover ? 'text-white/80' : 'text-mute', shape && 'line-clamp-3')}>{text}</p>}
      {children}
      {footer && <div className="mt-4">{footer}</div>}
    </>
  )
  const base = cn('group relative overflow-hidden rounded-2xl', shape && RATIOS[shape],
    hover && 'transition duration-500 hover:-translate-y-1 hover:shadow-xl hover:shadow-brand/10 focus-within:-translate-y-1', className)

  if (cover) {
    const side = lay === 'cover-side'
    return (
      <article className={cn(base, !shape && 'aspect-[4/5]', 'isolate bg-ink text-white')}>
        <div className="absolute inset-0 -z-10 overflow-hidden">{pic}</div>
        <div className={cn('absolute inset-0 -z-10', side
          ? (reverse ? 'bg-gradient-to-l' : 'bg-gradient-to-r') + ' from-black/85 via-black/55 to-transparent'
          : 'bg-gradient-to-t from-black/85 via-black/35 to-transparent')} />
        <div className={cn('absolute flex flex-col justify-end p-6', side
          ? cn('inset-y-0 w-full sm:w-3/5', reverse ? 'right-0' : 'left-0')
          : 'inset-x-0 bottom-0')}>{body}</div>
      </article>
    )
  }

  if (lay === 'side') {
    return (
      <article className={cn(base, 'grid border border-line bg-surface',
        reverse ? 'sm:grid-cols-[3fr_minmax(0,2fr)]' : 'sm:grid-cols-[minmax(0,2fr)_3fr]',
        shape && 'grid-rows-[minmax(0,1fr)_auto] sm:grid-rows-1')}>
        {image && <div className={cn('overflow-hidden', shape ? 'min-h-0' : 'aspect-[4/3] sm:aspect-auto sm:h-full', reverse && 'sm:order-2')}>{pic}</div>}
        <div className="flex flex-col justify-center p-5">{body}</div>
      </article>
    )
  }

  return (
    <article className={cn(base, 'border border-line bg-surface', shape && 'flex flex-col')}>
      {image && <div className={cn('overflow-hidden', shape ? 'min-h-0 flex-1' : RATIOS[ratio])}>{pic}</div>}
      <div className="p-5">{body}</div>
    </article>
  )
}

/** Texto por cima da imagem (escurece embaixo). Bom pra categorias e destinos. */
export function OverlayCard({ image, title, text, tag, ratio = '3/4', href = '#' }) {
  return (
    <a href={href} className={cn('group relative block overflow-hidden rounded-3xl', RATIOS[ratio])}>
      <Photo src={image} alt="" className="absolute inset-0 size-full object-cover group-hover:scale-[1.06]" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
      {tag && <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-ink">{tag}</span>}
      <div className="absolute inset-x-0 bottom-0 p-5 text-white">
        <h3 className="font-display text-xl font-bold">{title}</h3>
        {text && <p className="mt-1 max-h-0 overflow-hidden text-sm text-white/80 opacity-0 transition-all duration-500 group-hover:max-h-20 group-hover:opacity-100">{text}</p>}
      </div>
    </a>
  )
}

/** Produto/serviço com preço, preço antigo e selo. */
export function ProductCard({ image, title, price, oldPrice, badge, rating, onAdd, actionLabel = 'Quero' }) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-line bg-surface">
      <div className="relative aspect-square overflow-hidden bg-bg">
        <Photo src={image} alt={title} className="size-full object-cover group-hover:scale-[1.06]" />
        {badge && <span className="absolute left-3 top-3 rounded-full bg-err px-2.5 py-1 text-xs font-bold text-white">{badge}</span>}
      </div>
      <div className="p-4">
        <h3 className="font-semibold">{title}</h3>
        {rating && <p className="mt-0.5 text-sm text-accent">{'★'.repeat(Math.round(rating))}<span className="text-mute"> {rating}</span></p>}
        <div className="mt-3 flex items-end justify-between gap-2">
          <p><span className="font-display text-xl font-bold">{price}</span>{oldPrice && <span className="ml-2 text-sm text-mute line-through">{oldPrice}</span>}</p>
          <button onClick={onAdd} className="cursor-pointer rounded-full bg-brand px-4 py-2 text-sm font-semibold text-white transition hover:bg-brand-dark">{actionLabel}</button>
        </div>
      </div>
    </article>
  )
}

/** Pessoa da equipe com redes que aparecem no hover. */
export function ProfileCard({ photo, name, role, socials = [] }) {
  return (
    <article className="group text-center">
      <div className="relative mx-auto aspect-[3/4] overflow-hidden rounded-3xl">
        <Photo src={photo} alt={name} className="size-full object-cover group-hover:scale-[1.06]" />
        {socials.length > 0 && (
          <div className="absolute inset-x-0 bottom-0 flex translate-y-full justify-center gap-2 p-4 transition duration-500 group-hover:translate-y-0">
            {socials.map((s) => <a key={s.icon} href={s.href} aria-label={s.icon} className="grid size-10 place-items-center rounded-full bg-white text-ink shadow hover:text-brand"><Icon name={s.icon} className="size-5" /></a>)}
          </div>
        )}
      </div>
      <h3 className="mt-4 font-display text-lg font-semibold">{name}</h3>
      <p className="text-sm text-mute">{role}</p>
    </article>
  )
}

/** Post/artigo com data e tempo de leitura. */
export function PostCard({ image, title, excerpt, date, readTime, tag, href = '#' }) {
  return (
    <a href={href} className="group block">
      <div className="aspect-video overflow-hidden rounded-2xl"><Photo src={image} alt="" className="size-full object-cover group-hover:scale-[1.06]" /></div>
      <p className="mt-4 flex items-center gap-2 text-sm text-mute">{tag && <span className="font-semibold text-brand">{tag}</span>}{date}{readTime && <>{' · '}{readTime}</>}</p>
      <h3 className="mt-1 font-display text-lg font-semibold transition group-hover:text-brand">{title}</h3>
      {excerpt && <p className="mt-1 line-clamp-2 text-mute">{excerpt}</p>}
    </a>
  )
}

/** Número grande com variação (dashboards). trend > 0 verde, < 0 vermelho. */
export function StatCard({ label, value, trend, icon = 'calendar' }) {
  return (
    <div className="rounded-2xl border border-line bg-surface p-5">
      <div className="flex items-center justify-between">
        <p className="text-sm font-semibold text-mute">{label}</p>
        <span className="grid size-9 place-items-center rounded-xl bg-brand-soft text-brand"><Icon name={icon} className="size-5" /></span>
      </div>
      <p className="mt-3 font-display text-3xl font-bold">{value}</p>
      {trend != null && <p className={cn('mt-1 text-sm font-semibold', trend >= 0 ? 'text-ok' : 'text-err')}>{trend >= 0 ? '▲' : '▼'} {Math.abs(trend)}% <span className="font-normal text-mute">vs. mês passado</span></p>}
    </div>
  )
}

/** Cartão-link com ícone e seta (serviços, atalhos). */
export function IconCard({ icon, title, text, href = '#' }) {
  return (
    <a href={href} className="group flex items-start gap-4 rounded-2xl border border-line bg-surface p-5 transition hover:border-brand">
      <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-brand-soft text-brand transition group-hover:bg-brand group-hover:text-white"><Icon name={icon} className="size-6" /></span>
      <div className="flex-1"><h3 className="font-semibold">{title}</h3><p className="mt-1 text-sm text-mute">{text}</p></div>
      <Icon name="arrowRight" className="mt-1 size-5 -translate-x-1 text-mute opacity-0 transition group-hover:translate-x-0 group-hover:text-brand group-hover:opacity-100" />
    </a>
  )
}

/** Vidro fosco por cima de uma foto. */
export function GlassCard({ image, title, text }) {
  return (
    <div className="relative overflow-hidden rounded-3xl p-6 md:p-10">
      <Photo src={image} alt="" className="absolute inset-0 size-full object-cover" />
      <div className="relative max-w-sm rounded-2xl border border-white/30 bg-white/15 p-6 text-white backdrop-blur-xl">
        <h3 className="font-display text-xl font-bold">{title}</h3>
        <p className="mt-2 text-white/85">{text}</p>
      </div>
    </div>
  )
}

/** Vira ao passar o mouse (ou tocar): frente com foto, verso com texto. */
export function FlipCard({ image, title, back }) {
  return (
    <div className="group aspect-[3/4] [perspective:1000px]" tabIndex={0}>
      <div className="relative size-full transition-transform duration-700 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)] group-focus:[transform:rotateY(180deg)]">
        <div className="absolute inset-0 overflow-hidden rounded-3xl [backface-visibility:hidden]">
          <Photo src={image} alt="" className="size-full object-cover" />
          <p className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 p-5 font-display text-xl font-bold text-white">{title}</p>
        </div>
        <div className="absolute inset-0 grid place-items-center rounded-3xl bg-brand p-6 text-center text-white [backface-visibility:hidden] [transform:rotateY(180deg)]">{back}</div>
      </div>
    </div>
  )
}
