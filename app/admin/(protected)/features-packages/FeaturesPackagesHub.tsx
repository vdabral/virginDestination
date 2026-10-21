"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Compass,
  Sparkles,
  Layers,
  MapPin,
  ArrowUpRight,
} from "lucide-react";
import AttractionsManager, { AttractionData } from "../attractions/AttractionsManager";
import PackagesManager, { PackageOfferData } from "../packages/PackagesManager";
import ActivitiesManager, { ActivityData } from "../activities/ActivitiesManager";

interface FeaturesPackagesHubProps {
  initialAttractions: AttractionData[];
  initialPackages: PackageOfferData[];
  initialActivities: ActivityData[];
}

export default function FeaturesPackagesHub({
  initialAttractions,
  initialPackages,
  initialActivities,
}: FeaturesPackagesHubProps) {
  const [activeTab, setActiveTab] = useState<"attractions" | "experiences" | "packages">(
    "attractions"
  );

  return (
    <div className="space-y-6">
      {/* Overview Top Card */}
      <div className="bg-white border border-gray-200/90 rounded-3xl p-6 sm:p-8 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-semibold uppercase tracking-wider">
              <Layers size={13} />
              <span>Features & Packages Administration</span>
            </div>
            <h1 className="text-3xl font-display font-extrabold text-gray-900">
              Features & Packages Manager
            </h1>
            <p className="text-sm text-gray-600 max-w-2xl leading-relaxed">
              Centralized dashboard to manage Nearby Attractions, Featured Experiences, and Promotional Packages with direct live preview links.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/#nearby-attractions"
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-2 rounded-xl text-xs font-semibold bg-gray-50 hover:bg-gray-100 text-gray-700 border border-gray-200 inline-flex items-center gap-1.5 transition shadow-xs"
              title="Open Nearby Attractions on live site"
            >
              <span>Attractions Tab</span>
              <ArrowUpRight size={14} className="text-blue-600" />
            </Link>

            <Link
              href="/#featured-experiences"
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-2 rounded-xl text-xs font-semibold bg-gray-50 hover:bg-gray-100 text-gray-700 border border-gray-200 inline-flex items-center gap-1.5 transition shadow-xs"
              title="Open Featured Experiences on live site"
            >
              <span>Experiences Tab</span>
              <ArrowUpRight size={14} className="text-green-600" />
            </Link>

            <Link
              href="/#discount-packages"
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-2 rounded-xl text-xs font-semibold bg-gray-50 hover:bg-gray-100 text-gray-700 border border-gray-200 inline-flex items-center gap-1.5 transition shadow-xs"
              title="Open Discount Packages on live site"
            >
              <span>Packages Modal</span>
              <ArrowUpRight size={14} className="text-amber-600" />
            </Link>
          </div>
        </div>

        {/* Tab Selection Navigation */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8">
          {/* Tab 1: Attractions */}
          <button
            type="button"
            onClick={() => setActiveTab("attractions")}
            className={`p-5 rounded-2xl border text-left transition-all cursor-pointer ${
              activeTab === "attractions"
                ? "bg-blue-50/80 border-2 border-blue-600 shadow-sm"
                : "bg-white border-gray-200 hover:bg-gray-50 text-gray-600"
            }`}
          >
            <div className="flex items-center justify-between mb-3">
              <div
                className={`p-2.5 rounded-xl ${
                  activeTab === "attractions"
                    ? "bg-blue-600 text-white shadow-sm"
                    : "bg-gray-100 text-gray-600"
                }`}
              >
                <MapPin size={18} />
              </div>
              <span
                className={`text-xs font-bold px-2.5 py-0.5 rounded-full border ${
                  activeTab === "attractions"
                    ? "bg-blue-100 text-blue-800 border-blue-200"
                    : "bg-gray-100 text-gray-600 border-gray-200"
                }`}
              >
                {initialAttractions.length} items
              </span>
            </div>
            <div className="font-bold text-base text-gray-900">
              1. Nearby Attractions
            </div>
            <div className="text-xs text-gray-500 mt-1">
              Opens in new tab on click with all text
            </div>
          </button>

          {/* Tab 2: Experiences */}
          <button
            type="button"
            onClick={() => setActiveTab("experiences")}
            className={`p-5 rounded-2xl border text-left transition-all cursor-pointer ${
              activeTab === "experiences"
                ? "bg-green-50/80 border-2 border-green-600 shadow-sm"
                : "bg-white border-gray-200 hover:bg-gray-50 text-gray-600"
            }`}
          >
            <div className="flex items-center justify-between mb-3">
              <div
                className={`p-2.5 rounded-xl ${
                  activeTab === "experiences"
                    ? "bg-green-600 text-white shadow-sm"
                    : "bg-gray-100 text-gray-600"
                }`}
              >
                <Compass size={18} />
              </div>
              <span
                className={`text-xs font-bold px-2.5 py-0.5 rounded-full border ${
                  activeTab === "experiences"
                    ? "bg-green-100 text-green-800 border-green-200"
                    : "bg-gray-100 text-gray-600 border-gray-200"
                }`}
              >
                {initialActivities.length} items
              </span>
            </div>
            <div className="font-bold text-base text-gray-900">
              2. Featured Experiences
            </div>
            <div className="text-xs text-gray-500 mt-1">
              Opens in new tab when clicked
            </div>
          </button>

          {/* Tab 3: Packages */}
          <button
            type="button"
            onClick={() => setActiveTab("packages")}
            className={`p-5 rounded-2xl border text-left transition-all cursor-pointer ${
              activeTab === "packages"
                ? "bg-purple-50/80 border-2 border-purple-600 shadow-sm"
                : "bg-white border-gray-200 hover:bg-gray-50 text-gray-600"
            }`}
          >
            <div className="flex items-center justify-between mb-3">
              <div
                className={`p-2.5 rounded-xl ${
                  activeTab === "packages"
                    ? "bg-purple-600 text-white shadow-sm"
                    : "bg-gray-100 text-gray-600"
                }`}
              >
                <Sparkles size={18} />
              </div>
              <span
                className={`text-xs font-bold px-2.5 py-0.5 rounded-full border ${
                  activeTab === "packages"
                    ? "bg-purple-100 text-purple-800 border-purple-200"
                    : "bg-gray-100 text-gray-600 border-gray-200"
                }`}
              >
                {initialPackages.length} items
              </span>
            </div>
            <div className="font-bold text-base text-gray-900">
              3. Discount Packages
            </div>
            <div className="text-xs text-gray-500 mt-1">
              Opens in rich modal with booking form
            </div>
          </button>
        </div>
      </div>

      {/* Render Active Manager */}
      <div className="pt-2">
        {activeTab === "attractions" && (
          <AttractionsManager initialAttractions={initialAttractions} />
        )}
        {activeTab === "experiences" && (
          <ActivitiesManager initialActivities={initialActivities} />
        )}
        {activeTab === "packages" && (
          <PackagesManager initialPackages={initialPackages} />
        )}
      </div>
    </div>
  );
}
