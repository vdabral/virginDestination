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
    const attractionId = parseInt(id, 10);
    if (isNaN(attractionId)) {
      return NextResponse.json({ error: "Invalid attraction ID" }, { status: 400 });
    }

    const attraction = await prisma.attraction.findUnique({
      where: { id: attractionId },
    });

    if (!attraction) {
      return NextResponse.json({ error: "Attraction not found" }, { status: 404 });
    }

    return NextResponse.json(attraction);
  } catch (error: unknown) {
    console.error("Error fetching attraction:", error);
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
    const attractionId = parseInt(id, 10);
    if (isNaN(attractionId)) {
      return NextResponse.json({ error: "Invalid attraction ID" }, { status: 400 });
    }

    const body = await req.json();
    const {
      title,
      description,
      distanceKmText,
      imageId,
      images,
      fullDetails,
      highlights,
      bestTimeToVisit,
      dayTourAvailable,
      order,
    } = body;

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const updateData: any = {};
    if (title !== undefined) updateData.title = title.trim();
    if (description !== undefined) updateData.description = description.trim();
    if (distanceKmText !== undefined) updateData.distanceKmText = distanceKmText.trim();
    if (images !== undefined && Array.isArray(images)) {
      updateData.images = images.filter((u: any) => typeof u === "string" && u.trim().length > 0);
      if (updateData.images.length > 0 && !imageId) {
        updateData.imageId = updateData.images[0];
      }
    }
    if (imageId !== undefined) updateData.imageId = imageId ? imageId.trim() : null;
    if (fullDetails !== undefined) updateData.fullDetails = fullDetails ? fullDetails.trim() : null;
    if (highlights !== undefined) updateData.highlights = Array.isArray(highlights) ? highlights : [];
    if (bestTimeToVisit !== undefined) updateData.bestTimeToVisit = bestTimeToVisit ? bestTimeToVisit.trim() : null;
    if (dayTourAvailable !== undefined) updateData.dayTourAvailable = Boolean(dayTourAvailable);
    if (order !== undefined) updateData.order = typeof order === "number" ? order : parseInt(order, 10) || 0;

    const updated = await prisma.attraction.update({
      where: { id: attractionId },
      data: updateData,
    });

    return NextResponse.json(updated);
  } catch (error: unknown) {
    console.error("Error updating attraction:", error);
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
    const attractionId = parseInt(id, 10);
    if (isNaN(attractionId)) {
      return NextResponse.json({ error: "Invalid attraction ID" }, { status: 400 });
    }

    await prisma.attraction.delete({
      where: { id: attractionId },
    });

    return NextResponse.json({ success: true, message: "Attraction deleted successfully" });
  } catch (error: unknown) {
    console.error("Error deleting attraction:", error);
    const errorMessage = error instanceof Error ? error.message : "Internal Server Error";
    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}
