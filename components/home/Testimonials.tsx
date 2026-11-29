import React from 'react';
import { Star } from 'lucide-react';

const testimonialsData = [
  {
    name: "Stanley Nuthalpati",
    location: "New York, USA",
    quote: "The river rafting and mountain trekking experience was exhilarating! The staff was incredibly knowledgeable and made us feel safe while still having a blast.",
    image: "/lovable-uploads/b2944dcd-84a0-4ab8-af63-861cd91c2d08.png",
  },
  {
    name: "Atharva Kulkarni",
    location: "Mumbai, India",
    quote: "The luxury cottage exceeded our expectations. Waking up to birds chirping and the view of the Himalayan snow peaks was magical. A perfect anniversary getaway.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80",
  },
  {
    name: "Rajat Hegde",
    location: "Singapore",
    quote: "The wildlife safari and stargazing was the highlight of our trip. We spotted deer, rare mountain birds, and breathtaking constellations! Our guide was exceptional.",
    image: "/lovable-uploads/54f9733a-3115-43f8-8702-ac90313ce5aa.png",
  },
];

export default function Testimonials() {
  return (
    <section className="section-padding container mx-auto px-4 bg-gray-50/50">
      <div className="text-center mb-16 space-y-3">
        <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900">
          Guest Experiences
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto text-sm md:text-base">
          Don&apos;t just take our word for it. Here&apos;s what our guests have to say about their stay.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {testimonialsData.map((testimonial, index) => (
          <div
            key={index}
            className="bg-white p-7 rounded-2xl shadow-lg border border-gray-100 flex flex-col justify-between hover-lift group"
          >
            <div className="space-y-4">
              <div className="flex items-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full mr-4 object-cover group-hover:scale-105 transition-transform duration-300 shadow-sm"
                />
                <div>
                  <h4 className="font-semibold text-base text-gray-900">{testimonial.name}</h4>
                  <p className="text-xs text-gray-500">{testimonial.location}</p>
                </div>
              </div>
              <p className="text-gray-700 text-sm italic leading-relaxed">
                &ldquo;{testimonial.quote}&rdquo;
              </p>
            </div>

            <div className="mt-6 flex text-yellow-500">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={18} fill="currentColor" className="mr-0.5" />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
