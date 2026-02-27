import { PlaceholderBox } from '../ui/Card'
import { SectionWrapper } from '../ui/SectionWrapper'

const complianceItems = [
  {
    title: '21 CFR Part 11 Compliant',
    description:
      'Supports electronic records and signatures, role-based access controls, and complete audit trails for regulatory inspections.',
  },
  {
    title: 'Enterprise-Grade Security',
    description:
      'Built on Microsoft Azure with strong encryption and audit logging to protect sensitive supply chain and compliance data.',
  },
  {
    title: 'Audit-Ready Data Integrity',
    description:
      'Uses built-in validations and immutable transaction history to support audit readiness across all operations.',
  },
]

function ShieldIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
      <path
        d="M11 2L4 5v5c0 4.4 3 8.5 7 9.5C15 18.5 18 14.4 18 10V5l-7-3z"
        stroke="#2E5BD0"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M8 11l2 2 4-4"
        stroke="#2E5BD0"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function ComplianceSection() {
  return (
    <SectionWrapper
      as="section"
      bg="bg-surface-warm"
      id="compliance"
      aria-labelledby="compliance-heading"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        {/* Illustration placeholder */}
        <div className="order-2 lg:order-1">
          <PlaceholderBox
            height="400px"
            label="AltiusHub compliance and security diagram"
            svgBg="#FFFFFF"
            className="w-full"
          />
        </div>

        {/* Content */}
        <div className="order-1 lg:order-2">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-surface-100 border border-brand-700/20 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-700 flex-shrink-0" aria-hidden="true" />
            <span className="text-[12px] font-semibold uppercase tracking-[0.08em] text-brand-700">
              Security & Compliance
            </span>
          </div>

          <h2
            id="compliance-heading"
            className="heading-2 text-ink-primary mb-4"
          >
            Secure, Compliant, and Audit-Ready by Design
          </h2>
          <p className="text-[16px] lg:text-[17px] leading-[1.7] text-ink-secondary mb-8">
            Built to meet pharmaceutical-grade security and validation standards — so teams can
            deploy quickly with confidence from day one.
          </p>

          <ul className="flex flex-col gap-6" role="list">
            {complianceItems.map((item) => (
              <li key={item.title} className="flex items-start gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-[8px] bg-white border border-border-light flex items-center justify-center">
                  <ShieldIcon />
                </div>
                <div>
                  <h3 className="text-[15px] font-semibold text-ink-primary mb-1">
                    {item.title}
                  </h3>
                  <p className="text-[14px] leading-[1.6] text-ink-secondary">
                    {item.description}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </SectionWrapper>
  )
}
