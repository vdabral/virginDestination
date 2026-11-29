import Link from 'next/link';

interface HeroContent {
  heading: string;
  subheading: string;
  priceBanner?: string;
}

interface HeroImage {
  url: string;
  alt?: string;
}

interface CtaButton {
  label: string;
  href: string;
  primary?: boolean;
}

interface HeroSectionProps {
  content: HeroContent;
  images?: HeroImage[];
  ctaButtons?: CtaButton[];
}

export default function HeroSection({ content, images, ctaButtons }: HeroSectionProps) {
  const bgImage =
    images?.[0]?.url ||
    'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=2000&q=85';

  return (
    <section className="relative min-h-[92vh] flex items-center justify-center pt-20 overflow-hidden bg-stone-950">
      {/* Background Image with Rich Overlays */}
      <div className="absolute inset-0 z-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={bgImage}
          alt={images?.[0]?.alt || 'The Offbeat Himalayas Hero Vista'}
          className="w-full h-full object-cover scale-102 filter brightness-[0.75] contrast-[1.05]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/40 to-stone-950/60" />
      </div>

      <div className="relative z-10 text-center text-white px-4 max-w-5xl mx-auto space-y-6 py-12">
        {content.priceBanner && (
          <div className="inline-block bg-amber-500/20 backdrop-blur-md border border-amber-400/30 text-amber-300 px-4 py-1.5 rounded-full text-xs md:text-sm font-bold tracking-wider uppercase shadow-lg">
            {content.priceBanner}
          </div>
        )}

        <h1 className="text-4xl sm:text-6xl md:text-7xl font-serif font-bold tracking-tight text-white drop-shadow-md leading-[1.1]">
          {content.heading}
        </h1>

        <p className="text-base sm:text-xl md:text-2xl text-stone-200 max-w-3xl mx-auto font-light leading-relaxed drop-shadow-sm">
          {content.subheading}
        </p>

        {ctaButtons && ctaButtons.length > 0 && (
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 pt-4">
            {ctaButtons.map((btn, idx) => (
              <Link
                key={idx}
                href={btn.href}
                className={`px-8 py-3.5 rounded-xl font-bold text-xs uppercase tracking-widest transition duration-300 shadow-xl ${
                  btn.primary
                    ? 'bg-amber-500 hover:bg-amber-400 text-stone-950 shadow-amber-500/30'
                    : 'bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/30 text-white'
                }`}
              >
                {btn.label}
              </Link>
            ))}
          </div>
        )}
      </div>

      {/* Floating Scroll Indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 text-stone-400 flex flex-col items-center gap-1.5 animate-bounce">
        <span className="text-[10px] uppercase font-bold tracking-widest text-stone-300">Explore</span>
        <svg className="w-4 h-4 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
}
