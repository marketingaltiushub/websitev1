import { Button } from '../ui/Button'
import { PlaceholderBox } from '../ui/Card'
import { SectionWrapper } from '../ui/SectionWrapper'

const features = [
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <circle cx="10" cy="10" r="3" stroke="#5E66B8" strokeWidth="1.5" />
        <circle cx="3" cy="5" r="2" stroke="#5E66B8" strokeWidth="1.5" />
        <circle cx="17" cy="5" r="2" stroke="#5E66B8" strokeWidth="1.5" />
        <circle cx="3" cy="15" r="2" stroke="#5E66B8" strokeWidth="1.5" />
        <circle cx="17" cy="15" r="2" stroke="#5E66B8" strokeWidth="1.5" />
        <path d="M5 6l3 2.5M15 6l-3 2.5M5 14l3-2.5M15 14l-3-2.5" stroke="#5E66B8" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
    title: 'Universal Connectivity',
    description:
      'Connect seamlessly with CMOs, MAHs, regulatory authorities, and logistics partners through a single integration layer.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <rect x="2" y="6" width="16" height="8" rx="2" stroke="#5E66B8" strokeWidth="1.5" />
        <path d="M6 6V4a2 2 0 012-2h4a2 2 0 012 2v2" stroke="#5E66B8" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M8 10h4" stroke="#5E66B8" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
    title: 'Multi-Protocol & Format Support',
    description:
      'Exchange serialized and compliance data across EPCIS, EDI, REST APIs, and flat files — without writing custom connectors.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <path d="M10 2v4M10 14v4M2 10h4M14 10h4" stroke="#5E66B8" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="10" cy="10" r="3" stroke="#5E66B8" strokeWidth="1.5" />
      </svg>
    ),
    title: 'Rapid Partner Onboarding',
    description:
      'Onboard new trading partners and markets in days, not months — with pre-built templates and guided configuration flows.',
  },
]

export function IntegrationsSection() {
  return (
    <SectionWrapper
      as="section"
      bg="bg-accent-100"
      id="integrations"
      aria-labelledby="integrations-heading"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        {/* Content */}
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-accent-600/20 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-accent-600 flex-shrink-0" aria-hidden="true" />
            <span className="text-[12px] font-semibold uppercase tracking-[0.08em] text-accent-600">
              Integrations
            </span>
          </div>

          <h2
            id="integrations-heading"
            className="heading-2 text-ink-primary mb-4"
          >
            Connects Every Partner, System, and Regulator with Zero Friction
          </h2>
          <p className="text-[16px] lg:text-[17px] leading-[1.7] text-ink-secondary mb-8">
            Seamlessly receive and exchange serialized and compliance data across your entire
            ecosystem through one unified data exchange layer.
          </p>

          {/* Feature list */}
          <ul className="flex flex-col gap-6 mb-8" role="list">
            {features.map((f) => (
              <li key={f.title} className="flex items-start gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-[8px] bg-white border border-accent-600/20 flex items-center justify-center">
                  {f.icon}
                </div>
                <div>
                  <h3 className="text-[15px] font-semibold text-ink-primary mb-1">
                    {f.title}
                  </h3>
                  <p className="text-[14px] leading-[1.6] text-ink-secondary">
                    {f.description}
                  </p>
                </div>
              </li>
            ))}
          </ul>

          <Button variant="secondary" size="md" href="#">
            See all integrations
          </Button>
        </div>

        {/* Illustration placeholder */}
        <div>
          <PlaceholderBox
            height="420px"
            label="AltiusHub integrations diagram"
            svgBg="#FFFFFF"
            className="w-full border-accent-600/20"
          />
        </div>
      </div>
    </SectionWrapper>
  )
}
