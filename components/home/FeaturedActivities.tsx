'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowRight, Compass, ExternalLink } from 'lucide-react';
import { activities as fallbackActivities } from '@/lib/northernHimalayas';

interface ActivityItem {
  id: string | number;
  title: string;
  description: string;
  image: string;
  category: string;
  slug?: string;
}

export default function FeaturedActivities() {
  const [items, setItems] = useState<ActivityItem[]>([]);

  useEffect(() => {
    async function loadActivities() {
      try {
        const res = await fetch('/api/public/activities');
        const data = await res.json();
        if (Array.isArray(data) && data.length > 0) {
          const mapped = data.slice(0, 4).map((a: any) => ({
            id: a.id,
            title: a.title,
            description: a.description,
            image:
              a.imageId ||
              'https://images.unsplash.com/photo-1534067140417-21fb90f3be8d?auto=format&fit=crop&w=1200&q=80',
            category: a.difficulty || 'Adventure',
            slug: a.slug || a.id.toString(),
          }));
          setItems(mapped);
          return;
        }
      } catch (e) {
        console.error('Failed to load activities from API', e);
      }
      setItems(
        fallbackActivities.slice(0, 4).map((a) => ({
          id: a.id,
          title: a.title,
          description: a.description,
          image: a.image,
          category: a.category,
          slug: a.id,
        }))
      );
    }
    loadActivities();
  }, []);

  const displayList = items.length > 0 ? items : fallbackActivities.slice(0, 4).map((a) => ({
    id: a.id,
    title: a.title,
    description: a.description,
    image: a.image,
    category: a.category,
    slug: a.id,
  }));

  return (
    <section className="section-padding container mx-auto px-4" id="featured-experiences">
      <div className="text-center mb-16 space-y-3">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-green-100 text-green-800 text-xs font-semibold uppercase tracking-wider">
          <Compass size={13} />
          <span>Curated Adventures</span>
        </div>
        <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 dark:text-white">
          Featured Experiences
        </h2>
        <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto text-sm md:text-base">
          Discover the thrill and tranquility of our curated adventures at The Offbeat Himalayas. Click any experience to open details in a new tab.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {displayList.map((activity) => (
          <Link
            key={activity.id}
            href={`/activities#${activity.slug || activity.id}`}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative overflow-hidden rounded-2xl shadow-md hover:shadow-2xl transition-all duration-500 bg-gray-900 hover:-translate-y-1.5 block"
            title={`Open ${activity.title} experience in a new tab`}
          >
            <div className="aspect-[4/5] relative overflow-hidden bg-gray-950">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={activity.image}
                alt={activity.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
            </div>

            <div className="absolute top-4 right-4 bg-black/40 backdrop-blur-md px-2 py-1 rounded-lg text-white/80 group-hover:text-white transition flex items-center gap-1 text-[10px]">
              <span>New Tab</span>
              <ExternalLink size={11} />
            </div>

            <div className="absolute bottom-0 p-6 w-full text-white space-y-2">
              <span className="text-[10px] uppercase font-bold tracking-widest text-green-400 bg-black/40 px-2.5 py-0.5 rounded-full inline-block backdrop-blur-xs">
                {activity.category}
              </span>
              <h3 className="text-xl font-display font-bold leading-snug group-hover:text-green-300 transition-colors">
                {activity.title}
              </h3>
              <p className="text-white/80 text-xs line-clamp-2 leading-relaxed">
                {activity.description}
              </p>
              <div className="pt-2 flex items-center justify-between text-xs font-semibold text-white group-hover:translate-x-1.5 transition-transform">
                <span className="inline-flex items-center text-green-400">
                  <span>Explore Experience</span>
                  <ArrowRight size={14} className="ml-1" />
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
