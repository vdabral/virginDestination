import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/authOptions";
import prisma from "@/lib/prisma";

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;
    const accommodationId = parseInt(id, 10);
    if (isNaN(accommodationId)) {
      return NextResponse.json({ error: "Invalid accommodation ID" }, { status: 400 });
    }

    const accommodation = await prisma.accommodation.findUnique({
      where: { id: accommodationId },
    });

    if (!accommodation) {
      return NextResponse.json({ error: "Accommodation not found" }, { status: 404 });
    }

    return NextResponse.json(accommodation);
  } catch (error: unknown) {
    console.error("Error fetching accommodation:", error);
    const errorMessage = error instanceof Error ? error.message : "Internal Server Error";
    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;
    const accommodationId = parseInt(id, 10);
    if (isNaN(accommodationId)) {
      return NextResponse.json({ error: "Invalid accommodation ID" }, { status: 400 });
    }

    const body = await req.json();
    const { name, slug, shortDescription, images, pricePerNight, amenities, maxGuests, isAvailable } = body;

    // Build update object only with provided fields
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const updateData: any = {};

    if (name !== undefined) updateData.name = name.trim();
    if (slug !== undefined) {
      const cleanSlug = slug
        .toLowerCase()
        .trim()
        .replace(/[^\w\s-]/g, "")
        .replace(/[\s_-]+/g, "-")
        .replace(/^-+|-+$/g, "");

      // Check if this slug is taken by another accommodation
      const existing = await prisma.accommodation.findFirst({
        where: { slug: cleanSlug, NOT: { id: accommodationId } },
      });
      if (existing) {
        return NextResponse.json({ error: "Slug is already in use by another accommodation" }, { status: 400 });
      }
      updateData.slug = cleanSlug;
    }
    if (shortDescription !== undefined) updateData.shortDescription = shortDescription;
    if (images !== undefined) {
      updateData.images = Array.isArray(images) ? images : (typeof images === "string" && images ? [images] : []);
    }
    if (pricePerNight !== undefined) updateData.pricePerNight = parseFloat(pricePerNight);
    if (amenities !== undefined) {
      updateData.amenities = Array.isArray(amenities) ? amenities : [];
    }
    if (maxGuests !== undefined) updateData.maxGuests = parseInt(maxGuests, 10);
    if (isAvailable !== undefined) updateData.isAvailable = Boolean(isAvailable);

    const updated = await prisma.accommodation.update({
      where: { id: accommodationId },
      data: updateData,
    });

    return NextResponse.json(updated);
  } catch (error: unknown) {
    console.error("Error updating accommodation:", error);
    const errorMessage = error instanceof Error ? error.message : "Internal Server Error";
    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  return PUT(req, context);
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;
    const accommodationId = parseInt(id, 10);
    if (isNaN(accommodationId)) {
      return NextResponse.json({ error: "Invalid accommodation ID" }, { status: 400 });
    }

    // Detach from any existing bookings so foreign key constraint doesn't fail
    await prisma.booking.updateMany({
      where: { accommodationId },
      data: { accommodationId: null },
    });

    await prisma.accommodation.delete({
      where: { id: accommodationId },
    });

    return NextResponse.json({ success: true, message: "Accommodation deleted successfully" });
  } catch (error: unknown) {
    console.error("Error deleting accommodation:", error);
    const errorMessage = error instanceof Error ? error.message : "Internal Server Error";
    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}
