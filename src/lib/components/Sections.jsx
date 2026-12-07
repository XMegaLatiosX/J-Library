import { cn } from '../utils'
import Button from './Button'
import Icon from '../icons'
import Photo from './Photo'
import { useState } from 'react'
import { Float } from './Motion'
import { useCycle } from '../hooks'

/** Wrapper de seção com título padrão. <Section id="servicos" eyebrow="Serviços" title="..." text="..."> */
export function Section({ id, eyebrow, title, text, center, className, children }) {
  return (
    <section id={id} className={cn('mx-auto max-w-6xl scroll-mt-20 px-5 py-20', className)}>
      {(title || eyebrow) && (
        <header className={cn('mb-10 max-w-2xl', center && 'mx-auto text-center')}>
          {eyebrow && <p className="mb-2 font-semibold text-brand">{eyebrow}</p>}
          {title && <h2 className="font-display text-3xl font-bold tracking-tight md:text-4xl">{title}</h2>}
          {text && <p className="mt-3 text-lg text-mute">{text}</p>}
        </header>
      )}
      {children}
    </section>
  )
}

/**
 * Hero. variant:
 *  "image"    foto de fundo escurecida
 *  "split"    texto + foto ao lado com selo de avaliação
 *  "gradient" fundo com manchas de cor se mexendo, tipografia grande
 *  "collage"  texto + mosaico de fotos flutuando
 *  "form"     foto de fundo + cartão de agendamento rápido
 *  "minimal"  só tipografia gigante + faixa de serviços
 *  "video"    vídeo de fundo (video="url.mp4"), image vira poster
 *  "rotating" palavra grande fixa + palavra que troca (lead="Mais" words=[...]), stats e foto.
 *             No celular: foto de fundo, título em cima e botão embaixo (o do João).
 * <Hero variant="image" image={url} images={[...]} title text primary={{label, href}} secondary={{label, href}} />
 */
