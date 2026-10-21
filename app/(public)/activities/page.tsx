'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Filter,
  Compass,
  Shield,
  Leaf,
  Info,
  Mountain,
  Sparkles,
  Clock,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import ActivityCard from '@/components/common/ActivityCard';
import { activities as allActivities } from '@/lib/northernHimalayas';

export default function ActivitiesPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('all');
  const [activeFilter, setActiveFilter] = useState<boolean>(true);
  const [activitiesList, setActivitiesList] = useState<any[]>(allActivities);
  const [filteredActivities, setFilteredActivities] = useState<any[]>(allActivities);

  const categories = [
    { id: 'all', label: 'All Activities' },
    { id: 'water', label: 'Water Adventures' },
    { id: 'land', label: 'Land Expeditions' },
    { id: 'air', label: 'Aerial Adventures' },
    { id: 'nature', label: 'Nature Experiences' },
    { id: 'trekking', label: 'Trekking' },
    { id: 'spiritual', label: 'Spiritual & Wellness' },
  ];

  const difficulties = [
    { id: 'all', label: 'All Levels' },
    { id: 'Easy', label: 'Easy' },
    { id: 'Moderate', label: 'Moderate' },
    { id: 'Challenging', label: 'Challenging' },
  ];

  useEffect(() => {
    async function loadActivities() {
      try {
        const res = await fetch('/api/public/activities');
        const data = await res.json();
        if (Array.isArray(data) && data.length > 0) {
          const mapped = data.map((act: any) => ({
            id: act.id.toString(),
            title: act.title,
            description: act.description,
            image:
              act.imageId ||
              'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=1200&q=80',
            duration: act.duration || '2-3 Hours',
            difficulty: act.difficulty || 'Moderate',
            groupSize: '2-10 Persons',
            rating: 4.9,
            price: act.priceFrom ? Math.round(act.priceFrom / 83) : 35,
            category: act.slug.includes('water') || act.slug.includes('raft') ? 'water' : 'nature',
          }));
          setActivitiesList(mapped);
          setFilteredActivities(mapped);
        }
      } catch (e) {
        console.error('Failed to load activities from API', e);
      }
    }
    loadActivities();
  }, []);

  useEffect(() => {
    let filtered = [...activitiesList];
    if (selectedCategory !== 'all') {
      filtered = filtered.filter((activity) => activity.category === selectedCategory);
    }
    if (selectedDifficulty !== 'all') {
      filtered = filtered.filter((activity) => activity.difficulty === selectedDifficulty);
    }
    setFilteredActivities(filtered);
  }, [selectedCategory, selectedDifficulty, activitiesList]);

  const scrollToActivities = () => {
    const element = document.getElementById('activities-grid');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="bg-background font-sans text-foreground">
      {/* Hero Section */}
      <section className="relative h-[65vh] md:h-[75vh] overflow-hidden flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=1920&q=80"
            alt="Himalayan adventure activities"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/45 backdrop-blur-[1px]" />
        </div>

        <div className="relative z-10 container mx-auto text-center px-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 mb-6 animate-fade-in">
            <Compass size={14} className="text-yellow-400" />
            <span className="text-xs md:text-sm font-medium tracking-wider uppercase text-white">
              Explore the Unknown
            </span>
          </div>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-display font-bold mb-6 text-white animate-slide-up tracking-tight text-shadow-lg">
            Adventure Awaits
          </h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto text-white/90 animate-slide-up font-light leading-relaxed mb-8">
            Discover thrilling experiences at Virgin Destination, from serene nature walks to
            adrenaline-pumping expeditions.
          </p>
          <button
            onClick={scrollToActivities}
            className="bg-white text-green-800 hover:bg-white/90 rounded-full px-8 py-4 text-base font-bold shadow-xl transition-all duration-300 hover:scale-105"
          >
            Find Your Adventure
          </button>
        </div>

        <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-background to-transparent z-10" />
      </section>

      {/* Activities Section */}
      <section id="activities-grid" className="py-20 px-4 container mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-4">
          <div>
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-3 text-foreground">
              Explore Our Activities
            </h2>
            <p className="text-muted-foreground max-w-xl text-lg">
              Find the perfect adventure for every type of explorer.
            </p>
          </div>

          <button
            onClick={() => setActiveFilter(!activeFilter)}
            className="flex items-center gap-2 px-4 py-2 border border-green-700/30 rounded-xl text-sm font-medium text-green-700 dark:text-green-400 hover:bg-green-50 dark:hover:bg-green-950/40 transition"
          >
            <Filter size={16} />
            <span>{activeFilter ? 'Hide Filters' : 'Filter Adventures'}</span>
          </button>
        </div>

        {/* Filter Section */}
        {activeFilter && (
          <div className="bg-card border border-border/50 p-6 rounded-2xl shadow-sm mb-12 transition-all duration-300">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="font-semibold mb-3 text-foreground flex items-center gap-2 text-sm">
                  <Mountain size={16} className="text-green-600" />
                  <span>Categories</span>
                </h3>
                <div className="flex flex-wrap gap-2">
                  {categories.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => setSelectedCategory(cat.id)}
                      className={cn(
                        'px-3.5 py-1.5 rounded-full text-xs font-medium transition-all duration-200',
                        selectedCategory === cat.id
                          ? 'bg-green-700 text-white shadow-sm'
                          : 'bg-muted text-muted-foreground hover:bg-muted/80'
                      )}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-semibold mb-3 text-foreground flex items-center gap-2 text-sm">
                  <Sparkles size={16} className="text-green-600" />
                  <span>Difficulty Level</span>
                </h3>
                <div className="flex flex-wrap gap-2">
                  {difficulties.map((diff) => (
                    <button
                      key={diff.id}
                      onClick={() => setSelectedDifficulty(diff.id)}
                      className={cn(
                        'px-3.5 py-1.5 rounded-full text-xs font-medium transition-all duration-200',
                        selectedDifficulty === diff.id
                          ? 'bg-green-700 text-white shadow-sm'
                          : 'bg-muted text-muted-foreground hover:bg-muted/80'
                      )}
                    >
                      {diff.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Activities Grid */}
        <div className="space-y-8">
          {filteredActivities.length > 0 ? (
            filteredActivities.map((activity, index) => (
              <ActivityCard
                key={activity.id}
                id={activity.id}
                image={activity.image}
                title={activity.title}
                description={activity.description}
                duration={activity.duration}
                difficulty={activity.difficulty}
                groupSize={activity.groupSize}
                rating={activity.rating}
                price={activity.price}
                delay={index * 100}
              />
            ))
          ) : (
            <div className="text-center py-24 bg-card rounded-2xl border border-dashed border-border">
              <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                <Filter className="text-muted-foreground" size={24} />
              </div>
              <h3 className="text-xl font-medium mb-2 text-foreground">No activities found</h3>
              <p className="text-muted-foreground text-sm">
                Try adjusting your filters to find what you're looking for.
              </p>
              <button
                onClick={() => {
                  setSelectedCategory('all');
                  setSelectedDifficulty('all');
                }}
                className="mt-4 px-4 py-2 bg-green-700 text-white rounded-lg text-xs font-semibold"
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Adventure Guidelines Section */}
      <section className="bg-muted/30 py-20 px-4 border-y border-border/50">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <span className="text-green-700 dark:text-green-500 font-medium tracking-wider uppercase text-sm mb-2 block">
              Prepare for Adventure
            </span>
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4 text-foreground">
              Adventure Guidelines
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              Ensure a safe and enjoyable experience by following our essential guidelines.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: 'Safety First',
                description:
                  'All activities are conducted with strict safety protocols. Listen to your guides and follow their instructions at all times.',
                image: '/lovable-uploads/61d7b6e2-720c-42fc-a459-7624b56b81d0.png',
                icon: <Shield className="w-5 h-5" />,
              },
              {
                title: 'Eco-Friendly',
                description:
                  "Help us preserve the natural beauty of the Himalayas. Follow the 'leave no trace' policy during all adventures.",
                image:
                  'https://images.unsplash.com/photo-1433477155337-9aea4e790195?auto=format&fit=crop&w=400&q=80',
                icon: <Leaf className="w-5 h-5" />,
              },
              {
                title: 'What to Bring',
                description:
                  'Comfortable clothing, thermal layers, water bottle, insect repellent, and UV sunscreen are recommended for most activities.',
                image:
                  'https://images.unsplash.com/photo-1581912492723-688317ba2162?auto=format&fit=crop&w=400&q=80',
                icon: <Info className="w-5 h-5" />,
              },
              {
                title: 'Booking Policy',
                description:
                  'Advance booking is recommended for peak activities. Cancellations made 24 hours prior are eligible for full rescheduling or refund.',
                image:
                  'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=400&q=80',
                icon: <Clock className="w-5 h-5" />,
              },
            ].map((guideline, index) => (
              <div
                key={index}
                className="bg-card rounded-2xl overflow-hidden shadow-sm border border-border animate-fade-in group hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <div className="h-48 overflow-hidden relative">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={guideline.image}
                    alt={guideline.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-60" />
                  <div className="absolute bottom-4 left-4 text-white flex items-center gap-2">
                    <div className="p-2 bg-white/20 backdrop-blur-md rounded-full">
                      {guideline.icon}
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-display font-semibold mb-3 text-foreground group-hover:text-green-700 dark:group-hover:text-green-400 transition-colors">
                    {guideline.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed text-sm">
                    {guideline.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-green-800 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=1920&q=80')] bg-cover bg-center opacity-10 mix-blend-overlay" />
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-black/20 to-transparent" />

        <div className="container mx-auto relative z-10 px-4 text-center">
          <div className="max-w-3xl mx-auto animate-fade-in">
            <Sparkles className="w-12 h-12 mx-auto mb-6 text-yellow-300 opacity-80" />
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-6 tracking-tight">
              Ready for Your Next Adventure?
            </h2>
            <p className="text-xl mb-10 text-white/90 font-light">
              Book your activity now and create memories that will last a lifetime.
            </p>
            <Link
              href="/booking"
              className="inline-block text-lg h-14 px-10 py-3.5 font-bold bg-white text-green-800 hover:bg-gray-100 rounded-xl shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
            >
              Book Your Adventure
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
