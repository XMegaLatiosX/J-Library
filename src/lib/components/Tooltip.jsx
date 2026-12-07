import { cn } from '../utils'

const SIDES = {
  top: 'bottom-full left-1/2 mb-2 -translate-x-1/2 translate-y-1 group-hover:translate-y-0 group-focus-within:translate-y-0',
  bottom: 'top-full left-1/2 mt-2 -translate-x-1/2 -translate-y-1 group-hover:translate-y-0 group-focus-within:translate-y-0',
  left: 'right-full top-1/2 mr-2 -translate-y-1/2 translate-x-1 group-hover:translate-x-0 group-focus-within:translate-x-0',
  right: 'left-full top-1/2 ml-2 -translate-y-1/2 -translate-x-1 group-hover:translate-x-0 group-focus-within:translate-x-0',
}
const ARROW = {
  top: 'top-full left-1/2 -translate-x-1/2 border-t-ink',
  bottom: 'bottom-full left-1/2 -translate-x-1/2 border-b-ink',
  left: 'left-full top-1/2 -translate-y-1/2 border-l-ink',
  right: 'right-full top-1/2 -translate-y-1/2 border-r-ink',
}

// Tooltip só com CSS (hover e foco). side: top | bottom | left | right
export default function Tooltip({ text, side = 'top', children }) {
  return (
    <span className="group relative inline-flex">
      {children}
      <span role="tooltip" className={cn('pointer-events-none absolute z-30 whitespace-nowrap rounded-lg bg-ink px-2.5 py-1.5 text-xs font-semibold text-surface opacity-0 transition group-hover:opacity-100 group-focus-within:opacity-100', SIDES[side])}>
        {text}
        <span className={cn('absolute border-[5px] border-transparent', ARROW[side])} />
      </span>
    </span>
  )
}
