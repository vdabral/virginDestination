import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/authOptions";
import prisma from "@/lib/prisma";

export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const bookings = await prisma.booking.findMany({
      include: {
        accommodation: true,
      },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json(bookings);
  } catch (error: unknown) {
    console.error("Error fetching admin bookings:", error);
    const errorMessage = error instanceof Error ? error.message : "Internal Server Error";
    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const {
      customerName,
      phone,
      email,
      checkIn,
      checkOut,
      guestsAdults,
      guestsKids,
      accommodationId,
      promoCode,
      subtotal,
      discount,
      total,
      status,
      paymentStatus,
    } = body;

    if (!customerName || !phone || !email) {
      return NextResponse.json({ error: "Customer name, phone, and email are required" }, { status: 400 });
    }

    const booking = await prisma.booking.create({
      data: {
        customerName: customerName.trim(),
        phone: phone.trim(),
        email: email.trim(),
        checkIn: checkIn ? new Date(checkIn) : null,
        checkOut: checkOut ? new Date(checkOut) : null,
        guestsAdults: parseInt(guestsAdults || 1, 10),
        guestsKids: parseInt(guestsKids || 0, 10),
        accommodationId: accommodationId ? parseInt(accommodationId, 10) : null,
        promoCode: promoCode ? promoCode.trim().toUpperCase() : null,
        subtotal: parseFloat(subtotal || 0),
        discount: parseFloat(discount || 0),
        total: parseFloat(total || 0),
        status: status || "CONFIRMED",
        paymentStatus: paymentStatus || "UNPAID",
      },
      include: {
        accommodation: true,
      },
    });

    return NextResponse.json(booking, { status: 201 });
  } catch (error: unknown) {
    console.error("Error creating manual booking:", error);
    const errorMessage = error instanceof Error ? error.message : "Internal Server Error";
    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}
