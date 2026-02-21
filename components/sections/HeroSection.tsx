import Image from 'next/image';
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
  const bgImage = images?.[0]?.url || 'https://images.unsplash.com/photo-1542314831-c6a4d14effd5?auto=format&fit=crop&q=80';

  return (
    <section className="relative h-[90vh] flex items-center justify-center pt-16 mt-[-4rem]">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image 
          src={bgImage} 
          alt={images?.[0]?.alt || 'Hero Background'} 
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/40" /> {/* Overlay */}
      </div>

      <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
        {content.priceBanner && (
          <div className="inline-block bg-white/20 backdrop-blur-md border border-white/30 text-white px-4 py-1.5 rounded-full text-sm font-medium mb-6">
            Starting at {content.priceBanner}
          </div>
        )}
        
        <h1 className="text-5xl md:text-7xl font-bold mb-6 drop-shadow-lg">
          {content.heading}
        </h1>
        
        <p className="text-xl md:text-2xl mb-10 text-gray-200 drop-shadow-md">
          {content.subheading}
        </p>

        {ctaButtons && ctaButtons.length > 0 && (
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            {ctaButtons.map((btn, idx) => (
              <Link 
                key={idx} 
                href={btn.href}
                className={`px-8 py-3 rounded-md font-semibold text-lg transition duration-300 ${
                  btn.primary 
                    ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-lg' 
                    : 'bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white text-white'
                }`}
              >
                {btn.label}
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
