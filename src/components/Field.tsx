import type { InputHTMLAttributes, ReactNode } from 'react'

interface Props extends InputHTMLAttributes<HTMLInputElement> { label: string; name: string; error?: string; trailing?: ReactNode }

export function Field({ label, name, error, trailing, className = '', ...rest }: Props) {
  return (
    <div className={className}>
      <label htmlFor={name} className="mb-1.5 block text-xs font-medium">{label}</label>
      <div className="relative">
        <input id={name} name={name} aria-invalid={!!error} aria-describedby={error ? `${name}-error` : undefined} className={`field ${error ? 'border-danger!' : ''} ${trailing ? 'pr-11!' : ''}`} {...rest} />
        {trailing}
      </div>
      {error && <p id={`${name}-error`} className="mt-1 text-xs text-danger">{error}</p>}
    </div>
  )
}
