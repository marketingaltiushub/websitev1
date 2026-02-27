import { Card, PlaceholderBox } from '../ui/Card'
import { SectionWrapper } from '../ui/SectionWrapper'

const products = [
  {
    id: 'serialization-manager',
    name: 'Serialization Manager',
    tagline: 'No more sudden downtime',
    description:
      'Generate, manage and exchange serial numbers at high-speed, ensuring every product identity is unique, compliant, and consistent across all partners and markets.',
    bullets: [
      'Support regulatory-compliant serial number generation with an AI-native infrastructure',
      'Get a 360° view of serial number inventory across multiple dimensions, including product and packaging site levels',
      'Use adaptive scaling technology to handle peak production loads without slowdowns',
    ],
    illustrationLabel: 'Serialization Manager product screenshot',
  },
  {
    id: 'serialized-product-manager',
    name: 'Serialized Product Manager',
    tagline: 'Experience real-time visibility',
    description:
      'Track and trace product movements and status changes across packaging, warehousing, and distribution, ensuring every product state is accurate and ready for partner and regulatory reporting.',
    bullets: [
      'Maintain an accurate, continuously updated repository of serialized products and packaging hierarchies',
      'Control inbound, outbound, aggregation, and exceptional activities without breaking serialized data integrity',
      'Customize EPCIS data exchange flows as per business requirements for different products, markets, and partners',
    ],
    illustrationLabel: 'Serialized Product Manager product screenshot',
  },
  {
    id: 'country-compliance-manager',
    name: 'Country Compliance Manager',
    tagline: 'Be audit-ready and compliant',
    description:
      'Configure and execute country-specific serialization and reporting requirements for over 120+ export markets from a single global compliance platform.',
    bullets: [
      'Manage country-specific reporting and partner data exchange without maintaining separate systems per market',
      'Proactively detect, investigate, and resolve regulatory alerts before they impact shipments',
      'Onboard new trading partners and markets quickly without disrupting existing operations or workflows',
    ],
    illustrationLabel: 'Country Compliance Manager product screenshot',
  },
]

export function ProductsSection() {
  return (
    <SectionWrapper
      as="section"
      bg="bg-surface-100"
      id="products"
      aria-labelledby="products-heading"
    >
      {/* Section header */}
      <div className="text-center max-w-[720px] mx-auto mb-12 lg:mb-16">
        <h2
          id="products-heading"
          className="heading-2 text-ink-primary mb-4"
        >
          The Modular Platform for Everyday Traceability Operations
        </h2>
        <p className="text-[16px] lg:text-[18px] leading-[1.7] text-ink-secondary">
          Designed to replace legacy serialization and compliance systems — one line, one workflow,
          and one market at a time. No rip and replace.
        </p>
      </div>

      {/* Product cards grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {products.map((product) => (
          <Card
            key={product.id}
            as="article"
            variant="elevated"
            className="flex flex-col overflow-hidden"
            aria-labelledby={`${product.id}-heading`}
          >
            {/* Illustration placeholder */}
            <PlaceholderBox
              height="220px"
              label={product.illustrationLabel}
              className="rounded-none border-0 border-b border-border-light"
            />

            {/* Card content */}
            <div className="flex flex-col flex-1 p-6 lg:p-7">
              <h3
                id={`${product.id}-heading`}
                className="heading-3 text-ink-primary mb-3"
              >
                {product.name}
              </h3>
              <p className="text-[15px] leading-[1.7] text-ink-secondary mb-5">
                {product.description}
              </p>

              {/* Bullets */}
              <ul className="flex flex-col gap-3 mb-6 flex-1" role="list">
                {product.bullets.map((bullet, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span
                      className="mt-[5px] flex-shrink-0 w-4 h-4 rounded-full bg-surface-100 border border-brand-700/30 flex items-center justify-center"
                      aria-hidden="true"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-700" />
                    </span>
                    <span className="text-[14px] leading-[1.6] text-ink-body">
                      {bullet}
                    </span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <a
                href="#"
                className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-brand-700 hover:text-brand-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-700 focus-visible:ring-offset-2 rounded active:text-brand-900 mt-auto"
              >
                {product.tagline}
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </Card>
        ))}
      </div>
    </SectionWrapper>
  )
}

function ArrowRight({ className }: { className?: string }) {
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
