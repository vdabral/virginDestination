import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/authOptions";
import prisma from "@/lib/prisma";
import { redirect } from "next/navigation";
import AccommodationsManager, { AccommodationData } from "./AccommodationsManager";

export default async function AdminAccommodationsPage() {
  const session = await getServerSession(authOptions);
  if (!session) redirect("/admin/login");

  const accommodations = await prisma.accommodation.findMany({
    orderBy: { id: "desc" },
  });

  const serializedAccommodations: AccommodationData[] = accommodations.map((acc) => ({
    id: acc.id,
    name: acc.name,
    slug: acc.slug,
    shortDescription: acc.shortDescription,
    images: acc.images,
    pricePerNight: acc.pricePerNight,
    amenities: acc.amenities,
    maxGuests: acc.maxGuests,
    isAvailable: acc.isAvailable,
  }));

  return <AccommodationsManager initialAccommodations={serializedAccommodations} />;
}
