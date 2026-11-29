import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const slug = (await params).slug;

    const page = await prisma.page.findUnique({
      where: { slug },
      include: {
        sections: {
          orderBy: {
            order: 'asc'
          }
        }
      }
    });

    if (!page) {
      // If DB is empty, return a fallback layout while testing
      if (process.env.NODE_ENV !== 'production' && slug === 'home') {
        return NextResponse.json({
          slug: 'home',
          sections: [
            {
              id: 1,
              type: 'HERO',
              isEnabled: true,
              order: 1,
              content: {
                heading: "Welcome to The Offbeat Himalayas",
                subheading: "Experience nature like never before.",
                priceBanner: "₹1499 / day"
              },
              images: [
                { url: "https://images.unsplash.com/photo-1542314831-c6a4d14effd5?auto=format&fit=crop&q=80", alt: "The Offbeat Himalayas" }
              ],
              ctaButtons: [
                { label: "Book Now", href: "/booking", primary: true },
                { label: "View Offers", href: "/#offers", primary: false }
              ]
            }
          ]
        });
      }
      return NextResponse.json({ error: 'Page not found' }, { status: 404 });
    }

    return NextResponse.json(page);
  } catch (error) {
    console.error('Error fetching page:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