export function Hero({ variant = 'image', image, images = [], video, title, text, primary, secondary, badge, small, services = [], onSubmit, lead, words, stats }) {
  if (variant === 'rotating') return <HeroRotating {...{ image, text, primary, secondary, badge, small, lead, words, stats }} />

  const Btns = ({ light }) => (
    <div className={cn('mt-8 flex flex-wrap gap-3', light && 'justify-center')}>
      {primary && <Button size="lg" href={primary.href} icon="arrowRight">{primary.label}</Button>}
      {secondary && <Button size="lg" variant="outline" className={light ? 'border-white/40 bg-white/10 text-white hover:text-white backdrop-blur' : ''} href={secondary.href}>{secondary.label}</Button>}
    </div>
  )

  if (variant === 'gradient') {
    return (
      <section className={cn('relative isolate grid place-items-center overflow-hidden px-5 text-center', small ? 'min-h-[460px]' : 'min-h-[88vh]')}>
        <style>{'@keyframes blob{0%,100%{transform:translate(0,0) scale(1)}33%{transform:translate(30px,-40px) scale(1.1)}66%{transform:translate(-25px,20px) scale(.95)}}'}</style>
        <div className="absolute -left-20 top-0 -z-10 size-96 rounded-full bg-brand/40 blur-3xl [animation:blob_12s_infinite]" />
        <div className="absolute -right-10 top-20 -z-10 size-80 rounded-full bg-accent/40 blur-3xl [animation:blob_14s_infinite_reverse]" />
        <div className="absolute bottom-0 left-1/3 -z-10 size-72 rounded-full bg-brand-dark/30 blur-3xl [animation:blob_16s_infinite]" />
        <div className="max-w-4xl py-20">
          {badge && <span className="enter mb-5 inline-flex items-center gap-2 rounded-full border border-line bg-surface/70 px-3 py-1 text-sm font-semibold backdrop-blur"><span className="size-2 animate-pulse rounded-full bg-ok" />{badge}</span>}
          <h1 className="enter font-display text-5xl font-bold leading-[1.05] tracking-tight md:text-7xl" style={{ '--d': '100ms' }}>{title}</h1>
          <p className="enter mx-auto mt-6 max-w-xl text-lg text-mute" style={{ '--d': '220ms' }}>{text}</p>
          <div className="enter" style={{ '--d': '340ms' }}><Btns light={false} /></div>
        </div>
      </section>
    )
  }

  if (variant === 'collage') {
    const [a, b, c] = images.length ? images : [image, image, image]
    return (
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 md:grid-cols-2 md:py-24">
        <div>
          {badge && <span className="mb-4 inline-block rounded-full bg-brand-soft px-3 py-1 text-sm font-semibold text-brand">{badge}</span>}
          <h1 className="font-display text-4xl font-bold leading-tight tracking-tight md:text-6xl">{title}</h1>
          <p className="mt-5 text-lg text-mute">{text}</p>
          <Btns />
        </div>
        <div className="relative h-[420px]">
          <Photo src={a} alt="" className="absolute left-0 top-6 h-64 w-[55%] rounded-3xl object-cover shadow-xl" />
          <Photo src={b} alt="" className="absolute right-0 top-0 h-48 w-[42%] rounded-3xl object-cover shadow-xl" />
          <Photo src={c} alt="" className="absolute bottom-0 right-[8%] h-52 w-[50%] rounded-3xl object-cover shadow-xl" />
          <Float className="absolute bottom-16 left-2"><div className="rounded-2xl bg-surface px-4 py-3 shadow-xl"><p className="font-display text-xl font-bold">4,9 ★</p><p className="text-xs text-mute">no Google</p></div></Float>
          <Float delay={1.3} className="absolute right-[44%] top-0"><div className="flex items-center gap-2 rounded-full bg-surface px-3 py-2 text-sm font-semibold shadow-xl"><span className="size-2 rounded-full bg-ok" />Horário hoje</div></Float>
        </div>
      </section>
    )
  }

  if (variant === 'form') {
    return <HeroForm {...{ image, title, text, badge, services, onSubmit }} />
  }

  if (variant === 'minimal') {
    return (
      <section className="overflow-hidden px-5 pt-20">
        <div className="mx-auto max-w-6xl">
          {badge && <p className="mb-6 font-semibold text-brand">{badge}</p>}
          <h1 className="font-display text-[clamp(3rem,10vw,8rem)] font-bold leading-[.9] tracking-tighter">{title}</h1>
          <div className="mt-8 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <p className="max-w-md text-lg text-mute">{text}</p>
            {primary && <Button size="lg" href={primary.href} icon="arrowRight">{primary.label}</Button>}
          </div>
        </div>
        {services.length > 0 && (
          <div className="mt-16 -mx-5 overflow-hidden border-y border-line bg-surface py-5">
            <div className="flex w-max animate-marquee gap-12" style={{ '--marquee-speed': '25s' }}>
              {[...services, ...services].map((sv, i) => <span key={i} className="flex items-center gap-12 font-display text-2xl font-semibold">{sv}<span className="text-brand">✦</span></span>)}
            </div>
          </div>
        )}
      </section>
    )
  }

  if (variant === 'video') {
    return (
      <section className={cn('relative isolate grid place-items-center overflow-hidden px-5 text-center text-white', small ? 'min-h-[420px]' : 'min-h-[88vh]')}>
        {video
          ? <video src={video} poster={image} autoPlay muted loop playsInline className="absolute inset-0 -z-20 size-full object-cover" />
          : <Photo src={image} alt="" className="slowzoom absolute inset-0 -z-20 size-full object-cover" />}
        <div className="absolute inset-0 -z-10 bg-black/55" />
        <div className="max-w-3xl py-24">
          <h1 className="font-display text-4xl font-bold leading-tight md:text-6xl">{title}</h1>
          <p className="mx-auto mt-5 max-w-xl text-lg text-white/80">{text}</p>
          <Btns light />
        </div>
      </section>
    )
  }

  if (variant === 'split') {
    return (
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 md:grid-cols-2 md:py-24">
        <div>
          {badge && <span className="enter mb-4 inline-block rounded-full bg-brand-soft px-3 py-1 text-sm font-semibold text-brand">{badge}</span>}
          <h1 className="font-display text-4xl font-bold leading-tight tracking-tight md:text-6xl">{title}</h1>
          <p className="mt-5 text-lg text-mute">{text}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            {primary && <Button size="lg" href={primary.href} icon="arrowRight">{primary.label}</Button>}
            {secondary && <Button size="lg" variant="outline" href={secondary.href}>{secondary.label}</Button>}
          </div>
        </div>
        <div className="relative">
          <Photo src={image} alt="" className="aspect-[4/5] w-full rounded-[2rem] object-cover shadow-2xl" />
          <div className="absolute -bottom-5 -left-5 rounded-2xl bg-surface p-4 shadow-xl">
            <p className="font-display text-2xl font-bold">4,9 ★</p><p className="text-sm text-mute">+120 avaliações</p>
          </div>
        </div>
      </section>
    )
  }
  return (
    <section className={cn('relative isolate grid place-items-center overflow-hidden px-5 text-center text-white', small ? 'min-h-[420px]' : 'min-h-[88vh]')}>
      <Photo src={image} alt="" className="absolute inset-0 -z-20 size-full object-cover" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/80 via-black/50 to-black/30" />
      <div className="max-w-3xl py-24">
        {badge && <span className="mb-5 inline-block rounded-full bg-white/15 px-3 py-1 text-sm font-semibold backdrop-blur">{badge}</span>}
        <h1 className="font-display text-4xl font-bold leading-tight tracking-tight md:text-6xl">{title}</h1>
        <p className="mx-auto mt-5 max-w-xl text-lg text-white/80">{text}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {primary && <Button size="lg" href={primary.href} icon="arrowRight">{primary.label}</Button>}
          {secondary && <Button size="lg" variant="outline" className="border-white/40 bg-white/10 text-white hover:text-white backdrop-blur" href={secondary.href}>{secondary.label}</Button>}
        </div>
      </div>
    </section>
  )
}

