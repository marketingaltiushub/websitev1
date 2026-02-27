import { LogoCloud } from '../ui/logo-cloud'

const logos = [
  { src: '/logos/aspiro.webp', alt: 'Aspiro', width: 120, height: 40 },
  { src: '/logos/annora.webp', alt: 'Annora', width: 120, height: 40 },
  { src: '/logos/tarbis.webp', alt: 'Tarbis Pharma', width: 120, height: 40 },
  { src: '/logos/camber.webp', alt: 'Camber', width: 120, height: 40 },
  { src: '/logos/amarox.webp', alt: 'Amarox', width: 120, height: 40 },
  { src: '/logos/difgen.webp', alt: 'Difgen', width: 120, height: 40 },
  { src: '/logos/hetero.webp', alt: 'Hetero', width: 120, height: 40 },
]

export function TrustedBySection() {
  return (
    <section className="bg-white py-12 lg:py-16" aria-labelledby="trusted-heading">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 xl:px-20 mb-8">
        <p
          id="trusted-heading"
          className="text-center text-[12px] font-semibold text-ink-muted uppercase tracking-[0.10em]"
        >
          Trusted by global pharma teams scaling internationally
        </p>
      </div>
      <LogoCloud logos={logos} />
    </section>
  )
}
