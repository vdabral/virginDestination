import React from 'react';
import Link from 'next/link';

export default function CallToAction() {
  return (
    <section className="py-20 bg-gradient-to-br from-green-800 to-green-900 dark:from-green-900 dark:to-gray-900 text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('/lovable-uploads/039f35db-5cf1-4a0b-be13-c4f3947bec67.png')] bg-cover bg-center opacity-10" />
      <div className="container mx-auto relative z-10 px-4 text-center">
        <div className="max-w-3xl mx-auto animate-fade-in">
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">
            Your Adventure Awaits!
          </h2>
          <p className="text-xl mb-8 text-white/90 font-light">
            Book your stay now and create memories that will last a lifetime.
          </p>
          <Link
            href="/booking"
            className="inline-block px-8 py-4 bg-white text-green-800 font-semibold text-lg rounded-md transition-all duration-300 hover:bg-white/90 hover:shadow-xl hover:translate-y-[-2px] hover:scale-105"
          >
            Book Your Adventure Now
          </Link>
        </div>
      </div>
    </section>
  );
}
