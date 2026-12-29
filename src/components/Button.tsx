import type { ButtonHTMLAttributes } from 'react'
import { Link, type LinkProps } from 'react-router-dom'

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger'
type Size = 'md' | 'sm'

const variants: Record<Variant, string> = {
  primary: 'bg-teal text-white hover:bg-navy-2 disabled:bg-slate/40',
  secondary: 'border border-line bg-white text-navy hover:border-slate/50 hover:bg-canvas disabled:text-slate/60',
  ghost: 'text-navy hover:bg-canvas',
  danger: 'border border-line bg-white text-danger hover:border-danger/50 hover:bg-danger/5',
}
const sizes: Record<Size, string> = { md: 'h-11 px-5', sm: 'h-11 px-3.5 md:h-9 md:text-[13px]' }

const classes = (variant: Variant, size: Size, extra = '') =>
  `inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-control text-sm font-semibold transition-colors duration-150 disabled:cursor-not-allowed ${variants[variant]} ${sizes[size]} ${extra}`

interface Look { variant?: Variant; size?: Size }

export function Button({ variant = 'primary', size = 'md', className, type = 'button', ...rest }: Look & ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button type={type} className={classes(variant, size, className)} {...rest} />
}

export function ButtonLink({ variant = 'primary', size = 'md', className, ...rest }: Look & LinkProps & { className?: string }) {
  return <Link className={classes(variant, size, className)} {...rest} />
}
