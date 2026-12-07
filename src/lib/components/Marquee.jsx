import { cn } from '../utils'

/**
 * Faixa rolando infinita (logos, palavras). Pausa no hover.
 * <Marquee speed="25s" reverse>{itens}</Marquee>
 */
export default function Marquee({ children, speed = '30s', reverse, className }) {
  return (
    <div className={cn('group relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]', className)}>
      <div className="flex w-max animate-marquee gap-10 group-hover:[animation-play-state:paused]" style={{ '--marquee-speed': speed, animationDirection: reverse ? 'reverse' : 'normal' }}>
        {[0, 1].map((k) => <div key={k} aria-hidden={k === 1} className="flex shrink-0 items-center gap-10">{children}</div>)}
      </div>
    </div>
  )
}
