'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import RoomCard, { Amenity } from '@/components/common/RoomCard';
import {
  Wifi,
  Coffee,
  Users,
  Tv,
  MapPin,
  Star,
  Quote,
  Shield,
  Clock,
  Heart,
  Sparkles,
  ChevronDown,
} from 'lucide-react';
import { accommodations as allAccommodations } from '@/lib/northernHimalayas';
import { cn } from '@/lib/utils';

type RoomType = {
  id: string;
  title: string;
  description: string;
  price: number;
  capacity: number;
  size: string;
  bedType: string;
  image: string;
  views: string;
  amenities: Amenity[];
};

export default function AccommodationsPage() {
  const [activeTab, setActiveTab] = useState<string>('all');
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [accommodations, setAccommodations] = useState<RoomType[]>(() =>
    allAccommodations.map((acc) => ({
      id: acc.id,
      title: acc.title,
      description: acc.description,
      price: acc.price,
      capacity: acc.capacity,
      size: acc.size,
      bedType: acc.bedType,
      image: acc.image,
      views: acc.views,
      amenities: [
        { icon: <Wifi size={14} />, label: 'Free WiFi' },
        { icon: <Coffee size={14} />, label: 'Coffee Maker' },
        {
          icon: <Users size={14} />,
          label: `Up to ${acc.capacity} Guest${acc.capacity > 1 ? 's' : ''}`,
        },
        ...(acc.capacity > 2 ? [{ icon: <Tv size={14} />, label: 'Smart TV' }] : []),
        { icon: <MapPin size={14} />, label: acc.views },
      ],
    }))
  );

  React.useEffect(() => {
    async function loadAccs() {
      try {
        const res = await fetch('/api/public/accommodations');
        const data = await res.json();
        if (Array.isArray(data) && data.length > 0) {
          const mapped: RoomType[] = data.map((acc: any) => {
            const imgs = Array.isArray(acc.images) ? acc.images : [];
            const primaryImg =
              typeof imgs[0] === 'string'
                ? imgs[0]
                : imgs[0]?.url ||
                'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1200&q=80';
            const rawAmenities = Array.isArray(acc.amenities) ? acc.amenities : [];
            const amenitiesList: Amenity[] = [
              { icon: <Wifi size={14} />, label: 'Free WiFi' },
              { icon: <Coffee size={14} />, label: 'Coffee Maker' },
              {
                icon: <Users size={14} />,
                label: `Up to ${acc.maxGuests || 2} Guests`,
              },
              ...rawAmenities.map((am: string) => ({
                icon: <MapPin size={14} />,
                label: am,
              })),
            ];

            return {
              id: acc.id.toString(),
              title: acc.name,
              description: acc.shortDescription,
              price: acc.pricePerNight,
              capacity: acc.maxGuests || 2,
              size: '450 sq ft',
              bedType: 'King Bed',
              image: primaryImg,
              views: 'Mountain & Valley Views',
              amenities: amenitiesList,
            };
          });
          setAccommodations(mapped);
        }
      } catch (e) {
        console.error('Failed to load accommodations from API', e);
      }
    }
    loadAccs();
  }, []);

  const filterAccommodations = (category: string) => {
    if (category === 'all') return accommodations;
    return accommodations.filter((room) => {
      if (category === 'budget' && room.price < 3500) return true;
      if (category === 'standard' && room.price >= 3500 && room.price < 6000) return true;
      if (category === 'luxury' && room.price >= 6000) return true;
      return false;
    });
  };

  const scrollToRooms = () => {
    const element = document.getElementById('rooms-section');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const faqs = [
    {
      q: 'What are the check-in and check-out times?',
      a: 'Check-in is from 2:00 PM onwards, and check-out is until 11:00 AM. Early check-in and late check-out are subject to availability and may incur additional charges.',
    },
    {
      q: 'Is breakfast included in the room rate?',
      a: 'Yes, a complimentary organic mountain breakfast featuring local and continental specialties is included with all room bookings.',
    },
    {
      q: 'Do you offer airport or railway transfers?',
      a: 'We provide seamless transfer services from Chandigarh airport or nearest railway stations. Please contact our concierge at least 24 hours prior to arrival.',
    },
    {
      q: 'Are pets allowed at the retreat?',
      a: 'We are pet-friendly in designated dome and riverside luxury cottage categories! Please mention pets during booking so we can prepare amenities.',
    },
  ];

  const currentRooms = filterAccommodations(activeTab);

  return (
    <div className="bg-background font-sans text-foreground">
      {/* Hero Section */}
      <div className="relative h-[65vh] md:h-[75vh] w-full overflow-hidden group flex items-center justify-center">
        <div
          className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-105"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1920&q=80')",
          }}
        >
          <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]" />
        </div>
        <div className="container relative h-full flex flex-col justify-center items-center text-center text-white z-10 px-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 mb-6 animate-fade-in">
            <Sparkles size={14} className="text-yellow-400" />
            <span className="text-xs md:text-sm font-medium tracking-wider uppercase">
              Premium Himalayan Experience
            </span>
          </div>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-display font-bold mb-6 animate-slide-up tracking-tight text-shadow-lg">
            Sanctuary in the Clouds
          </h1>
          <p className="text-lg md:text-xl max-w-2xl animate-slide-up text-white/90 font-light leading-relaxed mb-8">
            Discover a retreat designed for the soul, where sustainable luxury meets the pristine
            beauty of The Offbeat Himalayas.
          </p>
          <button
            onClick={scrollToRooms}
            className="bg-green-700 hover:bg-green-800 text-white rounded-full px-8 py-4 text-base font-semibold shadow-xl transition-all duration-300 hover:scale-105"
          >
            Find Your Room
          </button>
        </div>
      </div>

      {/* Intro Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground">
                Designed for Comfort,
                <br />
                Built for Nature
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Every room at our resort is a testament to our commitment to sustainability without
                compromising on luxury. From locally sourced cedarwood to energy-efficient geothermal
                heating, we ensure your stay is as kind to the planet as it is comforting to you.
              </p>
              <div className="flex flex-col gap-4">
                <div className="flex items-start gap-3">
                  <div className="p-2.5 rounded-full bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-400 mt-1">
                    <Shield size={20} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">Safe & Secure</h4>
                    <p className="text-sm text-muted-foreground">
                      24/7 mountain-certified security and prompt medical assistance available.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="p-2.5 rounded-full bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-400 mt-1">
                    <Heart size={20} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">Personalized Service</h4>
                    <p className="text-sm text-muted-foreground">
                      Dedicated mountain concierge to tailor your excursions and relaxation.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative h-[420px] rounded-2xl overflow-hidden shadow-2xl border border-border/50">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=800&q=80"
                alt="Interior view"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute bottom-6 left-6 right-6 bg-white/90 dark:bg-gray-900/90 backdrop-blur-md p-4 rounded-xl shadow-lg border border-border/50">
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-xs font-bold text-green-700 dark:text-green-400 uppercase tracking-wider">
                      Featured
                    </p>
                    <p className="font-display font-semibold text-lg text-foreground">
                      Mountain View Geodesic Suite
                    </p>
                  </div>
                  <div className="flex items-center gap-1 text-yellow-500">
                    <Star size={16} fill="currentColor" />
                    <span className="text-foreground font-bold">4.9</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Rooms Section */}
      <div id="rooms-section" className="bg-muted/30 py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-display font-bold mb-4 text-foreground">
              Our Collections
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              Choose from our range of meticulously designed accommodations, each offering a
              unique perspective of the surrounding mountain landscape.
            </p>
          </div>

          {/* Filter Tabs */}
          <div className="flex justify-center mb-10">
            <div className="bg-background p-1.5 shadow-md rounded-2xl sm:rounded-full border border-border flex flex-wrap justify-center gap-1.5">
              {[
                { id: 'all', label: 'All Stays' },
                { id: 'budget', label: 'Budget Friendly' },
                { id: 'standard', label: 'Standard' },
                { id: 'luxury', label: 'Luxury' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    'rounded-full px-4 py-2 sm:px-6 sm:py-2 text-xs sm:text-sm font-medium transition-all duration-200 min-h-[40px] cursor-pointer',
                    activeTab === tab.id
                      ? 'bg-green-700 text-white shadow-sm'
                      : 'text-muted-foreground hover:text-foreground'
                  )}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {currentRooms.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {currentRooms.map((room, idx) => (
                <RoomCard key={room.id} {...room} delay={idx * 100} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16 bg-card rounded-2xl shadow-sm border border-dashed border-border">
              <p className="text-xl text-muted-foreground mb-4">
                No accommodations match your current filter.
              </p>
              <button
                onClick={() => setActiveTab('all')}
                className="px-6 py-2.5 bg-green-700 text-white rounded-lg font-medium text-sm"
              >
                View all accommodations
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Curated Comforts Amenities */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-display font-bold mb-2 text-foreground">
                Curated Comforts
              </h2>
              <p className="text-muted-foreground max-w-xl">
                We believe that true luxury lies in the details. Our amenities are thoughtfully
                selected to enhance every moment of your stay.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Wifi,
                title: 'High-Speed WiFi',
                desc: 'Stay effortlessly connected with fiber-optic internet across the entire resort.',
              },
              {
                icon: Coffee,
                title: 'Organic Coffee',
                desc: 'Freshly roasted, artisan beans locally sourced and replenished every morning.',
              },
              {
                icon: Users,
                title: 'Daily Housekeeping',
                desc: 'Eco-conscious cleaning and linen servicing to maintain peak freshness.',
              },
              {
                icon: Tv,
                title: 'Smart Entertainment',
                desc: 'HD screens with premium streaming platforms for serene evening leisure.',
              },
              {
                icon: Clock,
                title: '24/7 Room Service',
                desc: 'Chef-crafted regional meals and herbal teas delivered directly to your door.',
              },
              {
                icon: MapPin,
                title: 'Guided Tours',
                desc: 'Certified local Sherpas and naturalists leading private mountain trails.',
              },
              {
                icon: Shield,
                title: 'Private Safe',
                desc: 'Biometric in-room secure vaults for effortless peace of mind.',
              },
              {
                icon: Sparkles,
                title: 'Spa Access',
                desc: 'Complimentary entry to our Himalayan cedar sauna and wellness bathhouse.',
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className="group p-6 rounded-2xl border border-border bg-card hover:shadow-xl transition-all duration-300"
              >
                <div className="h-12 w-12 bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-400 rounded-full flex items-center justify-center mb-4 shadow-sm group-hover:scale-110 transition-transform">
                  <item.icon className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-display font-semibold mb-2 text-foreground group-hover:text-green-700 dark:group-hover:text-green-400 transition-colors">
                  {item.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-slate-900 text-white relative overflow-hidden">
        <div className="container mx-auto px-4 relative z-10">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-center mb-16">
            Guest Stories
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: 'Sarah Jenkins',
                location: 'New York, USA',
                text: "The most peaceful experience of my life. The view from the Luxury Suite is simply breathtaking. I've never slept better.",
                rating: 5,
              },
              {
                name: 'David Chen',
                location: 'Singapore',
                text: 'Incredible attention to detail. The staff knew exactly what we needed before we even asked. The eco-friendly approach is genuine and impressive.',
                rating: 5,
              },
              {
                name: 'Emma & Tom',
                location: 'London, UK',
                text: 'Perfect for our honeymoon. Secluded, romantic, and utterly beautiful. The private balcony dinner was a highlight.',
                rating: 5,
              },
            ].map((review, idx) => (
              <div
                key={idx}
                className="bg-white/5 backdrop-blur-sm p-8 rounded-2xl border border-white/10 hover:bg-white/10 transition-colors"
              >
                <div className="flex gap-1 mb-4 text-yellow-400">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} size={16} fill="currentColor" />
                  ))}
                </div>
                <Quote className="text-white/20 mb-4 h-8 w-8" />
                <p className="text-white/80 mb-6 italic leading-relaxed">&ldquo;{review.text}&rdquo;</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-green-600 to-blue-500 flex items-center justify-center font-bold text-white">
                    {review.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-semibold text-sm">{review.name}</p>
                    <p className="text-xs text-white/50">{review.location}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 className="text-3xl font-display font-bold text-center mb-10 text-foreground">
            Common Questions
          </h2>

          <div className="space-y-3">
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div
                  key={index}
                  className="bg-card rounded-xl shadow-sm border border-border overflow-hidden"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                    className="w-full flex items-center justify-between p-5 text-left font-medium text-base text-foreground"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      size={18}
                      className={cn(
                        'text-muted-foreground transition-transform duration-200',
                        isOpen && 'rotate-180 text-green-700'
                      )}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 text-sm text-muted-foreground leading-relaxed">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-green-800 text-white text-center">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">
            Ready for your Himalayan Escape?
          </h2>
          <p className="text-white/80 max-w-2xl mx-auto mb-10 text-lg">
            Book directly with us for the best guaranteed rates and exclusive perks, including a
            complimentary spa treatment and welcome organic mocktail.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/booking"
              className="bg-white text-green-800 hover:bg-gray-100 font-bold px-8 h-14 text-lg rounded-xl flex items-center justify-center transition shadow-lg"
            >
              Check Availability
            </Link>
            <Link
              href="/contact"
              className="bg-transparent text-white border-2 border-white hover:bg-white/10 h-14 text-lg px-8 rounded-xl flex items-center justify-center transition"
            >
              Contact Concierge
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
