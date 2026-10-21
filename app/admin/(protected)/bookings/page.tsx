import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/authOptions";
import prisma from "@/lib/prisma";
import { redirect } from "next/navigation";
import BookingsManager, { BookingData } from "./BookingsManager";

export default async function AdminBookingsPage() {
  const session = await getServerSession(authOptions);
  if (!session) redirect("/admin/login");

  const bookings = await prisma.booking.findMany({
    include: {
      accommodation: true,
    },
    orderBy: { createdAt: "desc" },
  });

  const serializedBookings: BookingData[] = bookings.map((b) => ({
    id: b.id,
    customerName: b.customerName,
    phone: b.phone,
    email: b.email,
    checkIn: b.checkIn ? b.checkIn.toISOString() : null,
    checkOut: b.checkOut ? b.checkOut.toISOString() : null,
    visitDate: b.visitDate ? b.visitDate.toISOString() : null,
    guestsAdults: b.guestsAdults,
    guestsKids: b.guestsKids,
    accommodationId: b.accommodationId,
    accommodation: b.accommodation
      ? {
        id: b.accommodation.id,
        name: b.accommodation.name,
        slug: b.accommodation.slug,
        pricePerNight: b.accommodation.pricePerNight,
      }
      : null,
    promoCode: b.promoCode,
    subtotal: b.subtotal,
    discount: b.discount,
    total: b.total,
    status: b.status,
    paymentStatus: b.paymentStatus,
    createdAt: b.createdAt.toISOString(),
  }));

  return <BookingsManager initialBookings={serializedBookings} />;
}
