'use client';
import { InfiniteSlider } from '@/components/ui/infinite-slider';
import { cn } from '@/lib/utils';

type Logo = {
  src: string;
  alt: string;
  width?: number;
  height?: number;
};

type LogoCloudProps = React.ComponentProps<'div'> & {
  logos: Logo[];
};

export function LogoCloud({ className, logos, ...props }: LogoCloudProps) {
  return (
    <div
      {...props}
      className={cn(
        // Fade both edges using CSS mask — creates the Sprinto-style blur-out effect
        'overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]',
        className
      )}
    >
      <InfiniteSlider gap={56} duration={50} durationOnHover={120}>
        {logos.map((logo) => (
          <div
            key={`logo-${logo.alt}`}
            className="flex-shrink-0 flex items-center justify-center"
          >
            <img
              alt={logo.alt}
              src={logo.src}
              width={logo.width ?? 140}
              height={logo.height ?? 44}
              loading="lazy"
              className="pointer-events-none select-none h-9 md:h-11 w-auto object-contain"
              style={{ filter: 'grayscale(1)', opacity: 0.55 }}
            />
          </div>
        ))}
      </InfiniteSlider>
    </div>
  );
}
