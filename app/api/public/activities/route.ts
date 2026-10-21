import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET() {
  try {
    const activities = await prisma.activity.findMany({
      orderBy: [{ isFeatured: 'desc' }, { id: 'asc' }],
    });
    
    if (activities.length === 0 && process.env.NODE_ENV !== 'production') {
      return NextResponse.json([
        {
          id: 1,
          title: "River Rafting",
          description: "Experience the thrill of white water rafting.",
          imageId: "https://images.unsplash.com/photo-1534067140417-21fb90f3be8d?auto=format&fit=crop&q=80",
          slug: "river-rafting",
          difficulty: "Moderate",
          duration: "2 Hours",
          priceFrom: 800
        }
      ]);
    }

    return NextResponse.json(activities);
  } catch (error) {
    console.error('Error fetching activities:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
