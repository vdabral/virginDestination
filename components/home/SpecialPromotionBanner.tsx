'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

export default function SpecialPromotionBanner() {
  const [bannerText, setBannerText] = useState('Book now starting just at ₹1,499!');
  const [promoLink, setPromoLink] = useState('/booking');
  const [promoBadge, setPromoBadge] = useState('Limited time offer');

  useEffect(() => {
    async function loadBannerData() {
      try {
        // Fetch top active promos
        const promoRes = await fetch('/api/public/promos');
        if (promoRes.ok) {
          const promos = await promoRes.json();
          if (Array.isArray(promos) && promos.length > 0) {
            const topPromo = promos[0];
            setBannerText(`Save with code ${topPromo.code}: ${topPromo.title}`);
            setPromoLink(`/booking?promo=${topPromo.code}`);
            setPromoBadge('Apply in Booking');
            return;
          }
        }

        // Fallback to page HERO priceBanner
        const pageRes = await fetch('/api/public/pages/home');
        if (pageRes.ok) {
          const page = await pageRes.json();
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          const hero = page?.sections?.find((s: any) => s.type === 'HERO' && s.isEnabled);
          if (hero?.content?.priceBanner) {
            setBannerText(hero.content.priceBanner);
            setPromoLink('/booking');
            setPromoBadge('Reserve Now');
          }
        }
      } catch (err) {
        console.error('Failed to load banner data', err);
      }
    }

    loadBannerData();
  }, []);

  return (
    <div className="bg-gradient-to-r from-green-800 via-green-700 to-emerald-800 text-white py-3 px-4 text-center shadow-md">
      <div className="container mx-auto flex items-center justify-center gap-2 flex-wrap">
        <p className="text-sm md:text-base font-semibold tracking-wide">
          {bannerText}
        </p>
        <Link
          href={promoLink}
          className="inline-flex items-center text-xs md:text-sm font-bold bg-white/20 hover:bg-white/30 backdrop-blur-sm px-3 py-1 rounded-full text-yellow-200 hover:text-white transition-all shadow-sm hover:scale-105"
        >
          {promoBadge} →
        </Link>
      </div>
    </div>
  );
}
