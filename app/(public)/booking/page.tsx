'use client';
import { useState } from 'react';

export default function BookingPage() {
  const [promoCode, setPromoCode] = useState('');
  const [promoStatus, setPromoStatus] = useState<{valid: boolean, message: string} | null>(null);

  const handleApplyPromo = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!promoCode) return;
    try {
      const res = await fetch(`/api/public/promos?code=${promoCode}`);
      const data = await res.json();
      if (data.valid) {
        setPromoStatus({ valid: true, message: `Promo applied: ${data.promo.title}` });
      } else {
        setPromoStatus({ valid: false, message: data.message || 'Invalid promo code' });
      }
    } catch (err) {
      setPromoStatus({ valid: false, message: 'Error validating promo code' });
    }
  };

  const handleBookingSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // In a real app, gather form data and send to /api/public/bookings
    alert('Booking draft created successfully! Proceeding to payment...');
  };

  return (
    <div className="bg-gray-50 min-h-screen py-16">
      <div className="container mx-auto px-4 max-w-3xl">
        <h1 className="text-4xl font-bold mb-8 text-center text-gray-900">Complete Your Booking</h1>
        
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
          <form onSubmit={handleBookingSubmit} className="space-y-6">
            
            {/* Contact Details */}
            <div>
              <h2 className="text-xl font-semibold mb-4 border-b pb-2">1. Contact Details</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                  <input required type="text" className="w-full border border-gray-300 rounded-md px-3 py-2" placeholder="John Doe" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                  <input required type="email" className="w-full border border-gray-300 rounded-md px-3 py-2" placeholder="john@example.com" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                  <input required type="tel" className="w-full border border-gray-300 rounded-md px-3 py-2" placeholder="+91 98765 43210" />
                </div>
              </div>
            </div>

            {/* Stay Details */}
            <div>
              <h2 className="text-xl font-semibold mb-4 border-b pb-2">2. Stay Details</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Check-in Date</label>
                  <input required type="date" className="w-full border border-gray-300 rounded-md px-3 py-2" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Check-out Date</label>
                  <input required type="date" className="w-full border border-gray-300 rounded-md px-3 py-2" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Adults</label>
                  <input required type="number" min="1" defaultValue="2" className="w-full border border-gray-300 rounded-md px-3 py-2" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Children</label>
                  <input type="number" min="0" defaultValue="0" className="w-full border border-gray-300 rounded-md px-3 py-2" />
                </div>
              </div>
            </div>

            {/* Promo Code */}
            <div>
              <h2 className="text-xl font-semibold mb-4 border-b pb-2">3. Promo Code (Optional)</h2>
              <div className="flex gap-2">
                <input 
                  type="text" 
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                  className="w-full border border-gray-300 rounded-md px-3 py-2 uppercase" 
                  placeholder="e.g. EARLYBIRD10" 
                />
                <button 
                  type="button" 
                  onClick={handleApplyPromo}
                  className="bg-gray-200 hover:bg-gray-300 px-4 py-2 rounded-md font-medium transition"
                >
                  Apply
                </button>
              </div>
              {promoStatus && (
                <div className={`mt-2 text-sm ${promoStatus.valid ? 'text-green-600' : 'text-red-600'}`}>
                  {promoStatus.message}
                </div>
              )}
            </div>

            {/* Summary */}
            <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 mt-8">
              <div className="flex justify-between font-bold text-xl mb-6">
                <span>Total Amount</span>
                <span>₹1499</span>
              </div>
              <button 
                type="submit" 
                className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold text-lg hover:bg-blue-700 transition"
              >
                Confirm & Pay
              </button>
              <button 
                type="button" 
                className="w-full mt-3 bg-green-500 text-white py-3 rounded-lg font-bold text-lg hover:bg-green-600 transition flex items-center justify-center gap-2"
              >
                <span>💬 Book via WhatsApp</span>
              </button>
            </div>
            
          </form>
        </div>
      </div>
    </div>
  );
}
