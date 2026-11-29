'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { accommodations as fallbackAccommodations } from '@/lib/northernHimalayas';

interface AccItem {
  id: string | number;
  title: string;
  description: string;
  price: number;
  image: string;
}

export default function AccommodationsPreview() {
  const [items, setItems] = useState<AccItem[]>([]);

  useEffect(() => {
    async function loadAccs() {
      try {
        const res = await fetch('/api/public/accommodations');
        const data = await res.json();
        if (Array.isArray(data) && data.length > 0) {
          const mapped = data.slice(0, 3).map((a: any) => {
            const imgs = Array.isArray(a.images) ? a.images : [];
            const primaryImg = typeof imgs[0] === 'string' ? imgs[0] : imgs[0]?.url || 'https://images.unsplash.com/photo-1510312305653-8ed496efae75?auto=format&fit=crop&w=1200&q=80';
            return {
              id: a.id,
              title: a.name,
              description: a.shortDescription,
              price: a.pricePerNight,
              image: primaryImg,
            };
          });
          setItems(mapped);
          return;
        }
      } catch (e) {
        console.error('Failed to load accommodations from API', e);
      }
      // Fallback
      setItems(
        fallbackAccommodations.slice(0, 3).map((a) => ({
          id: a.id,
          title: a.title,
          description: a.description,
          price: a.price,
          image: a.image,
        }))
      );
    }
    loadAccs();
  }, []);

  const displayList = items.length > 0 ? items : fallbackAccommodations.slice(0, 3).map((a) => ({
    id: a.id,
    title: a.title,
    description: a.description,
    price: a.price,
    image: a.image,
  }));

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-950">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 space-y-3">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 dark:text-white">
            Stunning Accommodations
          </h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto text-sm md:text-base">
            Relax in comfort after your adventure in our thoughtfully designed spaces that blend with nature.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {displayList.map((acc) => (
            <div
              key={acc.id}
              className="overflow-hidden rounded-2xl group shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 flex flex-col justify-between"
            >
              <div className="aspect-[4/3] overflow-hidden bg-gray-100 dark:bg-gray-900">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={acc.image}
                  alt={acc.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <h3 className="text-xl font-display font-bold text-gray-900 dark:text-white mb-2 group-hover:text-green-700 dark:group-hover:text-green-400 transition-colors">
                    {acc.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 text-xs leading-relaxed line-clamp-2">
                    {acc.description}
                  </p>
                  <p className="text-green-700 dark:text-green-400 font-bold text-base mt-3">
                    ₹{acc.price.toLocaleString()} / person / night
                  </p>
                </div>

                <div className="pt-3 border-t border-gray-100 dark:border-gray-700">
                  <Link
                    href={`/accommodations`}
                    className="text-green-700 dark:text-green-400 font-semibold text-xs hover:underline inline-flex items-center group/link"
                  >
                    <span>View Details</span>
                    <ArrowRight size={14} className="ml-1 group-hover/link:translate-x-1.5 transition-transform duration-300" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            href="/accommodations"
            className="btn-primary hover-scale inline-block text-xs uppercase font-bold tracking-wider"
          >
            Explore All Accommodations
          </Link>
        </div>
      </div>
    </section>
  );
}
