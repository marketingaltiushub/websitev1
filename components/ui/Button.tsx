import React from 'react'

interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'ghost-white'
  size?: 'sm' | 'md' | 'lg'
  children: React.ReactNode
  href?: string
  className?: string
  type?: 'button' | 'submit' | 'reset'
}

export function Button({
  variant = 'primary',
  size = 'md',
  children,
  href,
  className = '',
  type = 'button',
}: ButtonProps) {
  const base =
    'inline-flex items-center justify-center font-medium rounded-btn focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-700 focus-visible:ring-offset-2 whitespace-nowrap'

  const sizes = {
    sm: 'px-4 py-2 text-[14px] min-h-[36px]',
    md: 'px-5 py-[11px] text-[15px] min-h-[44px]',
    lg: 'px-7 py-[14px] text-[15px] min-h-[52px]',
  }

  const variants = {
    primary:
      'bg-brand-700 text-white hover:bg-brand-800 active:bg-brand-900',
    secondary:
      'bg-white border border-brand-700 text-ink-primary hover:bg-surface-100 active:bg-surface-50',
    'ghost-white':
      'bg-transparent border border-white text-white hover:bg-white/10 active:bg-white/20',
  }

  const classes = `${base} ${sizes[size]} ${variants[variant]} ${className}`

  if (href) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    )
  }

  return (
    <button type={type} className={classes}>
      {children}
    </button>
  )
}
