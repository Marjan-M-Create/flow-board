import type { ButtonHTMLAttributes, ReactNode } from 'react'

type Variant = 'primary' | 'ghost' | 'link' | 'danger-link'

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
  fullWidth?: boolean
  icon?: ReactNode
}

export function Button({ variant = 'primary', fullWidth, icon, className, children, type = 'button', ...rest }: Props) {
  const cls = ['ui-button', `ui-button--${variant}`, fullWidth && 'ui-button--full', className].filter(Boolean).join(' ')
  return (
    <button type={type} className={cls} {...rest}>
      {icon}
      {children}
    </button>
  )
}

export function IconButton({ label, className, children, type = 'button', ...rest }: ButtonHTMLAttributes<HTMLButtonElement> & { label: string }) {
  return (
    <button type={type} className={['ui-icon-button', className].filter(Boolean).join(' ')} aria-label={label} {...rest}>
      {children}
    </button>
  )
}
