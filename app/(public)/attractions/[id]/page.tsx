import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  MapPin,
  Clock,
  Calendar,
  Compass,
  ArrowLeft,
  CheckCircle2,
  ExternalLink,
  MessageCircle,
  Share2,
} from "lucide-react";
import prisma from "@/lib/prisma";

export const revalidate = 0;

interface AttractionPageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: AttractionPageProps) {
  const { id } = await params;
  const attractionId = parseInt(id, 10);
  if (isNaN(attractionId)) return { title: "Attraction - The Offbeat Himalayas" };

  const attraction = await prisma.attraction.findUnique({
    where: { id: attractionId },
  });

  if (!attraction) return { title: "Attraction Not Found" };

  return {
    title: `${attraction.title} | Nearby Attractions - The Offbeat Himalayas`,
    description: attraction.description,
  };
}

export default async function AttractionDetailPage({ params }: AttractionPageProps) {
  const { id } = await params;
  const attractionId = parseInt(id, 10);
  if (isNaN(attractionId)) {
    notFound();
  }

  const attraction = await prisma.attraction.findUnique({
    where: { id: attractionId },
  });

  if (!attraction) {
    notFound();
  }

  // Fetch other nearby attractions for recommendation carousel/grid
  const otherAttractions = await prisma.attraction.findMany({
    where: { NOT: { id: attractionId } },
    take: 3,
  });

  const highlights = Array.isArray(attraction.highlights)
    ? (attraction.highlights as string[])
    : [
      "Scenic Himalayan Mountain Panorama",
      "Expert Day Excursion Guides",
      "Photography & Nature Walking",
      "Round-trip Transport Available",
    ];

  const attractionImages: string[] = Array.isArray(attraction.images) && (attraction.images as string[]).length > 0
    ? (attraction.images as string[])
    : attraction.imageId
      ? [attraction.imageId]
      : [];

  const fullStory =
    attraction.fullDetails ||
    `${attraction.description} Located just ${attraction.distanceKmText} from The Offbeat Himalayas, this remarkable attraction offers visitors a deep connection with the untamed beauty and cultural richness of the Himalayas. Our resort concierge provides personalized day-tour arrangements, packed gourmet trail lunches, and private chauffeur-driven vehicles.`;

  return (
    <div className="bg-gray-50 min-h-screen text-gray-900 pb-20">
      {/* Top Banner / Breadcrumb */}
      <div className="bg-white border-b border-gray-200">
        <div className="container mx-auto px-4 py-4 flex flex-wrap items-center justify-between gap-2">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-green-700 transition min-h-[36px]"
          >
            <ArrowLeft size={16} />
            <span>Back to The Offbeat Himalayas</span>
          </Link>
          <div className="flex items-center gap-3">
            <span className="text-xs bg-green-100 text-green-800 font-semibold px-3 py-1 rounded-full flex items-center gap-1.5">
              <MapPin size={12} />
              {attraction.distanceKmText} from resort
            </span>
          </div>
        </div>
      </div>

      {/* Hero Header */}
      <section className="relative h-[48vh] md:h-[58vh] min-h-[360px] w-full bg-gray-900 overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={
            attraction.imageId ||
            "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1920&q=80"
          }
          alt={attraction.title}
          className="w-full h-full object-cover object-center brightness-90 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/40 to-transparent" />

        <div className="absolute bottom-0 inset-x-0">
          <div className="container mx-auto px-4 pb-8 sm:pb-10 text-white">
            <div className="max-w-3xl space-y-2.5 sm:space-y-3">
              <div className="inline-flex items-center gap-2 bg-black/40 backdrop-blur-md px-3 py-1 rounded-full border border-white/20 text-xs font-medium text-green-400">
                <Compass size={14} />
                <span>Nearby Destination Spotlight</span>
              </div>
              <h1 className="text-2xl sm:text-4xl md:text-5xl font-display font-extrabold text-white leading-tight">
                {attraction.title}
              </h1>
              <p className="text-gray-200 text-sm sm:text-base md:text-lg leading-relaxed max-w-2xl">
                {attraction.description}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <main className="container mx-auto px-4 mt-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Left Column: Full Details */}
          <div className="lg:col-span-2 space-y-8">
            {/* Overview Card */}
            <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-gray-100 space-y-6">
              <div>
                <h2 className="text-2xl font-display font-bold text-gray-900 mb-4">
                  About {attraction.title}
                </h2>
                <div className="prose prose-gray max-w-none text-gray-700 leading-relaxed space-y-4 text-base">
                  <p>{fullStory}</p>
                </div>
              </div>

              {/* Highlights */}
              <div className="pt-6 border-t border-gray-100">
                <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <CheckCircle2 size={18} className="text-green-600" />
                  Key Highlights & Experiences
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {highlights.map((h, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-2.5 bg-gray-50 p-3.5 rounded-xl border border-gray-100 text-sm text-gray-800"
                    >
                      <span className="w-2 h-2 rounded-full bg-green-600 mt-1.5 shrink-0" />
                      <span className="font-medium">{h}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Practical Information */}
            <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-gray-100">
              <h3 className="text-xl font-display font-bold text-gray-900 mb-6">
                Visitor Information
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div className="bg-green-50/60 rounded-xl p-4 border border-green-100">
                  <div className="flex items-center gap-2 text-green-700 text-xs font-semibold uppercase mb-1">
                    <MapPin size={16} />
                    Distance
                  </div>
                  <div className="text-base font-bold text-gray-900">
                    {attraction.distanceKmText}
                  </div>
                  <div className="text-xs text-gray-500 mt-1">From resort doorstep</div>
                </div>

                <div className="bg-blue-50/60 rounded-xl p-4 border border-blue-100">
                  <div className="flex items-center gap-2 text-blue-700 text-xs font-semibold uppercase mb-1">
                    <Clock size={16} />
                    Best Time to Visit
                  </div>
                  <div className="text-base font-bold text-gray-900">
                    {attraction.bestTimeToVisit || "Morning to Late Afternoon"}
                  </div>
                  <div className="text-xs text-gray-500 mt-1">Year-round recommended</div>
                </div>

                <div className="bg-amber-50/60 rounded-xl p-4 border border-amber-100">
                  <div className="flex items-center gap-2 text-amber-700 text-xs font-semibold uppercase mb-1">
                    <Calendar size={16} />
                    Day Tour Status
                  </div>
                  <div className="text-base font-bold text-gray-900">
                    {attraction.dayTourAvailable ? "Available Daily" : "On Request"}
                  </div>
                  <div className="text-xs text-gray-500 mt-1">Guided resort excursions</div>
                </div>
              </div>
            </div>

            {/* Photo Gallery */}
            {attractionImages.length > 1 && (
              <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-gray-100">
                <div className="flex items-center justify-between mb-5">
                  <h3 className="text-xl font-display font-bold text-gray-900">
                    Photo Gallery
                  </h3>
                  <span className="text-xs text-gray-500 font-medium">
                    {attractionImages.length} Photos
                  </span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {attractionImages.map((imgUrl, idx) => (
                    <div
                      key={idx}
                      className="group relative h-36 sm:h-44 rounded-xl overflow-hidden bg-gray-100 border border-gray-200"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={imgUrl}
                        alt={`${attraction.title} photo ${idx + 1}`}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Sticky Booking / Concierge Card */}
          <div className="space-y-6">
            <div className="bg-white rounded-2xl p-6 md:p-8 shadow-md border border-gray-100 sticky top-6 space-y-6">
              <div className="space-y-2 border-b border-gray-100 pb-5">
                <span className="text-xs font-bold uppercase tracking-wider text-green-700">
                  Resort Concierge Service
                </span>
                <h3 className="text-xl font-display font-bold text-gray-900">
                  Plan Your Day Tour
                </h3>
                <p className="text-xs text-gray-600 leading-relaxed">
                  Our front-desk team arranges seamless chauffeur transport, expert local guides, and packed gourmet lunches for visiting {attraction.title}.
                </p>
              </div>

              <div className="space-y-3">
                <Link
                  href={`/booking?notes=${encodeURIComponent(`Day excursion to ${attraction.title}`)}`}
                  className="w-full py-3.5 px-4 bg-green-700 hover:bg-green-800 text-white rounded-xl font-semibold text-sm flex items-center justify-center gap-2 shadow-md hover:shadow-lg transition transform hover:-translate-y-0.5"
                >
                  <span>Book Stay & Add Excursion</span>
                  <ExternalLink size={16} />
                </Link>

                <a
                  href={`https://wa.me/919999999999?text=${encodeURIComponent(`Hello The Offbeat Himalayas! I would like details and pricing for visiting ${attraction.title} during my stay.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 px-4 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 rounded-xl font-semibold text-xs flex items-center justify-center gap-2 transition"
                >
                  <MessageCircle size={16} className="text-emerald-600" />
                  <span>Inquire on WhatsApp</span>
                </a>
              </div>

              <div className="pt-4 border-t border-gray-100 text-xs text-gray-500 space-y-2">
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={14} className="text-green-600 shrink-0" />
                  <span>Private sanitized resort vehicles</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={14} className="text-green-600 shrink-0" />
                  <span>Certified Himalayan naturalists & guides</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={14} className="text-green-600 shrink-0" />
                  <span>Customizable departure times</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Other Nearby Attractions */}
        {otherAttractions.length > 0 && (
          <section className="mt-16 pt-12 border-t border-gray-200">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-2xl font-display font-bold text-gray-900">
                  More Nearby Attractions
                </h2>
                <p className="text-sm text-gray-600">
                  Continue exploring sights around The Offbeat Himalayas
                </p>
              </div>
              <Link
                href="/attractions"
                className="text-xs font-semibold text-green-700 hover:text-green-800 flex items-center gap-1"
              >
                <span>View all attractions</span>
                <span>→</span>
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {otherAttractions.map((other) => (
                <Link
                  key={other.id}
                  href={`/attractions/${other.id}`}
                  className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 group flex flex-col hover:-translate-y-1"
                >
                  <div className="relative h-44 overflow-hidden bg-gray-100">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={
                        other.imageId ||
                        "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80"
                      }
                      alt={other.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-xs text-gray-900 text-[11px] font-bold px-2.5 py-0.5 rounded-full shadow-sm flex items-center gap-1">
                      <MapPin size={12} className="text-green-600" />
                      <span>{other.distanceKmText}</span>
                    </div>
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-2">
                    <h3 className="font-bold text-base text-gray-900 group-hover:text-green-700 transition">
                      {other.title}
                    </h3>
                    <p className="text-xs text-gray-600 line-clamp-2 leading-relaxed">
                      {other.description}
                    </p>
                    <div className="pt-2">
                      <span className="text-xs text-green-700 font-semibold inline-flex items-center gap-1">
                        View Details →
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
