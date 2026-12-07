import { useLocalStorage } from '../hooks'
import { cn } from '../utils'
import Button from './Button'

/** Aviso de cookies/LGPD que lembra a escolha. storageKey muda pra testar de novo. */
export default function CookieBanner({ storageKey = 'cookie-ok', contained }) {
  const [ok, setOk] = useLocalStorage(storageKey, null)
  if (ok !== null) return null
  return (
    <div className={cn(contained ? 'absolute' : 'fixed', 'inset-x-4 bottom-4 z-40 mx-auto max-w-xl animate-pop-in rounded-2xl border border-line bg-surface p-5 shadow-2xl')}>
      <p className="text-sm text-ink-2">A gente usa cookies pra melhorar sua experiência no site. Tudo bem?</p>
      <div className="mt-4 flex gap-2">
        <Button size="sm" onClick={() => setOk(true)}>Aceitar</Button>
        <Button size="sm" variant="ghost" onClick={() => setOk(false)}>Só o necessário</Button>
      </div>
    </div>
  )
}
