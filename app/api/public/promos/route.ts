import { NextResponse, NextRequest } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const code = searchParams.get('code');

    if (!code) {
      // Just return active promos for listing
      const promos = await prisma.promoCode.findMany({
        where: { 
          isActive: true,
          validFrom: { lte: new Date() },
          validTo: { gte: new Date() }
        }
      });
      return NextResponse.json(promos);
    }

    // Validate specific promo
    const promo = await prisma.promoCode.findUnique({
      where: { code: code.toUpperCase() }
    });

    if (!promo || !promo.isActive) {
      return NextResponse.json({ valid: false, message: 'Invalid or inactive promo code.' }, { status: 400 });
    }

    const now = new Date();
    if (now < promo.validFrom || now > promo.validTo) {
      return NextResponse.json({ valid: false, message: 'Promo code expired or not yet valid.' }, { status: 400 });
    }

    return NextResponse.json({ valid: true, promo });
  } catch (error) {
    console.error('Error validating promo code:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
