import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { customerName, phone, email, checkIn, checkOut, guestsAdults, guestsKids, promoCode, accommodationId } = body;

    const rawCheckIn = checkIn || body.visitDate;
    // Very basic validation
    if (!customerName || !phone || !email || !rawCheckIn || !guestsAdults) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const inDate = new Date(rawCheckIn);
    const outDate = checkOut ? new Date(checkOut) : new Date(inDate.getTime() + 24 * 60 * 60 * 1000);
    const nights = Math.max(1, Math.round((outDate.getTime() - inDate.getTime()) / (1000 * 60 * 60 * 24)));

    const numAdults = Math.max(1, parseInt(guestsAdults?.toString() || '1', 10));
    let pricePerNight = 1499;
    let validAccId: number | null = null;
    if (accommodationId) {
      const parsedId = parseInt(accommodationId.toString(), 10);
      const acc = await prisma.accommodation.findUnique({ where: { id: parsedId } });
      if (acc) {
        pricePerNight = acc.pricePerNight;
        validAccId = acc.id;
      }
    }

    const subtotal = validAccId
      ? pricePerNight * numAdults * nights
      : (parseFloat(body.total) || pricePerNight * numAdults * nights);
    let discount = 0;

    // Validate the promoCode
    if (promoCode) {
      const promo = await prisma.promoCode.findUnique({ where: { code: promoCode.toString().toUpperCase().trim() } });
      if (promo && promo.isActive) {
        if (!promo.minBookingAmount || subtotal >= promo.minBookingAmount) {
          if (promo.discountType === 'PERCENT') {
            discount = (subtotal * promo.discountValue) / 100;
          } else {
            discount = promo.discountValue;
          }
        }
      }
    }

    const total = Math.max(0, subtotal - discount);

    const booking = await prisma.booking.create({
      data: {
        customerName: customerName.trim(),
        phone: phone.trim(),
        email: email.trim(),
        checkIn: inDate,
        checkOut: outDate,
        visitDate: body.visitDate ? new Date(body.visitDate) : inDate,
        guestsAdults: parseInt(guestsAdults, 10),
        guestsKids: parseInt(guestsKids || '0', 10),
        accommodationId: validAccId,
        promoCode: promoCode ? promoCode.toString().toUpperCase().trim() : null,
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
