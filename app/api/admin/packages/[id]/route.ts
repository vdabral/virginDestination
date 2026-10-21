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
    const packageId = parseInt(id, 10);
    if (isNaN(packageId)) {
      return NextResponse.json({ error: "Invalid package ID" }, { status: 400 });
    }

    const pkg = await prisma.packageOffer.findUnique({
      where: { id: packageId },
    });

    if (!pkg) {
      return NextResponse.json({ error: "Package not found" }, { status: 404 });
    }

    return NextResponse.json(pkg);
  } catch (error: unknown) {
    console.error("Error fetching package:", error);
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
    const packageId = parseInt(id, 10);
    if (isNaN(packageId)) {
      return NextResponse.json({ error: "Invalid package ID" }, { status: 400 });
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

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const updateData: any = {};
    if (title !== undefined) updateData.title = title.trim();
    if (description !== undefined) updateData.description = description.trim();
    if (discountBadge !== undefined) updateData.discountBadge = discountBadge.trim();
    if (savingsText !== undefined) updateData.savingsText = savingsText.trim();
    if (priceFrom !== undefined) updateData.priceFrom = priceFrom.trim();
    if (priceTo !== undefined) updateData.priceTo = priceTo.trim();
    if (images !== undefined && Array.isArray(images)) {
      updateData.images = images.filter((u: any) => typeof u === "string" && u.trim().length > 0);
      if (updateData.images.length > 0 && !image) {
        updateData.image = updateData.images[0];
      }
    }
    if (image !== undefined) updateData.image = image.trim();
    if (backgroundColor !== undefined) updateData.backgroundColor = backgroundColor.trim();
    if (expiresIn !== undefined) updateData.expiresIn = expiresIn.trim();
    if (inclusions !== undefined) updateData.inclusions = Array.isArray(inclusions) ? inclusions : [];
    if (isFeatured !== undefined) updateData.isFeatured = Boolean(isFeatured);
    if (order !== undefined) updateData.order = typeof order === "number" ? order : parseInt(order, 10) || 0;

    const updated = await prisma.packageOffer.update({
      where: { id: packageId },
      data: updateData,
    });

    return NextResponse.json(updated);
  } catch (error: unknown) {
    console.error("Error updating package:", error);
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
    const packageId = parseInt(id, 10);
    if (isNaN(packageId)) {
      return NextResponse.json({ error: "Invalid package ID" }, { status: 400 });
    }

    await prisma.packageOffer.delete({
      where: { id: packageId },
    });

    return NextResponse.json({ success: true, message: "Package deleted successfully" });
  } catch (error: unknown) {
    console.error("Error deleting package:", error);
    const errorMessage = error instanceof Error ? error.message : "Internal Server Error";
    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}
