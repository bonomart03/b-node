import type { ReactNode } from 'react'

type Variant = 'primary' | 'secondary' | 'tertiary'

type ButtonProps = {
  children: ReactNode
  variant?: Variant
  href?: string
  onClick?: () => void
  className?: string
  target?: string
}

const PRIMARY_SHADOW =
  '0 1px 2px 0 rgba(5,26,36,0.1), 0 4px 4px 0 rgba(5,26,36,0.09), 0 9px 6px 0 rgba(5,26,36,0.05), 0 17px 7px 0 rgba(5,26,36,0.01), 0 26px 7px 0 rgba(5,26,36,0), inset 0 2px 8px 0 rgba(255,255,255,0.5)'
const SECONDARY_SHADOW =
  '0 0 0 0.5px rgba(0,0,0,0.05), 0 4px 30px rgba(0,0,0,0.08)'
const TERTIARY_SHADOW =
  '0 0 0 0.5px rgba(0,0,0,0.05), 0 4px 30px rgba(0,0,0,0.08), inset 0 2px 8px 0 rgba(255,255,255,0.6)'

const base =
  'inline-flex items-center justify-center gap-2 rounded-full px-7 py-3 text-sm font-medium transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap'

const variantClasses: Record<Variant, string> = {
  primary: 'bg-[#051A24] text-white',
  secondary: 'bg-white text-[#051A24]',
  tertiary: 'bg-white text-[#051A24]',
}

const variantShadow: Record<Variant, string> = {
  primary: PRIMARY_SHADOW,
  secondary: SECONDARY_SHADOW,
  tertiary: TERTIARY_SHADOW,
}

export function Button({
  children,
  variant = 'primary',
  href,
  onClick,
  className = '',
  target,
}: ButtonProps) {
  const classes = `${base} ${variantClasses[variant]} ${className}`
  const style = { boxShadow: variantShadow[variant] }

  if (href) {
    return (
      <a
        href={href}
        target={target}
        rel={target === '_blank' ? 'noopener noreferrer' : undefined}
        className={classes}
        style={style}
      >
        {children}
      </a>
    )
  }

  return (
    <button type="button" onClick={onClick} className={classes} style={style}>
      {children}
    </button>
  )
}
