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

    const accommodations = await prisma.accommodation.findMany({
      orderBy: { id: "desc" },
    });

    return NextResponse.json(accommodations);
  } catch (error: unknown) {
    console.error("Error fetching accommodations:", error);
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
    const { name, slug, shortDescription, images, pricePerNight, amenities, maxGuests, isAvailable } = body;

    if (!name || !pricePerNight) {
      return NextResponse.json({ error: "Name and pricePerNight are required" }, { status: 400 });
    }

    // Auto-generate slug if not provided or format existing
    let finalSlug = (slug || name)
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, "")
      .replace(/[\s_-]+/g, "-")
      .replace(/^-+|-+$/g, "");

    // Check if slug already exists; if so, append timestamp suffix
    const existing = await prisma.accommodation.findUnique({
      where: { slug: finalSlug },
    });
    if (existing) {
      finalSlug = `${finalSlug}-${Date.now().toString().slice(-4)}`;
    }

    const accommodation = await prisma.accommodation.create({
      data: {
        name: name.trim(),
        slug: finalSlug,
        shortDescription: shortDescription || "",
        images: Array.isArray(images) ? images : (typeof images === "string" && images ? [images] : []),
        pricePerNight: parseFloat(pricePerNight),
        amenities: Array.isArray(amenities) ? amenities : [],
        maxGuests: parseInt(maxGuests || 2, 10),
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
