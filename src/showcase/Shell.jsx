import { useEffect, useMemo, useState } from 'react'
import { items, CATEGORIES } from './registry'
import { ToastProvider, useToast, ScrollToTop, ScrollProgress, Icon, cn, useLocalStorage } from '../lib'

// Código-fonte de cada arquivo, carregado como texto pra aba "Código"
const sources = {
  ...Object.fromEntries(Object.entries(import.meta.glob('../lib/components/*.jsx', { query: '?raw', import: 'default', eager: true })).map(([p, s]) => [p.split('/').pop().replace('.jsx', ''), s])),
  icons: import.meta.glob('../lib/icons.jsx', { query: '?raw', import: 'default', eager: true })['../lib/icons.jsx'],
  hooks: import.meta.glob('../lib/hooks.js', { query: '?raw', import: 'default', eager: true })['../lib/hooks.js'],
  utils: import.meta.glob('../lib/utils.js', { query: '?raw', import: 'default', eager: true })['../lib/utils.js'],
}

const useHash = () => {
  const get = () => window.location.hash.replace('#/', '')
  const [h, setH] = useState(get)
  useEffect(() => { const on = () => setH(get()); window.addEventListener('hashchange', on); return () => window.removeEventListener('hashchange', on) }, [])
  return h
}

function Code({ src }) {
  const toast = useToast()
  return (
    <div className="relative">
      <button onClick={() => { navigator.clipboard?.writeText(src); toast('Código copiado', 'ok') }} className="absolute right-3 top-3 inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-white/10 px-3 py-1.5 text-xs font-semibold text-white hover:bg-white/20"><Icon name="copy" className="size-4" />Copiar</button>
      <pre className="max-h-[70vh] overflow-auto rounded-2xl bg-[#0d1424] p-5 text-[13px] leading-relaxed text-[#cfe0ff]"><code>{src}</code></pre>
    </div>
  )
}

const DEVICES = [['desktop', 'Desktop', null], ['tablet', 'Tablet', 820], ['mobile', 'Celular', 390]]

// Preview em iframe: as media queries (sm:, md:) respondem de verdade à largura do aparelho
function DeviceFrame({ id, width, mobile, reloadKey }) {
  return (
    <div className="grid place-items-center rounded-3xl border border-line bg-[repeating-linear-gradient(45deg,transparent,transparent_10px,var(--color-line)_10px,var(--color-line)_11px)] p-6">
      <div className={cn('overflow-hidden bg-bg shadow-2xl', mobile ? 'rounded-[2.4rem] border-[10px] border-ink' : 'rounded-2xl border-[8px] border-ink')} style={{ width: width + (mobile ? 20 : 16), maxWidth: '100%' }}>
        {mobile && <div className="relative h-6 bg-ink"><span className="absolute left-1/2 top-1 h-4 w-20 -translate-x-1/2 rounded-full bg-black" /></div>}
        <iframe key={reloadKey} title="preview" src={`${window.location.pathname}#/frame/${id}`} className="block w-full bg-bg" style={{ height: mobile ? 720 : 760 }} />
      </div>
      <p className="mt-3 text-xs text-mute">{width}px de largura</p>
    </div>
  )
}

function ItemView({ it, themeKey }) {
  const [tab, setTab] = useState('preview')
  const [device, setDevice] = useLocalStorage('jlib-device', 'desktop')
  useEffect(() => setTab('preview'), [it.id])
  const src = sources[it.file ?? it.srcKey]
  return (
    <article>
      <p className="text-sm font-semibold text-brand">{it.cat}</p>
      <h1 className="font-display text-3xl font-bold">{it.name}</h1>
      <p className="mt-2 max-w-2xl text-mute">{it.desc}</p>
      <div className="mt-6 flex gap-1 border-b border-line">
        {[['preview', 'Preview'], ['code', 'Código']].map(([k, l]) => (
          <button key={k} onClick={() => setTab(k)} disabled={k === 'code' && !src} className={cn('-mb-px cursor-pointer border-b-2 px-4 py-2.5 text-sm font-semibold disabled:opacity-40', tab === k ? 'border-brand text-brand' : 'border-transparent text-mute hover:text-ink')}>{l}</button>
        ))}
        {tab === 'preview' && (
          <div className="ml-auto flex self-center rounded-full bg-brand-soft p-0.5">
            {DEVICES.map(([k, l]) => <button key={k} onClick={() => setDevice(k)} className={cn('cursor-pointer rounded-full px-3 py-1 text-xs font-semibold transition', device === k ? 'bg-surface text-ink shadow' : 'text-mute hover:text-ink')}>{l}</button>)}
          </div>
        )}
      </div>
      {src && tab === 'code' && <p className="mt-3 text-xs text-mute">src/lib/{it.file ? `components/${it.file}.jsx` : `${it.srcKey}.js${it.srcKey === 'icons' ? 'x' : ''}`}</p>}
      <div className="mt-6">
        {tab === 'code' ? <Code src={src} />
          : device === 'desktop' ? <div className="rounded-3xl border border-line bg-bg p-5 md:p-8"><it.Demo /></div>
          : <DeviceFrame id={it.id} width={DEVICES.find((d) => d[0] === device)[2]} mobile={device === 'mobile'} reloadKey={themeKey} />}
      </div>
    </article>
  )
}

