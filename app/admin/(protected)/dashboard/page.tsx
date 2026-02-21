import prisma from "@/lib/prisma";

export default async function DashboardPage() {
  // Simple stats fetching
  const bookingsCount = await prisma.booking.count();
  const accommodationsCount = await prisma.accommodation.count();
  const promosCount = await prisma.promoCode.count();

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-gray-900">Dashboard Overview</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
          <div className="text-sm font-medium text-gray-500 mb-1">Total Bookings</div>
          <div className="text-3xl font-bold text-gray-900">{bookingsCount}</div>
        </div>
        
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
          <div className="text-sm font-medium text-gray-500 mb-1">Active Accommodations</div>
          <div className="text-3xl font-bold text-gray-900">{accommodationsCount}</div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
          <div className="text-sm font-medium text-gray-500 mb-1">Promo Codes</div>
          <div className="text-3xl font-bold text-gray-900">{promosCount}</div>
        </div>
      </div>

      <div className="mt-8 bg-blue-50 border border-blue-200 rounded-xl p-6">
        <h2 className="text-lg font-bold text-blue-900 mb-2">Welcome to your new CMS!</h2>
        <p className="text-blue-800">
          From here you can manage all Dynamic Sections, Images, Bookings, and Accommodations. 
          Use the navigation on the left to get started. 
        </p>
      </div>
    </div>
  );
}
