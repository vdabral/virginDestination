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

    const attractions = await prisma.attraction.findMany({
      orderBy: [{ order: "asc" }, { id: "desc" }],
    });

    return NextResponse.json(attractions);
  } catch (error: unknown) {
    console.error("Error fetching attractions:", error);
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

    const imagesArray = Array.isArray(images)
      ? images.filter((u: any) => typeof u === "string" && u.trim().length > 0)
      : imageId ? [imageId] : [];

    const primaryImage = imageId?.trim() || imagesArray[0] || null;

    if (!title || !description) {
      return NextResponse.json(
        { error: "Title and description are required" },
        { status: 400 }
      );
    }

    const attraction = await prisma.attraction.create({
      data: {
        title: title.trim(),
        description: description.trim(),
        distanceKmText: distanceKmText?.trim() || "5-15 km",
        imageId: primaryImage,
        images: imagesArray.length > 0 ? imagesArray : primaryImage ? [primaryImage] : [],
        fullDetails: fullDetails?.trim() || null,
        highlights: Array.isArray(highlights) ? highlights : [],
        bestTimeToVisit: bestTimeToVisit?.trim() || null,
        dayTourAvailable: dayTourAvailable !== false,
        order: typeof order === "number" ? order : 0,
      },
    });

    return NextResponse.json(attraction, { status: 201 });
  } catch (error: unknown) {
    console.error("Error creating attraction:", error);
    const errorMessage = error instanceof Error ? error.message : "Internal Server Error";
    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}
