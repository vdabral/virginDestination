import React from 'react';
import Link from 'next/link';
import { ArrowRight, Leaf, Shield, Award } from 'lucide-react';
import { siteInfo } from '@/lib/northernHimalayas';

export default function AboutSection() {
  return (
    <section className="section-padding container mx-auto px-4">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left image with offset photo */}
        <div className="animate-slide-up">
          <div className="relative">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1200&q=80"
              alt="Himalayan Mountains"
              className="w-full h-[400px] sm:h-[450px] md:h-[500px] object-cover rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300"
            />
            <div className="absolute -bottom-4 right-0 lg:-bottom-6 lg:-right-6 bg-white p-2.5 sm:p-3 rounded-2xl shadow-xl hidden md:block hover:shadow-2xl transform hover:scale-105 transition-all duration-300">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=400&q=80"
                alt="Himalayan Monastery"
                className="w-36 h-28 lg:w-44 lg:h-36 object-cover rounded-xl"
              />
            </div>
          </div>
        </div>

        {/* Right text and features */}
        <div className="space-y-6">
          <div className="space-y-3">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-display font-bold text-gray-900 leading-tight">
              Experience the Majesty of The Offbeat Himalayas
            </h2>
            <p className="text-gray-600 text-sm md:text-base leading-relaxed">
              Nestled in the heart of the Himalayas, {siteInfo.name} offers an immersive experience in one of the world&apos;s most breathtaking mountain ranges. Our eco-friendly accommodations combine luxury with wilderness, providing the perfect backdrop for your mountain retreat.
            </p>
          </div>

          <div className="space-y-4">
            <div className="flex items-start group hover-lift p-3 rounded-xl transition-all duration-300 hover:bg-green-50">
              <div className="mr-4 p-2.5 bg-green-100 rounded-full text-green-700 group-hover:bg-green-200 transition-colors duration-300">
                <Leaf size={22} className="group-hover:scale-110 transition-transform duration-300" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 group-hover:text-green-700 transition-colors">
                  Eco-Friendly Resort
                </h3>
                <p className="text-sm text-gray-600 mt-0.5">
                  Committed to sustainable tourism practices with minimal environmental impact.
                </p>
              </div>
            </div>

            <div className="flex items-start group hover-lift p-3 rounded-xl transition-all duration-300 hover:bg-green-50">
              <div className="mr-4 p-2.5 bg-green-100 rounded-full text-green-700 group-hover:bg-green-200 transition-colors duration-300">
                <Shield size={22} className="group-hover:scale-110 transition-transform duration-300" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 group-hover:text-green-700 transition-colors">
                  Safety First Adventures
                </h3>
                <p className="text-sm text-gray-600 mt-0.5">
                  All activities conducted by certified professionals with top-tier safety equipment.
                </p>
              </div>
            </div>

            <div className="flex items-start group hover-lift p-3 rounded-xl transition-all duration-300 hover:bg-green-50">
              <div className="mr-4 p-2.5 bg-green-100 rounded-full text-green-700 group-hover:bg-green-200 transition-colors duration-300">
                <Award size={22} className="group-hover:scale-110 transition-transform duration-300" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 group-hover:text-green-700 transition-colors">
                  Award-Winning Hospitality
                </h3>
                <p className="text-sm text-gray-600 mt-0.5">
                  Recognized for exceptional service and authentic local experiences.
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-6 pt-2">
            <Link
              href="/about"
              className="inline-flex items-center text-green-700 font-semibold hover:underline group text-sm"
            >
              <span>Learn more about us</span>
              <ArrowRight size={16} className="ml-1 group-hover:translate-x-2 transition-transform duration-300" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center text-green-700 font-semibold hover:underline group text-sm"
            >
              <span>Contact us for directions</span>
              <ArrowRight size={16} className="ml-1 group-hover:translate-x-2 transition-transform duration-300" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
