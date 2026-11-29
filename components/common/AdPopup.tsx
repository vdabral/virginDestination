'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { X } from 'lucide-react';

export default function AdPopup() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      // Only show if not previously dismissed in this session
      const dismissed = sessionStorage.getItem('ad_popup_dismissed');
      if (!dismissed) {
        setIsOpen(true);
      }
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  const handleClose = () => {
    setIsOpen(false);
    sessionStorage.setItem('ad_popup_dismissed', 'true');
  };

  const handleWhatsAppClick = () => {
    const message = encodeURIComponent("Hi! I'm interested in booking the Day Package for ₹799!");
    window.open(`https://wa.me/919876543210?text=${message}`, '_blank');
    handleClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-300">
      <div className="relative w-full max-w-md bg-white dark:bg-gray-900 rounded-2xl shadow-2xl overflow-hidden border border-gray-100 dark:border-gray-800 animate-in zoom-in-95 duration-200">
        <div className="relative">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/lovable-uploads/f97f4d91-56e4-4e2f-bb73-93760030da48.png"
            alt="Day Package Special"
            className="w-full h-36 sm:h-44 object-cover"
          />
          <button
            onClick={handleClose}
            className="absolute top-3 right-3 rounded-full bg-black/60 p-2 text-white hover:bg-black/80 transition-colors min-w-[36px] min-h-[36px] flex items-center justify-center cursor-pointer"
            aria-label="Close modal"
          >
            <X size={18} />
          </button>
        </div>

        <div className="p-4 sm:p-6 text-center space-y-3 sm:space-y-4">
          <div className="space-y-1">
            <span className="text-[11px] sm:text-xs uppercase font-bold tracking-widest text-amber-600 dark:text-amber-400">
              Special Limited Offer! 🎉
            </span>
            <h3 className="text-xl sm:text-2xl font-bold text-green-700 dark:text-green-500 font-display">
              Day Package at Just ₹799!
            </h3>
            <p className="text-xs text-gray-600 dark:text-gray-300">
              Experience the best of The Offbeat Himalayas adventure activities at an unbeatable price.
            </p>
          </div>

          <div className="flex flex-col gap-2.5 pt-2">
            <button
              onClick={handleWhatsAppClick}
              className="w-full py-3 bg-[#25D366] hover:bg-[#20BD5C] text-white font-bold rounded-xl text-xs sm:text-sm transition shadow-md flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>💬 Book via WhatsApp</span>
            </button>
            <Link
              href="/booking"
              onClick={handleClose}
              className="w-full py-2.5 bg-green-700 hover:bg-green-800 text-white font-semibold rounded-xl text-xs transition flex items-center justify-center"
            >
              Book Online Now
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
