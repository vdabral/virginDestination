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

    const images = await prisma.galleryImage.findMany({
      orderBy: [{ sortOrder: "asc" }, { id: "desc" }],
    });

    return NextResponse.json(images);
  } catch (error: unknown) {
    console.error("Error fetching gallery images:", error);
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
    const { title, imageUrl, images, category, sortOrder } = body;

    const imagesArray = Array.isArray(images)
      ? images.filter((u: any) => typeof u === "string" && u.trim().length > 0)
      : imageUrl ? [imageUrl] : [];

    const primaryImage = imageUrl?.trim() || imagesArray[0];

    if (!title || !primaryImage) {
      return NextResponse.json(
        { error: "Title and at least one Image are required" },
        { status: 400 }
      );
    }

    const image = await prisma.galleryImage.create({
      data: {
        title: title.trim(),
        imageUrl: primaryImage,
        images: imagesArray.length > 0 ? imagesArray : [primaryImage],
        category: category?.trim() || "Wilderness",
        sortOrder: parseInt(sortOrder || 0, 10),
      },
    });

    return NextResponse.json(image, { status: 201 });
  } catch (error: unknown) {
    console.error("Error creating gallery image:", error);
    const errorMessage = error instanceof Error ? error.message : "Internal Server Error";
    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}
