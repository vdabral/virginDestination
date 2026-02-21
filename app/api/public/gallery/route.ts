import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET() {
  try {
    const gallery = await prisma.galleryImage.findMany({
      orderBy: { sortOrder: 'asc' }
    });
    
    if (gallery.length === 0 && process.env.NODE_ENV !== 'production') {
      return NextResponse.json([
        {
          id: 1,
          title: "Camp View",
          imageUrl: "https://images.unsplash.com/photo-1537565266752-646a7be74eb5?auto=format&fit=crop&q=80",
          category: "Trekking",
          sortOrder: 1
        }
      ]);
    }

    return NextResponse.json(gallery);
  } catch (error) {
    console.error('Error fetching gallery:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
