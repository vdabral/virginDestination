'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { heroSlides as fallbackHeroSlides } from '@/lib/northernHimalayas';
import { ChevronDown, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface HeroSlideItem {
  id: string | number;
  title: string;
  subtitle: string;
  imageSrc: string;
  priceBanner?: string;
  ctaButtons?: Array<{ label: string; href: string; primary?: boolean }>;
}

const defaultSlides: HeroSlideItem[] = fallbackHeroSlides.map((s) => ({
  id: s.id,
  title: s.title,
  subtitle: s.subtitle,
  imageSrc: s.imageSrc,
  priceBanner: 'Discover The Offbeat Himalayas',
  ctaButtons: [
    { label: 'Book Your Stay', href: '/booking', primary: true },
    { label: 'Explore Adventures', href: '/activities', primary: false },
  ],
}));

export default function Hero() {
  const [slides, setSlides] = useState<HeroSlideItem[]>(defaultSlides);
  const [currentSlide, setCurrentSlide] = useState(0);

  // Fetch dynamic Hero content managed via Admin Panel (/admin/content)
  useEffect(() => {
    async function loadHeroContent() {
      try {
        const res = await fetch('/api/public/pages/home');
        if (!res.ok) return;
        const page = await res.json();
        const heroSection = page?.sections?.find(
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          (s: any) => s.type === 'HERO' && s.isEnabled
        );

        if (!heroSection) return;

        const heading =
          heroSection.content?.heading || 'Where Untouched Wilderness Meets Pure Luxury';
        const subheading =
          heroSection.content?.subheading ||
          'Awaken to crystalline river rapids, whispering pine forests, and star-studded skies.';
        const priceBanner =
          heroSection.content?.priceBanner || 'Exclusive Himalayan Eco-Sanctuary';

        const ctaButtons =
          Array.isArray(heroSection.ctaButtons) && heroSection.ctaButtons.length > 0
            ? heroSection.ctaButtons
            : [
              { label: 'Book Your Stay', href: '/booking', primary: true },
              { label: 'Explore Adventures', href: '/activities', primary: false },
            ];

        // If custom structured slides are stored in content.slides
        if (Array.isArray(heroSection.content?.slides) && heroSection.content.slides.length > 0) {
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          const mapped: HeroSlideItem[] = heroSection.content.slides.map((sl: any, idx: number) => ({
            id: sl.id || `hero-slide-${idx}`,
            title: sl.title || heading,
            subtitle: sl.subtitle || subheading,
            imageSrc: sl.imageSrc || sl.imageUrl || defaultSlides[idx % defaultSlides.length].imageSrc,
            priceBanner: sl.priceBanner || priceBanner,
            ctaButtons: sl.ctaButtons || ctaButtons,
          }));
          setSlides(mapped);
          return;
        }

        // If images array is configured in admin
        const rawImages = Array.isArray(heroSection.images) ? heroSection.images : [];
        if (rawImages.length > 0) {
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          const dynamicSlides: HeroSlideItem[] = rawImages.map((img: any, idx: number) => ({
            id: `hero-img-${idx}`,
            title:
              img.alt &&
                img.alt !== 'Section Image' &&
                img.alt !== 'Himalayas' &&
                img.alt !== 'Himalayan Vista'
                ? img.alt
                : heading,
            subtitle: subheading,
            imageSrc: img.url || defaultSlides[0].imageSrc,
            priceBanner: priceBanner,
            ctaButtons: ctaButtons,
          }));

          // If only 1 image provided, enrich with complementary slides for a continuous carousel
          if (dynamicSlides.length === 1) {
            const rest = defaultSlides.slice(1).map((s, idx) => ({
              ...s,
              id: `fallback-${idx}`,
              priceBanner: priceBanner,
            }));
            setSlides([dynamicSlides[0], ...rest]);
          } else {
            setSlides(dynamicSlides);
          }
          return;
        }

        // Fallback with updated text
        setSlides((prev) =>
          prev.map((s, idx) => ({
            ...s,
            title: idx === 0 ? heading : s.title,
            subtitle: idx === 0 ? subheading : s.subtitle,
            priceBanner: priceBanner,
            ctaButtons: ctaButtons,
          }))
        );
      } catch (err) {
        console.error('Failed to load dynamic hero content from API', err);
      }
    }

    loadHeroContent();
  }, []);

  const total = slides.length > 0 ? slides.length : 1;

  const handleNext = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % total);
  }, [total]);

  const handlePrev = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + total) % total);
  }, [total]);

  // Auto-slide every 6 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      handleNext();
    }, 6000);
    return () => clearInterval(timer);
  }, [handleNext]);

  const scrollToContent = () => {
    window.scrollTo({
      top: window.innerHeight - 80,
      behavior: 'smooth',
    });
  };

  return (
    <div className="relative h-[100svh] min-h-[580px] w-full overflow-hidden bg-black select-none group/hero">
      {/* Slides */}
      {slides.map((slide, index) => {
        const isActive = currentSlide === index;
        return (
          <div
            key={slide.id}
            className={cn(
              'absolute inset-0 transition-opacity duration-1000 ease-in-out',
              isActive ? 'opacity-100 z-10' : 'opacity-0 pointer-events-none z-0'
            )}
          >
            {/* Background Image with Cinematic Overlay */}
            <div
              className="absolute inset-0 w-full h-full bg-cover bg-center transition-transform duration-10000 ease-out"
              style={{
                backgroundImage: `url(${slide.imageSrc})`,
                transform: isActive ? 'scale(1.06)' : 'scale(1)',
                filter: 'brightness(0.8) contrast(1.15)',
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/45 to-black/85 z-10" />

            {/* Slide Content */}
            <div className="relative h-full flex flex-col items-center justify-center text-center px-4 sm:px-6 z-20">
              <div className="space-y-4 sm:space-y-6 max-w-5xl mx-auto">
                {slide.priceBanner && (
                  <div className="inline-flex items-center gap-2 px-3.5 py-1 sm:px-4 sm:py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white animate-fade-in shadow-lg">
                    <Sparkles size={14} className="text-yellow-400 shrink-0 sm:w-4 sm:h-4" />
                    <span className="text-[11px] sm:text-xs md:text-sm font-medium tracking-wider uppercase text-yellow-100">
                      {slide.priceBanner}
                    </span>
                  </div>
                )}

                <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold font-display tracking-tight text-white text-shadow-lg leading-tight">
                  {slide.title}
                </h1>

                <p className="text-sm sm:text-lg md:text-xl lg:text-2xl text-white/90 max-w-3xl mx-auto font-light leading-relaxed text-shadow-md">
                  {slide.subtitle}
                </p>

                {slide.ctaButtons && slide.ctaButtons.length > 0 && (
                  <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center pt-3 sm:pt-4">
                    {slide.ctaButtons.map((cta, idx) => (
                      <Link
                        key={idx}
                        href={cta.href}
                        className={cn(
                          'px-6 sm:px-8 py-3 sm:py-3.5 rounded-md font-medium text-sm sm:text-base transition-all duration-300 hover:scale-105 min-h-[44px] flex items-center justify-center',
                          cta.primary
                            ? 'bg-green-700 hover:bg-green-800 text-white shadow-lg hover:shadow-green-900/40'
                            : 'bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/30 text-white shadow-md'
                        )}
                      >
                        {cta.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        );
      })}

      {/* Left / Right Carousel Controls - visible on screens >= 640px to prevent text overlay on mobile */}
      <button
        onClick={handlePrev}
        className="hidden sm:flex absolute left-3 md:left-8 top-1/2 -translate-y-1/2 z-30 p-2.5 sm:p-3 rounded-full bg-black/40 hover:bg-black/70 text-white/80 hover:text-white backdrop-blur-sm border border-white/10 transition-all duration-300 hover:scale-110 opacity-70 group-hover/hero:opacity-100 min-w-[44px] min-h-[44px] items-center justify-center cursor-pointer"
        aria-label="Previous slide"
      >
        <ChevronLeft size={22} className="sm:w-6 sm:h-6" />
      </button>

      <button
        onClick={handleNext}
        className="hidden sm:flex absolute right-3 md:right-8 top-1/2 -translate-y-1/2 z-30 p-2.5 sm:p-3 rounded-full bg-black/40 hover:bg-black/70 text-white/80 hover:text-white backdrop-blur-sm border border-white/10 transition-all duration-300 hover:scale-110 opacity-70 group-hover/hero:opacity-100 min-w-[44px] min-h-[44px] items-center justify-center cursor-pointer"
        aria-label="Next slide"
      >
        <ChevronRight size={22} className="sm:w-6 sm:h-6" />
      </button>

      {/* Slide Navigation Indicators */}
      <div className="absolute bottom-14 sm:bottom-16 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2 sm:gap-3">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentSlide(idx)}
            className={cn(
              'h-2 sm:h-2.5 rounded-full transition-all duration-300 cursor-pointer min-w-[20px] min-h-[20px] flex items-center justify-center p-1',
            )}
            aria-label={`Go to slide ${idx + 1}`}
          >
            <span
              className={cn(
                'h-2 sm:h-2.5 rounded-full transition-all duration-300 block',
                currentSlide === idx ? 'w-6 sm:w-8 bg-green-500' : 'w-2 sm:w-2.5 bg-white/50 hover:bg-white/80'
              )}
            />
          </button>
        ))}
      </div>

      {/* Scroll Down Button */}
      <button
        onClick={scrollToContent}
        className="absolute bottom-3 sm:bottom-4 left-1/2 -translate-x-1/2 z-30 text-white/70 hover:text-white transition-colors animate-bounce p-2 min-w-[44px] min-h-[44px] flex items-center justify-center cursor-pointer"
        aria-label="Scroll down"
      >
        <ChevronDown size={24} className="sm:w-7 sm:h-7" />
      </button>
    </div>
  );
}
