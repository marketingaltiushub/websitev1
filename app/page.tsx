import { AnnouncementBanner } from '@/components/AnnouncementBanner'
import { Navbar } from '@/components/Navbar'
import { Hero } from '@/components/sections/Hero'
import { TrustedBySection } from '@/components/sections/TrustedBySection'
import { ProductsSection } from '@/components/sections/ProductsSection'
import { IntegrationsSection } from '@/components/sections/IntegrationsSection'
import { ComplianceSection } from '@/components/sections/ComplianceSection'
import { ImplementationSection } from '@/components/sections/ImplementationSection'
import { TestimonialsSection } from '@/components/sections/TestimonialsSection'
import { MetricsSection } from '@/components/sections/MetricsSection'
import { CTASection } from '@/components/sections/CTASection'
import { Footer } from '@/components/Footer'

export default function HomePage() {
  return (
    <>
      {/* Announcement banner — dark, part of hero zone */}
      <AnnouncementBanner />

      {/* Sticky navigation — transparent on hero, white on scroll */}
      <Navbar />

      {/* Main content */}
      <main>
        {/* 1. Hero — dark navy with shimmer */}
        <Hero />

        {/* 2. Trusted by — white bg, infinite logo scroll */}
        <TrustedBySection />

        {/* 3. Products — The Modular Platform */}
        <ProductsSection />

        {/* 4. Integrations — AI Highlight */}
        <IntegrationsSection />

        {/* 5. Compliance / Security */}
        <ComplianceSection />

        {/* 6. TRACE™ Implementation */}
        <ImplementationSection />

        {/* 7. Customer Testimonials */}
        <TestimonialsSection />

        {/* 8. Success Metrics */}
        <MetricsSection />

        {/* 9. Book a Demo CTA */}
        <CTASection />
      </main>

      {/* Footer */}
      <Footer />
    </>
  )
}
