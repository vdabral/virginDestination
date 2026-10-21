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
    const promoId = parseInt(id, 10);
    if (isNaN(promoId)) {
      return NextResponse.json({ error: "Invalid promo ID" }, { status: 400 });
    }

    const promo = await prisma.promoCode.findUnique({
      where: { id: promoId },
    });

    if (!promo) {
      return NextResponse.json({ error: "Promo not found" }, { status: 404 });
    }

    return NextResponse.json(promo);
  } catch (error: unknown) {
    console.error("Error fetching promo:", error);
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
    const promoId = parseInt(id, 10);
    if (isNaN(promoId)) {
      return NextResponse.json({ error: "Invalid promo ID" }, { status: 400 });
    }

    const body = await req.json();
    const {
      code,
      title,
      description,
      discountType,
      discountValue,
      minBookingAmount,
      validFrom,
      validTo,
      isActive,
    } = body;

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const updateData: any = {};
    if (code !== undefined) {
      const cleanCode = code.trim().toUpperCase().replace(/\s+/g, "");
      const existing = await prisma.promoCode.findFirst({
        where: { code: cleanCode, NOT: { id: promoId } },
      });
      if (existing) {
        return NextResponse.json({ error: `Promo code "${cleanCode}" is already in use` }, { status: 400 });
      }
      updateData.code = cleanCode;
    }
    if (title !== undefined) updateData.title = title.trim();
    if (description !== undefined) updateData.description = description;
    if (discountType !== undefined) updateData.discountType = discountType;
    if (discountValue !== undefined) updateData.discountValue = parseFloat(discountValue);
    if (minBookingAmount !== undefined) {
      updateData.minBookingAmount = minBookingAmount ? parseFloat(minBookingAmount) : null;
    }
    if (validFrom !== undefined) updateData.validFrom = new Date(validFrom);
    if (validTo !== undefined) updateData.validTo = new Date(validTo);
    if (isActive !== undefined) updateData.isActive = Boolean(isActive);

    const updated = await prisma.promoCode.update({
      where: { id: promoId },
      data: updateData,
    });

    return NextResponse.json(updated);
  } catch (error: unknown) {
    console.error("Error updating promo:", error);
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
    const promoId = parseInt(id, 10);
    if (isNaN(promoId)) {
      return NextResponse.json({ error: "Invalid promo ID" }, { status: 400 });
    }

    await prisma.promoCode.delete({
      where: { id: promoId },
    });

    return NextResponse.json({ success: true, message: "Promo deleted successfully" });
  } catch (error: unknown) {
    console.error("Error deleting promo:", error);
    const errorMessage = error instanceof Error ? error.message : "Internal Server Error";
    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}