/**
 * Palavra grande fixa à esquerda + palavra que troca à direita.
 * Palavra de 3+ termos quebra em 2 linhas; palavra curta fica maior. Nada pula: reserva o espaço da maior.
 * <RotatingHeadline lead="Mais" words={['força.', 'confiança.', 'qualidade de vida.']} />
 */
export function RotatingHeadline({ lead, words, ms = 2200, center, className }) {
  const i = useCycle(words.length, ms)
  const lines = (w) => (w.split(' ').length > 2 ? [w.split(' ')[0], w.split(' ').slice(1).join(' ')] : [w])
  const size = (w) => (lines(w).length === 1 ? 'text-[1.3em] leading-[0.85]' : '')
  return (
    <h1 className={cn('flex items-center gap-3 font-display font-extrabold uppercase leading-[0.88] tracking-tight sm:gap-5 md:gap-7', center && 'justify-center', className)}>
      <span className="sr-only">{lead} {words.join(', ')}</span>
      <span aria-hidden="true" className="text-[clamp(3rem,13vw,7rem)] leading-[0.8]">{lead}</span>
      <span aria-hidden="true" className="relative grid text-left text-[clamp(1rem,4.3vw,2.8rem)]">
        <span className="invisible col-start-1 row-start-1">
          {words.map((w) => <span key={w} className={cn('block h-0 overflow-hidden', size(w))}>{lines(w).map((l) => <span key={l} className="block">{l}</span>)}</span>)}
          <span className="block">X</span><span className="block">X</span>
        </span>
        {words.map((w, k) => (
          <span key={w} className={cn('col-start-1 row-start-1 flex flex-col justify-center text-brand transition-all duration-700 ease-[cubic-bezier(.16,1,.3,1)]',
            k === i ? 'translate-y-0 opacity-100' : k === (i - 1 + words.length) % words.length ? '-translate-y-6 opacity-0' : 'translate-y-6 opacity-0')}>
            {lines(w).map((l) => <span key={l} className={cn('block whitespace-nowrap', size(w))}>{l}</span>)}
          </span>
        ))}
      </span>
    </h1>
  )
}

