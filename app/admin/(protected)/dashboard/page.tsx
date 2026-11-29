import prisma from "@/lib/prisma";
import Link from "next/link";

export default async function DashboardPage() {
  const [
    bookingsCount,
    accommodationsCount,
    activitiesCount,
    galleryCount,
    sectionsCount,
    promosCount,
    recentBookings,
  ] = await Promise.all([
    prisma.booking.count(),
    prisma.accommodation.count(),
    prisma.activity.count(),
    prisma.galleryImage.count(),
    prisma.section.count(),
    prisma.promoCode.count(),
    prisma.booking.findMany({
      take: 5,
      orderBy: { createdAt: "desc" },
      include: { accommodation: true },
    }),
  ]);

  return (
    <div className="space-y-8">
      {/* Welcome Banner */}
      <div className="relative overflow-hidden bg-gradient-to-r from-blue-700 via-indigo-700 to-blue-900 rounded-2xl p-8 text-white shadow-lg">
        <div className="relative z-10 max-w-2xl">
          <span className="inline-block px-3 py-1 bg-white/10 backdrop-blur-md rounded-full text-xs font-semibold tracking-wider uppercase mb-3 text-blue-200">
            Control Center
          </span>
          <h1 className="text-3xl font-extrabold tracking-tight">
            The Offbeat Himalayas Management
          </h1>
          <p className="mt-2 text-sm text-blue-100 leading-relaxed">
            Manage your accommodations inventory, activities, gallery showcase, customer bookings,
            and promo codes in real time.
          </p>
        </div>
        <div className="absolute right-0 bottom-0 top-0 w-1/3 bg-radial from-white/10 to-transparent pointer-events-none" />
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {/* Bookings */}
        <Link
          href="/admin/bookings"
          className="group bg-white p-5 rounded-2xl border border-gray-200/90 shadow-xs hover:shadow-md hover:border-blue-300 transition-all flex flex-col justify-between"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">
              Bookings
            </span>
            <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center group-hover:scale-110 transition-transform">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
            </div>
          </div>
          <div>
            <div className="text-2xl font-black text-gray-900">{bookingsCount}</div>
            <div className="text-[11px] text-blue-600 font-semibold mt-1 group-hover:underline">
              Manage reservations →
            </div>
          </div>
        </Link>

        {/* Accommodations */}
        <Link
          href="/admin/accommodations"
          className="group bg-white p-5 rounded-2xl border border-gray-200/90 shadow-xs hover:shadow-md hover:border-blue-300 transition-all flex flex-col justify-between"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">
              Stays
            </span>
            <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center group-hover:scale-110 transition-transform">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                />
              </svg>
            </div>
          </div>
          <div>
            <div className="text-2xl font-black text-gray-900">{accommodationsCount}</div>
            <div className="text-[11px] text-emerald-600 font-semibold mt-1 group-hover:underline">
              View stays & domes →
            </div>
          </div>
        </Link>

        {/* Activities */}
        <Link
          href="/admin/activities"
          className="group bg-white p-5 rounded-2xl border border-gray-200/90 shadow-xs hover:shadow-md hover:border-blue-300 transition-all flex flex-col justify-between"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">
              Activities
            </span>
            <div className="w-9 h-9 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center group-hover:scale-110 transition-transform">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M13 10V3L4 14h7v7l9-11h-7z"
                />
              </svg>
            </div>
          </div>
          <div>
            <div className="text-2xl font-black text-gray-900">{activitiesCount}</div>
            <div className="text-[11px] text-orange-600 font-semibold mt-1 group-hover:underline">
              Manage adventures →
            </div>
          </div>
        </Link>

        {/* Gallery */}
        <Link
          href="/admin/gallery"
          className="group bg-white p-5 rounded-2xl border border-gray-200/90 shadow-xs hover:shadow-md hover:border-blue-300 transition-all flex flex-col justify-between"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">
              Gallery
            </span>
            <div className="w-9 h-9 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center group-hover:scale-110 transition-transform">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
            </div>
          </div>
          <div>
            <div className="text-2xl font-black text-gray-900">{galleryCount}</div>
            <div className="text-[11px] text-teal-600 font-semibold mt-1 group-hover:underline">
              Curate photos →
            </div>
          </div>
        </Link>

        {/* Promo Codes */}
        <Link
          href="/admin/promos"
          className="group bg-white p-5 rounded-2xl border border-gray-200/90 shadow-xs hover:shadow-md hover:border-blue-300 transition-all flex flex-col justify-between"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">
              Promo Codes
            </span>
            <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center group-hover:scale-110 transition-transform">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"
                />
              </svg>
            </div>
          </div>
          <div>
            <div className="text-2xl font-black text-gray-900">{promosCount}</div>
            <div className="text-[11px] text-amber-600 font-semibold mt-1 group-hover:underline">
              Manage coupons →
            </div>
          </div>
        </Link>

        {/* Home Sections */}
        <Link
          href="/admin/content"
          className="group bg-white p-5 rounded-2xl border border-gray-200/90 shadow-xs hover:shadow-md hover:border-blue-300 transition-all flex flex-col justify-between"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">
              Sections
            </span>
            <div className="w-9 h-9 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center group-hover:scale-110 transition-transform">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z"
                />
              </svg>
            </div>
          </div>
          <div>
            <div className="text-2xl font-black text-gray-900">{sectionsCount}</div>
            <div className="text-[11px] text-purple-600 font-semibold mt-1 group-hover:underline">
              Edit landing page →
            </div>
          </div>
        </Link>
      </div>

      {/* Recent Bookings Section */}
      <div className="bg-white rounded-2xl shadow-xs border border-gray-200/90 overflow-hidden">
        <div className="p-6 border-b border-gray-100 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-gray-900">Recent Customer Bookings</h2>
            <p className="text-xs text-gray-500 mt-0.5">Latest reservation activity from guests</p>
          </div>
          <Link
            href="/admin/bookings"
            className="text-xs font-semibold text-blue-600 hover:text-blue-800"
          >
            View All ({bookingsCount}) →
          </Link>
        </div>

        {recentBookings.length === 0 ? (
          <div className="p-12 text-center text-gray-500 text-sm">
            No bookings recorded yet. New reservations will appear here automatically.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">
                    ID
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">
                    Customer
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">
                    Accommodation
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">
                    Total
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {recentBookings.map((b) => (
                  <tr key={b.id} className="hover:bg-gray-50/80">
                    <td className="px-6 py-3.5 whitespace-nowrap text-xs font-mono font-bold text-gray-900">
                      #{b.id}
                    </td>
                    <td className="px-6 py-3.5 whitespace-nowrap">
                      <div className="text-xs font-bold text-gray-900">{b.customerName}</div>
                      <div className="text-[11px] text-gray-500">{b.email}</div>
                    </td>
                    <td className="px-6 py-3.5 whitespace-nowrap text-xs text-gray-700">
                      {b.accommodation?.name || "General Booking"}
                    </td>
                    <td className="px-6 py-3.5 whitespace-nowrap text-xs font-bold text-gray-900">
                      ₹{b.total}
                    </td>
                    <td className="px-6 py-3.5 whitespace-nowrap">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          b.status === "CONFIRMED"
                            ? "bg-green-100 text-green-800"
                            : b.status === "PENDING"
                            ? "bg-yellow-100 text-yellow-800"
                            : "bg-red-100 text-red-800"
                        }`}
                      >
                        {b.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
