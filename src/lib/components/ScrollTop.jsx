import { useEffect, useState } from 'react'
import { cn } from '../utils'
import Icon from '../icons'

// posição de rolagem da janela OU de uma caixa com scroll (target = ref)
function useScrollPos(target) {
  const [s, setS] = useState({ y: 0, max: 1 })
  useEffect(() => {
    const el = target?.current
    const src = el ?? window
    const on = () => setS(el
      ? { y: el.scrollTop, max: el.scrollHeight - el.clientHeight }
      : { y: window.scrollY, max: document.documentElement.scrollHeight - window.innerHeight })
    on()
    src.addEventListener('scroll', on, { passive: true })
    window.addEventListener('resize', on)
    return () => { src.removeEventListener('scroll', on); window.removeEventListener('resize', on) }
  }, [target])
  return s
}

/**
 * Botão "voltar ao topo" que aparece depois de rolar `after` px.
 * Página inteira: <ScrollToTop />  |  Dentro de uma caixa com scroll: <ScrollToTop target={ref} contained />
 */
export function ScrollToTop({ after = 300, target, contained, side = 'right' }) {
  const { y } = useScrollPos(target)
  const show = y > after
  const up = () => (target?.current ?? window).scrollTo({ top: 0, behavior: 'smooth' })
  return (
    <button onClick={up} aria-label="Voltar ao topo"
      className={cn(contained ? 'sticky float-right -mt-12 mr-4' : 'fixed', !contained && (side === 'right' ? 'right-5' : 'left-5'), 'bottom-5 z-40 grid size-12 cursor-pointer place-items-center rounded-full bg-ink text-surface shadow-xl transition duration-300 hover:-translate-y-1',
        show ? 'opacity-100' : 'pointer-events-none translate-y-4 opacity-0')}>
      <Icon name="arrowUp" />
    </button>
  )
}

/** Barra fina de progresso de leitura (página ou caixa). */
export function ScrollProgress({ target, contained }) {
  const { y, max } = useScrollPos(target)
  return <div className={cn(contained ? 'sticky' : 'fixed inset-x-0', 'top-0 z-50 h-1 origin-left bg-brand')} style={{ transform: `scaleX(${max > 0 ? y / max : 0})` }} />
}
