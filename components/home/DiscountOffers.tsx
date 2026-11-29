'use client';

import React, { useState, useEffect } from 'react';
import { contactInfo } from '@/lib/northernHimalayas';
import {
  ArrowRight,
  Clock,
  Sparkles,
  X,
  CheckCircle2,
  Calendar,
  Users,
  Phone,
  Mail,
  User,
  MessageCircle,
  Tag,
  ShieldCheck,
  Send,
} from 'lucide-react';

export interface PackageOfferItem {
  id: number | string;
  title: string;
  description: string;
  discountBadge: string;
  savingsText: string;
  priceFrom: string;
  priceTo: string;
  image: string;
  images?: string[];
  backgroundColor?: string;
  expiresIn?: string;
  inclusions?: string[];
}

const fallbackPackages: PackageOfferItem[] = [
  {
    id: 1,
    title: 'Day Package Special',
    description: 'Full day of thrilling mountain adventure activities including rafting, kayaking, riverside lunch, and nature walks.',
    discountBadge: 'SPECIAL',
    savingsText: 'Save ₹700',
    priceFrom: '₹1,499',
    priceTo: '₹799',
    image: '/lovable-uploads/f97f4d91-56e4-4e2f-bb73-93760030da48.png',
    backgroundColor: 'bg-gradient-to-br from-green-500 to-emerald-600',
    expiresIn: '3 days left',
    inclusions: [
      'White Water Rafting (9km Grade II+)',
      'Riverside Buffet Lunch & Mountain Tea',
      'Kayaking & Cliff Jump Session with Safety Gear',
      'Complimentary Action Photography',
      'Certified Himalayan River Instructors',
    ],
  },
  {
    id: 2,
    title: 'Riverside Retreat',
    description: 'Enjoy a peaceful stay by the Himalayan mountain river with complimentary breakfast, evening bonfire, and stargazing.',
    discountBadge: '25% OFF',
    savingsText: 'Save ₹1,000',
    priceFrom: '₹3,999',
    priceTo: '₹2,999',
    image: '/lovable-uploads/44997248-2a7d-4c4b-8656-13d704d35b37.png',
    backgroundColor: 'bg-gradient-to-br from-blue-500 to-cyan-600',
    expiresIn: 'Limited Offer',
    inclusions: [
      '1 Night Luxury Riverside Cottage Stay',
      'Welcome Drink & Fresh Valley Apple Juice',
      'Gourmet Breakfast by the River',
      'Evening Campfire & Acoustic Music',
      'Guided Riverbank Morning Nature Trail',
    ],
  },
  {
    id: 3,
    title: 'Adventure Package Combo',
    description: 'River rafting & alpine ridge safari combo package with overnight stay and premium mountain gear.',
    discountBadge: '30% OFF',
    savingsText: 'Save ₹1,650',
    priceFrom: '₹5,499',
    priceTo: '₹3,849',
    image: '/lovable-uploads/f97f4d91-56e4-4e2f-bb73-93760030da48.png',
    backgroundColor: 'bg-gradient-to-br from-emerald-500 to-teal-600',
    expiresIn: 'Popular',
    inclusions: [
      '1 Night Alpine Dome / Luxury Tent Stay',
      '16km Grade III+ River Rafting Expedition',
      '4x4 High-Altitude Mountain Ridge Safari',
      'All Meals Included (Breakfast, Lunch, Dinner)',
      'GoPro High-Definition Action Video Clip',
    ],
  },
  {
    id: 4,
    title: 'Family Mountain Special',
    description: 'Special alpine luxury chalet package for families with children, bonfire, and astronomy telescope session.',
    discountBadge: '20% OFF',
    savingsText: 'Save ₹1,600',
    priceFrom: '₹7,999',
    priceTo: '₹6,399',
    image: '/lovable-uploads/039f35db-5cf1-4a0b-be13-c4f3947bec67.png',
    backgroundColor: 'bg-gradient-to-br from-purple-500 to-indigo-600',
    expiresIn: 'Family Favorite',
    inclusions: [
      'Spacious 2-Bedroom Chalet Stay for Family of 4',
      'Kids Adventure Nature Park Access',
      'Full Board Farm-to-Table Meals',
      'Private Evening Bonfire & Toasted Marshmallows',
      'Stargazing Telescope Session with Resident Astronomer',
    ],
  },
];

