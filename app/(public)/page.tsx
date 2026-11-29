import React from 'react';
import Hero from '@/components/home/Hero';
import SpecialPromotionBanner from '@/components/home/SpecialPromotionBanner';
import AboutSection from '@/components/home/AboutSection';
import DiscountOffers from '@/components/home/DiscountOffers';
import SpecialOffers from '@/components/home/SpecialOffers';
import AccommodationsPreview from '@/components/home/AccommodationsPreview';
import HomeGallery from '@/components/home/HomeGallery';
import FeaturedActivities from '@/components/home/FeaturedActivities';
import NearbyAttractions from '@/components/home/NearbyAttractions';
import Testimonials from '@/components/home/Testimonials';
import NewsletterSignup from '@/components/home/NewsletterSignup';
import CallToAction from '@/components/home/CallToAction';
import AdPopup from '@/components/common/AdPopup';

export const metadata = {
  title: 'The Offbeat Himalayas - Luxury Adventure Resort & Sanctuary',
  description:
    'Experience the premier eco-luxury resort sanctuary at The Offbeat Himalayas with thrilling adventure sports, riverside retreats, and unmatched mountain vistas.',
};

export default function HomePage() {
  return (
    <>
      <AdPopup />
      <Hero />
      <SpecialPromotionBanner />
      <AboutSection />
      <DiscountOffers />
      <SpecialOffers />
      <AccommodationsPreview />
      <HomeGallery />
      <FeaturedActivities />
      <NearbyAttractions />
      <Testimonials />
      <NewsletterSignup />
      <CallToAction />
    </>
  );
}
