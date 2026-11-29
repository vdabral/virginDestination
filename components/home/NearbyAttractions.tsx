'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { MapPin, ArrowRight, ExternalLink } from 'lucide-react';
import { attractions as fallbackAttractions } from '@/lib/northernHimalayas';

interface AttractionItem {
  id: number | string;
  title: string;
  description: string;
  distanceKmText: string;
  imageId: string;
}

export default function NearbyAttractions() {
  const [items, setItems] = useState<AttractionItem[]>([]);

  useEffect(() => {
    async function loadAttractions() {
      try {
        const res = await fetch('/api/public/attractions');
        const data = await res.json();
        if (Array.isArray(data) && data.length > 0) {
          const mapped: AttractionItem[] = data.map((a: any) => ({
            id: a.id,
            title: a.title,
            description: a.description,
            distanceKmText: a.distanceKmText || '10-25 km',
            imageId:
              a.imageId ||
              'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80',
          }));
          setItems(mapped);
          return;
        }
      } catch (e) {
        console.error('Failed to load attractions from API', e);
      }

      // Fallback
      setItems(
        fallbackAttractions.map((a) => ({
          id: a.id,
          title: a.name,
          description: a.description,
          distanceKmText: a.distance,
          imageId: a.image,
        }))
      );
    }

    loadAttractions();
  }, []);

  const displayList = items.length > 0 ? items : fallbackAttractions.map((a) => ({
    id: a.id,
    title: a.name,
    description: a.description,
    distanceKmText: a.distance,
    imageId: a.image,
  }));

  return (
    <section className="section-padding bg-white" id="nearby-attractions">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-green-100 text-green-800 text-xs font-semibold uppercase tracking-wider">
            <MapPin size={13} />
            <span>Regional Highlights</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900">
            Nearby Attractions around The Offbeat Himalayas
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-sm md:text-base">
            Explore these fascinating destinations around The Offbeat Himalayas during your stay. Click any attraction to view full details in a new tab.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {displayList.map((attraction) => (
            <Link
              key={attraction.id}
              href={`/attractions/${attraction.id}`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gray-50 rounded-2xl overflow-hidden shadow-md flex flex-col md:flex-row hover-lift group border border-gray-100 hover:border-green-200 transition-all duration-300 block"
              title={`Click to open full details of ${attraction.title} in a new tab`}
            >
              <div className="md:w-2/5 overflow-hidden relative min-h-[14rem] bg-gray-200">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={attraction.imageId}
                  alt={attraction.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-xs text-gray-900 text-[11px] font-bold px-2.5 py-0.5 rounded-full shadow-sm flex items-center gap-1">
                  <MapPin size={12} className="text-green-700" />
                  <span>{attraction.distanceKmText}</span>
                </div>
              </div>

              <div className="md:w-3/5 p-6 flex flex-col justify-between space-y-4">
                <div>
                  <div className="flex items-center justify-between text-green-700 text-xs font-semibold mb-2">
                    <span className="flex items-center gap-1">
                      <MapPin size={14} />
                      {attraction.distanceKmText} from resort
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] text-gray-400 group-hover:text-green-700 transition">
                      <span>New Tab</span>
                      <ExternalLink size={12} />
                    </span>
                  </div>
                  <h3 className="text-xl font-display font-bold text-gray-900 group-hover:text-green-700 transition">
                    {attraction.title}
                  </h3>
                  <p className="mt-2 text-gray-600 text-xs md:text-sm leading-relaxed line-clamp-3">
                    {attraction.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-gray-200/60 flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs text-green-700 font-semibold inline-flex items-center gap-1.5 group-hover:translate-x-1 transition-transform">
                    <span>Day Tour Available</span>
                    <ArrowRight size={14} />
                  </span>
                  <span className="text-[11px] bg-green-50 text-green-700 font-medium px-2.5 py-1 rounded-md border border-green-200/50">
                    Explore Details
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
