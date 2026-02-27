import { Card } from '../ui/Card'
import { SectionWrapper } from '../ui/SectionWrapper'

const testimonials = [
  {
    quote:
      'We went live in 6 weeks. TraceLink had quoted us 6 months for the same scope.',
    name: 'Plant Director',
    company: 'ScieGen',
    challenge: 'Urgent regulatory deadline for new market go-live',
    result: '5-week deployment vs. 6-month competitor quote, zero compliance issues',
  },
  {
    quote:
      'AltiusHub delivers much-needed innovation to track & trace with proactive support and deep compliance understanding.',
    name: 'Plant Director',
    company: 'Tarbis Pharma',
    challenge: 'Urgent regulatory deadline for Turkey market launch',
    result: '5-week deployment, zero compliance issues at go-live',
  },
  {
    quote:
      'Their structured onboarding got us live quickly, and ongoing support continues to maximize value.',
    name: 'VP of IT',
    company: 'Camber',
    challenge: 'Needed reliable vendor after prior implementation failures',
    result: 'Predictable TRACE™ timeline, dedicated Solution Architect continuity',
  },
  {
    quote:
      'AltiusHub removed serialization roadblocks and improved our production line efficiency, reducing troubleshooting.',
    name: 'Global Serialization Head',
    company: 'Hetero',
    challenge: 'EPCIS errors causing shipment delays and operational friction',
    result: 'Events Navigator enabled independent troubleshooting, eliminated vendor dependency',
  },
]

function QuoteIcon() {
  return (
    <svg
      width="28"
      height="20"
      viewBox="0 0 28 20"
      fill="none"
      aria-hidden="true"
      className="text-brand-700/20"
    >
      <path
        d="M0 20V12C0 5.373 4.448 1.12 13.344 0L14 2.24C10.219 3.04 7.99 5.12 7.328 8.48H12V20H0zM16 20V12C16 5.373 20.448 1.12 29.344 0L30 2.24C26.219 3.04 23.99 5.12 23.328 8.48H28V20H16z"
        fill="currentColor"
      />
    </svg>
  )
}

export function TestimonialsSection() {
  return (
    <SectionWrapper
      as="section"
      bg="bg-surface-warm"
      id="testimonials"
      aria-labelledby="testimonials-heading"
    >
      {/* Section header */}
      <div className="text-center max-w-[640px] mx-auto mb-12 lg:mb-16">
        <h2
          id="testimonials-heading"
          className="heading-2 text-ink-primary mb-4"
        >
          Trusted by Global Pharma Teams Scaling Internationally
        </h2>
        <p className="text-[16px] leading-[1.7] text-ink-secondary">
          Real voices from MAHs and CMOs who switched from legacy platforms.
        </p>
      </div>

      {/* Testimonial grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {testimonials.map((t) => (
          <Card
            key={t.company}
            as="article"
            variant="elevated"
            className="p-6 lg:p-7 flex flex-col gap-4"
            aria-labelledby={`testimonial-${t.company}`}
          >
            {/* Quote mark */}
            <QuoteIcon />

            {/* Quote text */}
            <blockquote className="text-[16px] leading-[1.7] text-ink-primary font-medium flex-1">
              &ldquo;{t.quote}&rdquo;
            </blockquote>

            {/* Attribution */}
            <footer>
              <div className="flex items-center gap-3 mb-4">
                {/* Avatar placeholder */}
                <div
                  className="w-10 h-10 rounded-full bg-surface-100 border border-border-light flex items-center justify-center flex-shrink-0"
                  aria-hidden="true"
                >
                  <span className="text-[13px] font-semibold text-brand-700">
                    {t.company.charAt(0)}
                  </span>
                </div>
                <div>
                  <p
                    id={`testimonial-${t.company}`}
                    className="text-[14px] font-semibold text-ink-primary"
                  >
                    {t.name}
                  </p>
                  <p className="text-[13px] text-ink-muted">{t.company}</p>
                </div>
              </div>

              {/* Challenge / Result */}
              <div className="border-t border-border-light pt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.07em] text-ink-muted mb-1">
                    Challenge
                  </p>
                  <p className="text-[13px] leading-[1.5] text-ink-secondary">
                    {t.challenge}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.07em] text-ink-muted mb-1">
                    Result
                  </p>
                  <p className="text-[13px] leading-[1.5] text-ink-secondary">
                    {t.result}
                  </p>
                </div>
              </div>
            </footer>
          </Card>
        ))}
      </div>
    </SectionWrapper>
  )
}