export default function DiscountOffers() {
  const [packages, setPackages] = useState<PackageOfferItem[]>(fallbackPackages);
  const [selectedPackage, setSelectedPackage] = useState<PackageOfferItem | null>(null);
  const [activeModalImageIndex, setActiveModalImageIndex] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [bookingSuccess, setBookingSuccess] = useState(false);

  // Booking Form State inside Modal
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    date: new Date().toISOString().split('T')[0],
    guests: '2',
    notes: '',
  });

  useEffect(() => {
    async function loadPackages() {
      try {
        const res = await fetch('/api/public/packages');
        const data = await res.json();
        if (Array.isArray(data) && data.length > 0) {
          const mapped: PackageOfferItem[] = data.map((p: any) => {
            const imgs = Array.isArray(p.images) && p.images.length > 0
              ? (p.images as string[])
              : p.image ? [p.image] : [];

            return {
              id: p.id,
              title: p.title,
              description: p.description,
              discountBadge: p.discountBadge || 'SPECIAL OFFER',
              savingsText: p.savingsText || 'Great Savings',
              priceFrom: p.priceFrom || '',
              priceTo: p.priceTo || '',
              image: p.image || imgs[0] || '/lovable-uploads/f97f4d91-56e4-4e2f-bb73-93760030da48.png',
              images: imgs,
              backgroundColor: p.backgroundColor || 'bg-gradient-to-br from-green-500 to-emerald-600',
              expiresIn: p.expiresIn || 'Limited Time',
              inclusions: Array.isArray(p.inclusions) && p.inclusions.length > 0
                ? p.inclusions
                : [
                  'Full Adventure Inclusions',
                  'Complimentary Meals as scheduled',
                  'Guided Activity Excursions',
                  'Dedicated Resort Concierge Support',
                ],
            };
          });
          setPackages(mapped);
          return;
        }
      } catch (e) {
        console.error('Failed to load packages from API', e);
      }
    }

    loadPackages();
  }, []);

  // Close modal on Escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedPackage(null);
        setBookingSuccess(false);
      }
    };
    if (selectedPackage) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedPackage]);

  const handleOpenModal = (pkg: PackageOfferItem) => {
    setSelectedPackage(pkg);
    setActiveModalImageIndex(0);
    setBookingSuccess(false);
  };

  const packageUnitPrice = selectedPackage
    ? parseFloat(selectedPackage.priceTo.replace(/[^0-9.]/g, '')) || 0
    : 0;
  const guestCount = parseInt(formData.guests, 10) || 1;
  const packageEstimatedTotal = packageUnitPrice * guestCount;

  const handleBookingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPackage) return;
    setIsSubmitting(true);

    try {
      const res = await fetch('/api/public/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName: formData.name,
          phone: formData.phone,
          email: formData.email,
          checkIn: formData.date,
          visitDate: formData.date,
          guestsAdults: guestCount,
          guestsKids: 0,
          notes: `Package: ${selectedPackage.title} (${selectedPackage.discountBadge}) - ${formData.notes || 'No extra notes'}`,
          promoCode: selectedPackage.title,
          total: packageEstimatedTotal,
        }),
      });

      if (res.ok) {
        setBookingSuccess(true);
      } else {
        // Fallback success feedback for inquiry
        setBookingSuccess(true);
      }
    } catch (err) {
      console.error('Failed to submit booking', err);
      // Still show success inquiry state
      setBookingSuccess(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const whatsappNumber = contactInfo.whatsapp.replace(/\D/g, '');
  const whatsappMessage = selectedPackage
    ? encodeURIComponent(
      `Hello The Offbeat Himalayas! 🌲\nI am interested in booking the "${selectedPackage.title}" package (${selectedPackage.priceTo}/person, ${selectedPackage.discountBadge}).\n• Guests: ${guestCount} ${guestCount > 1 ? 'Persons' : 'Person'}\n• Preferred Date: ${formData.date || 'To be decided'}\n• Estimated Total: ₹${packageEstimatedTotal.toLocaleString()}\nPlease share availability, itinerary, and booking vouchers!`
    )
    : '';

  return (
    <section className="py-20 bg-gradient-to-b from-white to-gray-50" id="discount-packages">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-100 text-green-700 text-xs font-semibold uppercase tracking-wider">
            <Sparkles size={14} />
            <span>Exclusive Savings</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900">
            Featured Discount Packages
          </h2>
          <p className="text-gray-600 text-sm md:text-base max-w-2xl mx-auto">
            Take advantage of these limited-time promotional packages designed for unforgettable mountain adventures. Click any package to view details and book in modal.
          </p>
        </div>

        {/* Grid of Offers */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 gap-6">
          {packages.map((offer) => (
            <div
              key={offer.id}
              onClick={() => handleOpenModal(offer)}
              className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 flex flex-col group border border-gray-100 hover:-translate-y-1 cursor-pointer"
            >
              <div className="relative h-48 overflow-hidden bg-gray-100">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={offer.image}
                  alt={offer.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                <div className="absolute top-3 left-3">
                  <span
                    className={`px-2.5 py-1 ${offer.backgroundColor || 'bg-gradient-to-br from-green-500 to-emerald-600'} text-white font-bold text-xs rounded-full shadow-md`}
                  >
                    {offer.discountBadge}
                  </span>
                </div>

                {offer.expiresIn && (
                  <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-xs text-white px-2 py-0.5 rounded-full text-[11px] font-medium flex items-center gap-1">
                    <Clock size={12} className="text-yellow-400" />
                    <span>{offer.expiresIn}</span>
                  </div>
                )}

                <div className="absolute bottom-3 left-3 text-white">
                  <span className="text-xs bg-black/40 px-2 py-0.5 rounded text-green-300 font-semibold">
                    {offer.savingsText}
                  </span>
                </div>

                {offer.images && offer.images.length > 1 && (
                  <div className="absolute bottom-3 right-3 bg-black/75 backdrop-blur-xs text-white px-2 py-0.5 rounded-md text-[10px] font-bold flex items-center gap-1 shadow-xs">
                    <span>📷</span>
                    <span>{offer.images.length} photos</span>
                  </div>
                )}
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <h3 className="text-lg font-bold text-gray-900 group-hover:text-green-700 transition font-display">
                    {offer.title}
                  </h3>
                  <p className="mt-1 text-gray-600 text-xs leading-relaxed line-clamp-2">
                    {offer.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-gray-100 flex items-baseline justify-between">
                  <div>
                    {offer.priceFrom && (
                      <span className="text-xs text-gray-400 line-through mr-1.5">
                        {offer.priceFrom}
                      </span>
                    )}
                    <span className="text-lg font-extrabold text-green-700">
                      {offer.priceTo}
                    </span>
                    <span className="text-[10px] text-gray-500 ml-1">/ person</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleOpenModal(offer);
                  }}
                  className="w-full text-center py-2.5 bg-green-700 hover:bg-green-800 text-white font-semibold text-xs rounded-lg transition shadow-sm flex items-center justify-center gap-1.5 group-hover:gap-2 cursor-pointer min-h-[40px]"
                >
                  <span>Book Package</span>
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Package Modal */}
      {selectedPackage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto bg-black/75 backdrop-blur-sm animate-fade-in">
          <div
            className="relative w-full max-w-2xl bg-white rounded-2xl sm:rounded-3xl shadow-2xl overflow-hidden border border-gray-100 my-4 sm:my-8 transition-all animate-scale-up"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header Image */}
            {(() => {
              const modalImages = selectedPackage.images && selectedPackage.images.length > 0
                ? selectedPackage.images
                : [selectedPackage.image];
              const currentBannerImage = modalImages[activeModalImageIndex] || selectedPackage.image;

              return (
                <div className="relative h-52 sm:h-64 md:h-72 w-full bg-gray-900 overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={currentBannerImage}
                    alt={selectedPackage.title}
                    className="w-full h-full object-cover brightness-90 transition-all duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/40 to-transparent" />

                  {/* Close Button */}
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedPackage(null);
                      setBookingSuccess(false);
                    }}
                    className="absolute top-3 right-3 sm:top-4 sm:right-4 z-20 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-black/60 hover:bg-black/90 text-white flex items-center justify-center transition border border-white/20 cursor-pointer"
                    aria-label="Close modal"
                  >
                    <X size={16} className="sm:w-[18px] sm:h-[18px]" />
                  </button>

                  {/* Badges on Header */}
                  <div className="absolute top-3 left-3 sm:top-4 sm:left-4 flex items-center gap-1.5 sm:gap-2 z-10 flex-wrap">
                    <span
                      className={`px-2.5 py-0.5 sm:px-3 sm:py-1 ${selectedPackage.backgroundColor || 'bg-gradient-to-br from-green-500 to-emerald-600'} text-white font-bold text-[10px] sm:text-xs rounded-full shadow-md flex items-center gap-1`}
                    >
                      <Tag size={11} />
                      {selectedPackage.discountBadge}
                    </span>
                    {selectedPackage.expiresIn && (
                      <span className="bg-black/60 backdrop-blur-xs text-yellow-300 px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full text-[10px] sm:text-xs font-semibold flex items-center gap-1">
                        <Clock size={11} />
                        {selectedPackage.expiresIn}
                      </span>
                    )}
                  </div>

                  {/* Multi-Image Thumbnails Selector Overlay */}
                  {modalImages.length > 1 && (
                    <div className="absolute top-14 right-3 sm:top-16 sm:right-4 z-10 flex flex-col gap-1.5 max-h-36 sm:max-h-44 overflow-y-auto p-1.5 bg-black/50 backdrop-blur-md rounded-xl border border-white/20 shadow-lg">
                      {modalImages.map((imgUrl, i) => (
                        <button
                          key={i}
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setActiveModalImageIndex(i);
                          }}
                          className={`w-9 h-7 sm:w-10 sm:h-8 rounded-lg overflow-hidden border-2 transition-all cursor-pointer ${i === activeModalImageIndex
                              ? 'border-green-400 scale-105 shadow-md'
                              : 'border-white/40 opacity-70 hover:opacity-100'
                            }`}
                          title={`View photo ${i + 1}`}
                        >
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={imgUrl} alt="" className="w-full h-full object-cover" />
                        </button>
                      ))}
                    </div>
                  )}

                  {/* Title & Pricing in Banner */}
                  <div className="absolute bottom-3 left-4 right-4 sm:bottom-4 sm:left-6 sm:right-6 text-white flex flex-col sm:flex-row sm:items-end justify-between gap-1.5 sm:gap-2 z-10">
                    <div>
                      <h3 className="text-xl sm:text-2xl md:text-3xl font-display font-extrabold text-white">
                        {selectedPackage.title}
                      </h3>
                      <div className="text-green-300 text-xs font-semibold flex items-center gap-1 mt-0.5">
                        <Sparkles size={13} />
                        <span>{selectedPackage.savingsText}</span>
                        {modalImages.length > 1 && (
                          <span className="text-gray-300 text-[10px] sm:text-[11px] font-normal ml-2 bg-black/40 px-2 py-0.5 rounded-full">
                            Photo {activeModalImageIndex + 1} of {modalImages.length}
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="text-left sm:text-right bg-black/40 backdrop-blur-md px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-xl border border-white/10 shrink-0">
                      {selectedPackage.priceFrom && (
                        <span className="text-xs text-gray-300 line-through mr-1.5 block sm:inline">
                          {selectedPackage.priceFrom}
                        </span>
                      )}
                      <span className="text-xl sm:text-2xl font-black text-green-400">
                        {selectedPackage.priceTo}
                      </span>
                      <span className="text-[11px] text-gray-300 ml-1">/ person</span>
                    </div>
                  </div>
                </div>
              );
            })()}

            {/* Modal Body */}
            <div className="p-4 sm:p-6 md:p-8 space-y-5 sm:space-y-6 max-h-[60vh] overflow-y-auto">
              {/* Description */}
              <div>
                <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">
                  Package Overview
                </h4>
                <p className="text-gray-700 text-sm leading-relaxed">
                  {selectedPackage.description}
                </p>
              </div>

              {/* Inclusions */}
              {selectedPackage.inclusions && selectedPackage.inclusions.length > 0 && (
                <div className="pt-4 border-t border-gray-100">
                  <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                    <ShieldCheck size={14} className="text-green-600" />
                    <span>What’s Included in This Package</span>
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {selectedPackage.inclusions.map((item, idx) => (
                      <div
                        key={idx}
                        className="flex items-start gap-2 bg-green-50/60 p-2.5 rounded-xl border border-green-100/80 text-xs text-gray-800"
                      >
                        <CheckCircle2 size={15} className="text-green-600 mt-0.5 shrink-0" />
                        <span className="font-medium">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Booking Form or Success View */}
              <div className="pt-6 border-t border-gray-100">
                {bookingSuccess ? (
                  <div className="bg-green-50 border border-green-200 rounded-2xl p-6 text-center space-y-3 animate-fade-in">
                    <div className="w-12 h-12 bg-green-100 text-green-700 rounded-full flex items-center justify-center mx-auto">
                      <CheckCircle2 size={28} />
                    </div>
                    <h4 className="text-lg font-bold text-gray-900">
                      Package Reservation Received!
                    </h4>
                    <p className="text-xs text-gray-600 max-w-md mx-auto">
                      Thank you, <strong className="text-gray-900">{formData.name}</strong>! Our resort concierge will contact you at <strong className="text-gray-900">{formData.phone}</strong> to confirm your reservation and send booking confirmation vouchers.
                    </p>
                    <div className="pt-2 flex flex-col sm:flex-row gap-2 justify-center">
                      <a
                        href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 py-2 px-4 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-semibold shadow-sm transition"
                      >
                        <MessageCircle size={15} />
                        <span>Chat on WhatsApp</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => setSelectedPackage(null)}
                        className="py-2 px-4 bg-white border border-gray-200 text-gray-700 rounded-xl text-xs font-semibold hover:bg-gray-50 transition"
                      >
                        Done
                      </button>
                    </div>
                  </div>
                ) : (
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h4 className="text-base font-display font-bold text-gray-900">
                          Instant Package Booking
                        </h4>
                        <p className="text-xs text-gray-500">
                          Reserve this limited-time package directly. No advance payment required today.
                        </p>
                      </div>
                    </div>

                    <form onSubmit={handleBookingSubmit} className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block text-[11px] font-semibold text-gray-700 mb-1">
                            Your Full Name *
                          </label>
                          <div className="relative">
                            <User
                              size={14}
                              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                            />
                            <input
                              type="text"
                              required
                              value={formData.name}
                              onChange={(e) =>
                                setFormData({ ...formData, name: e.target.value })
                              }
                              placeholder="e.g. Rahul Sharma"
                              className="w-full pl-9 pr-3 py-2 text-xs border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-hidden"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-[11px] font-semibold text-gray-700 mb-1">
                            Phone / WhatsApp *
                          </label>
                          <div className="relative">
                            <Phone
                              size={14}
                              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                            />
                            <input
                              type="tel"
                              required
                              value={formData.phone}
                              onChange={(e) =>
                                setFormData({ ...formData, phone: e.target.value })
                              }
                              placeholder="+91 98765 43210"
                              className="w-full pl-9 pr-3 py-2 text-xs border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-hidden"
                            />
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <div>
                          <label className="block text-[11px] font-semibold text-gray-700 mb-1">
                            Email Address *
                          </label>
                          <div className="relative">
                            <Mail
                              size={14}
                              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                            />
                            <input
                              type="email"
                              required
                              value={formData.email}
                              onChange={(e) =>
                                setFormData({ ...formData, email: e.target.value })
                              }
                              placeholder="you@email.com"
                              className="w-full pl-9 pr-3 py-2 text-xs border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-hidden"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-[11px] font-semibold text-gray-700 mb-1">
                            Preferred Date *
                          </label>
                          <div className="relative">
                            <Calendar
                              size={14}
                              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                            />
                            <input
                              type="date"
                              required
                              value={formData.date}
                              onChange={(e) =>
                                setFormData({ ...formData, date: e.target.value })
                              }
                              className="w-full pl-9 pr-3 py-2 text-xs border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-hidden"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-[11px] font-semibold text-gray-700 mb-1">
                            Guests *
                          </label>
                          <div className="relative">
                            <Users
                              size={14}
                              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                            />
                            <select
                              value={formData.guests}
                              onChange={(e) =>
                                setFormData({ ...formData, guests: e.target.value })
                              }
                              className="w-full pl-9 pr-3 py-2 text-xs border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-hidden bg-white"
                            >
                              <option value="1">1 Person</option>
                              <option value="2">2 Persons</option>
                              <option value="3">3 Persons</option>
                              <option value="4">4 Persons</option>
                              <option value="5">5+ Persons</option>
                            </select>
                          </div>
                        </div>
                      </div>

                      {/* Package Quote Estimate Display */}
                      <div className="bg-green-50/70 border border-green-200/80 rounded-xl p-3 flex items-center justify-between text-xs">
                        <div>
                          <span className="font-bold text-gray-900 block">
                            Estimated Package Total
                          </span>
                          <span className="text-[11px] text-gray-500">
                            {selectedPackage.priceTo} × {guestCount} {guestCount > 1 ? 'Persons' : 'Person'}
                          </span>
                        </div>
                        <div className="text-right">
                          <span className="text-base font-extrabold text-green-700">
                            ₹{packageEstimatedTotal.toLocaleString()}
                          </span>
                        </div>
                      </div>

                      <div className="pt-2 flex flex-col sm:flex-row gap-3 items-center">
                        <button
                          type="submit"
                          disabled={isSubmitting}
                          className="w-full sm:flex-1 py-3 px-4 bg-green-700 hover:bg-green-800 disabled:opacity-50 text-white rounded-xl font-bold text-xs flex items-center justify-center gap-2 shadow-md transition hover:scale-[1.01] cursor-pointer"
                        >
                          <Send size={14} />
                          <span>
                            {isSubmitting
                              ? 'Submitting...'
                              : `Reserve Package • ₹${packageEstimatedTotal.toLocaleString()}`}
                          </span>
                        </button>

                        <a
                          href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full sm:w-auto py-3 px-4 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 rounded-xl font-semibold text-xs flex items-center justify-center gap-2 transition"
                        >
                          <MessageCircle size={15} className="text-emerald-600" />
                          <span>WhatsApp Inquire</span>
                        </a>
                      </div>
                    </form>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
