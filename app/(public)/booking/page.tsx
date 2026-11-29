'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { contactInfo } from '@/lib/northernHimalayas';
import {
  Calendar,
  CreditCard,
  ShieldCheck,
  Check,
  Info,
  Phone,
  Mail,
  Sparkles,
} from 'lucide-react';

interface AccommodationOption {
  id: number;
  name: string;
  slug: string;
  pricePerNight: number;
  maxGuests: number;
  shortDescription: string;
}

function BookingContent() {
  const searchParams = useSearchParams();
  const preselectedAccId = searchParams.get('accommodation');
  const preselectedRoom = searchParams.get('room');
  const preselectedPromo = searchParams.get('promo');

  const [accommodations, setAccommodations] = useState<AccommodationOption[]>([]);
  const [selectedAccId, setSelectedAccId] = useState<string>(() => preselectedAccId || '');

  // Dates
  const [today] = useState(() => new Date().toISOString().split('T')[0]);
  const [checkIn, setCheckIn] = useState(() => new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString().split('T')[0]);
  const [checkOut, setCheckOut] = useState(() => new Date(Date.now() + 48 * 60 * 60 * 1000).toISOString().split('T')[0]);
  const [adults, setAdults] = useState('2');
  const [kids, setKids] = useState('0');

  // Customer Details
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');

  // Promo Code
  const [promoCode, setPromoCode] = useState(() => preselectedPromo ? preselectedPromo.toUpperCase() : '');
  const [appliedPromo, setAppliedPromo] = useState<{
    code: string;
    title: string;
    discountType: string;
    discountValue: number;
  } | null>(null);
  const [promoError, setPromoError] = useState('');
  const [validatingPromo, setValidatingPromo] = useState(false);

  // Submission State
  const [loading, setLoading] = useState(false);
  const [bookingSuccess, setBookingSuccess] = useState<{
    bookingId: number;
    total: number;
    customerName: string;
  } | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadAccommodations() {
      try {
        const res = await fetch('/api/public/accommodations');
        const data = await res.json();
        if (Array.isArray(data) && data.length > 0) {
          setAccommodations(data);
          setSelectedAccId((current) => {
            if (current) return current;
            if (preselectedRoom) {
              const found = data.find(
                (a: AccommodationOption) =>
                  a.name.toLowerCase().includes(preselectedRoom.toLowerCase()) ||
                  a.slug.toLowerCase().includes(preselectedRoom.toLowerCase())
              );
              if (found) return found.id.toString();
            }
            return data[0]?.id.toString() || '';
          });
        }
      } catch (err) {
        console.error('Failed to load accommodations', err);
      }
    }
    loadAccommodations();
  }, [preselectedRoom]);

  useEffect(() => {
    if (preselectedPromo) {
      const code = preselectedPromo.trim().toUpperCase();
      fetch(`/api/public/promos?code=${encodeURIComponent(code)}`)
        .then((res) => res.json())
        .then((data) => {
          if (data.valid && data.promo) {
            setAppliedPromo(data.promo);
            setPromoError('');
          }
        })
        .catch(() => { });
    }
  }, [preselectedPromo]);

  // Calculations
  const selectedAcc = accommodations.find((a) => a.id.toString() === selectedAccId);
  const inDate = new Date(checkIn);
  const outDate = new Date(checkOut);
  const diffTime = outDate.getTime() - inDate.getTime();
  const nights = Math.max(1, Math.round(diffTime / (1000 * 60 * 60 * 24)) || 1);

  const pricePerNight = selectedAcc?.pricePerNight || 1899;
  const adultCount = Math.max(1, parseInt(adults, 10) || 1);
  const kidCount = parseInt(kids, 10) || 0;
  const nightlySubtotal = pricePerNight * adultCount;
  const subtotal = nightlySubtotal * nights;

  let discount = 0;
  if (appliedPromo) {
    if (appliedPromo.discountType === 'PERCENT') {
      discount = (subtotal * appliedPromo.discountValue) / 100;
    } else {
      discount = appliedPromo.discountValue;
    }
  }
  const total = Math.max(0, subtotal - discount);

  const handleApplyPromo = async () => {
    if (!promoCode.trim()) return;
    setValidatingPromo(true);
    setPromoError('');

    try {
      const res = await fetch(`/api/public/promos?code=${encodeURIComponent(promoCode.trim())}`);
      const data = await res.json();
      if (data.valid && data.promo) {
        setAppliedPromo(data.promo);
        setPromoError('');
      } else {
        setAppliedPromo(null);
        setPromoError(data.message || 'Invalid or expired promo code.');
      }
    } catch {
      setPromoError('Failed to validate promo code.');
    } finally {
      setValidatingPromo(false);
    }
  };

  const handleBookingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/public/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName: fullName.trim(),
          phone: phone.trim(),
          email: email.trim(),
          checkIn,
          checkOut,
          guestsAdults: parseInt(adults, 10),
          guestsKids: parseInt(kids, 10),
          accommodationId: selectedAccId ? parseInt(selectedAccId, 10) : null,
          promoCode: appliedPromo ? appliedPromo.code : promoCode.trim() || null,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to submit reservation.');
      }

      setBookingSuccess({
        bookingId: data.bookingId,
        total: data.total || total,
        customerName: fullName.trim(),
      });
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'An error occurred during booking.');
    } finally {
      setLoading(false);
    }
  };

  if (bookingSuccess) {
    return (
      <div className="bg-background min-h-screen pt-32 pb-24 px-4 flex items-center justify-center">
        <div className="bg-card rounded-3xl p-8 md:p-12 shadow-2xl border border-border/80 max-w-xl w-full text-center space-y-6 animate-in fade-in zoom-in-95 duration-200">
          <div className="w-20 h-20 bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-400 rounded-full flex items-center justify-center text-3xl mx-auto shadow-inner">
            <ShieldCheck size={40} />
          </div>
          <div>
            <span className="text-green-700 dark:text-green-500 font-bold text-xs uppercase tracking-widest">
              Reservation Confirmed
            </span>
            <h2 className="text-3xl font-display font-bold text-foreground mt-1">
              Your Sanctuary Awaits
            </h2>
            <p className="text-muted-foreground text-sm mt-2">
              Thank you, <strong>{bookingSuccess.customerName}</strong>! Your reservation has been
              recorded in our system.
            </p>
          </div>

          <div className="bg-muted/40 rounded-2xl p-5 border border-border text-left space-y-2 text-xs">
            <div className="flex justify-between py-1 border-b border-border/60">
              <span className="text-muted-foreground font-medium">Booking Reference ID:</span>
              <span className="font-mono font-bold text-foreground">#{bookingSuccess.bookingId}</span>
            </div>
            <div className="flex justify-between py-1 border-b border-border/60">
              <span className="text-muted-foreground font-medium">Selected Stay:</span>
              <span className="font-bold text-foreground">{selectedAcc?.name || 'Luxury Stay'}</span>
            </div>
            <div className="flex justify-between py-1 border-b border-border/60">
              <span className="text-muted-foreground font-medium">Dates:</span>
              <span className="font-medium text-foreground">
                {checkIn} to {checkOut} ({nights} {nights === 1 ? 'night' : 'nights'})
              </span>
            </div>
            <div className="flex justify-between py-1 border-b border-border/60">
              <span className="text-muted-foreground font-medium">Guests:</span>
              <span className="font-medium text-foreground">
                {adults} Adults {parseInt(kids, 10) > 0 ? `, ${kids} Kids` : ''}
              </span>
            </div>
            <div className="flex justify-between py-1 text-sm pt-2">
              <span className="text-foreground font-bold">Estimated Package Quote:</span>
              <span className="font-extrabold text-green-700 dark:text-green-400 font-display">
                ₹{bookingSuccess.total.toLocaleString()}
              </span>
            </div>
          </div>

          <div className="space-y-3 pt-2">
            <a
              href={`https://wa.me/${contactInfo.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(
                `Hello The Offbeat Himalayas! 🌲\nI would like to confirm my reservation inquiry:\n• Stay: ${selectedAcc?.name || 'Luxury Stay'}\n• Guests: ${adults} Adults${parseInt(kids, 10) > 0 ? `, ${kids} Kids` : ''}\n• Dates: ${checkIn} to ${checkOut} (${nights} ${nights === 1 ? 'night' : 'nights'})\n• Estimated Package Quote: ₹${bookingSuccess.total.toLocaleString()}\n• Booking Ref: #${bookingSuccess.bookingId}\nPlease confirm final availability and package inclusions!`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-[#25D366] hover:bg-[#20BD5C] text-white font-bold py-3.5 px-6 rounded-xl text-xs uppercase tracking-wider transition flex items-center justify-center gap-2 shadow-lg"
            >
              <span>💬 Confirm & Inquire on WhatsApp</span>
            </a>

            <Link
              href="/"
              className="block w-full bg-muted hover:bg-muted/80 text-foreground font-bold py-3 px-6 rounded-xl text-xs uppercase tracking-wider transition"
            >
              Return to Homepage
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-background font-sans text-foreground">
      {/* Hero Section */}
      <div className="relative h-[45vh] md:h-[55vh] w-full flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 hover:scale-105"
          style={{
            backgroundImage: "url('/lovable-uploads/7fb9e3c6-353a-410e-8478-5741bfe3ab03.png')",
            backgroundPosition: 'center 30%',
          }}
        >
          <div className="absolute inset-0 bg-black/50 backdrop-blur-[2px]" />
        </div>

        <div className="container relative h-full flex flex-col justify-center items-center text-center text-white z-10 px-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 mb-6 animate-fade-in">
            <Calendar size={14} className="text-yellow-400" />
            <span className="text-xs md:text-sm font-medium tracking-wider uppercase text-white">
              Plan Your Stay
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-4 animate-slide-up tracking-tight text-shadow-lg">
            Book Your Getaway
          </h1>
          <p className="text-lg md:text-xl max-w-2xl animate-slide-up font-light leading-relaxed text-white/90">
            Reserve your perfect sanctuary in the heart of nature's Himalayan paradise.
          </p>
        </div>

        <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-background to-transparent z-10" />
      </div>

      <div className="container mx-auto px-4 py-12 relative z-20 -mt-20">
        {error && (
          <div className="mb-6 p-4 bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-300 rounded-2xl text-sm font-semibold flex items-center gap-2">
            <span>⚠</span>
            <span>{error}</span>
          </div>
        )}

        {/* Booking Form Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Form Fields */}
          <div className="lg:col-span-2 bg-card rounded-3xl p-6 md:p-8 shadow-xl border border-border/80 space-y-8 animate-slide-up">
            <div className="border-b border-border/60 pb-4">
              <h2 className="text-2xl font-display font-bold text-foreground flex items-center gap-2">
                <Calendar className="text-green-600" />
                <span>Reservation Details</span>
              </h2>
              <p className="text-xs text-muted-foreground mt-1">
                Customize your dates, select accommodations, and apply promotional discounts.
              </p>
            </div>

            <form id="booking-form" onSubmit={handleBookingSubmit} className="space-y-6">
              {/* 1. Stay Selection */}
              <div>
                <h3 className="text-base font-semibold text-foreground border-b border-border/40 pb-2 mb-4 flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-green-700 text-white flex items-center justify-center text-xs font-bold">
                    1
                  </span>
                  Choose Your Stay
                </h3>

                <div>
                  <label className="block text-xs font-semibold text-muted-foreground uppercase mb-1.5">
                    Accommodation Type *
                  </label>
                  <select
                    id="booking-acc-select"
                    value={selectedAccId}
                    onChange={(e) => setSelectedAccId(e.target.value)}
                    className="w-full px-4 py-3 border border-border rounded-xl text-sm font-bold text-foreground bg-background focus:ring-2 focus:ring-green-600 focus:outline-none"
                  >
                    {accommodations.map((acc) => (
                      <option key={acc.id} value={acc.id}>
                        {acc.name} — ₹{acc.pricePerNight.toLocaleString()} / person / night (Max {acc.maxGuests} guests)
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* 2. Dates & Guests */}
              <div>
                <h3 className="text-base font-semibold text-foreground border-b border-border/40 pb-2 mb-4 flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-green-700 text-white flex items-center justify-center text-xs font-bold">
                    2
                  </span>
                  Dates & Group Size
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-muted-foreground uppercase mb-1">
                      Check-In Date *
                    </label>
                    <input
                      id="booking-checkin"
                      type="date"
                      required
                      min={today}
                      value={checkIn}
                      onChange={(e) => setCheckIn(e.target.value)}
                      className="w-full px-4 py-2.5 border border-border rounded-xl text-sm font-medium bg-background text-foreground focus:ring-2 focus:ring-green-600 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-muted-foreground uppercase mb-1">
                      Check-Out Date *
                    </label>
                    <input
                      id="booking-checkout"
                      type="date"
                      required
                      min={checkIn || today}
                      value={checkOut}
                      onChange={(e) => setCheckOut(e.target.value)}
                      className="w-full px-4 py-2.5 border border-border rounded-xl text-sm font-medium bg-background text-foreground focus:ring-2 focus:ring-green-600 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2.5 sm:gap-4 mt-4">
                  <div>
                    <label className="block text-[11px] sm:text-xs font-semibold text-muted-foreground uppercase mb-1">
                      Adults (Age 12+) *
                    </label>
                    <select
                      id="booking-adults"
                      value={adults}
                      onChange={(e) => setAdults(e.target.value)}
                      className="w-full px-2.5 py-2 sm:px-4 sm:py-2.5 border border-border rounded-xl text-xs sm:text-sm font-medium bg-background text-foreground focus:ring-2 focus:ring-green-600 focus:outline-none"
                    >
                      {[1, 2, 3, 4, 5, 6, 8].map((n) => (
                        <option key={n} value={n}>
                          {n} Adult{n > 1 ? 's' : ''}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] sm:text-xs font-semibold text-muted-foreground uppercase mb-1">
                      Kids (Age 0-11)
                    </label>
                    <select
                      id="booking-kids"
                      value={kids}
                      onChange={(e) => setKids(e.target.value)}
                      className="w-full px-2.5 py-2 sm:px-4 sm:py-2.5 border border-border rounded-xl text-xs sm:text-sm font-medium bg-background text-foreground focus:ring-2 focus:ring-green-600 focus:outline-none"
                    >
                      {[0, 1, 2, 3, 4].map((n) => (
                        <option key={n} value={n}>
                          {n} {n === 1 ? 'Child' : 'Children'}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* 3. Primary Guest Contact Details */}
              <div>
                <h3 className="text-base font-semibold text-foreground border-b border-border/40 pb-2 mb-4 flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-green-700 text-white flex items-center justify-center text-xs font-bold">
                    3
                  </span>
                  Guest Information
                </h3>

                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-muted-foreground uppercase mb-1">
                      Full Name *
                    </label>
                    <input
                      id="booking-name"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g. Vikram Malhotra"
                      className="w-full px-4 py-2.5 border border-border rounded-xl text-sm bg-background text-foreground focus:ring-2 focus:ring-green-600 focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-muted-foreground uppercase mb-1">
                        Email Address *
                      </label>
                      <input
                        id="booking-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="e.g. vikram@example.com"
                        className="w-full px-4 py-2.5 border border-border rounded-xl text-sm bg-background text-foreground focus:ring-2 focus:ring-green-600 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-muted-foreground uppercase mb-1">
                        Phone Number *
                      </label>
                      <input
                        id="booking-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98765 43210"
                        className="w-full px-4 py-2.5 border border-border rounded-xl text-sm bg-background text-foreground focus:ring-2 focus:ring-green-600 focus:outline-none"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Submit Button */}
              <button
                id="booking-submit-btn"
                type="submit"
                disabled={loading}
                className="w-full bg-green-700 hover:bg-green-800 text-white font-bold py-3.5 sm:py-4 px-4 sm:px-6 rounded-2xl text-[11px] sm:text-xs uppercase tracking-wider sm:tracking-widest transition shadow-xl disabled:opacity-50 flex items-center justify-center gap-2 hover:scale-[1.01] min-h-[48px] cursor-pointer"
              >
                {loading ? 'Processing Reservation...' : `Get Estimated Quote & Reserve • ₹${total.toLocaleString()}`}
              </button>
            </form>
          </div>

          {/* Pricing & Information Sidebar */}
          <div className="space-y-6 animate-slide-up">
            {/* Fare Summary Card */}
            <div className="bg-card rounded-3xl p-6 shadow-xl border border-border/80 space-y-6">
              <div className="flex items-center justify-between border-b border-border/60 pb-3">
                <h3 className="text-xl font-display font-bold text-foreground">
                  Fare Summary
                </h3>
                <span className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-green-100 text-green-800 dark:bg-green-950 dark:text-green-300">
                  Instant Estimate
                </span>
              </div>

              {/* Stay Summary */}
              <div className="space-y-3 text-xs">
                <div>
                  <span className="text-muted-foreground block text-[10px] uppercase font-bold tracking-wider">
                    Accommodation
                  </span>
                  <strong className="text-foreground text-sm font-display block mt-0.5">
                    {selectedAcc?.name || 'Selected Stay'}
                  </strong>
                </div>

                <div className="flex justify-between text-muted-foreground">
                  <span>Package Rate</span>
                  <span className="font-semibold text-foreground">
                    ₹{pricePerNight.toLocaleString()} / person / night
                  </span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Group</span>
                  <span className="font-semibold text-foreground">
                    {adultCount} Adult{adultCount > 1 ? 's' : ''} (₹{nightlySubtotal.toLocaleString()} / night)
                  </span>
                </div>
                {kidCount > 0 && (
                  <div className="flex justify-between text-muted-foreground">
                    <span>Children</span>
                    <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                      {kidCount} {kidCount === 1 ? 'Child' : 'Children'} (Complimentary / WhatsApp)
                    </span>
                  </div>
                )}
                <div className="flex justify-between text-muted-foreground">
                  <span>Duration</span>
                  <span className="font-semibold text-foreground">
                    {nights} {nights === 1 ? 'Night' : 'Nights'}
                  </span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Estimated Subtotal</span>
                  <span className="font-semibold text-foreground">₹{subtotal.toLocaleString()}</span>
                </div>

                {appliedPromo && (
                  <div className="flex justify-between text-green-700 dark:text-green-400 font-bold bg-green-50 dark:bg-green-950/40 p-2 rounded-xl">
                    <span>Discount ({appliedPromo.code})</span>
                    <span>-₹{discount.toLocaleString()}</span>
                  </div>
                )}
              </div>

              {/* Promo Code Box */}
              <div className="pt-4 border-t border-border/60">
                <label className="block text-[11px] font-bold text-muted-foreground uppercase mb-1.5">
                  Promotional Coupon Code
                </label>
                <div className="flex gap-2">
                  <input
                    id="booking-promo-input"
                    type="text"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value.toUpperCase())}
                    placeholder="e.g. HIMALAYA20"
                    className="min-w-0 flex-1 px-3 py-2 border border-border bg-background rounded-xl text-xs font-mono font-bold uppercase focus:ring-2 focus:ring-green-600 focus:outline-none"
                  />
                  <button
                    id="booking-promo-apply-btn"
                    type="button"
                    onClick={handleApplyPromo}
                    disabled={validatingPromo}
                    className="px-4 py-2 bg-green-700 text-white rounded-xl text-xs font-bold uppercase tracking-wider hover:bg-green-800 transition disabled:opacity-50 min-h-[38px] shrink-0 cursor-pointer"
                  >
                    {validatingPromo ? '...' : 'Apply'}
                  </button>
                </div>
                {promoError && (
                  <p className="text-[11px] text-red-600 font-semibold mt-1.5">{promoError}</p>
                )}
                {appliedPromo && (
                  <p className="text-[11px] text-green-700 dark:text-green-400 font-bold mt-1.5">
                    ✓ Applied: {appliedPromo.title}
                  </p>
                )}
                <div className="mt-2 text-[10px] text-muted-foreground">
                  Active codes: <code className="text-green-700 dark:text-green-400 font-bold">HIMALAYA20</code>,{' '}
                  <code className="text-green-700 dark:text-green-400 font-bold">STARGAZE1000</code>,{' '}
                  <code className="text-green-700 dark:text-green-400 font-bold">WEEKENDESCAPE</code>
                </div>
              </div>

              {/* Total Due */}
              <div className="pt-4 border-t border-border flex justify-between items-baseline">
                <div>
                  <span className="text-muted-foreground block text-[10px] uppercase font-bold tracking-wider">
                    Estimated Total
                  </span>
                  <span className="text-[11px] text-muted-foreground">
                    Taxes & organic breakfast included
                  </span>
                </div>
                <div className="text-2xl font-display font-black text-green-700 dark:text-green-400">
                  ₹{total.toLocaleString()}
                </div>
              </div>

              {/* Helpful WhatsApp Estimate Notice */}
              <div className="p-3.5 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/60 text-amber-900 dark:text-amber-200 text-xs space-y-1">
                <p className="font-bold flex items-center gap-1.5 text-[11px] uppercase tracking-wider">
                  <span>📌</span>
                  <span>Instant Package Estimate</span>
                </p>
                <p className="text-[11px] text-amber-800/90 dark:text-amber-300/90 leading-relaxed">
                  Custom itineraries, activity add-ons, and final group discounts will be confirmed directly on WhatsApp with our resort concierge.
                </p>
              </div>
            </div>

            {/* Booking Information Card */}
            <div className="bg-card rounded-2xl border border-border/50 p-6 shadow-md space-y-4">
              <h4 className="text-base font-display font-bold text-foreground flex items-center gap-2">
                <Info size={18} className="text-green-600" />
                <span>Stay Policies</span>
              </h4>
              <ul className="space-y-3 text-xs text-muted-foreground">
                <li className="flex items-start gap-2.5">
                  <div className="bg-green-100 dark:bg-green-950 p-1 rounded-full text-green-700 dark:text-green-400 mt-0.5">
                    <Check size={12} />
                  </div>
                  <span>
                    Check-in time: <strong className="text-foreground">12:00 PM</strong> | Check-out:{' '}
                    <strong className="text-foreground">11:00 AM</strong>
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <div className="bg-green-100 dark:bg-green-950 p-1 rounded-full text-green-700 dark:text-green-400 mt-0.5">
                    <Check size={12} />
                  </div>
                  <span>Free cancellation up to 48 hours prior to check-in</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <div className="bg-green-100 dark:bg-green-950 p-1 rounded-full text-green-700 dark:text-green-400 mt-0.5">
                    <Check size={12} />
                  </div>
                  <span>Complimentary buffet breakfast & organic teas included</span>
                </li>
              </ul>
            </div>

            {/* Assistance Card */}
            <div className="bg-green-800 text-white rounded-2xl p-6 shadow-md space-y-3">
              <h4 className="font-display font-bold text-lg">Need Booking Assistance?</h4>
              <p className="text-xs text-white/80">
                Our mountain reservation team is available 24/7 to help tailor your perfect stay.
              </p>
              <div className="pt-2 text-xs space-y-1">
                <p className="text-white/70 text-[10px] uppercase font-bold tracking-wider">Call or WhatsApp</p>
                <p className="font-bold text-sm">+91 98765 43210</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function BookingPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen pt-32 text-center text-muted-foreground">
          Loading reservation engine...
        </div>
      }
    >
      <BookingContent />
    </Suspense>
  );
}
