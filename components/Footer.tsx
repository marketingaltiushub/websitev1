'use client'

import Image from 'next/image'

const footerLinks = {
  Products: [
    { label: 'Serialization Manager', href: '#' },
    { label: 'Serialized Product Manager', href: '#' },
    { label: 'Country Compliance Manager', href: '#' },
  ],
  Features: [
    { label: 'Workflows', href: '#' },
    { label: 'Master Data Management', href: '#' },
    { label: 'EPCIS Events Engine', href: '#' },
    { label: 'Product Journey Analytics', href: '#' },
  ],
  Resources: [
    { label: 'Blog', href: '#' },
    { label: 'Traceability Guidelines', href: '#' },
    { label: 'Case Studies', href: '#' },
    { label: 'Whitepapers', href: '#' },
    { label: 'Documentation', href: '#' },
  ],
  Company: [
    { label: 'About Us', href: '#' },
    { label: 'Why AltiusHub', href: '#' },
    { label: 'Careers', href: '#' },
    { label: 'Partners', href: '#' },
    { label: 'Newsroom', href: '#' },
  ],
  'Legal & Trust': [
    { label: 'Terms & Conditions', href: '#' },
    { label: 'Privacy Policy', href: '#' },
    { label: 'Compliance', href: '#' },
  ],
}

export function Footer() {
  return (
    <footer className="bg-brand-900 text-white" aria-label="Site footer">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 xl:px-20 pt-16 lg:pt-20 pb-10">
        {/* Top section: logo + newsletter + nav columns */}
        <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-12 lg:gap-16 pb-12 border-b border-white/10">
          {/* Brand column */}
          <div className="flex flex-col gap-6">
            <a
              href="/"
              aria-label="AltiusHub home"
              className="inline-block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-brand-900 rounded"
            >
              <Image
                src="/logo-light.svg"
                alt="AltiusHub"
                width={160}
                height={15}
                className="h-[28px] w-auto"
              />
            </a>

            <p className="text-[14px] leading-[1.7] text-white/60 max-w-[260px]">
              AI-powered supply chain integrity platform for pharma &amp; life sciences.
            </p>

            {/* Newsletter */}
            <div>
              <p className="text-[13px] font-medium text-white/80 mb-3">
                Stay updated on regulatory and traceability changes in pharma supply chains.
              </p>
              <form
                className="flex flex-col sm:flex-row gap-2"
                onSubmit={(e) => e.preventDefault()}
                aria-label="Newsletter signup"
              >
                <label htmlFor="footer-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="footer-email"
                  type="email"
                  placeholder="Your work email"
                  className="flex-1 px-3 py-2.5 text-[14px] rounded-btn bg-white/10 border border-white/20 text-white placeholder-white/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-1 focus-visible:ring-offset-brand-900 min-h-[44px]"
                  autoComplete="email"
                />
                <button
                  type="submit"
                  className="px-4 py-2.5 text-[14px] font-medium bg-brand-700 text-white rounded-btn hover:bg-brand-800 active:bg-brand-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-1 focus-visible:ring-offset-brand-900 whitespace-nowrap min-h-[44px]"
                >
                  Get Updates
                </button>
              </form>
            </div>
          </div>

          {/* Nav link columns */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
            {Object.entries(footerLinks).map(([category, links]) => (
              <div key={category}>
                <h3 className="text-[12px] font-semibold uppercase tracking-[0.08em] text-white/40 mb-4">
                  {category}
                </h3>
                <ul className="flex flex-col gap-2.5" role="list">
                  {links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="text-[13px] text-white/70 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-1 focus-visible:ring-offset-brand-900 rounded active:text-white/50"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8">
          <p className="text-[13px] text-white/40">
            © {new Date().getFullYear()} AltiusHub. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a
              href="#"
              className="text-[13px] text-white/40 hover:text-white/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-1 focus-visible:ring-offset-brand-900 rounded"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="text-[13px] text-white/40 hover:text-white/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-1 focus-visible:ring-offset-brand-900 rounded"
            >
              Terms
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
