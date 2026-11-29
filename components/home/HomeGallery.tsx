'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { ArrowRight, ChevronLeft, ChevronRight, Camera } from 'lucide-react';

const fallbackImages = [
  {
    id: 1,
    src: '/lovable-uploads/44997248-2a7d-4c4b-8656-13d704d35b37.png',
    alt: 'Riverside Cottages',
  },
  {
    id: 2,
    src: '/lovable-uploads/a9ae304d-ac8b-4671-94c1-c3a3013a0711.png',
    alt: 'Scenic Mountain View',
  },
  {
    id: 3,
    src: '/lovable-uploads/849faf99-8ef2-4028-bb7f-9b1fd88877ee.png',
    alt: 'River Rafting Adventure',
  },
  {
    id: 4,
    src: '/lovable-uploads/039f35db-5cf1-4a0b-be13-c4f3947bec67.png',
    alt: 'Forest Meditation',
  },
  {
    id: 5,
    src: '/lovable-uploads/fa6d6df3-ea4b-4f3f-9db1-81fbb2370f9f.png',
    alt: 'Luxury Accommodation',
  },
  {
    id: 6,
    src: '/lovable-uploads/f97f4d91-56e4-4e2f-bb73-93760030da48.png',
    alt: 'Wildlife Safari',
  },
];

interface GallerySlide {
  id: number | string;
  src: string;
  alt: string;
  category?: string;
}

export default function HomeGallery() {
  const [images, setImages] = useState<GallerySlide[]>(fallbackImages);
  const [startIndex, setStartIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    async function loadGallery() {
      try {
        const res = await fetch('/api/public/gallery');
        const data = await res.json();
        if (Array.isArray(data) && data.length > 0) {
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          const mapped = data.map((img: any) => ({
            id: img.id,
            src: img.imageUrl,
            alt: img.title,
            category: img.category,
          }));
          setImages(mapped);
          return;
        }
      } catch (e) {
        console.error('Failed to load gallery from API', e);
      }
    }
    loadGallery();
  }, []);

  const total = images.length > 0 ? images.length : 1;

  const handleNext = useCallback(() => {
    setStartIndex((prev) => (prev + 1) % total);
  }, [total]);

  const handlePrev = useCallback(() => {
    setStartIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  useEffect(() => {
    if (isHovered || total <= 1) return;
    const timer = setInterval(() => {
      handleNext();
    }, 4000);
    return () => clearInterval(timer);
  }, [handleNext, isHovered, total]);

  return (
    <section
      className="py-20 bg-gray-50 dark:bg-gray-900/50 overflow-hidden"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-4 py-1.5 bg-green-700/10 dark:bg-green-500/20 text-green-800 dark:text-green-300 rounded-full text-xs font-semibold tracking-wider uppercase border border-green-700/20 shadow-sm">
            <Camera size={14} className="text-green-700 dark:text-green-400" />
            <span>Resort Visual Journey</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 dark:text-white">
            Explore Our Gallery
          </h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto text-sm md:text-base">
            Take a visual journey through our resort, accommodations, and the stunning natural beauty that surrounds us.
          </p>
        </div>

        {/* Carousel Row */}
        <div className="relative max-w-7xl mx-auto">
          {/* Desktop Side Arrows */}
          <button
            onClick={handlePrev}
            className="hidden lg:flex absolute -left-4 xl:-left-6 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 shadow-xl border border-gray-200 dark:border-gray-700 hover:bg-green-700 hover:text-white transition-all duration-300 hover:scale-110 min-w-[44px] min-h-[44px] items-center justify-center cursor-pointer"
            aria-label="Previous gallery image"
          >
            <ChevronLeft size={22} />
          </button>

          <button
            onClick={handleNext}
            className="hidden lg:flex absolute -right-4 xl:-right-6 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 shadow-xl border border-gray-200 dark:border-gray-700 hover:bg-green-700 hover:text-white transition-all duration-300 hover:scale-110 min-w-[44px] min-h-[44px] items-center justify-center cursor-pointer"
            aria-label="Next gallery image"
          >
            <ChevronRight size={22} />
          </button>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
            {[0, 1, 2].map((offset) => {
              const item = images[(startIndex + offset) % total] || images[0];
              if (!item) return null;
              return (
                <div
                  key={`${item.id}-${offset}`}
                  className="overflow-hidden rounded-2xl shadow-md group relative h-72 bg-gray-200 dark:bg-gray-800 border border-gray-100 dark:border-gray-700 hover:-translate-y-1 transition-all duration-500"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.src}
                    alt={item.alt}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-90 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5">
                    {item.category && (
                      <span className="text-[10px] uppercase font-bold tracking-widest text-green-300 drop-shadow mb-1">
                        {item.category}
                      </span>
                    )}
                    <span className="text-white font-semibold text-sm drop-shadow">{item.alt}</span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Navigation Controls */}
          <div className="flex justify-center items-center gap-4 mt-8">
            <button
              onClick={handlePrev}
              className="p-2.5 rounded-full bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 shadow-md hover:bg-green-700 hover:text-white transition"
              aria-label="Previous gallery image"
            >
              <ChevronLeft size={20} />
            </button>
            <div className="flex gap-2">
              {images.slice(0, Math.min(images.length, 8)).map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setStartIndex(idx)}
                  className={`h-2.5 rounded-full transition-all duration-300 ${startIndex === idx ? 'bg-green-700 dark:bg-green-500 w-6' : 'bg-gray-300 dark:bg-gray-700 w-2.5'
                    }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>
            <button
              onClick={handleNext}
              className="p-2.5 rounded-full bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 shadow-md hover:bg-green-700 hover:text-white transition"
              aria-label="Next gallery image"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        <div className="text-center mt-10">
          <Link
            href="/gallery"
            className="inline-flex items-center text-green-700 dark:text-green-400 hover:underline font-semibold text-sm group"
          >
            <span>View Full Gallery</span>
            <ArrowRight size={16} className="ml-1 group-hover:translate-x-1.5 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  );
}
