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

    const packages = await prisma.packageOffer.findMany({
      orderBy: [{ order: "asc" }, { id: "desc" }],
    });

    return NextResponse.json(packages);
  } catch (error: unknown) {
    console.error("Error fetching packages:", error);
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
      discountBadge,
      savingsText,
      priceFrom,
      priceTo,
      image,
      images,
      backgroundColor,
      expiresIn,
      inclusions,
      isFeatured,
      order,
    } = body;

    const imagesArray = Array.isArray(images)
      ? images.filter((u: any) => typeof u === "string" && u.trim().length > 0)
      : image ? [image] : [];

    const primaryImage =
      image?.trim() ||
      imagesArray[0] ||
      "/lovable-uploads/f97f4d91-56e4-4e2f-bb73-93760030da48.png";

    if (!title || !description || !priceTo) {
      return NextResponse.json(
        { error: "Title, description, and offer price are required" },
        { status: 400 }
      );
    }

    const newPackage = await prisma.packageOffer.create({
      data: {
        title: title.trim(),
        description: description.trim(),
        discountBadge: discountBadge?.trim() || "SPECIAL OFFER",
        savingsText: savingsText?.trim() || "Great Value",
        priceFrom: priceFrom?.trim() || "",
        priceTo: priceTo?.trim() || "",
        image: primaryImage,
        images: imagesArray.length > 0 ? imagesArray : [primaryImage],
        backgroundColor:
          backgroundColor?.trim() ||
          "bg-gradient-to-br from-green-500 to-emerald-600",
        expiresIn: expiresIn?.trim() || "Limited Time",
        inclusions: Array.isArray(inclusions) ? inclusions : [],
        isFeatured: isFeatured !== false,
        order: typeof order === "number" ? order : 0,
      },
    });

    return NextResponse.json(newPackage, { status: 201 });
  } catch (error: unknown) {
    console.error("Error creating package:", error);
    const errorMessage = error instanceof Error ? error.message : "Internal Server Error";
    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}
