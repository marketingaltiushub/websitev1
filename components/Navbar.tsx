'use client'

import { useState, useRef, useCallback, useEffect } from 'react'
import Image from 'next/image'
import { Button } from './ui/Button'

// ─── Dropdown data (labels only — no descriptions shown) ─────────────────────

type DropdownLink = {
  label: string
  href: string
}

type NavItem = {
  label: string
  href: string
  dropdown?: DropdownLink[][]
}

const navItems: NavItem[] = [
  {
    label: 'Why AltiusHub',
    href: '#',
    dropdown: [
      [
        { label: 'For MAHs', href: '#' },
        { label: 'For CMOs', href: '#' },
        { label: 'For IT & Ops', href: '#' },
      ],
      [
        { label: 'Speed to Market', href: '#' },
        { label: 'Compliance Assurance', href: '#' },
        { label: 'TRACE™ Framework', href: '#' },
      ],
    ],
  },
  {
    label: 'Products',
    href: '#',
    dropdown: [
      [
        { label: 'Serialization Manager', href: '#' },
        { label: 'Serialized Product Manager', href: '#' },
        { label: 'Country Compliance Manager', href: '#' },
      ],
    ],
  },
  {
    label: 'Features',
    href: '#',
    dropdown: [
      [
        { label: 'EPCIS Events Navigator', href: '#' },
        { label: 'Compliance Dashboard', href: '#' },
        { label: 'Reporting & Analytics', href: '#' },
      ],
      [
        { label: 'Multi-Market Support', href: '#' },
        { label: 'AI-Powered Insights', href: '#' },
        { label: 'API Integrations', href: '#' },
      ],
    ],
  },
  {
    label: 'Resources',
    href: '#',
    dropdown: [
      [
        { label: 'Documentation', href: '#' },
        { label: 'Case Studies', href: '#' },
        { label: 'Blog', href: '#' },
        { label: 'Webinars', href: '#' },
      ],
    ],
  },
  {
    label: 'Company',
    href: '#',
    dropdown: [
      [
        { label: 'About Us', href: '#' },
        { label: 'Careers', href: '#' },
        { label: 'Contact', href: '#' },
      ],
    ],
  },
]

// ─── Component ────────────────────────────────────────────────────────────────

