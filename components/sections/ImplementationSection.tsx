import { SectionWrapper } from '../ui/SectionWrapper'

const steps = [
  {
    code: 'T',
    name: 'Transition',
    description:
      'Map your products, partners, and markets to create a controlled migration plan. We document exactly what moves when, so you stay in control of the timeline and dependencies.',
  },
  {
    code: 'R',
    name: 'Readiness',
    description:
      'Replicate live operational and compliance environment inside AltiusHub sandbox. We test everything in non-production before touching live operations — minimizing risk to active shipments.',
  },
  {
    code: 'A',
    name: 'Activation',
    description:
      'Validate end-to-end data exchange between CMOs, MAHs, and regulatory systems. Prove compliance readiness before go-live — regulators and partners see no disruption.',
  },
  {
    code: 'C',
    name: 'Comply',
    description:
      'Run live serialized operations on selected lines with real-time regulatory and partner reporting. Go-live happens on one line first: validate it works, then scale.',
  },
  {
    code: 'E',
    name: 'Execute',
    description:
      'Scale across lines, partners, and markets with continuous monitoring and support. Your dedicated Solution Architect stays to ensure success — no handoffs.',
  },
]

export function ImplementationSection() {
  return (
    <SectionWrapper
      as="section"
      bg="bg-white"
      id="implementation"
      aria-labelledby="implementation-heading"
    >
      {/* Section header */}
      <div className="text-center max-w-[680px] mx-auto mb-12 lg:mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-surface-100 border border-brand-700/20 mb-6">
          <span className="w-1.5 h-1.5 rounded-full bg-brand-700 flex-shrink-0" aria-hidden="true" />
          <span className="text-[12px] font-semibold uppercase tracking-[0.08em] text-brand-700">
            TRACE™ Framework
          </span>
        </div>

        <h2
          id="implementation-heading"
          className="heading-2 text-ink-primary mb-4"
        >
          Go Live in Weeks, Not Quarters
        </h2>
        <p className="text-[16px] lg:text-[17px] leading-[1.7] text-ink-secondary">
          From pilot to production, our team works alongside yours to ensure fast deployment,
          smooth operations, and early ROI across every rollout.
        </p>
      </div>

      {/* Steps */}
      <div className="max-w-[880px] mx-auto">
        <ol className="flex flex-col gap-0" aria-label="TRACE implementation steps">
          {steps.map((step, index) => (
            <li key={step.code} className="relative flex gap-6 lg:gap-8">
              {/* Connector line */}
              <div className="flex flex-col items-center flex-shrink-0">
                {/* Step indicator */}
                <div
                  className="flex-shrink-0 w-11 h-11 rounded-full bg-brand-700 flex items-center justify-center z-10"
                  aria-hidden="true"
                >
                  <span className="text-[15px] font-semibold text-white">
                    {step.code}
                  </span>
                </div>
                {/* Vertical line (not for last item) */}
                {index < steps.length - 1 && (
                  <div
                    className="w-px flex-1 bg-border-light mt-2 mb-2 min-h-[24px]"
                    aria-hidden="true"
                  />
                )}
              </div>

              {/* Content */}
              <div
                className={`pb-8 ${index === steps.length - 1 ? 'pb-0' : ''}`}
              >
                <h3 className="text-[18px] font-semibold text-ink-primary mb-2 leading-[1.3]">
                  {step.name}
                </h3>
                <p className="text-[15px] leading-[1.7] text-ink-secondary">
                  {step.description}
                </p>
              </div>
            </li>
          ))}
        </ol>

        {/* Bottom note */}
        <p className="mt-10 text-[14px] text-ink-muted text-center border-t border-border-light pt-6">
          One team, from start to end. No handoffs between implementation and support.
        </p>
      </div>
    </SectionWrapper>
  )
}
