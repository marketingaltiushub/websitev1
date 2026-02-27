import { SectionWrapper } from '../ui/SectionWrapper'

const metrics = [
  {
    value: '100%',
    label: 'Data Accuracy',
    description: 'Across all serialized product records, EPCIS events, and compliance reports.',
  },
  {
    value: '80%',
    label: 'Faster Onboarding',
    description: 'Partners and markets onboarded faster versus legacy serialization platforms.',
  },
  {
    value: '50%',
    label: 'Reduction in Reporting Time',
    description: 'Automated compliance reporting reduces manual effort across all markets.',
  },
]

export function MetricsSection() {
  return (
    <SectionWrapper
      as="section"
      bg="bg-surface-100"
      id="metrics"
      aria-labelledby="metrics-heading"
    >
      {/* Section header */}
      <div className="text-center mb-10 lg:mb-14">
        <h2
          id="metrics-heading"
          className="heading-2 text-ink-primary mb-3"
        >
          By the Numbers. The AltiusHub Advantage.
        </h2>
      </div>

      {/* Metric cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-[960px] mx-auto">
        {metrics.map((metric) => (
          <div
            key={metric.label}
            className="flex flex-col items-center text-center p-8 lg:p-10 bg-white border border-border-light rounded-card"
            role="figure"
            aria-label={`${metric.value} ${metric.label}`}
          >
            <span className="text-[52px] lg:text-[60px] font-semibold leading-[1] text-brand-700 mb-2">
              {metric.value}
            </span>
            <span className="text-[17px] font-semibold text-ink-primary mb-3">
              {metric.label}
            </span>
            <p className="text-[14px] leading-[1.6] text-ink-secondary">
              {metric.description}
            </p>
          </div>
        ))}
      </div>
    </SectionWrapper>
  )
}
