import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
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
  } catch (error) {
    console.error("Error fetching single attraction:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
