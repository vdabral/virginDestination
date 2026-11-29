'use client';

import React from 'react';
import { Phone } from 'lucide-react';
import { contactInfo } from '@/lib/northernHimalayas';

export default function CallNowButton() {
  return (
    <div className="fixed bottom-20 right-4 z-40 md:bottom-24 md:right-6">
      <a
        href={`tel:${contactInfo.phone.replace(/\s/g, '')}`}
        className="flex items-center gap-1.5 md:gap-2 bg-green-600 hover:bg-green-700 text-white px-3.5 py-2.5 md:px-4 md:py-3 rounded-full shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
        aria-label="Call Now"
      >
        <Phone size={18} className="md:w-5 md:h-5" />
        <span className="font-semibold text-xs md:text-sm">Call Now</span>
      </a>
    </div>
  );
}
