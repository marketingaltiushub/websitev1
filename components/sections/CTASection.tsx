import { Button } from '../ui/Button'
import { HoverBorderGradient } from '../ui/hover-border-gradient'
import { SectionWrapper } from '../ui/SectionWrapper'

export function CTASection() {
  return (
    <SectionWrapper
      as="section"
      bg="bg-brand-900"
      id="cta"
      aria-labelledby="cta-heading"
    >
      <div className="flex flex-col items-center text-center max-w-[680px] mx-auto">
        <h2
          id="cta-heading"
          className="text-[28px] lg:text-[36px] xl:text-[44px] leading-[1.2] font-semibold text-white mb-5"
        >
          Experience the New Era of Pharma Traceability
        </h2>
        <p className="text-[16px] lg:text-[17px] leading-[1.7] text-white/60 mb-10 max-w-[540px]">
          AltiusHub scales with you — flexible for evolving markets, reliable for compliance, and
          built for enterprise-grade operations.
        </p>

        <div className="flex flex-col sm:flex-row items-center gap-3">
          <HoverBorderGradient
            as="a"
            href="#"
            containerClassName="rounded-[8px]"
            className="text-[16px] font-medium min-h-[52px] flex items-center px-7"
          >
            Book a Demo
          </HoverBorderGradient>
          <Button variant="ghost-white" size="lg" href="#">
            Request a Consultation
          </Button>
        </div>
      </div>
    </SectionWrapper>
  )
}