function HeroRotating({ image, text, primary, secondary, badge, small, lead = 'Mais', words = [], stats = [] }) {
  const Kicker = ({ className }) => badge && (
    <p className={cn('inline-flex items-center gap-2 rounded-full border border-brand/60 bg-brand/15 px-3 py-1 font-semibold uppercase tracking-[0.18em] backdrop-blur', className)}>
      <span className="size-1.5 rounded-full bg-brand" />{badge}
    </p>
  )
  return (
    <>
      {/* celular: título em cima, foto de fundo, números + botão embaixo */}
      <section className={cn('relative isolate flex flex-col justify-between overflow-hidden bg-neutral-950 px-5 pb-5 pt-6 text-white md:hidden', small ? 'min-h-[640px]' : 'min-h-[100svh]')}>
        <div className="absolute inset-0 -z-10" aria-hidden="true">
          <Photo src={image} alt="" className="slowzoom size-full object-cover object-[60%_35%]" />
          <div className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-neutral-950 via-neutral-950/80 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-neutral-950 via-neutral-950/85 to-transparent" />
        </div>
        <div className="text-center">
          <Kicker className="mx-auto mb-3 text-[11px]" />
          <RotatingHeadline lead={lead} words={words} center />
          {text && <p className="mx-auto mt-3 max-w-xs text-[15px] leading-relaxed text-white/85">{text}</p>}
        </div>
        <div className="mx-auto w-full max-w-sm">
          {stats.length > 0 && (
            <div className="mb-3 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-[11px] text-white/80">
              {stats.map((s, k) => (
                <div key={s.label} className="flex items-center gap-1 whitespace-nowrap">
                  {k > 0 && <span className="mr-2 size-1 rounded-full bg-white/40" aria-hidden="true" />}
                  <span className="font-display text-sm font-bold text-white">{s.value}</span><span>{s.label}</span>
                </div>
              ))}
            </div>
          )}
          {primary && <Button size="lg" full href={primary.href} icon="arrowRight" className="rounded-2xl">{primary.label}</Button>}
          {secondary && (
            <a href={secondary.href} className="mt-2 flex flex-col items-center py-2 text-sm font-semibold text-white/80">
              <span className="underline decoration-white/30 underline-offset-4">{secondary.label}</span>
              <Icon name="chevronDown" className="mt-0.5 size-4 animate-bounce text-white/50" />
            </a>
          )}
        </div>
      </section>

      {/* desktop: texto + foto ao lado */}
      <section className="hidden bg-neutral-950 text-white md:block">
        <div className={cn('mx-auto grid max-w-6xl grid-cols-[1.1fr_0.9fr] items-center gap-10 px-5', small ? 'py-12' : 'pb-20 pt-16')}>
          <div>
            <Kicker className="mb-5 text-xs" />
            <RotatingHeadline lead={lead} words={words} />
            {text && <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/85">{text}</p>}
            <div className="mt-9 flex flex-wrap items-center gap-4">
              {primary && <Button size="lg" href={primary.href} icon="arrowRight" className="rounded-2xl">{primary.label}</Button>}
              {secondary && <a href={secondary.href} className="inline-flex items-center gap-1 px-2 py-3 font-semibold text-white/80 underline decoration-white/30 underline-offset-4 hover:text-white">{secondary.label}<Icon name="chevronDown" className="size-4 text-white/50" /></a>}
            </div>
            {stats.length > 0 && (
              <div className="mt-12 grid grid-cols-3 divide-x divide-white/15">
                {stats.map((s) => (
                  <div key={s.label} className="px-5 first:pl-0">
                    <span className="block font-display text-4xl font-bold leading-none">{s.value}</span>
                    <span className="mt-1 block text-sm text-white/65">{s.label}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
          <div className={cn('overflow-hidden rounded-[28px] shadow-[0_30px_60px_-20px] shadow-brand/50', small ? 'h-[440px]' : 'h-[560px]')}>
            <Photo src={image} alt="" className="slowzoom size-full object-cover" />
          </div>
        </div>
      </section>
    </>
  )
}

function HeroForm({ image, title, text, badge, services, onSubmit }) {
  const [sv, setSv] = useState(services[0] ?? '')
  const [day, setDay] = useState('Amanhã')
  return (
    <section className="relative isolate overflow-hidden px-5 py-16 text-white md:py-24">
      <Photo src={image} alt="" className="absolute inset-0 -z-20 size-full object-cover" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/80 via-black/60 to-black/20" />
      <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-[1.2fr_1fr]">
        <div>
          {badge && <span className="mb-4 inline-block rounded-full bg-white/15 px-3 py-1 text-sm font-semibold backdrop-blur">{badge}</span>}
          <h1 className="font-display text-4xl font-bold leading-tight md:text-6xl">{title}</h1>
          <p className="mt-5 max-w-lg text-lg text-white/80">{text}</p>
        </div>
        <form onSubmit={(e) => { e.preventDefault(); onSubmit?.({ service: sv, day }) }} className="rounded-3xl bg-surface p-6 text-ink shadow-2xl">
          <p className="font-display text-xl font-semibold">Marque em 30 segundos</p>
          <label className="mt-4 block text-sm font-semibold text-ink-2">Serviço</label>
          <select value={sv} onChange={(e) => setSv(e.target.value)} className="mt-1.5 h-12 w-full rounded-xl border border-line bg-surface px-3">{services.map((x) => <option key={x}>{x}</option>)}</select>
          <p className="mt-4 text-sm font-semibold text-ink-2">Quando?</p>
          <div className="mt-1.5 grid grid-cols-3 gap-2">
            {['Hoje', 'Amanhã', 'Essa semana'].map((d) => <button type="button" key={d} onClick={() => setDay(d)} className={cn('cursor-pointer rounded-xl border py-2.5 text-sm font-semibold', day === d ? 'border-brand bg-brand-soft text-brand' : 'border-line')}>{d}</button>)}
          </div>
          <Button type="submit" variant="wa" iconLeft="whatsapp" full className="mt-5">Pedir horário</Button>
        </form>
      </div>
    </section>
  )
}

/**
 * Chamada final. variant: "banner" | "split" (com foto) | "newsletter" | "whatsapp" | "card"
 * <CTABanner variant="split" image={url} title text action={{label, href}} />
 */
export function CTABanner({ variant = 'banner', title, text, action, image, avatar, name, onSubscribe, children }) {
  if (variant === 'split') return (
    <div className="grid overflow-hidden rounded-[2rem] bg-ink text-white md:grid-cols-2">
      <div className="p-8 md:p-12">
        <h2 className="font-display text-3xl font-bold">{title}</h2>
        {text && <p className="mt-3 text-white/70">{text}</p>}
        {action && <Button size="lg" className="mt-6" href={action.href} icon="arrowRight">{action.label}</Button>}
      </div>
      <Photo src={image} alt="" className="h-56 w-full object-cover md:h-full" />
    </div>
  )
  if (variant === 'newsletter') return <NewsletterCTA {...{ title, text, onSubscribe }} />
  if (variant === 'whatsapp') return (
    <div className="flex flex-col items-center gap-6 rounded-[2rem] border border-line bg-surface p-8 md:flex-row md:p-10">
      <div className="relative shrink-0">
        <Photo src={avatar} alt={name} className="size-20 rounded-full object-cover" />
        <span className="absolute bottom-1 right-1 size-4 rounded-full border-2 border-surface bg-ok" />
      </div>
      <div className="flex-1 text-center md:text-left">
        <div className="relative inline-block rounded-2xl rounded-tl-sm bg-wa/15 px-4 py-3 text-left">{text}</div>
        <p className="mt-2 text-sm text-mute">{name} · responde em minutos</p>
      </div>
      {action && <Button variant="wa" size="lg" iconLeft="whatsapp" href={action.href}>{action.label}</Button>}
    </div>
  )
  if (variant === 'card') return (
    <div className="mx-auto max-w-xl rounded-[2rem] border border-line bg-surface p-8 text-center shadow-xl shadow-brand/10">
      <h2 className="font-display text-3xl font-bold">{title}</h2>
      {text && <p className="mt-2 text-mute">{text}</p>}
      {children && <div className="mt-6 flex justify-center">{children}</div>}
      {action && <Button size="lg" className="mt-6" href={action.href}>{action.label}</Button>}
    </div>
  )
  return (
    <div className="relative overflow-hidden rounded-[2rem] bg-brand px-8 py-12 text-white md:px-14">
      <div className="absolute -right-16 -top-16 size-64 rounded-full bg-white/10" />
      <div className="relative flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
        <div><h2 className="font-display text-3xl font-bold">{title}</h2>{text && <p className="mt-2 text-white/80">{text}</p>}</div>
        {action && <Button size="lg" variant="outline" className="border-white bg-white text-brand hover:text-brand-dark" href={action.href} icon="arrowRight">{action.label}</Button>}
      </div>
    </div>
  )
}

/** Grade de recursos com ícone. items: [{icon, title, text}] */
export function FeatureGrid({ items }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((f) => (
        <div key={f.title} className="rounded-2xl border border-line bg-surface p-6">
          <span className="grid size-12 place-items-center rounded-xl bg-brand-soft text-brand"><Icon name={f.icon} className="size-6" /></span>
          <h3 className="mt-4 font-display font-semibold">{f.title}</h3>
          <p className="mt-1.5 text-mute">{f.text}</p>
        </div>
      ))}
    </div>
  )
}

/** Rodapé com colunas, redes e copyright. */
export function Footer({ brand = 'Marca', text, columns = [], socials = [] }) {
  return (
    <footer className="border-t border-line bg-surface">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-[1.5fr_repeat(3,1fr)]">
        <div>
          <p className="font-display text-xl font-bold">{brand}</p>
          {text && <p className="mt-2 max-w-xs text-mute">{text}</p>}
          <div className="mt-4 flex gap-2">
            {socials.map((s) => <a key={s.icon} href={s.href} aria-label={s.icon} className="grid size-10 place-items-center rounded-full border border-line hover:border-brand hover:text-brand"><Icon name={s.icon} /></a>)}
          </div>
        </div>
        {columns.map((c) => (
          <div key={c.title}>
            <p className="font-semibold">{c.title}</p>
            <ul className="mt-3 grid gap-2 text-mute">{c.links.map((l) => <li key={l.label}><a href={l.href} className="hover:text-brand">{l.label}</a></li>)}</ul>
          </div>
        ))}
      </div>
      <p className="border-t border-line py-5 text-center text-sm text-mute">© {new Date().getFullYear()} {brand}. Todos os direitos reservados.</p>
    </footer>
  )
}

function NewsletterCTA({ title, text, onSubscribe }) {
  const [email, setEmail] = useState('')
  const [done, setDone] = useState(false)
  return (
    <div className="rounded-[2rem] bg-brand-soft p-8 text-center md:p-12">
      <h2 className="font-display text-3xl font-bold">{title}</h2>
      {text && <p className="mx-auto mt-2 max-w-md text-mute">{text}</p>}
      {done
        ? <p className="mt-6 font-semibold text-ok">✓ Pronto, você tá na lista!</p>
        : (
          <form onSubmit={(e) => { e.preventDefault(); if (/\S+@\S+\.\S+/.test(email)) { setDone(true); onSubscribe?.(email) } }} className="mx-auto mt-6 flex max-w-md gap-2 rounded-full bg-surface p-1.5 shadow-lg">
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="seu@email.com" className="min-w-0 flex-1 bg-transparent px-4 outline-none" />
            <Button type="submit">Quero</Button>
          </form>
        )}
    </div>
  )
}

/** Barra fixa embaixo no celular (some no desktop). contained = absoluta (preview). */
export function StickyCTA({ text, action, contained }) {
  return (
    <div className={cn(contained ? 'absolute' : 'fixed md:hidden', 'inset-x-0 bottom-0 z-40 flex items-center justify-between gap-3 border-t border-line bg-surface/95 px-4 py-3 backdrop-blur')}>
      <p className="text-sm font-semibold">{text}</p>
      {action && <Button size="sm" variant="wa" iconLeft="whatsapp" href={action.href}>{action.label}</Button>}
    </div>
  )
}
