'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { Tag, Clock, ChevronLeft, ChevronRight, Copy, Check, Sparkles } from 'lucide-react';

interface SpecialOfferItem {
  id: string | number;
  title: string;
  description: string;
  promoCode: string;
  discount: string;
  validUntil: string;
  minAmount?: string | null;
  imageUrl: string;
  gradient: string;
}

const fallbackOffers: SpecialOfferItem[] = [
  {
    id: 'f-1',
    title: 'Early Bird Himalayan Special',
    description: 'Book in advance and enjoy exclusive savings on our private riverside suites.',
    promoCode: 'EARLYBIRD',
    discount: '10% OFF',
    validUntil: 'Dec 31, 2028',
    minAmount: 'Min. spend ₹1,500',
    imageUrl: 'https://images.unsplash.com/photo-1578645510447-e20b4311e3ce?auto=format&fit=crop&w=1200&q=80',
    gradient: 'from-blue-600 to-indigo-700',
  },
  {
    id: 'f-2',
    title: 'Weekend Mountain Escape',
    description: 'Escape the city rush with 15% off all weekend stays including complimentary breakfast.',
    promoCode: 'WEEKENDESCAPE',
    discount: '15% OFF',
    validUntil: 'Dec 31, 2028',
    minAmount: 'Min. spend ₹2,500',
    imageUrl: 'https://images.unsplash.com/photo-1510312305653-8ed496efae75?auto=format&fit=crop&w=1200&q=80',
    gradient: 'from-emerald-600 to-teal-700',
  },
  {
    id: 'f-3',
    title: 'Himalayan Spring Wilderness',
    description: 'Enjoy 20% savings across our Celestial Geodesic Domes & luxury alpine chalets.',
    promoCode: 'HIMALAYA20',
    discount: '20% OFF',
    validUntil: 'Dec 31, 2028',
    minAmount: 'Min. spend ₹3,000',
    imageUrl: 'https://images.unsplash.com/photo-1587061949409-02df41d5e562?auto=format&fit=crop&w=1200&q=80',
    gradient: 'from-purple-600 to-pink-700',
  },
  {
    id: 'f-4',
    title: 'Stargazing Dome Privilege',
    description: 'Instant flat ₹1,000 off on our signature Celestial Domes under pristine dark skies.',
    promoCode: 'STARGAZE1000',
    discount: '₹1,000 FLAT OFF',
    validUntil: 'Dec 31, 2028',
    minAmount: 'Min. spend ₹4,000',
    imageUrl: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1200&q=80',
    gradient: 'from-amber-600 to-orange-700',
  },
];

const curatedImages = [
  'https://images.unsplash.com/photo-1578645510447-e20b4311e3ce?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1510312305653-8ed496efae75?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1587061949409-02df41d5e562?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1542314831-c6a4d14effd5?auto=format&fit=crop&w=1200&q=80',
];

const gradients = [
  'from-blue-600 to-indigo-700',
  'from-emerald-600 to-teal-700',
  'from-purple-600 to-pink-700',
  'from-amber-600 to-orange-700',
  'from-rose-600 to-red-700',
  'from-teal-600 to-cyan-700',
];