function Overview() {
  return (
    <div>
      <h1 className="font-display text-4xl font-bold">J Library</h1>
      <p className="mt-2 max-w-2xl text-mute">{items.length} peças prontas. Clica em qualquer uma pra ver funcionando e copiar o código. Cores e fontes mudam todas pelo <code className="rounded bg-brand-soft px-1.5 text-brand">@theme</code> em <code className="rounded bg-brand-soft px-1.5 text-brand">src/index.css</code>.</p>
      {CATEGORIES.map((c) => (
        <section key={c} className="mt-10">
          <h2 className="mb-3 font-display text-lg font-semibold">{c}</h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {items.filter((i) => i.cat === c).map((i) => (
              <a key={i.id} href={`#/${i.id}`} className="rounded-2xl border border-line bg-surface p-4 transition hover:-translate-y-0.5 hover:border-brand">
                <p className="font-semibold">{i.name}</p><p className="mt-1 line-clamp-2 text-sm text-mute">{i.desc}</p>
              </a>
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}

export const THEMES = [['blue', '#2f6bd8'], ['neon', '#00b3ff'], ['orange', '#f26b1d'], ['green', '#12a150'], ['purple', '#7c4dff'], ['rose', '#e5397a']]

// aplica tema + dark no <html>, com transição suave só durante a troca
function useTheme() {
  const [dark, setDark] = useLocalStorage('jlib-dark', false)
  const [theme, setTheme] = useLocalStorage('jlib-theme', 'blue')
  useEffect(() => {
    const h = document.documentElement
    h.classList.add('theming')
    h.classList.toggle('dark', dark)
    THEMES.forEach(([t]) => h.classList.toggle(`theme-${t}`, t === theme && t !== 'blue'))
    const tm = setTimeout(() => h.classList.remove('theming'), 700)
    return () => clearTimeout(tm)
  }, [dark, theme])
  return { dark, setDark, theme, setTheme }
}

// Rota #/frame/<id>: só a demo, pro preview de celular/tablet
function Frame({ id }) {
  useTheme()
  const it = items.find((i) => i.id === id)
  return <ToastProvider><div className="min-h-screen bg-bg p-4">{it ? <it.Demo /> : 'Não achei'}</div></ToastProvider>
}

export default function Shell() {
  const route = useHash()
  if (route.startsWith('frame/')) return <Frame id={route.slice(6)} />
  return <Main route={route} />
}

function Main({ route }) {
  const [q, setQ] = useState('')
  const { dark, setDark, theme, setTheme } = useTheme()
  const [menu, setMenu] = useState(false)
  useEffect(() => { window.scrollTo(0, 0); setMenu(false) }, [route])
  const current = items.find((i) => i.id === route)
  const filtered = useMemo(() => items.filter((i) => (i.name + i.desc + i.cat).toLowerCase().includes(q.toLowerCase())), [q])

  return (
    <ToastProvider>
      <ScrollProgress />
      <div className="lg:grid lg:grid-cols-[270px_1fr]">
        <aside className={cn('fixed inset-y-0 left-0 z-30 w-[270px] overflow-y-auto border-r border-line bg-surface p-5 transition lg:sticky lg:top-0 lg:h-screen lg:translate-x-0', menu ? 'translate-x-0' : '-translate-x-full')}>
          <a href="#/" className="font-display text-xl font-bold">J Library</a>
          <label className="mt-4 flex items-center gap-2 rounded-xl border border-line px-3">
            <Icon name="search" className="size-4 text-mute" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar…" className="h-10 w-full bg-transparent text-sm outline-none" />
          </label>
          <nav className="mt-4">
            {CATEGORIES.map((c) => {
              const list = filtered.filter((i) => i.cat === c)
              if (!list.length) return null
              return (
                <div key={c} className="mb-4">
                  <p className="mb-1 px-2 text-xs font-bold uppercase tracking-wide text-mute">{c}</p>
                  {list.map((i) => <a key={i.id} href={`#/${i.id}`} className={cn('block rounded-lg px-2 py-1.5 text-sm', route === i.id ? 'bg-brand-soft font-semibold text-brand' : 'hover:bg-bg')}>{i.name}</a>)}
                </div>
              )
            })}
          </nav>
        </aside>
        {menu && <div className="fixed inset-0 z-20 bg-ink/40 lg:hidden" onClick={() => setMenu(false)} />}
        <div className="min-w-0">
          <header className="sticky top-0 z-10 flex items-center justify-between border-b border-line bg-bg/85 px-5 py-3 backdrop-blur">
            <button className="cursor-pointer lg:hidden" onClick={() => setMenu(true)} aria-label="Menu"><Icon name="menu" className="size-6" /></button>
            <span className="hidden text-sm text-mute lg:block">{current ? `${current.cat} / ${current.name}` : 'Visão geral'}</span>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5" role="radiogroup" aria-label="Tema">
                {THEMES.map(([t, c]) => (
                  <button key={t} onClick={() => setTheme(t)} title={t} aria-label={`Tema ${t}`} aria-checked={theme === t} role="radio"
                    className={cn('size-6 cursor-pointer rounded-full transition', theme === t ? 'scale-110 ring-2 ring-ink ring-offset-2 ring-offset-bg' : 'hover:scale-110')} style={{ background: c }} />
                ))}
              </div>
              <button onClick={() => setDark(!dark)} className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-line px-3 py-1.5 text-sm font-semibold"><Icon name={dark ? 'sun' : 'moon'} className="size-4" /><span className="hidden sm:inline">{dark ? 'Claro' : 'Escuro'}</span></button>
            </div>
          </header>
          <main className="mx-auto max-w-5xl px-5 py-10 pb-40">
            {current ? <ItemView it={current} themeKey={theme + dark} /> : <Overview />}
          </main>
        </div>
      </div>
      <ScrollToTop after={300} />
    </ToastProvider>
  )
}
