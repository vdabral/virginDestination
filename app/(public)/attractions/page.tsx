import React from "react";
import Link from "next/link";
import { MapPin, Compass, ArrowRight, ArrowLeft } from "lucide-react";
import prisma from "@/lib/prisma";

export const revalidate = 0;

export const metadata = {
  title: "Nearby Attractions | The Offbeat Himalayas Resort",
  description:
    "Discover sacred monasteries, glacial lakes, high mountain passes, and therapeutic hot springs situated around The Offbeat Himalayas.",
};

export default async function AttractionsDirectoryPage() {
  const attractions = await prisma.attraction.findMany({
    orderBy: [{ order: "asc" }, { id: "asc" }],
  });

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      {/* Header */}
      <section className="bg-white border-b border-gray-200">
        <div className="container mx-auto px-4 py-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-green-700 transition"
          >
            <ArrowLeft size={16} />
            <span>Back to Home</span>
          </Link>
        </div>
      </section>

      {/* Hero Banner */}
      <section className="relative bg-gray-900 text-white py-16 md:py-24 overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-40">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1920&q=80"
            alt="Nearby Attractions"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="container mx-auto px-4 relative z-10 text-center max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-500/20 text-green-300 text-xs font-semibold uppercase tracking-wider backdrop-blur-xs">
            <Compass size={14} />
            <span>Discover The Region</span>
          </div>
          <h1 className="text-3xl md:text-5xl font-display font-extrabold text-white">
            Nearby Attractions around The Offbeat Himalayas
          </h1>
          <p className="text-gray-200 text-sm md:text-base leading-relaxed">
            Immerse yourself in rich Himalayan heritage, sacred glacial lakes, scenic passes, and mineral springs located just moments away from our resort sanctuary.
          </p>
        </div>
      </section>

      {/* Attractions Grid */}
      <main className="container mx-auto px-4 mt-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {attractions.map((attraction) => (
            <div
              key={attraction.id}
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col md:flex-row border border-gray-100 group hover:-translate-y-1"
            >
              <div className="md:w-2/5 overflow-hidden relative min-h-[16rem] bg-gray-100">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={
                    attraction.imageId ||
                    "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80"
                  }
                  alt={attraction.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>

              <div className="md:w-3/5 p-6 flex flex-col justify-between space-y-4">
                <div>
                  <div className="flex items-center gap-1.5 text-green-700 text-xs font-semibold mb-2">
                    <MapPin size={14} />
                    <span>{attraction.distanceKmText} from resort</span>
                  </div>
                  <h2 className="text-xl font-display font-bold text-gray-900 group-hover:text-green-700 transition">
                    {attraction.title}
                  </h2>
                  <p className="mt-2 text-gray-600 text-xs md:text-sm leading-relaxed">
                    {attraction.description}
                  </p>
                </div>

                <div className="pt-2">
                  <Link
                    href={`/attractions/${attraction.id}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-green-700 hover:text-green-800 group-hover:translate-x-1 transition-transform"
                  >
                    <span>View all details in new tab</span>
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
