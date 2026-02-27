import { PlaceholderBox } from '../ui/Card'
import { HoverBorderGradient } from '../ui/hover-border-gradient'

export function Hero() {
  return (
    <section
      id="hero-section"
      className="relative w-full overflow-hidden"
      style={{ backgroundColor: '#0D1D42' }}
      aria-labelledby="hero-heading"
    >
      {/* ── Subtle grain texture for depth ─────────────────────── */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none"
        style={{ opacity: 0.035 }}
        aria-hidden="true"
      >
        <filter id="hero-grain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.62"
            numOctaves="4"
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#hero-grain)" />
      </svg>

      {/* ── Very subtle top-center glow ─────────────────────────── */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[70%] h-[55%] pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at center top, rgba(46,91,208,0.07) 0%, transparent 70%)',
        }}
        aria-hidden="true"
      />

      {/* ── Hero content ────────────────────────────────────────── */}
      <div className="relative z-10 max-w-[1440px] mx-auto px-6 lg:px-12 xl:px-20 pt-16 lg:pt-24 pb-16 lg:pb-20">
        <div className="flex flex-col items-center text-center max-w-[860px] mx-auto">
          {/* H1 with shimmer */}
          <h1
            id="hero-heading"
            className="text-[32px] leading-[1.2] font-semibold lg:text-[44px] xl:text-[56px] mb-6"
            style={{
              background:
                'linear-gradient(90deg, #ffffff 0%, #ffffff 30%, #a5c0fa 50%, #ffffff 70%, #ffffff 100%)',
              backgroundSize: '200% auto',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              animation: 'shimmer-sweep 4s linear infinite',
            }}
          >
            AI-powered Pharma Supply Chain Integrity Platform
          </h1>

          {/* Subhead */}
          <p className="text-[16px] lg:text-[18px] leading-[1.7] text-white/60 max-w-[620px] mb-8">
            With AltiusHub, experience modular deployment, flexible pricing, and
            dedicated implementation support for faster time-to-market.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center gap-4">
            {/* Book a Demo — HoverBorderGradient */}
            <HoverBorderGradient
              as="a"
              href="#"
              containerClassName="rounded-[8px]"
              className="text-[16px] font-semibold min-h-[52px] flex items-center px-7"
            >
              Book a Demo
            </HoverBorderGradient>

            {/* See How It Works — text link with arrow, no border */}
            <a
              href="#"
              className="inline-flex items-center gap-2 text-[15px] font-medium text-white/75 hover:text-white transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 focus-visible:rounded px-2 py-1"
            >
              See How It Works
              <ArrowRightIcon className="w-4 h-4 flex-shrink-0" />
            </a>
          </div>
        </div>

        {/* Hero illustration placeholder */}
        <div className="mt-14 lg:mt-18">
          <PlaceholderBox
            height="480px"
            label="AltiusHub platform dashboard"
            svgBg="#0f2255"
            className="w-full max-w-[1100px] mx-auto border-white/10"
          />
        </div>
      </div>
    </section>
  )
}

function ArrowRightIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M3 8h10M9 4l4 4-4 4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
