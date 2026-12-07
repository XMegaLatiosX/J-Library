import { useId } from 'react'
import { cn } from '../utils'

const base = 'w-full rounded-xl border bg-surface px-4 text-ink placeholder:text-mute/70 outline-none transition focus:border-brand focus:ring-4 focus:ring-brand/15'

// Envolve qualquer campo com label, dica e erro
export function Field({ label, hint, error, children, required }) {
  const id = useId()
  return (
    <div className="grid gap-1.5">
      {label && <label htmlFor={id} className="text-sm font-semibold text-ink-2">{label}{required && <span className="text-err"> *</span>}</label>}
      {typeof children === 'function' ? children(id) : children}
      {error ? <p className="text-sm text-err">{error}</p> : hint && <p className="text-sm text-mute">{hint}</p>}
    </div>
  )
}

export function Input({ label, hint, error, required, className, ...rest }) {
  return (
    <Field label={label} hint={hint} error={error} required={required}>
      {(id) => <input id={id} required={required} aria-invalid={!!error} className={cn(base, 'h-12', error ? 'border-err' : 'border-line', className)} {...rest} />}
    </Field>
  )
}

export function Textarea({ label, hint, error, required, className, rows = 4, ...rest }) {
  return (
    <Field label={label} hint={hint} error={error} required={required}>
      {(id) => <textarea id={id} rows={rows} required={required} aria-invalid={!!error} className={cn(base, 'py-3 resize-y', error ? 'border-err' : 'border-line', className)} {...rest} />}
    </Field>
  )
}

// options: ['A','B'] ou [{value,label}]
export function Select({ label, hint, error, options = [], placeholder, className, ...rest }) {
  return (
    <Field label={label} hint={hint} error={error}>
      {(id) => (
        <select id={id} className={cn(base, 'h-12 appearance-none bg-[url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 24 24%27 fill=%27none%27 stroke=%27%235d6f86%27 stroke-width=%272%27%3E%3Cpath d=%27m6 9 6 6 6-6%27/%3E%3C/svg%3E")] bg-[length:18px] bg-[right_14px_center] bg-no-repeat pr-10', error ? 'border-err' : 'border-line', className)} {...rest}>
          {placeholder && <option value="">{placeholder}</option>}
          {options.map((o) => typeof o === 'string' ? <option key={o}>{o}</option> : <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
      )}
    </Field>
  )
}

export function Checkbox({ label, className, ...rest }) {
  return (
    <label className={cn('flex cursor-pointer items-start gap-3 text-ink-2', className)}>
      <input type="checkbox" className="mt-0.5 size-5 accent-[var(--color-brand)]" {...rest} />
      <span>{label}</span>
    </label>
  )
}

// <Switch checked={v} onChange={setV} label="Notificações" />
export function Switch({ checked, onChange, label }) {
  return (
    <button type="button" role="switch" aria-checked={checked} onClick={() => onChange(!checked)} className="flex cursor-pointer items-center gap-3 text-ink-2">
      <span className={cn('relative h-7 w-12 rounded-full transition', checked ? 'bg-brand' : 'bg-line')}>
        <span className={cn('absolute top-1 size-5 rounded-full bg-white shadow transition-all', checked ? 'left-6' : 'left-1')} />
      </span>
      {label}
    </button>
  )
}

// Botões de escolha (tipo "chips"): <RadioGroup value={v} onChange={setV} options={['Manhã','Tarde']} />
export function RadioGroup({ value, onChange, options, label }) {
  return (
    <fieldset className="grid gap-2">
      {label && <legend className="mb-1.5 text-sm font-semibold text-ink-2">{label}</legend>}
      <div className="flex flex-wrap gap-2">
        {options.map((o) => (
          <button type="button" key={o} onClick={() => onChange(o)} aria-pressed={value === o}
            className={cn('rounded-full border px-4 py-2 text-sm font-semibold transition cursor-pointer', value === o ? 'border-brand bg-brand text-white' : 'border-line bg-surface hover:border-brand')}>
            {o}
          </button>
        ))}
      </div>
    </fieldset>
  )
}

// Stepper de quantidade
export function NumberStepper({ value, onChange, min = 0, max = 99 }) {
  return (
    <div className="inline-flex items-center rounded-full border border-line bg-surface">
      <button type="button" className="size-10 text-lg cursor-pointer disabled:opacity-40" disabled={value <= min} onClick={() => onChange(value - 1)}>−</button>
      <span className="w-8 text-center font-semibold tabular-nums">{value}</span>
      <button type="button" className="size-10 text-lg cursor-pointer disabled:opacity-40" disabled={value >= max} onClick={() => onChange(value + 1)}>+</button>
    </div>
  )
}
