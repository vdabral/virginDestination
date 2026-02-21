import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET() {
  try {
    const accommodations = await prisma.accommodation.findMany({
      where: { isAvailable: true }
    });
    
    // Fallback dummy data for development without DB seeded
    if (accommodations.length === 0 && process.env.NODE_ENV !== 'production') {
      return NextResponse.json([
        {
          id: 1,
          name: "River View Tent",
          slug: "river-view-tent",
          shortDescription: "A beautiful riverside tent with all basic amenities.",
          images: [{ url: "https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?auto=format&fit=crop&q=80" }],
          pricePerNight: 1500,
          amenities: ["Bed", "Shared Washroom", "Campfire"],
          maxGuests: 2,
          isAvailable: true
        }
      ]);
    }

    return NextResponse.json(accommodations);
  } catch (error) {
    console.error('Error fetching accommodations:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
