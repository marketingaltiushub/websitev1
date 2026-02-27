import React from 'react'

interface SectionWrapperProps {
  children: React.ReactNode
  bg?: string
  className?: string
  innerClassName?: string
  id?: string
  as?: 'section' | 'div' | 'article' | 'aside'
  noPadding?: boolean
}

export function SectionWrapper({
  children,
  bg = 'bg-white',
  className = '',
  innerClassName = '',
  id,
  as: Tag = 'section',
  noPadding = false,
}: SectionWrapperProps) {
  return (
    <Tag id={id} className={`${bg} w-full ${className}`}>
      <div
        className={`max-w-[1440px] mx-auto px-6 lg:px-12 xl:px-20 ${
          noPadding ? '' : 'py-16 lg:py-24'
        } ${innerClassName}`}
      >
        {children}
      </div>
    </Tag>
  )
}
