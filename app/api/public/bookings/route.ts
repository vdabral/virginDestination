import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { customerName, phone, email, checkIn, checkOut, guestsAdults, guestsKids, promoCode } = body;

    // Very basic validation
    if (!customerName || !phone || !email || !checkIn || !guestsAdults) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    let discount = 0;
    // Basic stub logic: assume base total is ₹1499 * guestsAdults
    const subtotal = 1499 * guestsAdults;
    
    // In a real scenario, we'll validate the promoCode again right before booking insertion
    if (promoCode) {
       const promo = await prisma.promoCode.findUnique({ where: { code: promoCode.toUpperCase() } });
       if (promo && promo.isActive) {
           if (promo.discountType === 'PERCENT') {
               discount = subtotal * (promo.discountValue / 100);
           } else {
               discount = promo.discountValue;
           }
       }
    }

    const total = Math.max(0, subtotal - discount);

    const booking = await prisma.booking.create({
      data: {
        customerName,
        phone,
        email,
        checkIn: new Date(checkIn),
        checkOut: checkOut ? new Date(checkOut) : null,
        guestsAdults: parseInt(guestsAdults, 10),
        guestsKids: parseInt(guestsKids || '0', 10),
        promoCode: promoCode || null,
        subtotal,
        discount,
        total,
        status: 'PENDING',
        paymentStatus: 'UNPAID'
      }
    });

    return NextResponse.json({ success: true, bookingId: booking.id, total });
  } catch (error) {
    console.error('Error creating booking:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
