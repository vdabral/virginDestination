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

    const activities = await prisma.activity.findMany({
      orderBy: { id: "desc" },
    });

    return NextResponse.json(activities);
  } catch (error: unknown) {
    console.error("Error fetching activities:", error);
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
    const { title, description, imageId, images, slug, difficulty, duration, priceFrom, isFeatured } = body;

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

    // Auto-generate slug if not provided or clean existing
    let finalSlug = (slug || title)
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, "")
      .replace(/[\s_-]+/g, "-")
      .replace(/^-+|-+$/g, "");

    const existing = await prisma.activity.findUnique({
      where: { slug: finalSlug },
    });
    if (existing) {
      finalSlug = `${finalSlug}-${Date.now().toString().slice(-4)}`;
    }

    const activity = await prisma.activity.create({
      data: {
        title: title.trim(),
        description: description.trim(),
        imageId: primaryImage,
        images: imagesArray.length > 0 ? imagesArray : primaryImage ? [primaryImage] : [],
        slug: finalSlug,
        difficulty: difficulty || "Moderate",
        duration: duration || "2-3 Hours",
        priceFrom: priceFrom ? parseFloat(priceFrom) : null,
        isFeatured: isFeatured !== false,
      },
    });

    return NextResponse.json(activity, { status: 201 });
  } catch (error: unknown) {
    console.error("Error creating activity:", error);
    const errorMessage = error instanceof Error ? error.message : "Internal Server Error";
    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}
