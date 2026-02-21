import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/authOptions";
import prisma from "@/lib/prisma";

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const { name, slug, shortDescription, images, pricePerNight, amenities, maxGuests, isAvailable } = body;

    const accommodation = await prisma.accommodation.create({
      data: {
        name,
        slug,
        shortDescription,
        images: images || [],
        pricePerNight: parseFloat(pricePerNight),
        amenities: amenities || [],
        maxGuests: parseInt(maxGuests, 10),
        isAvailable: isAvailable ?? true,
      },
    });

    return NextResponse.json(accommodation, { status: 201 });
  } catch (error: unknown) {
    console.error("Error creating accommodation:", error);
    const errorMessage = error instanceof Error ? error.message : "Internal Server Error";
    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}
