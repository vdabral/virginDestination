'use client';

import React from 'react';
import { Phone } from 'lucide-react';
import { contactInfo } from '@/lib/northernHimalayas';

export default function CallNowButton() {
  return (
    <div className="fixed bottom-32 right-4 z-40 md:bottom-24">
      <a
        href={`tel:${contactInfo.phone.replace(/\s/g, '')}`}
        className="flex items-center gap-2 bg-green-600 text-white px-4 py-3 rounded-full shadow-lg hover:bg-green-700 transition-all duration-300 hover:scale-110 animate-bounce"
        aria-label="Call Now"
      >
        <Phone size={20} />
        <span className="font-medium text-sm">Call Now</span>
      </a>
    </div>
  );
}