export default function SpecialOffers() {
  const [offers, setOffers] = useState<SpecialOfferItem[]>(fallbackOffers);
  const [startIndex, setStartIndex] = useState(0);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [isHovered, setIsHovered] = useState(false);

  // Load live promo codes managed in the Admin Panel (/admin/promos)
  useEffect(() => {
    async function loadPromos() {
      try {
        const res = await fetch('/api/public/promos');
        if (!res.ok) return;
        const data = await res.json();
        if (Array.isArray(data) && data.length > 0) {
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          const mapped: SpecialOfferItem[] = data.map((p: any, idx: number) => {
            const discountLabel =
              p.discountType === 'PERCENT'
                ? `${p.discountValue}% OFF`
                : `₹${Number(p.discountValue).toLocaleString()} OFF`;

            let validUntilFormatted = 'Limited Time';
            if (p.validTo) {
              const dt = new Date(p.validTo);
              validUntilFormatted = dt.toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                year: 'numeric',
              });
            }

            return {
              id: p.id,
              title: p.title,
              description: p.description,
              promoCode: p.code,
              discount: discountLabel,
              validUntil: validUntilFormatted,
              minAmount: p.minBookingAmount
                ? `Min. spend ₹${Number(p.minBookingAmount).toLocaleString()}`
                : null,
              imageUrl: curatedImages[idx % curatedImages.length],
              gradient: gradients[idx % gradients.length],
            };
          });
          setOffers(mapped);
        }
      } catch (err) {
        console.error('Failed to load active promos from API', err);
      }
    }
    loadPromos();
  }, []);

  const total = offers.length > 0 ? offers.length : 1;

  const handleNext = useCallback(() => {
    setStartIndex((prev) => (prev + 1) % total);
  }, [total]);

  const handlePrev = useCallback(() => {
    setStartIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  // Auto-scroll every 4.5 seconds (paused when user hovers over carousel)
  useEffect(() => {
    if (isHovered || total <= 1) return;
    const timer = setInterval(() => {
      handleNext();
    }, 4500);
    return () => clearInterval(timer);
  }, [handleNext, isHovered, total]);

  const handleCopy = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => {
      setCopiedCode(null);
    }, 2500);
  };

  return (
    <section
      className="py-20 bg-gradient-to-br from-emerald-50/60 via-slate-50 to-blue-50/60 dark:from-gray-900 dark:via-gray-900/90 dark:to-gray-950 overflow-hidden"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-4 py-1.5 bg-green-700/10 dark:bg-green-500/20 text-green-800 dark:text-green-300 rounded-full text-xs font-semibold tracking-wider uppercase border border-green-700/20 shadow-sm">
            <Sparkles size={14} className="text-green-700 dark:text-green-400" />
            <span>{offers.length} Active Deals Managed via Admin</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 dark:text-white">
            Special Offers & Promotional Discounts
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-sm md:text-base max-w-2xl mx-auto">
            Enjoy exclusive mountain packages and verified coupon codes for your next Himalayan adventure.
          </p>
        </div>

        {/* Carousel Container */}
        <div className="relative max-w-7xl mx-auto">
          {/* Navigation Controls on desktop sides */}
          <button
            onClick={handlePrev}
            className="hidden lg:flex absolute -left-4 xl:-left-6 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 shadow-xl border border-gray-200 dark:border-gray-700 hover:bg-green-700 hover:text-white transition-all duration-300 hover:scale-110 min-w-[44px] min-h-[44px] items-center justify-center cursor-pointer"
            aria-label="Previous offer"
          >
            <ChevronLeft size={22} />
          </button>

          <button
            onClick={handleNext}
            className="hidden lg:flex absolute -right-4 xl:-right-6 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 shadow-xl border border-gray-200 dark:border-gray-700 hover:bg-green-700 hover:text-white transition-all duration-300 hover:scale-110 min-w-[44px] min-h-[44px] items-center justify-center cursor-pointer"
            aria-label="Next offer"
          >
            <ChevronRight size={22} />
          </button>

          {/* Cards Carousel View */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[0, 1, 2].map((offset) => {
              const offer = offers[(startIndex + offset) % total] || offers[0];
              if (!offer) return null;

              return (
                <div
                  key={`${offer.promoCode}-${offset}`}
                  className="bg-white dark:bg-gray-800/90 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 flex flex-col group border border-gray-100 dark:border-gray-700 hover:-translate-y-1.5"
                >
                  {/* Card Header Image & Discount Badge */}
                  <div className="relative h-48 overflow-hidden bg-gray-200 dark:bg-gray-700">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={offer.imageUrl}
                      alt={offer.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                    {/* Gradient Discount Badge */}
                    <div
                      className={`absolute top-3 right-3 px-3.5 py-1.5 rounded-full z-10 text-white font-extrabold text-xs uppercase tracking-wider shadow-lg bg-gradient-to-r ${offer.gradient}`}
                    >
                      {offer.discount}
                    </div>

                    {/* Title in Image Overlay */}
                    <div className="absolute bottom-3 left-4 right-4">
                      <h3 className="text-lg font-bold font-display text-white drop-shadow-md">
                        {offer.title}
                      </h3>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <p className="text-gray-600 dark:text-gray-300 text-xs md:text-sm leading-relaxed line-clamp-2">
                      {offer.description}
                    </p>

                    <div className="space-y-3 pt-2 border-t border-gray-100 dark:border-gray-700/60">
                      {/* Promo Code & Validity Info */}
                      <div className="flex flex-wrap justify-between items-center gap-2 text-xs">
                        <div className="flex items-center gap-1.5 bg-gray-100 dark:bg-gray-700/80 px-2.5 py-1 rounded-md">
                          <Tag size={13} className="text-green-700 dark:text-green-400" />
                          <span className="font-mono font-bold text-gray-900 dark:text-white tracking-wider">
                            {offer.promoCode}
                          </span>
                          <button
                            onClick={() => handleCopy(offer.promoCode)}
                            className="ml-1 p-0.5 text-gray-500 hover:text-green-700 dark:hover:text-green-400 transition"
                            title="Copy Code"
                            aria-label={`Copy coupon code ${offer.promoCode}`}
                          >
                            {copiedCode === offer.promoCode ? (
                              <Check size={14} className="text-green-600" />
                            ) : (
                              <Copy size={13} />
                            )}
                          </button>
                        </div>

                        <div className="flex items-center gap-1 text-gray-500 dark:text-gray-400 text-[11px]">
                          <Clock size={13} />
                          <span>Till {offer.validUntil}</span>
                        </div>
                      </div>

                      {offer.minAmount && (
                        <p className="text-[11px] text-gray-500 dark:text-gray-400 italic">
                          • {offer.minAmount}
                        </p>
                      )}

                      {/* Direct Apply & Book Action */}
                      <Link
                        href={`/booking?promo=${offer.promoCode}`}
                        className="block w-full text-center py-2.5 bg-green-700 hover:bg-green-800 text-white font-semibold rounded-lg text-xs uppercase tracking-wider transition shadow-sm hover:shadow-green-900/20"
                      >
                        Apply & Book Sanctuary
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Mobile & Tablet Navigation Controls */}
          <div className="flex justify-center items-center gap-4 mt-8">
            <button
              onClick={handlePrev}
              className="p-2.5 rounded-full bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 shadow-md hover:bg-green-700 hover:text-white transition"
              aria-label="Previous promo offers"
            >
              <ChevronLeft size={18} />
            </button>

            {/* Pagination Dots */}
            <div className="flex gap-2">
              {offers.slice(0, Math.min(offers.length, 7)).map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setStartIndex(idx)}
                  className={`h-2.5 rounded-full transition-all duration-300 ${startIndex === idx
                      ? 'bg-green-700 dark:bg-green-500 w-6'
                      : 'bg-gray-300 dark:bg-gray-700 w-2.5'
                    }`}
                  aria-label={`Go to offer slide ${idx + 1}`}
                />
              ))}
            </div>

            <button
              onClick={handleNext}
              className="p-2.5 rounded-full bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 shadow-md hover:bg-green-700 hover:text-white transition"
              aria-label="Next promo offers"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
