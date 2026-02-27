import React from 'react'

interface CardProps {
  children: React.ReactNode
  className?: string
  variant?: 'default' | 'elevated' | 'accent'
  as?: 'div' | 'article' | 'li'
}

export function Card({
  children,
  className = '',
  variant = 'default',
  as: Tag = 'div',
}: CardProps) {
  const variants = {
    default: 'bg-white border border-border-light rounded-card',
    elevated:
      'bg-white border border-border-light rounded-card shadow-[0_2px_12px_0_rgba(13,29,66,0.06)]',
    accent: 'bg-accent-100 border border-accent-600/20 rounded-card',
  }

  return (
    <Tag className={`${variants[variant]} ${className}`}>{children}</Tag>
  )
}

// Placeholder SVG box for illustrations
interface PlaceholderProps {
  width?: string
  height?: string
  className?: string
  label?: string
  /** Override the SVG internal bg fill (hex). Defaults to #F6F9FF */
  svgBg?: string
}

export function PlaceholderBox({
  width = '100%',
  height = '240px',
  className = '',
  label = 'Illustration',
  svgBg = '#F6F9FF',
}: PlaceholderProps) {
  return (
    <div
      className={`relative flex flex-col items-center justify-center rounded-[8px] border border-border-light overflow-hidden ${className}`}
      style={{ width, height, backgroundColor: svgBg }}
      role="img"
      aria-label={label}
    >
      {/* Visual grid lines for depth */}
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 400 240"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute inset-0 opacity-50"
        aria-hidden="true"
      >
        {/* Horizontal guide lines */}
        <line x1="0" y1="60" x2="400" y2="60" stroke="#E2E8F5" strokeWidth="1" />
        <line x1="0" y1="120" x2="400" y2="120" stroke="#E2E8F5" strokeWidth="1" />
        <line x1="0" y1="180" x2="400" y2="180" stroke="#E2E8F5" strokeWidth="1" />
        {/* Vertical guide lines */}
        <line x1="100" y1="0" x2="100" y2="240" stroke="#E2E8F5" strokeWidth="1" />
        <line x1="200" y1="0" x2="200" y2="240" stroke="#E2E8F5" strokeWidth="1" />
        <line x1="300" y1="0" x2="300" y2="240" stroke="#E2E8F5" strokeWidth="1" />
        {/* Placeholder UI blocks */}
        <rect x="40" y="32" width="120" height="10" rx="3" fill="#CBD6EB" />
        <rect x="40" y="50" width="80" height="6" rx="2" fill="#E2E8F5" />
        <rect x="40" y="74" width="140" height="36" rx="6" fill="#CBD6EB" opacity="0.6" />
        <rect x="40" y="118" width="100" height="8" rx="3" fill="#CBD6EB" />
        <rect x="40" y="132" width="160" height="6" rx="2" fill="#E2E8F5" />
        <rect x="40" y="142" width="130" height="6" rx="2" fill="#E2E8F5" />
        <rect x="220" y="32" width="140" height="80" rx="8" fill="#CBD6EB" opacity="0.5" />
        <rect x="220" y="120" width="140" height="50" rx="8" fill="#E2E8F5" />
        <rect x="48" y="184" width="60" height="20" rx="6" fill="#2E5BD0" opacity="0.25" />
      </svg>
      {/* Label chip */}
      <span className="relative z-10 text-[11px] font-medium text-ink-muted uppercase tracking-[0.08em] px-2.5 py-1 bg-white/90 rounded border border-border-light">
        {label}
      </span>
    </div>
  )
}