export function Navbar() {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  // isScrolled = true when the hero section has scrolled completely out of view
  const [isScrolled, setIsScrolled] = useState(false)
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  // ── Scroll detection: watch when hero leaves viewport ──────────────────────
  useEffect(() => {
    const check = () => {
      const hero = document.getElementById('hero-section')
      if (!hero) {
        setIsScrolled(true)
        return
      }
      setIsScrolled(hero.getBoundingClientRect().bottom <= 0)
    }
    window.addEventListener('scroll', check, { passive: true })
    check()
    return () => window.removeEventListener('scroll', check)
  }, [])

  const handleMouseEnter = useCallback((label: string) => {
    if (closeTimer.current) clearTimeout(closeTimer.current)
    setOpenDropdown(label)
  }, [])

  const handleMouseLeave = useCallback(() => {
    closeTimer.current = setTimeout(() => setOpenDropdown(null), 100)
  }, [])

  // ── Dynamic classes based on scroll state ─────────────────────────────────
  const headerBg = isScrolled
    ? 'bg-white border-b border-border-light shadow-[0_1px_8px_0_rgba(13,29,66,0.05)]'
    : 'bg-brand-900 border-b border-white/10'

  const linkColor = isScrolled
    ? 'text-ink-primary hover:bg-surface-50 hover:text-brand-700'
    : 'text-white/85 hover:bg-white/8 hover:text-white'

  const activeLink = isScrolled
    ? 'text-brand-700 bg-surface-50'
    : 'text-white bg-white/10'

  const chevronColor = isScrolled ? 'text-ink-secondary' : 'text-white/50'

  const loginColor = isScrolled
    ? 'text-ink-secondary hover:text-ink-primary hover:bg-surface-50'
    : 'text-white/70 hover:text-white hover:bg-white/8'

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-[background-color,border-color,box-shadow] duration-300 ${headerBg}`}
    >
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 xl:px-20">
        <nav
          className="flex items-center justify-between h-[60px]"
          aria-label="Main navigation"
        >
          {/* Logo — swaps between dark and light variant */}
          <a
            href="/"
            className="flex-shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-700 focus-visible:ring-offset-2 rounded"
            aria-label="AltiusHub home"
          >
            <Image
              src={isScrolled ? '/logo-dark.svg' : '/logo-light.svg'}
              alt="AltiusHub"
              width={220}
              height={21}
              priority
              className="h-[21px] w-auto"
            />
          </a>

          {/* Desktop nav */}
          <ul className="hidden lg:flex items-center gap-0.5" role="list">
            {navItems.map((item) => (
              <li
                key={item.label}
                className="relative"
                onMouseEnter={() => handleMouseEnter(item.label)}
                onMouseLeave={handleMouseLeave}
              >
                <button
                  type="button"
                  className={`flex items-center gap-1 px-3 py-2 text-[13.5px] font-medium rounded-[6px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-700 focus-visible:ring-offset-1 active:opacity-80 transition-colors duration-150 ${
                    openDropdown === item.label ? activeLink : linkColor
                  }`}
                  aria-expanded={openDropdown === item.label}
                  aria-haspopup={item.dropdown ? 'true' : undefined}
                >
                  {item.label}
                  {item.dropdown && (
                    <ChevronDown
                      className={`w-3 h-3 flex-shrink-0 transition-transform duration-200 ${chevronColor} ${
                        openDropdown === item.label ? 'rotate-180' : ''
                      }`}
                    />
                  )}
                </button>

                {/* Dropdown panel — always white */}
                {openDropdown === item.label && item.dropdown && (
                  <div
                    className="absolute top-[calc(100%+8px)] left-1/2 -translate-x-1/2 bg-white border border-border-light rounded-[12px] shadow-[0_8px_40px_0_rgba(13,29,66,0.12)] p-2 z-50"
                    style={{ minWidth: item.dropdown.length > 1 ? '380px' : '220px' }}
                    onMouseEnter={() => handleMouseEnter(item.label)}
                    onMouseLeave={handleMouseLeave}
                  >
                    {/* Arrow notch */}
                    <div className="absolute -top-[5px] left-1/2 -translate-x-1/2 w-[10px] h-[10px] rotate-45 bg-white border-l border-t border-border-light" />

                    <div
                      className={`grid gap-0.5 ${
                        item.dropdown.length > 1
                          ? 'grid-cols-2 divide-x divide-border-light'
                          : 'grid-cols-1'
                      }`}
                    >
                      {item.dropdown.map((column, colIdx) => (
                        <div
                          key={colIdx}
                          className={`flex flex-col gap-0.5 ${colIdx > 0 ? 'pl-1.5' : ''}`}
                        >
                          {column.map((link) => (
                            <a
                              key={link.label}
                              href={link.href}
                              className="group flex items-center px-3 py-2.5 rounded-[8px] hover:bg-surface-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-700 focus-visible:ring-offset-1"
                            >
                              <span className="text-[13.5px] font-medium text-ink-primary group-hover:text-brand-700 transition-colors duration-150">
                                {link.label}
                              </span>
                            </a>
                          ))}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </li>
            ))}
          </ul>

          {/* Desktop CTAs */}
          <div className="hidden lg:flex items-center gap-2">
            <a
              href="#"
              className={`text-[13.5px] font-medium px-3 py-2 rounded-[6px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-700 focus-visible:ring-offset-1 transition-colors duration-150 ${loginColor}`}
            >
              Log in
            </a>

            {/* Book a Demo — white+navy in dark mode, primary blue when scrolled */}
            {isScrolled ? (
              <a
                href="#"
                className="flex items-center gap-1.5 px-4 py-2 bg-brand-700 text-white text-[13.5px] font-semibold rounded-[6px] hover:bg-brand-800 active:bg-brand-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-700 focus-visible:ring-offset-2 min-h-[36px] transition-colors duration-150"
              >
                <CalendarIcon className="w-3.5 h-3.5 flex-shrink-0" />
                Book a Demo
              </a>
            ) : (
              <a
                href="#"
                className="flex items-center gap-1.5 px-4 py-2 bg-white text-brand-900 text-[13.5px] font-semibold rounded-[6px] hover:bg-white/90 active:bg-white/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-1 min-h-[36px] transition-colors duration-150"
              >
                <CalendarIcon className="w-3.5 h-3.5 flex-shrink-0" />
                Book a Demo
              </a>
            )}
          </div>

          {/* Mobile hamburger */}
          <button
            className={`lg:hidden flex items-center justify-center w-10 h-10 rounded-[6px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-700 focus-visible:ring-offset-1 transition-colors ${
              isScrolled
                ? 'text-ink-primary hover:bg-surface-50'
                : 'text-white hover:bg-white/10'
            }`}
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            type="button"
          >
            {mobileOpen ? <XIcon /> : <HamburgerIcon />}
          </button>
        </nav>
      </div>

      {/* Mobile menu — always white bg */}
      {mobileOpen && (
        <div
          id="mobile-menu"
          className="lg:hidden border-t border-border-light bg-white"
        >
          <div className="max-w-[1440px] mx-auto px-6 py-4">
            <ul className="flex flex-col gap-1" role="list">
              {navItems.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="flex items-center justify-between px-3 py-3 text-[15px] font-medium text-ink-primary rounded-[8px] hover:bg-surface-50 hover:text-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-700 focus-visible:ring-offset-1 active:bg-surface-100"
                    onClick={() => setMobileOpen(false)}
                  >
                    {item.label}
                    {item.dropdown && (
                      <ChevronDown className="w-4 h-4 text-ink-secondary" />
                    )}
                  </a>
                </li>
              ))}
            </ul>

            <div className="flex flex-col gap-3 mt-5 pt-5 border-t border-border-light">
              <Button
                variant="secondary"
                size="md"
                href="#"
                className="w-full justify-center"
              >
                Log in
              </Button>
              <Button
                variant="primary"
                size="md"
                href="#"
                className="w-full justify-center"
              >
                Book a Demo
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}

// ─── Icons ────────────────────────────────────────────────────────────────────

function ChevronDown({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M4 6l4 4 4-4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function CalendarIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect x="1.5" y="3" width="13" height="11" rx="2" stroke="currentColor" strokeWidth="1.4" />
      <path d="M1.5 7h13" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M5 1.5v3M11 1.5v3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  )
}

function HamburgerIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M3 5h14M3 10h14M3 15h14"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  )
}

function XIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M5 5l10 10M15 5L5 15"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  )
}
